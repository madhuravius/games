__watch.player({
  observe: ((s) => {
    const [hx, hy] = s.body[0], n = s.size
    const taken = new Set(s.body.slice(0, -1).map((c) => c[1] * n + c[0]))
    const dirs = [[0, -1], [0, 1], [-1, 0], [1, 0]]
    const out = []
    for (const [dx, dy] of dirs) {
      let free = 0, x = hx + dx, y = hy + dy
      while (x >= 0 && y >= 0 && x < n && y < n && !taken.has(y * n + x)) { free++; x += dx; y += dy }
      out.push(free === 0 ? 1 : 0, 1 / (free + 1))
    }
    const { x: bx, y: by } = s.blob
    out.push(by < hy ? 1 : 0, by > hy ? 1 : 0, bx < hx ? 1 : 0, bx > hx ? 1 : 0)
    out.push((bx - hx) / n, (by - hy) / n, (Math.abs(bx - hx) + Math.abs(by - hy)) / n)
    out.push(...['up', 'down', 'left', 'right'].map((d) => (s.heading === d ? 1 : 0)))
    out.push(s.body.length / (n * n), s.tempo / 300)
    const body = s.body.map((c) => c[1] * n + c[0]), blob = by * n + bx
    for (const [dx, dy] of dirs) {
      const x = hx + dx, y = hy + dy, c = y * n + x, eat = c === blob
      const after = eat ? [c, ...body] : [c, ...body.slice(0, -1)]
      if (x < 0 || y < 0 || x >= n || y >= n || after.slice(1, -1).includes(c) || (eat && after.at(-1) === c)) { out.push(0, 0); continue }
      const block = new Set(after.slice(0, -1)), seen = new Set([c]), todo = [c]
      while (todo.length) {
        const d = todo.pop(), cx = d % n, cy = (d - cx) / n
        for (const [ex, ey] of dirs) {
          const nx = cx + ex, ny = cy + ey, e = ny * n + nx
          if (nx >= 0 && ny >= 0 && nx < n && ny < n && !block.has(e) && !seen.has(e)) { seen.add(e); todo.push(e) }
        }
      }
      out.push((seen.size - 1) / (n * n), seen.has(after.at(-1)) ? 1 : 0)
    }
    // The planner's look-ahead, once a step: a shortest path to the blob, counting a body cell free once the tail has
    // passed it; which move starts it (one-hot), its length, and whether after eating there the head could still reach the tail.
    const len = body.length, freeAt = new Int16Array(n * n), dist = new Int16Array(n * n).fill(-1), first = new Int8Array(n * n).fill(-1), from = new Int16Array(n * n).fill(-1)
    body.forEach((c, i) => { freeAt[c] = len - i })
    dist[body[0]] = 0
    let q = [body[0]], found = false
    while (q.length && !found) {
      const next = []
      for (const c of q) {
        const cx = c % n, cy = (c - cx) / n
        for (let k = 0; k < 4 && !found; k++) {
          const nx = cx + dirs[k][0], ny = cy + dirs[k][1], e = ny * n + nx
          if (nx < 0 || ny < 0 || nx >= n || ny >= n || dist[e] >= 0 || freeAt[e] > dist[c] + 1) continue
          dist[e] = dist[c] + 1; from[e] = c; first[e] = c === body[0] ? k : first[c]; next.push(e)
          if (e === blob) found = true
        }
        if (found) break
      }
      q = next
    }
    let safe = 0
    if (found) {
      const path = [blob]
      while (from[path.at(-1)] !== body[0]) path.push(from[path.at(-1)])
      const after = [...path, ...body].slice(0, len + 1), block = new Set(after.slice(0, -1)), seen = new Set([blob]), todo = [blob]
      while (todo.length) {
        const d = todo.pop(), cx = d % n, cy = (d - cx) / n
        for (const [ex, ey] of dirs) {
          const nx = cx + ex, ny = cy + ey, e = ny * n + nx
          if (nx >= 0 && ny >= 0 && nx < n && ny < n && !block.has(e) && !seen.has(e)) { seen.add(e); todo.push(e) }
        }
      }
      safe = seen.has(after.at(-1)) ? 1 : 0
    }
    out.push(...[0, 1, 2, 3].map((k) => (found && first[blob] === k ? 1 : 0)), found ? dist[blob] / n : 0, safe)
    const [tx, ty] = s.body.at(-1)
    for (const [dx, dy] of dirs) out.push((Math.abs(hx + dx - tx) + Math.abs(hy + dy - ty)) / n)
    return out
  }),
  policy: ((obs, p, rng, s) => {
  const n = s.size, D = [[0, -1], [0, 1], [-1, 0], [1, 0]]
  const back = { up: 1, down: 0, left: 3, right: 2 }[s.heading]
  const blob = s.blob.y * n + s.blob.x
  const body = s.body.map(([x, y]) => y * n + x)
  const at = (c, k) => { const x = (c % n) + D[k][0], y = Math.floor(c / n) + D[k][1]; return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x }
  const legal = (b, k) => { const c = at(b[0], k); return c >= 0 && !(c === blob ? b : b.slice(0, -1)).includes(c) }
  const advance = (b, c) => (c === blob ? [c, ...b] : [c, ...b.slice(0, -1)])
  // Cells the head can reach from body b (the tail counts as free); whether the tail is among them.
  const flood = (b) => {
    const taken = new Set(b.slice(0, -1)), seen = new Set([b[0]]), todo = [b[0]]
    while (todo.length) { const c = todo.pop(); for (let k = 0; k < 4; k++) { const d = at(c, k); if (d >= 0 && !taken.has(d) && !seen.has(d)) { seen.add(d); todo.push(d) } } }
    return { room: seen.size - 1, tail: seen.has(b.at(-1)) }
  }
  // Shortest path from the head to a cell: body[i] frees up after len - i steps.
  const path = (b, to) => {
    const len = b.length, idx = new Map(b.map((c, i) => [c, i])), from = new Map([[b[0], -1]]), dist = new Map([[b[0], 0]])
    let q = [b[0]]
    while (q.length) {
      const next = []
      for (const c of q) for (let k = 0; k < 4; k++) {
        const d = at(c, k), t = dist.get(c) + 1
        if (d < 0 || from.has(d) || (idx.has(d) && t < len - idx.get(d))) continue
        from.set(d, c); dist.set(d, t); next.push(d)
        if (d === to) { const out = [d]; let x = c; while (x !== b[0]) { out.unshift(x); x = from.get(x) } return out }
      }
      q = next
    }
    return null
  }
  const dirTo = (c) => [0, 1, 2, 3].find((k) => at(body[0], k) === c)
  const far = (c) => Math.abs((c % n) - s.blob.x) + Math.abs(Math.floor(c / n) - s.blob.y)
  const moves = [0, 1, 2, 3].filter((k) => k !== back && legal(body, k)).map((k) => { const c = at(body[0], k), after = advance(body, c); return { k, c, after, ...flood(after) } })
  if (!moves.length) return back === 0 ? 1 : 0
  const nearest = (ms) => ms.reduce((a, m) => (far(m.c) < far(a.c) ? m : a)).k
  const roomiest = (ms) => ms.reduce((a, m) => (m.room > a.room ? m : a)).k
  if (p.mode === 'greedy') return nearest(moves)
  const roomy = moves.filter((m) => m.tail || m.room >= m.after.length)
  if (p.mode === 'cautious') return roomy.length ? nearest(roomy) : roomiest(moves)
  const route = path(body, blob)
  if (route) {
    let b = body
    for (const c of route) b = advance(b, c)
    if (flood(b).tail) return dirTo(route[0])
  }
  const safe = moves.filter((m) => m.tail)
  if (safe.length) { const tail = body.at(-1), tx = tail % n, ty = Math.floor(tail / n); return safe.reduce((a, m) => { const d = (c) => Math.abs((c % n) - tx) + Math.abs(Math.floor(c / n) - ty); return d(m.c) > d(a.c) ? m : a }).k }
  return roomiest(moves)
}),
  legal: null,
  score: ((s) => s.body.length),
  params: {"mode":"planner"},
  actions: ["up","down","left","right"],
  hide: [],
  stepLimit: 100000,
  stallLimit: 5000,
  explain: ((obs, p, s) => {
  const n = s.size, D = [[0, -1], [0, 1], [-1, 0], [1, 0]]
  const back = { up: 1, down: 0, left: 3, right: 2 }[s.heading]
  const blob = s.blob.y * n + s.blob.x
  const body = s.body.map(([x, y]) => y * n + x)
  const xy = (c) => [c % n, Math.floor(c / n)]
  const at = (c, k) => { const x = (c % n) + D[k][0], y = Math.floor(c / n) + D[k][1]; return x < 0 || y < 0 || x >= n || y >= n ? -1 : y * n + x }
  const legal = (b, k) => { const c = at(b[0], k); return c >= 0 && !(c === blob ? b : b.slice(0, -1)).includes(c) }
  const advance = (b, c) => (c === blob ? [c, ...b] : [c, ...b.slice(0, -1)])
  const flood = (b) => {
    const taken = new Set(b.slice(0, -1)), seen = new Set([b[0]]), todo = [b[0]]
    while (todo.length) { const c = todo.pop(); for (let k = 0; k < 4; k++) { const d = at(c, k); if (d >= 0 && !taken.has(d) && !seen.has(d)) { seen.add(d); todo.push(d) } } }
    return { room: seen.size - 1, tail: seen.has(b.at(-1)) }
  }
  const path = (b, to) => {
    const len = b.length, idx = new Map(b.map((c, i) => [c, i])), from = new Map([[b[0], -1]]), dist = new Map([[b[0], 0]])
    let q = [b[0]]
    while (q.length) {
      const next = []
      for (const c of q) for (let k = 0; k < 4; k++) {
        const d = at(c, k), t = dist.get(c) + 1
        if (d < 0 || from.has(d) || (idx.has(d) && t < len - idx.get(d))) continue
        from.set(d, c); dist.set(d, t); next.push(d)
        if (d === to) { const out = [d]; let x = c; while (x !== b[0]) { out.unshift(x); x = from.get(x) } return out }
      }
      q = next
    }
    return null
  }
  const dirTo = (c) => [0, 1, 2, 3].find((k) => at(body[0], k) === c)
  const far = (c) => Math.abs((c % n) - s.blob.x) + Math.abs(Math.floor(c / n) - s.blob.y)
  const ruled = []
  for (let k = 0; k < 4; k++) {
    if (k === back) continue
    const c = at(body[0], k)
    if (c >= 0 && !legal(body, k)) ruled.push({ at: xy(c), why: 'its own body' })
  }
  const moves = [0, 1, 2, 3].filter((k) => k !== back && legal(body, k)).map((k) => { const c = at(body[0], k), after = advance(body, c); return { k, c, after, ...flood(after) } })
  const said = (move, mode, why, more = {}) => ({ move, why, plan: { mode, route: [], target: null, unsafe: [], ruled, ...more } })
  if (!moves.length) return said(back === 0 ? 1 : 0, 'stuck', 'Boxed in: every move ends the run.')
  const nearest = (ms) => ms.reduce((a, m) => (far(m.c) < far(a.c) ? m : a))
  const roomiest = (ms) => ms.reduce((a, m) => (m.room > a.room ? m : a))
  const blobAt = [s.blob.x, s.blob.y]
  if (p.mode === 'greedy') { const m = nearest(moves); return said(m.k, 'greedy', 'The move that brings it nearest the blob.', { route: [xy(m.c)], target: blobAt }) }
  const trap = moves.filter((m) => !(m.tail || m.room >= m.after.length))
  for (const m of trap) ruled.push({ at: xy(m.c), why: `a pocket of ${m.room} cells` })
  const roomy = moves.filter((m) => m.tail || m.room >= m.after.length)
  if (p.mode === 'cautious') {
    if (roomy.length) { const m = nearest(roomy); return said(m.k, 'cautious', 'Nearest the blob of the moves that leave it room.', { route: [xy(m.c)], target: blobAt }) }
    const m = roomiest(moves)
    return said(m.k, 'room', `Every move walks into a pocket: it takes the roomiest (${m.room} cells).`, { route: [xy(m.c)] })
  }
  const route = path(body, blob)
  let unsafe = []
  if (route) {
    let b = body
    for (const c of route) b = advance(b, c)
    if (flood(b).tail) return said(dirTo(route[0]), 'eat', `On its way to the blob: ${route.length} ${route.length === 1 ? 'move' : 'moves'}, and its tail is still in reach after eating.`, { route: route.map(xy), target: blobAt })
    unsafe = route.map(xy)
  }
  const safe = moves.filter((m) => m.tail)
  if (safe.length) {
    const tail = body.at(-1), tx = tail % n, ty = Math.floor(tail / n)
    const d = (c) => Math.abs((c % n) - tx) + Math.abs(Math.floor(c / n) - ty)
    const m = safe.reduce((a, x) => (d(x.c) > d(a.c) ? x : a))
    return said(m.k, 'stall', route ? 'Eating now would box it in, so it waits: away from its tail, until its body opens a way.' : 'No way to the blob yet: it waits, away from its tail, until its body opens one.', { route: [xy(m.c)], target: [tx, ty], unsafe })
  }
  const m = roomiest(moves)
  return said(m.k, 'room', `No move keeps its tail in reach: it takes the one with the most room (${m.room} cells).`, { route: [xy(m.c)], unsafe })
}),
  marks: ((s, x) => {
  const D = [[0, -1], [0, 1], [-1, 0], [1, 0]], head = s.body[0], out = [], pl = x.plan ?? {}
  if (pl.unsafe?.length) out.push({ kind: 'path', at: [head, ...pl.unsafe], tone: 'no' })
  if (pl.route?.length) out.push({ kind: 'path', at: [head, ...pl.route], tone: 'plan' })
  else if (x.move != null && D[x.move]) out.push({ kind: 'arrow', at: [head, [head[0] + D[x.move][0], head[1] + D[x.move][1]]], tone: 'plan' })
  for (const a of x.alts ?? []) if (D[a.k]) out.push({ kind: 'arrow', at: [head, [head[0] + D[a.k][0], head[1] + D[a.k][1]]], tone: 'alt', weight: a.p })
  if (pl.target) out.push({ kind: 'ring', at: [pl.target], r: 0.55, tone: pl.mode === 'stall' ? 'alt' : 'plan' })
  for (const r of pl.ruled ?? []) out.push({ kind: 'cross', at: [r.at], r: 0.3, tone: 'no', label: r.why })
  return out
}),
  screen: ((x, y, s) => {
  const c = document.getElementById('c')
  if (!c) return null
  const r = c.getBoundingClientRect(), k = r.width / s.size
  return [r.left + (x + 0.5) * k, r.top + (y + 0.5) * k]
}),
  say: ((name) => ({ up: '↑ up', down: '↓ down', left: '← left', right: '→ right' })[name] ?? name),
})
