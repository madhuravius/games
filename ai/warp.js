(() => {
  const SPEEDS = [1,5,10,50,100,500], CHUNK = 400, MAX = 40
  const realNow = performance.now.bind(performance), raf = window.requestAnimationFrame.bind(window)
  const st = window.setTimeout.bind(window), si = window.setInterval.bind(window), date0 = Date.now(), perf0 = realNow()
  let k = 1, virt = perf0, lastReal = perf0, frozen = null, queue = [], ids = 0, pumping = false
  const tick = () => { const r = realNow(); virt += (r - lastReal) * k; lastReal = r }
  const now = () => { if (frozen !== null) return frozen; tick(); return virt }
  performance.now = now
  Date.now = () => Math.floor(date0 + (now() - perf0))
  window.setTimeout = (f, d, ...a) => st(f, (Number(d) || 0) / k, ...a)
  window.setInterval = (f, d, ...a) => si(f, (Number(d) || 0) / k, ...a)
  window.cancelAnimationFrame = (id) => { queue = queue.filter((q) => q.id !== id) }
  window.requestAnimationFrame = (cb) => { const id = ++ids; queue.push({ id, cb }); if (!pumping) { pumping = true; raf(pump) } return id }
  function pump() {
    pumping = false
    const start = virt
    tick()
    let target = virt, n = 0
    if (target - start > CHUNK * MAX) { target = start + CHUNK * MAX; virt = target } // drawing can't keep up: the clock waits
    let t = start
    do {
      t = Math.min(target, t + CHUNK)
      frozen = t
      const due = queue; queue = []
      for (const q of due) { try { q.cb(t) } catch (e) { setTimeout(() => { throw e }) } }
      n++
    } while (t < target && queue.length && n < MAX)
    frozen = null
    if (queue.length && !pumping) { pumping = true; raf(pump) }
    reached.push([realNow(), virt])
  }
  const reached = []
  const actual = () => { const r = realNow(); while (reached.length > 2 && r - reached[0][0] > 1000) reached.shift(); const [a, b] = [reached[0], reached.at(-1)]; return a && b && b[0] > a[0] ? (b[1] - a[1]) / (b[0] - a[0]) : k }
  // Sound: off unless sound(true) is asked for, from a click (a browser starts audio only after one). Then the page's
  // audio contexts resume as the game asks, and the speed is 1x: a game may follow its audio clock, which no warp moves.
  // Any other speed turns it off again. Every context the page makes is kept, to start and stop them.
  const Ctx = window.AudioContext || window.webkitAudioContext, contexts = [], realResume = Ctx && Ctx.prototype.resume
  let sound = false
  if (Ctx) {
    const Made = function (...a) { const c = new Ctx(...a); contexts.push(c); return c }
    Made.prototype = Ctx.prototype
    if (window.AudioContext) window.AudioContext = Made
    if (window.webkitAudioContext) window.webkitAudioContext = Made
    Ctx.prototype.resume = function () { return sound ? realResume.call(this) : Promise.resolve() }
  }
  const setSound = (on) => {
    sound = !!on
    if (sound && k !== 1) { tick(); k = 1; draw() }
    for (const c of contexts) { try { if (c.state !== 'closed') (sound ? realResume.call(c) : c.suspend()).catch(() => {}) } catch { /* a context that will not: leave it */ } }
  }
  const quiet = (e) => e.stopImmediatePropagation()
  window.addEventListener('blur', quiet, true)
  document.addEventListener('visibilitychange', quiet, true)
  Object.defineProperty(document, 'hidden', { get: () => false })
  Object.defineProperty(document, 'visibilityState', { get: () => 'visible' })
  let bar = null
  const set = (x) => { if (sound && x !== 1) setSound(false); tick(); k = x; draw() }
  const draw = () => { if (!bar) return; bar.querySelectorAll('button').forEach((b) => { b.style.background = Number(b.dataset.k) === k ? '#ffd166' : '#333'; b.style.color = Number(b.dataset.k) === k ? '#000' : '#eee' }) }
  window.__warp = { get speed() { return k }, set, actual, get sound() { return sound }, setSound, get audio() { return contexts.length > 0 }, real: { setTimeout: st, setInterval: si, requestAnimationFrame: raf } }
  window.addEventListener('keydown', (e) => { const i = '123456'.indexOf(e.key); if (i >= 0 && e.key.length === 1) { e.stopImmediatePropagation(); e.preventDefault(); set(SPEEDS[i]) } }, true)
  for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend', 'dblclick']) {
    window.addEventListener(ev, (e) => { if (bar && bar.contains(e.target)) { e.stopImmediatePropagation(); if (ev === 'click' && e.target.dataset.k) set(Number(e.target.dataset.k)) } }, true)
  }
  if (false) document.addEventListener('DOMContentLoaded', () => {
    bar = document.createElement('div')
    bar.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483647;display:flex;gap:4px;align-items:center;font:12px/1 monospace;background:rgba(0,0,0,.75);color:#eee;padding:6px 8px;border-radius:6px;user-select:none'
    bar.innerHTML = '<span>speed</span>' + SPEEDS.map((s, i) => '<button data-k="' + s + '" title="key ' + (i + 1) + '" style="border:0;border-radius:4px;padding:3px 6px;font:inherit;cursor:pointer">' + s + 'x</button>').join('') + '<span data-actual style="min-width:9ch;text-align:right"></span>'
    document.body.appendChild(bar)
    draw()
    si(() => { const a = actual(); bar.querySelector('[data-actual]').textContent = 'now ' + (a >= 10 ? Math.round(a) : a.toFixed(1)) + 'x' }, 500)
  })
})()
