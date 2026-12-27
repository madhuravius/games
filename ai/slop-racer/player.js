__watch.player({
  observe: ((s) => {
    const cap = (v) => Math.max(-1, Math.min(1, v))
    const out = [s.x / 12.6, cap(s.heading / 0.6), s.speed / 90, cap(s.side / 15), cap(s.turning / 1.5), s.steer, s.aloft ? 1 : 0, s.damage, ...s.bends.map((b) => cap(b / 5))]
    const fits = (d) => 1 - s.narrow[d < 8 ? 0 : d < 28 ? 1 : d < 60 ? 2 : d < 105 ? 3 : d < 165 ? 4 : d < 250 ? 5 : 6] / 9
    for (const lane of [-5.7, -2.1, 2.1, 5.7]) {
      let t = 6, far = 200, close = 0
      for (const o of s.others) {
        const k = fits(o.ahead)
        if (o.ahead < -6 || Math.abs(o.x - lane * k) > o.wide / 2 + 0.3 + 1.3 * k) continue
        const gap = Math.max(0, o.ahead - o.long / 2 - 3), v = s.speed - o.speed, when = v > 0.5 ? gap / v : gap < 4 ? 0 : 6
        if (when < t) { t = when; far = gap; close = v }
      }
      out.push(t / 6, Math.min(1, far / 200), cap(close / 90))
    }
    const next = s.others.filter((o) => o.ahead > -4)
    for (let i = 0; i < 3; i++) { const o = next[i]; out.push(...(o ? [1, cap((o.x - s.x) / 12), cap(o.ahead / 200), cap((o.speed - s.speed) / 90), o.wide / 4, o.long / 16] : [0, 0, 0, 0, 0, 0])) }
    out.push(cap(s.narrow[0] / 4), cap(s.narrow[2] / 4), cap(s.narrow[4] / 4), s.field ? (s.field - s.place) / (s.field - 1) : 1, ...['wisp', 'ronin', 'brawler', 'gremlin'].map((c) => (s.car === c ? 1 : 0)))
    return out
  }),
  policy: ((obs, p, rng, s) => {
  const names = ['coast', 'go', 'go left', 'go right', 'brake', 'brake left', 'brake right', 'left', 'right', 'slide left', 'slide right']
  const D = [15, 40, 80, 130, 200, 300], v = Math.max(s.speed, 1), T = p.T, near = (s.bends[0] + s.bends[1]) / 2000, all = [...s.others, ...s.beside]
  // Metres missing on each side of the road `d` ahead, and the share of their places the lanes keep there.
  const less = (d) => {
    const n = s.narrow, at = [0, ...D]
    for (let i = 1; i < n.length; i++) if (d < at[i]) return n[i - 1] + (n[i] - n[i - 1]) * Math.max(0, d - at[i - 1]) / (at[i] - at[i - 1])
    return n[n.length - 1]
  }
  const fits = (d) => 1 - less(d) / 9
  // Stopped with its nose against something: back away from it, tail towards the road, until there is room to turn.
  const back = s.speed < -0.3, room = back ? 7 : 1.6, tilt = Math.sin(s.heading)
  const blocked = all.some((o) => o.ahead > 0 && o.ahead - o.long / 2 - 2.4 < room && Math.abs(o.x - s.x) < o.wide / 2 + 1.1)
  const walled = Math.abs(s.x) + 2.4 * Math.abs(tilt) > s.edge - (back ? 2.6 : 1.3) && s.x * tilt > 0.5
  if (s.speed > -9 && s.speed < 2.5 && (blocked || walled)) {
    return names.indexOf(s.speed >= -0.5 ? 'brake' : tilt > 0.03 || (Math.abs(s.heading) <= 0.03 && s.x > 0) ? 'brake right' : 'brake left')
  }
  const free = (x) => {
    let t = 9
    for (const o of all) if (o.ahead > -6 && Math.abs(o.x - x * fits(o.ahead)) < o.wide / 2 + 0.3 + 1.3 * fits(o.ahead)) {
      const gap = o.ahead - o.long / 2 - 3, closing = v - o.speed
      if (closing > 0.5) t = Math.min(t, Math.max(0, gap) / closing)
      else if (gap < 4) t = 0
    }
    return t
  }
  const worth = (x) => Math.min(5, free(x)) - Math.abs(x * fits(0) - s.x) * 0.12
  const pick = p.lanes.reduce((a, b) => (worth(b) > worth(a) ? b : a)), clear = free(pick), lane = pick * fits(v * T)
  const ahead = s.x + (v * tilt + p.slip * s.side) * T + v * s.turning * p.w * T - near * v * v * T * T * p.bend
  const off = (lane - ahead) / (v * T), steer = Math.abs(lane - ahead) > p.slack ? (off > 0 ? 'right' : 'left') : ''
  let most = p.top
  s.bends.forEach((b, i) => { const k = Math.abs(b) / 1000; if (k > 5e-4) most = Math.min(most, Math.sqrt(p.grip / k + 2 * p.stop * Math.max(0, D[i] - v * 0.3))) })
  if (clear < 1.3) most = Math.min(most, v - 4)
  if (Math.abs(off) > 0.09) most = Math.min(most, v * 0.98)
  most = Math.max(most, 9)
  const foot = v < most - 0.5 ? 'go' : v > most + 2.5 ? 'brake' : ''
  return names.indexOf([foot, steer].filter(Boolean).join(' ') || 'coast')
}),
  legal: null,
  score: null,
  params: {"T":0.65,"bend":0.34,"grip":22,"lanes":[2.1,5.7],"slack":0.4,"slip":0.44,"stop":10,"top":90,"w":0.105},
  actions: ["coast","go","go left","go right","brake","brake left","brake right","left","right","slide left","slide right"],
  hide: [],
  stepLimit: 3100,
  stallLimit: null,
  explain: null,
  marks: null,
  screen: null,
  say: ((name) => ({ coast: 'Foot off', go: 'Full throttle', brake: 'Brake', left: 'Steer left', right: 'Steer right' })[name] ?? name.replace('go ', 'Full throttle, ').replace('brake ', 'Brake, ').replace('slide ', 'Handbrake, ')),
})
