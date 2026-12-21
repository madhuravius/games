// A recorded run, watched in the game's own page. The report puts this script (and warp.js before it) first in the
// head of its copy of the game's build (src/report/replays.js), and opens that page with ?lab=1&replay=<line>:
//   it loads the run (../../../data/<game>/replay-<line>.js, a script that calls __watch.load),
//   waits for the game's play hook (window.__lab), and hands the run to the hook's watch(),
//   and draws one strip at the bottom: back to the report, who is playing, the speeds (warp.js: keys 1-6 too),
//   and how far the run is. When it ends it says whether it ended where the recording did.
// Sound and detail, as a person has them:
//   Sound (once the game has made an audio context): plays the run again from the start at 1x with the game's audio
//     on. A game may follow its audio clock, and a click is what lets a browser start audio. Any other speed turns it off.
//   Detail (when the hook has the optional `detail`: { levels: [names, fullest first], level, set(i) }): how much the
//     game draws. At 100x-500x drawing is what limits the speed; when the speed reached falls well short of the speed
//     set, the strip says so beside the lighter levels.
// Calm: a watched run is told its visitor asked for less motion, is kept away from the browser's saved settings, and
//   starts no faster than 50x (see below); 100x and 500x are a button away.
// Without ?replay= it does nothing, so the copy is still the game. Clicks on the strip never reach the game.
// Another site than the report (the games' own, src/bake.js) says where things are in window.__watchSite, set by a
// script before this one: { back: { href, label }, play: { href, label } (the game itself, to play: always offered,
// and larger once the run is over), run (the script that loads the recording), player (the script that loads a
// player, for ?pilot=1), name, scoreName }.
// With ?pilot=1 and a player there is no recording: the player plays a game nobody has seen (a seed drawn here, or
// ?seed=N) through the hook's reset and step, exactly as the optimizer has it play (src/play.js), and the moves it
// made are then handed to the hook's watch like any recording. The player is real script, not text: the lab's
// content policy allows no eval. __watch.player({ observe, policy, params, actions, legal, score, hide, stepLimit, stallLimit }).
(() => {
  'use strict'
  const site = window.__watchSite ?? null
  const q = new URLSearchParams(location.search), pilot = !!(site?.player && q.has('pilot')), id = pilot ? 'new' : q.get('replay')
  if (!id) return
  // A run shown here is sped up, and a game's flashes, rings and shakes at 50x are a strobe. So before the game's own
  // scripts run, the page is told its visitor asked for less motion: a game that honours that (Amoeba Beat's calm
  // effects) then draws calmly. It also reads and keeps nothing of what the visitor's own games saved in this
  // browser: their choice of full effects would bring the strobe back, and a watched run is not theirs to save.
  // The game's own switch for its effects, if it shows one, still works for as long as the page is open.
  const media = window.matchMedia?.bind(window)
  if (media) window.matchMedia = (query) => { const m = media(query); return /prefers-reduced-motion\s*:\s*reduce/.test(String(query)) ? new Proxy(m, { get: (t, k) => (k === 'matches' ? true : typeof t[k] === 'function' ? t[k].bind(t) : t[k]) }) : m }
  for (const name of ['localStorage', 'sessionStorage']) {
    const kept = new Map(), key = (k) => String(k)
    const own = { getItem: (k) => (kept.has(key(k)) ? kept.get(key(k)) : null), setItem: (k, v) => { kept.set(key(k), String(v)) }, removeItem: (k) => { kept.delete(key(k)) }, clear: () => kept.clear(), key: (i) => [...kept.keys()][i] ?? null, get length() { return kept.size } }
    try { Object.defineProperty(window, name, { configurable: true, get: () => own }) } catch { /* a browser that will not: the game reads what it reads */ }
  }
  const UP = '../../../', SPEEDS = [1, 5, 10, 50, 100, 500]
  const game = decodeURIComponent(location.pathname.split('/').slice(-3)[0] || '')
  const warp = window.__warp ?? null
  const every = (f, ms) => (warp?.real?.setInterval ?? setInterval)(f, ms)
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const n = (x) => Number(x).toLocaleString('en-US')
  let run = null, lab = null, bar = null, phase = 'loading', note = '', at = 0, final = null, waited = 0, pl = null
  let ticks = 0, paced = SPEEDS.includes(Number(q.get('speed'))) // paced: the speed is settled (asked for, pressed, or measured)
  let gen = 0, behind = 0 // gen: which start of the run is current (Sound starts it again); behind: seconds the page has lagged

  // The inputs as the hook takes them: [step, action name] pairs (packInputs in src/report/replays.js).
  const inputsOf = (d) => {
    if (d.inputs.pairs) return d.inputs.pairs
    if (d.inputs.list) return d.inputs.list.map(([step, a]) => [step, d.actions[a]])
    let step = 0
    return [...d.inputs.moves].map((c, i) => { step = d.inputs.steps ? step + d.inputs.steps[i] : i; return [step, d.actions[c.charCodeAt(0) - 48]] })
  }
  // About a minute to watch, whatever the run's length and the game's pace: the speed nearest the one that would do
  // it, given how many steps a second the game makes at 1x. It starts on a guess (ten steps a second, as a game on
  // a 0.1 s step makes) and is set once from what the game is seen to do in its first second and a half.
  // Never above 50x by itself: past that a game changes so much between two frames that the picture flickers, and a
  // game whose pace rises as it goes (Amoeba Beat's tempo) is over sooner than its first second suggests. 100x and
  // 500x are a press away.
  const CALM = 50
  const speedFor = (steps, perSecond = 10) => {
    const want = Math.max(1, steps / 60 / perSecond)
    return SPEEDS.filter((k) => k <= CALM).reduce((a, b) => (Math.abs(Math.log(b / want)) < Math.abs(Math.log(a / want)) ? b : a))
  }
  const back = () => site?.back?.href ?? `${UP}index.html#/replays?game=${encodeURIComponent(game)}`
  const over = () => phase === 'done' || phase === 'past'
  // The game itself, to play: small while a run is on, the main thing once it is over.
  const cta = () => (site?.play ? `<a data-play href="${esc(site.play.href)}" style="text-decoration:none;font-weight:600;white-space:nowrap;border-radius:5px;${over() ? 'background:#7fe0b8;color:#000;padding:7px 12px;font-size:15px' : 'color:#7fe0b8;border:1px solid #7fe0b8;padding:3px 8px'}">${esc(site.play.label ?? 'Play it yourself')}</a>` : '')

  function draw() {
    if (!bar) return
    const who = run ? `<b>${esc(run.name)}</b> <span style="opacity:.75">${run.fresh ? `a new game (number ${esc(run.seed)})` : `best of ${run.of} ${esc(run.set)} runs · ${esc(site?.scoreName ?? 'score')} ${esc(run.score)}`}</span>` : ''
    const btn = (on, data, label, title) => `<button ${data} title="${esc(title)}" style="border:0;border-radius:5px;padding:4px 7px;font:inherit;cursor:pointer;background:${on ? '#ffd166' : '#3a3a46'};color:${on ? '#000' : '#eee'}">${label}</button>`
    const speeds = warp && run ? `<span data-speeds style="display:inline-flex;gap:3px">${SPEEDS.map((k, i) => btn(warp.speed === k, `data-k="${k}"`, `${k}x`, `key ${i + 1}`)).join('')}</span>` : ''
    const sound = warp && run && warp.audio ? btn(warp.sound, 'data-sound', warp.sound ? '♪ on' : '♪ off', warp.sound ? 'Sound off (the run carries on, silent)' : 'Sound on: the run starts again at 1x with the game\'s own sound') : ''
    const d = lab?.detail, lagging = behind >= 3 && d && d.level < d.levels.length - 1
    const detail = run && d && Array.isArray(d.levels) && d.levels.length > 1 ? `<span data-details style="display:inline-flex;gap:3px;align-items:center"><span style="opacity:.75">detail</span>${d.levels.map((name, i) => btn(d.level === i, `data-detail="${i}"`, esc(name), i ? 'Draw less, so high speeds keep up' : 'Everything the game draws')).join('')}</span>${lagging ? `<span data-lag style="color:#ffd166">drawing can't keep up (${Math.round(warp.actual())}x of ${warp.speed}x): try less detail</span>` : ''}` : ''
    const state = {
      loading: pilot ? 'Loading…' : 'Loading the run…',
      thinking: `Playing a new game through before showing it: move ${n(at)}…`,
      waiting: 'Waiting for the game…',
      playing: run ? `step ${n(Math.min(at, run.steps))} of ${n(run.steps)}` : '',
      past: 'The recording ends here: the optimizer stopped this run at its limit, and the game plays on.',
      done: `Finished${final ? ` at step ${n(final.step)}` : ''}${run?.fresh ? `: ${esc(site?.scoreName ?? 'score')} ${esc(run.score)}` : ''}${note ? `. ${esc(note)}` : run?.fresh ? '.' : ', as recorded.'}`,
      missing: site ? 'This could not be loaded. Go back and try again.' : 'This run is not in the report any more (it was rebuilt). Pick it again from the list.',
      error: esc(note),
    }[phase]
    const again = (data, label) => `<button ${data} style="border:0;border-radius:5px;padding:4px 9px;font:inherit;cursor:pointer;background:#ffd166;color:#000">${label}</button>`
    bar.innerHTML = `<a href="${esc(back())}" style="color:#ffd166;text-decoration:none;font-weight:600;white-space:nowrap">${esc(site?.back?.label ?? '← Replays')}</a>${who}${speeds}${sound}${detail}<span data-state>${state}</span>${over() ? `${again('data-again', 'Watch again')}${run?.fresh ? again('data-another', 'Another new game') : ''}` : ''}${cta()}`
  }
  function mount() {
    bar = document.createElement('div')
    bar.id = 'optimizer-watch'
    // A phone: a bar across the bottom. A wide window: a small box in the bottom left corner, off the middle of the game.
    const wide = innerWidth >= 700
    bar.style.cssText = `position:fixed;left:${wide ? '10px' : '0'};${wide ? 'max-width:270px;border-radius:10px;bottom:10px' : 'right:0;bottom:0;justify-content:center'};z-index:2147483647;display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font:13px/1.35 system-ui,sans-serif;background:rgba(16,16,22,.88);color:#eee;padding:9px 12px calc(9px + env(safe-area-inset-bottom));user-select:none;-webkit-user-select:none`
    // Beside the body, not in it: a game may hide everything in its body but its canvas while the hook runs (Gaul Command does).
    document.documentElement.appendChild(bar)
    draw()
  }
  // The strip's own clicks: handled here, in the capture phase and before the game's listeners (this script is first).
  for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend', 'dblclick', 'keydown']) {
    window.addEventListener(ev, (e) => {
      if (ev === 'keydown') { if (e.key.length === 1 && '123456'.includes(e.key)) { paced = true; setTimeout(draw, 0) } return } // warp.js took the key: show the new speed
      if (!bar || !bar.contains(e.target)) return
      e.stopImmediatePropagation()
      if (ev !== 'click') return
      const t = e.target.closest('button') ?? e.target
      if (t.dataset.k && warp) { paced = true; behind = 0; warp.set(Number(t.dataset.k)); draw() }
      // Sound on starts the run again in this click: a browser lets a page start audio only from one.
      if ('sound' in t.dataset && warp) { paced = true; behind = 0; if (warp.sound) { warp.setSound(false); draw() } else { warp.setSound(true); play() } }
      if (t.dataset.detail && lab?.detail) { behind = 0; try { lab.detail.set(Number(t.dataset.detail)) } catch { /* the game said no */ } draw() }
      if ('again' in t.dataset) { if (run?.fresh && !q.has('seed')) location.search = `?${q}&seed=${run.seed}`; else location.reload() }
      if ('another' in t.dataset) { q.delete('seed'); location.search = `?${q}` }
    }, true)
  }

  async function play() {
    const mine = ++gen
    phase = 'playing'; final = null; note = ''; at = 0
    if (warp && !warp.sound && gen === 1) warp.set(paced ? Number(q.get('speed')) : speedFor(run.steps)) // the first start only: Sound keeps 1x
    draw()
    const timer = every(() => {
      if (mine !== gen) return clearInterval(timer)
      if (phase !== 'playing') return
      try { at = lab.state().step } catch { return }
      // Six ticks of the real clock (1.5 s) in, the game's own pace is known: settle the speed on it.
      if (warp && !paced && ++ticks >= 6 && at > 0) { paced = true; warp.set(speedFor(run.steps, at / (ticks * 0.25) / warp.speed)); draw() }
      // Lagging: the speed reached is under 60% of the one set, for a while (a quarter second a tick).
      if (warp && lab.detail) { const was = behind >= 3; behind = warp.speed > 1 && warp.actual() < 0.6 * warp.speed ? behind + 0.25 : 0; if (was !== behind >= 3) draw() }
      // A run the optimizer cut short (step limit, stall) does not end in the game: say so once the recording is over.
      if (at > run.steps + 5 && run.cause !== undefined && ['step-limit', 'stall'].includes(run.cause)) phase = 'past'
      const s = bar?.querySelector('[data-state]')
      if (s && phase === 'playing') s.textContent = `step ${n(Math.min(at, run.steps))} of ${n(run.steps)}`
      else draw()
    }, 250)
    try {
      const end = await lab.watch({ seed: run.seed, knobs: run.knobs ?? {}, ...(run.start == null ? {} : { start: run.start }), inputs: inputsOf(run) })
      if (mine !== gen || phase === 'past') return // started again (Sound): this one was given up
      final = end
      // A run the optimizer cut short (step limit, stall) plays on in the game: ending later is then no sign of another build.
      const cut = ['step-limit', 'stall'].includes(run.cause)
      note = !final || final.step === run.steps ? '' : cut ? `It was stopped at step ${n(run.steps)}${run.cause === 'stall' ? ', going round without scoring' : ', at the step limit'}; the game then ran on to its end.` : `The recording ended at step ${n(run.steps)}: this page is not the build it was recorded on, so the run went another way.`
      phase = 'done'
    } catch (e) { if (mine !== gen) return; phase = 'error'; note = `The game could not replay this run: ${e.message ?? e}` }
    draw()
  }
  // ?pilot=1: the player plays a game nobody has seen, as src/play.js has it play, and the moves become the run.
  async function think() {
    phase = 'thinking'; at = 0; draw()
    const asked = Number(q.get('seed'))
    const seed = Number.isInteger(asked) && asked > 0 ? asked : 1 + Math.floor(Math.random() * 2147483646)
    let x = Math.imul(seed, 2654435761) >>> 0
    const rng = () => {
      x = (x + 0x6d2b79f5) >>> 0
      let t = Math.imul(x ^ (x >>> 15), 1 | x)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
    const scoreOf = pl.score ?? ((v) => v.score), hide = pl.hide ?? [], inputs = []
    const pause = () => new Promise((ok) => (warp?.real?.setTimeout ?? setTimeout)(ok, 0))
    try {
      let s = await lab.reset({ seed, knobs: {} }), still = 0, cause = null, since = performance.now()
      while (!s.done && s.step < pl.stepLimit) {
        if (pl.stallLimit && still >= pl.stallLimit) { cause = 'stall'; break }
        const full = pl.observe(s), o = hide.length ? full.filter((_, k) => !hide.includes(k)) : full
        const chose = pl.policy(o, pl.params, rng, s, pl.legal ? pl.legal(s) : null)
        const action = pl.actions[Array.isArray(chose) ? chose[0] : chose]
        if (action === undefined) throw new Error('it chose a move the game does not have')
        inputs.push([s.step, action])
        const next = await lab.step(action)
        still = scoreOf(next) === scoreOf(s) ? still + 1 : 0
        s = next
        // Let the page breathe and say how far it is, every 40 ms of work.
        if (performance.now() - since > 40) { at = s.step; const el = bar?.querySelector('[data-state]'); if (el) el.textContent = `Playing a new game through before showing it: move ${n(at)}…`; await pause(); since = performance.now() }
      }
      run = { name: site.name ?? 'AI', fresh: true, seed, knobs: {}, inputs: { pairs: inputs }, steps: s.step, score: scoreOf(s), cause: s.done ? s.cause : cause ?? 'step-limit' }
      play()
    } catch (e) { phase = 'error'; note = `This game could not be played: ${e.message ?? e}`; draw() }
  }
  const ready = () => {
    if (pilot) { if (pl && lab && phase !== 'thinking' && phase !== 'playing' && !over()) think(); return }
    if (run && lab && phase !== 'playing' && phase !== 'done') play()
  }

  window.__watch = {
    load(d) { if (pilot) return; run = d; phase = lab ? phase : 'waiting'; draw(); ready() },
    player(d) { pl = d; phase = lab ? phase : 'waiting'; draw(); ready() },
    get state() { return { phase, at, steps: run?.steps ?? null, note, speed: warp?.speed ?? 1, sound: warp?.sound ?? false, detail: lab?.detail?.level ?? null, behind, fresh: !!run?.fresh, seed: run?.seed ?? null, score: run?.score ?? null, final: final ? { step: final.step, done: !!final.done } : null } },
  }
  const s = document.createElement('script')
  s.src = pilot ? site.player : site?.run ?? `${UP}data/${encodeURIComponent(game)}/replay-${encodeURIComponent(id)}.js`
  s.onerror = () => { phase = 'missing'; draw() }
  document.head.appendChild(s)
  mount()
  // The hook may come late (a page that loads data first): look for it for 30 s.
  const look = every(() => {
    if (window.__lab && typeof window.__lab.watch === 'function') { lab = window.__lab; clearInterval(look); ready(); return }
    if ((waited += 100) > 30000 && phase !== 'missing') { clearInterval(look); phase = 'error'; note = 'This page has no play hook, so it cannot replay a run.'; draw() }
  }, 100)
})()
