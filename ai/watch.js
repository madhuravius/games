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
// Another site than the report (the games' own, src/publish/bake.js) says where things are in window.__watchSite, set by a
// script before this one: { back: { href, label }, play: { href, label } (the game itself, to play: always offered,
// and larger once the run is over), run (the script that loads the recording), player (the script that loads a
// player, for ?pilot=1), name, scoreName }.
// With ?pilot=1 and a player there is no recording: the player plays a game nobody has seen (a seed drawn here, or
// ?seed=N) through the hook's reset and step, exactly as the optimizer has it play (src/play/play.js), and the moves it
// made are then handed to the hook's watch like any recording. The player is real script, not text: the lab's
// content policy allows no eval. __watch.player({ observe, policy, params, actions, legal, score, hide, stepLimit, stallLimit,
// explain, marks, screen, say }).
// What the AI is thinking (🧠 on the strip, key T; on at first), like a self-driving car's debug view: a panel beside
// the strip and marks drawn over the board, every real frame. A replay loads the player too, when the site has one.
//   now: the move the player makes in the state on the page, and for a player that scores its moves, its chance and the
//     next best two (its explain(), src/publish/explain.js); why: the player's own line for it, or how sure a network is;
//   next: the moves the recording has it make next (what it did, not a guess); log: the last times its plan changed.
//   On the board: its marks() in the game's coordinates (a route, where it is heading, what it ruled out, the threat it
//   is answering), put on the page by the hook's screen(a, b), or the player's for a build whose hook has none.
// A run with no player to ask shows next, and the moves just made.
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
    // A game may ask to be watched at its own pace (lab.speed): a town flashing by in a minute cannot be followed.
    if (SPEEDS.includes(lab?.speed)) return lab.speed
    const want = Math.max(1, steps / 60 / perSecond)
    return SPEEDS.filter((k) => k <= CALM).reduce((a, b) => (Math.abs(Math.log(b / want)) < Math.abs(Math.log(a / want)) ? b : a))
  }
  const back = () => site?.back?.href ?? `${UP}index.html#/replays?game=${encodeURIComponent(game)}`
  const over = () => phase === 'done' || phase === 'past'
  // The game itself, to play: small while a run is on, the main thing once it is over.
  const cta = () => (site?.play ? `<a data-play href="${esc(site.play.href)}" style="text-decoration:none;font-weight:600;white-space:nowrap;border-radius:5px;${over() ? 'background:#7fe0b8;color:#000;padding:7px 12px;font-size:15px' : 'color:#7fe0b8;border:1px solid #7fe0b8;padding:3px 8px'}">${esc(site.play.label ?? 'Play it yourself')}</a>` : '')

  // A phone: a bar across the bottom, and the thinking panel across the top. A wide window: small boxes in the bottom
  // left corner, off the middle of the game. Told when drawn, not once: this script runs before the page's viewport
  // tag is read, when a phone still says it is 980 pixels wide.
  let laid = null
  function layout() {
    const wide = (globalThis.innerWidth ?? 0) >= 700
    if (wide === laid) return
    laid = wide
    bar.style.cssText = `position:fixed;left:${wide ? '10px' : '0'};${wide ? 'max-width:270px;border-radius:10px;bottom:10px' : 'right:0;bottom:0;justify-content:center'};z-index:2147483647;display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;font:13px/1.35 system-ui,sans-serif;background:rgba(16,16,22,.88);color:#eee;padding:9px 12px calc(9px + env(safe-area-inset-bottom));user-select:none;-webkit-user-select:none`
    if (panel) panel.style.cssText = `position:fixed;${wide ? 'left:10px;bottom:120px;width:270px;border-radius:10px' : 'left:0;right:0;top:0'};z-index:2147483647;pointer-events:none;display:none;font:13px/1.4 system-ui,sans-serif;background:rgba(16,16,22,.82);color:#eee;padding:${wide ? '8px 12px' : 'calc(8px + env(safe-area-inset-top)) 12px 8px'};user-select:none;-webkit-user-select:none`
  }
  function draw() {
    if (!bar) return
    layout()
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
    const brain = run ? btn(mind.on, 'data-mind', '🧠', mind.on ? 'Hide what the AI is thinking (key T)' : 'Show what the AI is thinking (key T)') : ''
    bar.innerHTML = `<a href="${esc(back())}" style="color:#ffd166;text-decoration:none;font-weight:600;white-space:nowrap">${esc(site?.back?.label ?? '← Replays')}</a>${who}${speeds}${sound}${detail}${brain}<span data-state>${state}</span>${over() ? `${again('data-again', 'Watch again')}${run?.fresh ? again('data-another', 'Another new game') : ''}` : ''}${cta()}`
  }
  function mount() {
    bar = document.createElement('div')
    bar.id = 'optimizer-watch'
    // Beside the body, not in it: a game may hide everything in its body but its canvas while the hook runs (Gaul Command does).
    document.documentElement.appendChild(bar)
    // The thinking panel and the board marks: neither takes a click, so the game under them is as it was.
    panel = document.createElement('div')
    panel.id = 'optimizer-mind'
    sky = document.createElement('canvas')
    sky.id = 'optimizer-marks'
    sky.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:2147483646;pointer-events:none'
    document.documentElement.appendChild(sky)
    document.documentElement.appendChild(panel)
    draw()
  }
  // The strip's own clicks: handled here, in the capture phase and before the game's listeners (this script is first).
  for (const ev of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchend', 'dblclick', 'keydown']) {
    window.addEventListener(ev, (e) => {
      if (ev === 'keydown') {
        if (e.key.length === 1 && '123456'.includes(e.key)) { paced = true; setTimeout(draw, 0) } // warp.js took the key: show the new speed
        if ((e.key === 't' || e.key === 'T') && run && !e.ctrlKey && !e.metaKey && !e.altKey) { e.stopImmediatePropagation(); e.preventDefault?.(); think_(!mind.on) }
        return
      }
      if (!bar || !bar.contains(e.target)) return
      e.stopImmediatePropagation()
      if (ev !== 'click') return
      const t = e.target.closest('button') ?? e.target
      if (t.dataset.k && warp) { paced = true; behind = 0; warp.set(Number(t.dataset.k)); draw() }
      // Sound on starts the run again in this click: a browser lets a page start audio only from one.
      if ('sound' in t.dataset && warp) { paced = true; behind = 0; if (warp.sound) { warp.setSound(false); draw() } else { warp.setSound(true); play() } }
      if (t.dataset.detail && lab?.detail) { behind = 0; try { lab.detail.set(Number(t.dataset.detail)) } catch { /* the game said no */ } draw() }
      if ('mind' in t.dataset) think_(!mind.on)
      if ('again' in t.dataset) { if (run?.fresh && !q.has('seed')) location.search = `?${q}&seed=${run.seed}`; else location.reload() }
      if ('another' in t.dataset) { q.delete('seed'); location.search = `?${q}` }
    }, true)
  }

  async function play() {
    const mine = ++gen
    phase = 'playing'; final = null; note = ''; at = 0
    seq = inputsOf(run); mind.at = -1; mind.key = null; mind.log = []; mind.agree = [0, 0]; watchMind()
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
  // ?pilot=1: the player plays a game nobody has seen, as src/play/play.js has it play, and the moves become the run.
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

  // ---- What the AI is thinking (see the top of this file) ----
  const mind = { on: true, at: -1, move: null, sure: null, alts: [], why: '', key: null, log: [], next: [], made: [], marks: [], placed: false, thought: null, recorded: null, agree: [0, 0], error: null }
  const TONE = { plan: '#7fe0b8', alt: '#ffd166', no: '#ff5d6c', threat: '#ff9f43' }
  let seq = [], panel = null, sky = null, looking = false, wrote = 0
  const nameOf = (k) => pl?.actions?.[k] ?? run?.actions?.[k] ?? String(k)
  const say = (name) => { try { return (pl?.say && pl.say(String(name))) || String(name) } catch { return String(name) } }
  // The recording as runs of one move ({ a, n, step }), at most `max` of them.
  const runsOf = (pairs, max) => { const out = []; for (const [step, a] of pairs) { const last = out.at(-1); if (last && last.a === a) last.n++; else { if (out.length >= max) break; out.push({ a, n: 1, step }) } } return out }
  const firstFrom = (step) => { let lo = 0, hi = seq.length; while (lo < hi) { const m = (lo + hi) >> 1; if (seq[m][0] < step) lo = m + 1; else hi = m } return lo }
  const think_ = (on) => { mind.on = on; mind.at = -1; draw(); write(true); paint(null) }
  // Once a real frame while a run is on: what the player makes of the state on the page, if the step moved on.
  function sense() {
    if (!mind.on || !lab || phase !== 'playing' || !run) { paint(null); return }
    let s
    try { s = lab.state() } catch { return }
    if (!s) return
    if (s.step !== mind.at) {
      mind.at = s.step
      const i = firstFrom(s.step)
      mind.next = runsOf(seq.slice(i, i + 600), 4)
      mind.made = runsOf(seq.slice(Math.max(0, i - 300), i).reverse(), 3)
      mind.recorded = seq[i] && seq[i][0] === s.step ? seq[i][1] : null
      if (pl?.explain) explain(s)
      write()
    }
    paint(s)
  }
  function explain(s) {
    try {
      const full = pl.observe(s), hide = pl.hide ?? [], o = hide.length ? full.filter((_, k) => !hide.includes(k)) : full
      const legal = pl.legal ? pl.legal(s) : null, ok = (k) => !legal || legal[k]
      const e = pl.explain(o, pl.params, s, legal) ?? {}
      let ranked = []
      if (Array.isArray(e.scores)) {
        let top = -Infinity
        e.scores.forEach((v, k) => { if (ok(k) && v > top) top = v })
        const ex = e.scores.map((v, k) => (ok(k) ? Math.exp(v - top) : 0)), sum = ex.reduce((a, b) => a + b, 0) || 1
        ranked = ex.map((v, k) => ({ k, name: nameOf(k), p: v / sum })).filter((x) => x.p > 0.005).sort((a, b) => b.p - a.p)
      }
      const move = e.move ?? ranked[0]?.k ?? null
      mind.move = move
      mind.sure = ranked.find((x) => x.k === move)?.p ?? null
      mind.alts = ranked.filter((x) => x.k !== move).slice(0, 2)
      const other = mind.alts[0] ? say(mind.alts[0].name) : ''
      mind.why = e.why ?? (mind.sure == null ? '' : mind.sure >= 0.8 || !other ? 'Sure of it.' : mind.sure >= 0.5 ? `Leaning to it over ${other}.` : `Torn: ${other} is nearly as likely.`)
      // made: the moves just made, newest first, as runs: so a mark can say where it sent something a while ago.
      mind.thought = { ...e, move, name: move == null ? null : nameOf(move), alts: mind.alts, made: mind.made.map((r) => ({ name: r.a, n: r.n, step: r.step })) }
      if (mind.recorded !== null && move !== null) { mind.agree[1]++; if (nameOf(move) === mind.recorded) mind.agree[0]++ }
      // The log: a line when the plan changes (its kind, for a player that says; else the move it wants).
      const key = e.plan?.mode ?? (move == null ? null : nameOf(move))
      if (key !== mind.key) { mind.key = key; mind.log.unshift({ step: s.step, text: e.why ?? say(nameOf(move)) }); if (mind.log.length > 4) mind.log.length = 4 }
      mind.marks = pl.marks ? pl.marks(s, mind.thought) ?? [] : []
      mind.error = null
    } catch (err) { mind.error = String(err?.message ?? err); mind.marks = [] }
  }
  // The panel, at most five times a second (it is text: nobody reads faster).
  function write(now = false) {
    if (!panel) return
    const t = performance.now()
    if (!now && t - wrote < 200) return
    wrote = t
    const show = mind.on && !!run && phase === 'playing'
    if (bar) layout()
    panel.style.display = show ? 'block' : 'none'
    if (!show) return
    const wide = (globalThis.innerWidth ?? 0) >= 700
    if (wide && bar?.getBoundingClientRect) panel.style.bottom = `${Math.round(bar.getBoundingClientRect().height + 18)}px`
    const pct = (p) => `${Math.round(p * 100)}%`
    const meter = (a) => `<div style="display:flex;gap:6px;align-items:center;opacity:.85"><span style="flex:0 0 54px;height:5px;background:#3a3a46;border-radius:3px;overflow:hidden"><span style="display:block;height:100%;width:${pct(a.p)};background:${TONE.alt}"></span></span><span>${pct(a.p)} ${esc(say(a.name))}</span></div>`
    const run1 = (r) => `${esc(say(r.a))}${r.n > 1 ? ` ×${n(r.n)}` : ''}`
    const head = `<div style="font-size:11px;letter-spacing:.06em;text-transform:uppercase;opacity:.6">🧠 What it's thinking${mind.agree[1] >= 20 && mind.agree[0] < mind.agree[1] * 0.9 ? ' · <span style="color:#ff5d6c;text-transform:none">it differs from the recording here: another build?</span>' : ''}</div>`
    const now1 = mind.move != null ? `<div style="font-weight:600;color:${TONE.plan}">${esc(say(nameOf(mind.move)))}${mind.sure != null ? ` <span style="font-weight:400;opacity:.8">${pct(mind.sure)}</span>` : ''}</div>` : ''
    const alts = wide ? mind.alts.map(meter).join('') : ''
    const why = mind.why ? `<div style="opacity:.9">${esc(mind.why)}</div>` : ''
    const next = mind.next.length ? `<div><span style="opacity:.6">next</span> ${mind.next.slice(0, wide ? 4 : 2).map(run1).join(' · ')}</div>` : ''
    const made = !pl?.explain && mind.made.length ? `<div><span style="opacity:.6">just did</span> ${mind.made.map(run1).join(' · ')}</div>` : ''
    const log = wide && mind.log.length > 1 ? `<div style="opacity:.7;font-size:12px;border-top:1px solid #3a3a46;margin-top:4px;padding-top:4px">${mind.log.slice(1).map((l) => `<div>step ${n(l.step)}: ${esc(l.text)}</div>`).join('')}</div>` : ''
    const err = mind.error ? `<div style="color:#ff5d6c">It could not be asked: ${esc(mind.error)}</div>`
      : mind.marks.length && !mind.placed && lab?.detail ? `<div style="opacity:.7;font-size:12px">This build of the game cannot say where things are on its picture: pick detail <b>${esc(lab.detail.levels?.at(-1) ?? 'plain')}</b> to see the plan drawn.</div>` : ''
    panel.innerHTML = head + now1 + alts + why + next + made + log + err
  }
  // The marks, over the board, every real frame (the game moves under them).
  function paint(s) {
    const c = sky?.getContext?.('2d')
    if (!c) return
    const d = Math.min(globalThis.devicePixelRatio || 1, 2), W = globalThis.innerWidth ?? 0, H = globalThis.innerHeight ?? 0
    if (sky.width !== Math.round(W * d) || sky.height !== Math.round(H * d)) { sky.width = Math.round(W * d); sky.height = Math.round(H * d) }
    c.setTransform(d, 0, 0, d, 0, 0)
    c.clearRect(0, 0, W, H)
    if (!s || !mind.on || phase !== 'playing' || !mind.marks.length) return
    let placed = 0
    const where = typeof lab?.screen === 'function' ? (a, b) => lab.screen(a, b) : pl?.screen ? (a, b) => pl.screen(a, b, s) : null
    if (!where) { mind.placed = false; return }
    const P = (p) => { try { const q = p && where(p[0], p[1]); return q && Number.isFinite(q[0]) && Number.isFinite(q[1]) ? q : null } catch { return null } }
    // How many pixels one unit of the game's is, near the first mark: for rings and crosses.
    const p0 = mind.marks[0]?.at?.[0], a0 = p0 && P(p0), a1 = p0 && P([p0[0] + 1, p0[1]]), a2 = p0 && P([p0[0], p0[1] + 1])
    const unit = a0 && a1 && a2 ? Math.max(4, Math.min(80, Math.max(Math.hypot(a1[0] - a0[0], a1[1] - a0[1]), Math.hypot(a2[0] - a0[0], a2[1] - a0[1])))) : 20
    c.lineCap = 'round'; c.lineJoin = 'round'; c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = 4
    for (const m of mind.marks) {
      const pts = (m.at ?? []).map(P).filter(Boolean)
      if (!pts.length) continue
      placed++
      const col = TONE[m.tone] ?? TONE.plan, faint = m.tone === 'alt'
      c.globalAlpha = faint ? 0.3 + 0.6 * Math.min(1, m.weight ?? 0.5) : 0.95
      c.strokeStyle = col; c.fillStyle = col
      c.lineWidth = m.tone === 'plan' ? 3.5 : 2.5
      c.setLineDash(m.tone === 'no' || m.tone === 'threat' ? [7, 6] : [])
      if (m.kind === 'path' || m.kind === 'arrow') {
        c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke()
        if (m.kind === 'path' && m.tone === 'plan') for (const [x, y] of pts.slice(1)) { c.beginPath(); c.arc(x, y, 2.5, 0, 7); c.fill() }
        const [x1, y1] = pts.at(-1), [x0, y0] = pts.length > 1 ? pts.at(-2) : pts[0], ang = Math.atan2(y1 - y0, x1 - x0), h = Math.max(7, unit * 0.35)
        if (pts.length > 1 && (m.kind === 'arrow' || m.tone === 'plan')) { c.setLineDash([]); c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - h * Math.cos(ang - 0.45), y1 - h * Math.sin(ang - 0.45)); c.lineTo(x1 - h * Math.cos(ang + 0.45), y1 - h * Math.sin(ang + 0.45)); c.closePath(); c.fill() }
      } else if (m.kind === 'ring') {
        const [x, y] = pts[0]
        c.beginPath(); c.arc(x, y, Math.max(8, (m.r ?? 0.5) * unit), 0, 7); c.stroke()
      } else if (m.kind === 'cross') {
        const [x, y] = pts[0], r = Math.max(5, (m.r ?? 0.3) * unit)
        c.setLineDash([]); c.beginPath(); c.moveTo(x - r, y - r); c.lineTo(x + r, y + r); c.moveTo(x + r, y - r); c.lineTo(x - r, y + r); c.stroke()
      }
      if (m.label && m.kind !== 'cross') { const [x, y] = pts[0]; c.setLineDash([]); c.globalAlpha = 0.95; c.font = '12px system-ui,sans-serif'; c.fillText(String(m.label), x + 10, y - 10) }
    }
    c.setLineDash([]); c.globalAlpha = 1; c.shadowBlur = 0
    mind.placed = placed > 0
  }
  // Every real frame (the page's own clock is the warped one); without one to ask for, ten times a second.
  function watchMind() {
    if (looking) return
    looking = true
    const frame = warp?.real?.requestAnimationFrame
    if (frame) { const loop = () => { sense(); frame(loop) }; frame(loop) } else every(sense, 100)
  }

  window.__watch = {
    load(d) { if (pilot) return; run = d; phase = lab ? phase : 'waiting'; draw(); ready() },
    // A replay loads the player too, only to ask it what it is thinking; with ?pilot=1 it plays.
    player(d) { pl = d; if (!pilot) { mind.at = -1; return } phase = lab ? phase : 'waiting'; draw(); ready() },
    get thinking() { return { on: mind.on, step: mind.at, move: mind.move == null ? null : nameOf(mind.move), sure: mind.sure, alts: mind.alts.map((a) => ({ name: a.name, p: a.p })), why: mind.why, next: mind.next.map((r) => ({ move: r.a, times: r.n })), log: mind.log.slice(), marks: mind.marks.length, recorded: mind.recorded, agree: mind.agree.slice(), error: mind.error } },
    get state() { return { phase, at, steps: run?.steps ?? null, note, speed: warp?.speed ?? 1, sound: warp?.sound ?? false, detail: lab?.detail?.level ?? null, behind, fresh: !!run?.fresh, seed: run?.seed ?? null, score: run?.score ?? null, final: final ? { step: final.step, done: !!final.done } : null } },
  }
  const s = document.createElement('script')
  s.src = pilot ? site.player : site?.run ?? `${UP}data/${encodeURIComponent(game)}/replay-${encodeURIComponent(id)}.js`
  s.onerror = () => { phase = 'missing'; draw() }
  document.head.appendChild(s)
  // A replay asks the player what it is thinking, when the site has one: the same player the recording is of.
  if (!pilot && site?.player) { const p = document.createElement('script'); p.src = site.player; document.head.appendChild(p) }
  mount()
  // The hook may come late (a page that loads data first): look for it for 30 s.
  const look = every(() => {
    if (window.__lab && typeof window.__lab.watch === 'function') { lab = window.__lab; clearInterval(look); ready(); return }
    if ((waited += 100) > 30000 && phase !== 'missing') { clearInterval(look); phase = 'error'; note = 'This page has no play hook, so it cannot replay a run.'; draw() }
  }, 100)
})()
