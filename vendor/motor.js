/* Trabajador de Stockfish: lee el WebAssembly local, revisa su huella y arranca el motor (Stockfish.js 19, GPL v3) */
self.addEventListener('message', async function f(e) {
  if (!e.data || !e.data.arrancar) return; e.stopImmediatePropagation(); self.removeEventListener('message', f);
  const { motor, wasm, sha } = e.data;
  try {
    const r = await fetch(wasm[0]); if (!r.ok) throw new Error('no se pudo leer el motor');
    const b = new Uint8Array(await r.arrayBuffer());
    if (self.crypto && crypto.subtle) { const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join(''); if (h !== sha) throw new Error('el archivo del motor está dañado'); }
    self.fetch = async () => new Response(b, { headers: { 'Content-Type': 'application/wasm' } });
    importScripts(motor[0]); postMessage({ cargado: true });
  } catch (x) { postMessage({ error: String(x && x.message || x) }); }
});
