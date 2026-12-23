// Starts the game (index.html) or the catalog (catalog/index.html): <script src="./boot.js" data-entry="main.js">.
// A plain script, not a module, because it has to say where modules come from before the first one loads.
//
// From the source tree there is nothing to wait for: every module is fetched by its own address under src/.
// A built copy (tools/build.mjs adds data-packs to the tag) ships its code and data as a few packs instead. They are
// fetched once with real progress on the opening screen, kept in the browser's cache storage, and each module is cut
// out of its pack and handed to the browser by name through an import map. A pack is named by its contents, so only
// a changed one is ever fetched again.
(() => {
  // In a painter (a worker the game starts: see src/painters.js) there is no page. The page says where the code is:
  // from the source tree, src/paint.js by its address; from a built copy, the modules of the packs it has fetched
  // (code: their texts by name). A worker has no import map, so each module is handed to it with the names of the
  // ones it imports ('slop/<file>.js') swapped for their own addresses, those made first.
  if (typeof document === 'undefined') {
    addEventListener('message', async function start({ data }) {
      if (!data?.painter) return;
      removeEventListener('message', start);
      const { root, code, art } = data.painter, made = {};
      globalThis.__slopArt = art; // which picture store to use, if any (see src/artcache.js)
      const make = async (name, path = []) => {
        if (made[name]) return made[name];
        if (path.includes(name) || !code[name]) throw new Error(`can't load ${name}${path.length ? ` (from ${path.join(' > ')})` : ''}`);
        let text = await code[name].text();
        const deps = [...new Set([...text.matchAll(/(['"])slop\/([\w.-]+\.js)\1/g)].map((m) => m[2]))];
        for (const d of deps) { const url = await make(d, [...path, name]); text = text.replace(new RegExp(`(['"])slop/${d.replace(/\./g, '\\.')}\\1`, 'g'), `'${url}'`); }
        return (made[name] = URL.createObjectURL(new Blob([text], { type: 'text/javascript' })));
      };
      try { await import(code ? await make('paint.js') : `${root}src/paint.js`); postMessage({ painter: 'ready' }); }
      catch (err) { postMessage({ painter: 'failed', error: String(err?.stack ?? err) }); }
    });
    return;
  }
  const me = document.currentScript, root = new URL('.', me.src).href, entry = me.dataset.entry, index = me.dataset.packs;
  const without = (me.dataset.without ?? '').split(' ').filter(Boolean); // packs this page has no use for (the catalog draws without Phaser)
  const STORE = 'slop-town:packs', TYPES = { js: 'text/javascript', json: 'application/json' };
  const map = (imports) => { const s = document.createElement('script'); s.type = 'importmap'; s.textContent = JSON.stringify({ imports }); document.head.append(s); };
  const bar = (share) => { // the first 40%: the game fills in the rest as it draws (PACKS in main.js)
    const i = document.querySelector('#load i');
    if (i) i.style.transform = `translateX(${(share * 0.4 - 1) * 100}%)`;
  };
  const fail = (err) => {
    console.error(err);
    const text = "Couldn't load the game. Check the connection, then reload the page.";
    const p = document.querySelector('#card p'), b = document.getElementById('play');
    if (p) { p.textContent = text; if (b) b.textContent = 'Not loaded'; } else document.body.insertAdjacentHTML('afterbegin', `<p style="margin:40px;font:16px system-ui,sans-serif;color:#f4f1ff">${text}</p>`);
  };

  if (!index) { map({ phaser: `${root}vendor/phaser/phaser.esm.min.js` }); import(`${root}src/${entry}`).catch(fail); return; }

  // the whole of one pack, counting the bytes as they arrive
  async function fetchPack(url, arrived) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status} for ${url}`);
    if (!res.body) { const blob = await res.blob(); arrived(blob.size); return blob; }
    const parts = [];
    for (const reader = res.body.getReader(); ;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); arrived(value.byteLength); }
    return new Blob(parts);
  }

  (async () => {
    const res = await fetch(root + index, { cache: 'no-cache' }); // small, and it names the packs: always ask whether it changed
    if (!res.ok) throw new Error(`${res.status} for ${index}`);
    const { packs, files, art } = await res.json();
    const skip = packs.map((p) => without.some((w) => p.file.startsWith(`packs/${w}-`)));
    const all = packs.reduce((n, p, i) => n + (skip[i] ? 0 : p.size), 0);
    // private windows and plain http have no cache storage: the packs are then fetched afresh (or from the http cache) each visit
    const store = 'caches' in globalThis ? await caches.open(STORE).catch(() => undefined) : undefined;
    let have = 0;
    const blobs = await Promise.all(packs.map(async ({ file, size }, i) => {
      if (skip[i]) return undefined;
      const url = root + file, kept = await store?.match(url).catch(() => undefined);
      if (kept) { have += size; bar(have / all); return kept.blob(); }
      let got = 0;
      const blob = await fetchPack(url, (n) => { got += n; have += n; bar(Math.min(1, have / all)); });
      have += size - got; // a server that packed it smaller on the way counted fewer bytes
      if (blob.size !== size) throw new Error(`${file} is ${blob.size} bytes, not ${size}`);
      await store?.put(url, new Response(blob, { headers: { 'content-type': 'application/octet-stream' } })).catch(() => {}); // no room: fetched again next time
      return blob;
    }));
    // packs from an earlier version of the game, at this address
    const wanted = new Set(packs.map((p) => root + p.file));
    for (const req of await store?.keys().catch(() => []) ?? []) if (req.url.startsWith(`${root}packs/`) && !wanted.has(req.url)) store.delete(req);

    const imports = {}, data = {}, code = {};
    for (const [path, [pack, at, size]] of Object.entries(files)) {
      if (!blobs[pack]) continue;
      const piece = blobs[pack].slice(at, at + size, TYPES[path.slice(path.lastIndexOf('.') + 1)] ?? '');
      // Data is handed over as text, not as an address to fetch: a site that only lets a page fetch from its own
      // origin (Content-Security-Policy: connect-src 'self') refuses a fetch of a blob: address.
      if (!path.endsWith('.js')) { data[path] = await piece.text(); continue; }
      if (path !== 'phaser.js') code[path] = piece; // for the painters (see the top of this file)
      const url = URL.createObjectURL(piece);
      if (path === 'phaser.js') imports.phaser = url; else imports[`slop/${path}`] = url;
    }
    globalThis.__slopPack = { text: data, code, art }; // data files by name, for src/data.js; the modules, for the painters; the drawing code's hash, for their picture store
    map(imports);
    await import(`slop/${entry}`);
  })().catch(fail);
})();
