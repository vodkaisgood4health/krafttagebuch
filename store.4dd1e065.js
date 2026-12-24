// Speicher: das laufende Training liegt in einem eigenen kleinen Eintrag, damit ein Satz auch mit Jahren an Daten sofort gesichert ist.
// Mehrere Fenster: vor jedem Schreiben wird der Stand der anderen eingelesen, eigene Änderungen (mine) gehen vor.
// Speicher: sofort auf dem Gerät, danach im privaten Bereich des Claude-Kontos.
const Store = (() => {
  const KEY = "ktb1", ACT = KEY+"-a", VER = KEY+"-v"; let ver = null, mine = new Set(), whole = false; const seen = new Map(); let c = {docs:{},pending:{},uid:null}, col = null, timer = 0, locT = 0, busy = false, onChange = ()=>{}, wait = 1000;
  try { c = {...c,...JSON.parse(localStorage.getItem(KEY)||"{}")}; ver = localStorage.getItem(VER); const a = localStorage.getItem(ACT); if (a) { c.docs.active = JSON.parse(a); c.pending.active = 1; } else if (c.docs.active) localStorage.setItem(ACT,JSON.stringify(c.docs.active)); } catch { // Unlesbarer Stand: nie überschreiben, sondern beiseitelegen
    try { const a = localStorage.getItem(KEY); if (a) localStorage.setItem(KEY+"-kaputt",a); } catch {} }
  // rev steigt bei jeder Änderung außer am laufenden Training, daran hängen die gemerkten Listen
  let quiet = false; const st = {demo:null, rev:0, status:"start", get docs(){ return st.demo||c.docs; }};
  // Dasselbe Training in zwei Fenstern: Satz für Satz zusammenführen. base ist der gemeinsame Stand, eigene Änderungen gehen vor
  let base = null; try { base = localStorage.getItem(ACT); } catch {}
  const mix = (b,m,t) => { const J = JSON.stringify, pick = (x,y,z) => J(y)===J(x)?z:y; if (J(m)===J(t)||J(t)===J(b)) return m; if (J(m)===J(b)) return t; if (m.start!==t.start||b.start!==m.start) return m;
    const same = (x,y) => x.length===y.length&&x.every((e,i)=>e.id===y[i].id&&e.sets.length===y[i].sets.length), M = same(b.ex,m.ex), T = same(b.ex,t.ex);
    const flat = (x,y,z) => { const o = {}; for (const k of new Set([...Object.keys(y),...Object.keys(z)])) if (k!=="ex"&&k!=="sets") { const v = pick(x[k],y[k],z[k]); if (v!==undefined) o[k] = v; } return o; };
    if (!M||!T) { // Aufbau geändert: der neue Aufbau gilt, abgehakte Sätze des anderen Fensters wandern mit
      const own = M?t:m, oth = M?m:t; return {...flat(b,m,t),ex:own.ex.map((e,j)=>{ const x = oth.ex.filter(q=>q.id===e.id)[own.ex.slice(0,j).filter(q=>q.id===e.id).length]; if (!x) return e; const nth = (L,i) => L.slice(0,i).filter(q=>!q.warm===!L[i].warm).length; return {...e,sets:e.sets.map((s,i)=>{ const k = nth(e.sets,i), q = x.sets.filter(q=>!q.warm===!s.warm)[k]; return q?.done&&!s.done?q:s; })}; })}; }
    return {...flat(b,m,t),ex:m.ex.map((e,i)=>({...flat(b.ex[i],e,t.ex[i]),sets:e.sets.map((s,j)=>pick(b.ex[i].sets[j],s,t.ex[i].sets[j]))}))}; };
  const over = o => { try { return !!JSON.parse(localStorage.getItem(KEY)||"{}").docs?.["s-"+o.start]; } catch { return false; } };
  // Hat ein anderes Fenster inzwischen ein neueres Training begonnen, gilt dieses. Ein alter Stand darf es nie überschreiben
  const newer = () => { try { const a = localStorage.getItem(ACT), b = base&&JSON.parse(base), t = a&&JSON.parse(a); if (!t||(b?t.start===b.start||c.docs.active&&c.docs.active.start!==b.start:t.start===c.docs.active?.start)) return false; c.docs.active = t; base = a; setTimeout(()=>onChange("data")); return true; } catch { return false; } };
  const act = () => { if (newer()) return; if (c.docs.active) { try { // im anderen Fenster schon beendet: nicht wieder aufmachen
      if (base&&!localStorage.getItem(ACT)&&JSON.parse(base).start===c.docs.active.start&&over(c.docs.active)) { delete c.docs.active; base = null; setTimeout(()=>onChange("data")); return; } } catch {} try { const a = localStorage.getItem(ACT); if (a&&base&&a!==base) c.docs.active = mix(JSON.parse(base),c.docs.active,JSON.parse(a)); } catch {} } if (c.docs.active) localStorage.setItem(ACT,JSON.stringify(c.docs.active)); else localStorage.removeItem(ACT); base = c.docs.active?JSON.stringify(c.docs.active):null; };
  // Das laufende Training gehört dem Fenster, das zuletzt daran geschrieben hat
  const readAct = () => { try { const a = localStorage.getItem(ACT), o = c.docs.active?JSON.stringify(c.docs.active):null; base = a; if (a===o) return false; if (a) c.docs.active = JSON.parse(a); else delete c.docs.active; return true; } catch { return false; } };
  const merge = () => { // true, wenn ein anderes Fenster etwas geändert hat
    let v; try { v = localStorage.getItem(VER); } catch { return false; } if (whole||v===ver) return false; let d; try { d = JSON.parse(localStorage.getItem(KEY)||"{}"); } catch { return false; } if (d.uid&&c.uid&&d.uid!==c.uid) return false;
    const docs = {...d.docs}, pend = {...d.pending}; delete docs.active; delete pend.active;
    for (const id of mine) { if (c.docs[id]) docs[id] = c.docs[id]; else delete docs[id]; if (c.pending[id]) pend[id] = c.pending[id]; }
    // unveränderte Einträge behalten ihr Objekt, damit gemerkte Listen gültig bleiben
    for (const id in docs) if (!mine.has(id)&&c.docs[id]&&JSON.stringify(c.docs[id])===JSON.stringify(docs[id])) docs[id] = c.docs[id];
    if (c.docs.active) docs.active = c.docs.active; if (c.pending.active) pend.active = c.pending.active;
    c.docs = docs; c.pending = pend; ver = v; st.rev++; return true;
  };
  const local = () => { clearTimeout(locT); locT = 0; const m = merge();
    try { const {active,...docs} = c.docs; localStorage.setItem(KEY,JSON.stringify({...c,docs})); ver = Date.now()+"-"+Math.random().toString(36).slice(2,8); localStorage.setItem(VER,ver); mine.clear(); whole = false; st.localOk = true; } catch { st.localOk = false; if (!quiet) setTimeout(()=>onChange("voll")); }
    if (m) setTimeout(()=>onChange("data")); };
  addEventListener("storage",e=>{ if (e.key===ACT) { if (readAct()) onChange("data"); } else if (e.key===VER&&e.newValue) { if (merge()) onChange("data"); } });
  const soon = () => { if (!locT) locT = setTimeout(local,3000); };
  for (const [t,e] of [[window,"pagehide"],[document,"visibilitychange"]]) t.addEventListener(e,()=>{ if (locT) local(); });
  const later = ms => { clearTimeout(timer); timer = setTimeout(flush,ms); };
  st.put = (id,o) => {
    o = JSON.parse(JSON.stringify(o)); if (id!=="active") st.rev++;
    if (st.demo) { st.demo[id] = o; return; }
    c.docs[id] = o; seen.delete(id); c.pending[id] = (c.pending[id]||0)+1;
    if (id==="active") { try { act(); st.localOk = true; } catch { st.localOk = false; } later(2500); } else { mine.add(id); local(); later(900); }
  };
  // Aussehen gehört der Person, auch während Beispieldaten laufen
  st.own = () => c.docs.settings||{}; st.used = () => !!c.docs.program; st.has = id => !!c.docs[id];
  st.putOwn = o => { const d = st.demo; st.demo = null; st.put("settings",{type:"settings",...c.docs.settings,...o}); st.demo = d; };
  // Viele Einträge auf einmal, etwa beim Import oder Löschen (null heißt löschen)
  st.many = m => { st.rev++; let bad = false;
    for (const [id,o] of Object.entries(m)) { if (st.demo) { if (o) st.demo[id] = o; else delete st.demo[id]; continue; } seen.delete(id); if (o) c.docs[id] = JSON.parse(JSON.stringify(o)); else delete c.docs[id]; c.pending[id] = (c.pending[id]||0)+1; if (id==="active") try { act(); } catch { bad = true; } else mine.add(id); }
    if (!st.demo) { local(); if (bad) st.localOk = false; later(300); }
  };
  // Ganz oder gar nicht: Passt es nicht in den Speicher, gilt wieder der alte Stand
  st.safe = m => { if (st.demo) { st.many(m); return true; } const old = Object.fromEntries(Object.keys(m).map(k=>[k,c.docs[k]||null])); quiet = true; try { st.many(m); if (st.localOk) return true; st.many(old); return false; } finally { quiet = false; } };
  st.del = id => { st.rev++; if (st.demo) { delete st.demo[id]; return; } delete c.docs[id]; c.pending[id] = (c.pending[id]||0)+1; if (id==="active") act(); else { mine.add(id); local(); } later(300); };
  async function flush() {
    if (!col || busy) return; busy = true;
    try {
      for (const id of Object.keys(c.pending)) {
        if (id==="active") readAct();
        const v = c.pending[id], o = c.docs[id];
        if (o) await col.doc(id).set(o); else await col.doc(id).delete();
        if (c.pending[id]===v) { delete c.pending[id]; if (id!=="active") mine.add(id); }
      }
      wait = 1000; st.status = "sync";
    } catch (e) { st.status = e?.code==="quota_exceeded" ? "full" : "offline"; wait = Math.min(wait*2,60000); }
    busy = false; soon(); onChange("status");
    if (Object.keys(c.pending).length) later(wait);
  }
  st.start = async cb => {
    onChange = cb;
    if (!self.claude?.use) { st.status = "local"; return cb("status"); }
    const slow = setTimeout(()=>{ if (st.status==="start") { st.status = "offline"; cb("status"); } },10000);
    try {
      const [db,user] = await Promise.all([claude.use("db"),claude.use("user")]), uid = await user?.id();
      if (!db || !uid) { clearTimeout(slow); st.status = "local"; return cb("status"); }
      if (c.uid && c.uid!==uid) { c = {docs:{},pending:{},uid}; whole = true; act(); }
      c.uid = uid; local(); col = db.collection("data/users/"+uid);
      col.onSnapshot(q => {
        if (q.metadata.fromCache) return; clearTimeout(slow);
        // Nur wirklich geänderte Einträge neu aufbauen, der Rest bleibt, wie er ist
        const next = {}; let same = true;
        q.docs.forEach(d=>{ if (d.id in c.pending) return; const j = JSON.stringify(d.data()), o = c.docs[d.id]; if (o&&(seen.get(d.id)===j||JSON.stringify(o)===j)) next[d.id] = o; else { next[d.id] = JSON.parse(j); same = false; } seen.set(d.id,j); });
        for (const id in c.pending) if (c.docs[id]) next[id] = c.docs[id];
        if (Object.keys(next).length!==Object.keys(c.docs).length) same = false;
        st.status = "sync"; if (!same) { for (const id of new Set([...Object.keys(next),...Object.keys(c.docs)])) if (id!=="active"&&next[id]!==c.docs[id]) mine.add(id); c.docs = next; act(); st.rev++; local(); } cb(same||st.demo?"status":"data");
        if (Object.keys(c.pending).length) later(200);
      }, () => { clearTimeout(slow); st.status = "local"; cb("status"); });
    } catch { clearTimeout(slow); st.status = "local"; cb("status"); }
  };
  addEventListener("online",()=>later(100));
  st.pendingCount = () => Object.keys(c.pending).length;
  return st;
})();
