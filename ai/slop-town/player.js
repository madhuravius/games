__watch.player({
  observe: ((s) => {
    const cap = (v) => Math.max(-1, Math.min(1, v))
    const names = ['wait', 'zone-r', 'zone-c', 'zone-i', 'power', 'solar', 'water', 'school', 'police', 'fire', 'hospital', 'park', 'clear', 'tax-down', 'tax-up']
    return [
      s.step / (s.years * 10), cap(s.coins / 20000), cap(s.yearly / 5000), cap(s.residents / 15000), cap((s.jobs.c + s.jobs.i) / 10000),
      s.dem.r, s.dem.c, s.dem.i, s.tax / 20, s.mood, s.abandoned, s.unemployment, s.vacancy,
      s.power.supply ? Math.min(2, s.power.need / s.power.supply) / 2 : 1, s.power.supply ? 1 : 0, s.water.supply ? Math.min(2, s.water.need / s.water.supply) / 2 : 1, s.water.supply ? 1 : 0,
      ...['r', 'c', 'i'].map((z) => cap(s.tiles[z] / 3000)), ...['r', 'c', 'i'].map((z) => cap(s.open[z] / 100)),
      cap(s.lots.empty / 30), cap(s.lots.building / 30), cap(s.lots.built / 1500), cap(s.lots.abandoned / 30), cap(s.lots.rubble / 30),
      cap(s.homes.value / 100), cap(s.homes.pollution / 50), cap(s.homes.crime / 50), cap(s.homes.traffic),
      s.unserved.water, s.unserved.school, s.unserved.police, s.unserved.fire, s.unserved.hospital,
      ...['school', 'police', 'fire', 'hospital', 'bigpark'].map((k) => cap((s.civics[k] || 0) / 5)),
      cap(s.blocks.used / 250),
      ...names.map((n) => s.can[n]),
    ]
  }),
  policy: ((obs, p, rng, s) => {
  const names = ['wait', 'zone-r', 'zone-c', 'zone-i', 'power', 'solar', 'water', 'school', 'police', 'fire', 'hospital', 'park', 'clear', 'tax-down', 'tax-up']
  const at = (n) => names.indexOf(n), can = (n) => s.can[n] === 1
  const first = [['zone-i', s.tiles.i === 0], ['power', s.power.supply === 0], ['zone-r', s.tiles.r === 0], ['zone-c', s.tiles.c === 0]]
  for (const [n, on] of first) if (on) return can(n) ? at(n) : at('wait')
  const rich = s.coins > p.rich, afford = s.yearly > 0 || rich
  if (s.power.need > p.headroom * s.power.supply && can('power')) return at('power')
  // water: from the first few homes on, ahead of what is drawn, and whenever homes are without it
  if ((s.water.supply === 0 ? s.lots.built >= 6 : s.water.need > p.headroom * s.water.supply) && can('water')) return at('water')
  if (s.water.supply > 0 && s.unserved.water > p.unserved && s.water.supply < 2 * s.water.need + 400 && afford && can('water')) return at('water')
  const from = { school: 400, fire: 700, police: 1000, hospital: 1800 }
  for (const k of ['school', 'fire', 'police', 'hospital']) if (s.residents >= from[k] * 0.6 && s.unserved[k] > p.unserved && afford && can(k)) return at(k)
  if (s.coins < p.spare && s.yearly < p.spare && s.tax < 11 && can('tax-up')) return at('tax-up')
  if (s.yearly > p.spare && s.coins > p.spare && s.tax > 9 && can('tax-down')) return at('tax-down')
  if (s.lots.abandoned + s.lots.rubble > Math.max(p.derelict, 0.05 * s.lots.built) && can('clear')) return at('clear')
  // coins kept by, to rebuild a power station that burns down: a town that spends everything dies of one fire
  if (s.residents > 500 && s.coins < p.spare) return at('wait')
  let best = null, most = 0.05
  for (const z of ['r', 'c', 'i']) if (s.dem[z] > most && s.open[z] < Math.max(12, 0.25 * s.tiles[z])) { best = z; most = s.dem[z] }
  if (best && can('zone-' + best)) return at('zone-' + best)
  // nothing is wanted: with coins to spare, make the town somewhere more people want to live
  if (rich && s.dem.r < 0.2 && s.tax > p.lowTax && can('tax-down')) return at('tax-down')
  if (rich && s.mood < p.content && s.step % 6 === 0 && can('park')) return at('park')
  return at('wait')
}),
  legal: ((s) => ['wait', 'zone-r', 'zone-c', 'zone-i', 'power', 'solar', 'water', 'school', 'police', 'fire', 'hospital', 'park', 'clear', 'tax-down', 'tax-up'].map((n) => (s.done ? +(n === 'wait') : s.can[n]))),
  score: null,
  params: {"content":0.92,"derelict":8,"headroom":0.8,"lowTax":7,"rich":8000,"spare":3000,"unserved":0.2},
  actions: ["wait","zone-r","zone-c","zone-i","power","solar","water","school","police","fire","hospital","park","clear","tax-down","tax-up"],
  hide: [],
  stepLimit: 1200,
  stallLimit: null,
  explain: null,
  marks: null,
  screen: null,
  say: ((name) => ({ wait: 'Wait', 'zone-r': 'Zone more homes', 'zone-c': 'Zone more shops', 'zone-i': 'Zone more industry', power: 'Build a power station', solar: 'Build a solar farm', water: 'Add water', school: 'Build a school', police: 'Build a police station', fire: 'Build a fire station', hospital: 'Build a hospital', park: 'Lay out a park', clear: 'Clear derelict buildings', 'tax-down': 'Lower the tax', 'tax-up': 'Raise the tax' })[name] ?? name),
})
