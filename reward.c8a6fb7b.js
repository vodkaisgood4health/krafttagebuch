// Belohnungen, Ligen und Teams: reine Rechenlogik, alles aus vorhandenen Trainings und Notizen abgeleitet.
if (typeof require !== "undefined" && typeof diffDays === "undefined") Object.assign(globalThis, require("./data.js"), require("./logic.js"));
const mondayOf = d => addDays(d,-((new Date(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8),12).getDay()+6)%7));
const inWeek = (L,mon) => L.filter(x=>x.date>=mon&&x.date<=addDays(mon,6));
const trainedDays = (sessions,mon) => new Set(inWeek(sessions,mon).filter(s=>s.ex.some(e=>work(e).length)).map(s=>s.date)).size;
const hasNote = d => !!(d.sleep||d.energy||d.note||d.tags?.length);
const de1 = v => String(Math.round(v*10)/10).replace(".",",");

/* ---------- Woche ---------- */
// Höchstens 100 Punkte. Mehr Trainings als das eigene Ziel zählen absichtlich nicht.
function weekScore({sessions,days,goal,task}, mon) {
  const ss = inWeek(sessions,mon), n = trainedDays(sessions,mon), notes = Math.min(2,inWeek(days,mon).filter(hasNote).length), sets = ss.flatMap(s=>s.ex.flatMap(e=>work(e).map(x=>isCa(e.id)?x.ef:x.rir))), rir = sets.length>0&&sets.filter(v=>v!=null).length>=sets.length/2;
  const parts = {train:Math.round(60*Math.min(n,goal)/goal),notes:notes*10,rir:rir?10:0,task:task?.done?10:0};
  return {n,goal,notes,parts,total:Object.values(parts).reduce((a,b)=>a+b,0)};
}
// Eine freiwillige Aufgabe pro Woche. Sie hängt nur vom Stand am Montag ab und wechselt deshalb nicht mittendrin.
function weekTask({sessions,days,trials,exMap,skip=0}, mon) {
  const before = sessions.filter(s=>s.date<mon), db = days.filter(d=>d.date<mon), ss = inWeek(sessions,mon), ds = inWeek(days,mon), L = [];
  const t = trials.find(t=>t.start<mon&&(!t.end||t.end>=mon)&&exMap[t.ex]);
  if (t) { const id = t.change?.op==="swap"?t.change.to:t.ex; L.push({k:"trial",t:`Eine Einheit ${exMap[id]?.name||exMap[t.ex].name} für deinen Versuch`,why:"Nach vier Einheiten weißt du, ob die Änderung hilft.",done:ss.some(s=>s.ex.some(e=>e.id===id&&work(e).length))}); }
  if (before.length&&weekVerdict(before,db,exMap,addDays(mon,-1)).k==="tired") L.push({k:"light",t:"Ein Training bewusst leicht halten",why:"Du wirkst ermüdet. Lass im Schnitt drei Wiederholungen übrig.",done:ss.some(s=>{ const r = s.ex.flatMap(work).map(x=>x.rir).filter(v=>v!=null); return r.length>=4&&avg(r)>=3; })});
  if (db.filter(d=>d.date>=addDays(mon,-14)&&d.sleep).length<4) L.push({k:"sleep",t:"An zwei Tagen deinen Schlaf eintragen",why:"Damit die App erkennt, ob schlechte Tage am Schlaf liegen.",done:ds.filter(d=>d.sleep).length>=2});
  const rest = [{k:"msg",t:"Deinem nächsten Training eine Nachricht schreiben",why:"Ein Satz nach dem Training genügt. Er erscheint genau einmal.",done:ss.some(s=>s.msg)},
    {k:"last",t:"Bei jeder Übung angeben, was im letzten Satz noch ging",why:"Daraus wird dein nächstes Gewicht berechnet.",done:ss.some(s=>s.ex.length&&s.ex.every(e=>{ const w = work(e); return w.length&&(isCa(e.id)||w.at(-1).rir!=null); }))}];
  if (Math.round(diffDays("2024-01-01",mon)/7)%2) rest.reverse();
  L.push(...rest); return L[skip%L.length];
}
// Die letzten Wochen, älteste zuerst. Die laufende Woche steht am Ende.
function weeksBack(sessions, goal, paused, today, n=8) {
  const first = sessions.length?mondayOf(sessions.reduce((a,s)=>s.date<a?s.date:a,today)):mondayOf(today), now = mondayOf(today), out = [];
  for (let i=n-1; i>=0; i--) { const mon = addDays(now,-7*i); if (mon<first) continue; const k = trainedDays(sessions,mon); const g = typeof goal==="function"?goal(mon):goal; out.push({mon,n:k,goal:g,paused:paused.includes(mon),full:k>=g,now:!i}); }
  return out;
}

/* ---------- Stufen je Übung: jede Stufe ist eine Scheibe ---------- */
const LV_KG = [1.25,2.5,5,10,15,20,25], LV_GAIN = [2.5,5,10,15,25,40,60], LV_UNITS = [4,8,16,30,50,80,120];
// Zwei Wege: stärker werden als am Anfang oder dranbleiben. Eine Stufe geht nie verloren.
function exLevel(h) {
  const n = h.length, start = n>=3?avg(h.slice(0,3).map(p=>p.v)):null, gain = start?Math.max(0,(Math.max(...h.map(p=>p.v))/start-1)*100):0;
  let lv = 0; LV_KG.forEach((_,i)=>{ if (n>=LV_UNITS[i]||n>=4&&gain>=LV_GAIN[i]) lv = i+1; });
  return {lv,n,gain,next:lv<7?{gain:LV_GAIN[lv],units:LV_UNITS[lv]}:null};
}

/* ---------- Erkenntnisse aus den eigenen Daten, mit Datenbasis ---------- */
function calibration(sessions, id) { // Reserve-Test: g = vorher geschätzt, r = wirklich geschafft
  const L = sessions.flatMap(s=>s.ex.filter(e=>!id||e.id===id).flatMap(work)).filter(x=>x.g!=null); return {n:L.length,bias:L.length?avg(L.map(x=>x.r-x.g)):0};
}
function insights({sessions,days,trials,exMap,program}, today) {
  const out = [], care = "Das ist ein Zusammenhang, kein Beweis.";
  for (const p of patterns(sessions,days,exMap)) if (Math.abs(p.b-p.a)>=1) out.push({id:"p-"+p.name,k:p.name,t:`${p.name} und deine Leistung hängen zusammen`,x:`Trainings ${p.lg} liefen im Schnitt ${de1(Math.abs(p.b-p.a))} % ${p.b>p.a?"besser":"schlechter"} als ${p.lb}.`,basis:`${p.nb} gegen ${p.na} Trainings. ${care}`});
  const grow = Object.values(exMap).filter(tracks).map(ex=>{ const h = series(sessions,ex); return {ex,h,g:h.length>=6&&diffDays(h[0].date,h.at(-1).date)>=28?(avg(h.slice(-3).map(p=>p.v))/avg(h.slice(0,3).map(p=>p.v))-1)*100:0}; }).sort((a,b)=>b.g-a.g)[0];
  if (grow?.g>=3) out.push({id:"g-"+grow.ex.id,k:"Kraft",t:`Am schnellsten wächst: ${grow.ex.name}`,x:`Plus ${de1(grow.g)} % gegenüber deinen ersten drei Einheiten.`,basis:`${grow.h.length} Einheiten, gemessen am geschätzten Maximum.`});
  const kg = sessions.reduce((a,s)=>a+volume(s),0), t = [1000,500,250,100,50,25,10].find(v=>kg>=v*1000);
  if (t) out.push({id:"t-"+t,k:"Weg",t:`${t} Tonnen bewegt`,x:`Zusammen sind es ${Math.round(kg/1000)} Tonnen, so viel wie etwa ${Math.max(2,Math.round(kg/6000))} ausgewachsene Elefanten.`,basis:"Gewicht mal Wiederholungen aller Arbeitssätze, Elefant mit 6 Tonnen gerechnet."});
  const rest = {}; program?.days.forEach(d=>d.ex.forEach(e=>rest[e.id]=e.rest)); const over = [], act = [];
  for (const s of sessions) for (const e of s.ex) { const w = work(e); for (let i=1; i<w.length; i++) { const g = (w[i].t-w[i-1].t)/1000; if (rest[e.id]&&g>20&&g<900) { act.push(g); over.push(g-40-rest[e.id]); } } }
  if (act.length>=20&&avg(over)>=30) { const per = avg(over)*act.length/new Set(sessions.filter(s=>s.ex.some(e=>e.sets.some(x=>x.t))).map(s=>s.id)).size/60; out.push({id:"rest",k:"Zeit",t:`In deinen Pausen stecken etwa ${Math.round(per)} Minuten pro Training`,x:`Im Schnitt wartest du ${Math.round(avg(over))} Sekunden länger als geplant. Wenn es am besetzten Gerät liegt, tausch die Reihenfolge.`,basis:`${act.length} gemessene Pausen, 40 Sekunden je Satz abgezogen.`}); }
  const c = calibration(sessions); if (c.n>=2) out.push({id:"cal",k:"Gefühl",t:Math.abs(c.bias)<.75?"Du schätzt deine Reserve gut ein":c.bias>0?`Du hast meist ${de1(c.bias)} Wiederholungen mehr drin, als du denkst`:`Du überschätzt dich um etwa ${de1(-c.bias)} Wiederholungen`,x:Math.abs(c.bias)<.75?"Deine Angaben sind eine gute Grundlage für das nächste Gewicht.":c.bias>0?"Wenn du 2 in Reserve meinst, ist es eher mehr.":"Lass lieber eine Wiederholung mehr übrig, als du glaubst.",basis:`${c.n} Reserve-Tests. Gilt streng genommen nur für die getesteten Übungen.`});
  const y = trials.filter(t=>t.verdict==="yes"&&exMap[t.ex]).at(-1); if (y) out.push({id:"x-"+y.id,k:"Versuch",t:`Bei ${exMap[y.ex].name} hat geholfen:`,x:y.text,basis:y.result||""});
  return out;
}
// Höchstens eine neue Erkenntnis pro Woche aufdecken, damit sie etwas Besonderes bleibt
const nextInsight = (L,seen,today) => Object.values(seen).some(d=>diffDays(d,today)<6)?null:L.find(i=>!seen[i.id])||null;

/* ---------- Direkt nach dem Satz: nur Gutes, sonst neutral ---------- */
function setFeedback(x, prev, cfg, kind) {
  if (x.warm) return "";
  if (kind==="ca") return prev&&x.r>prev.r?`${x.r-prev.r} Min. länger als letztes Mal`:prev?.km&&x.km>prev.km?`${de1(x.km-prev.km)} km weiter als letztes Mal`:"Geschafft";
  if (prev) { const dw = (x.w||0)-(prev.w||0), dr = x.r-prev.r;
    if (dw>0&&dr>=0) return `${de1(dw)} kg mehr als letztes Mal`;
    if (dw===0&&dr>0) return `${dr} Wdh. mehr als letztes Mal`;
    if (dw===0&&dr===0&&x.rir!=null&&prev.rir!=null&&x.rir>prev.rir) return "Gleich viel, aber leichter als letztes Mal";
    if (dw>0&&e1rm(x.w,x.r,x.rir)>e1rm(prev.w,prev.r,prev.rir)) return "Schwerer als letztes Mal, und stark"; }
  return cfg&&x.r>=cfg.lo&&x.r<=cfg.hi?"Genau im Zielbereich":"Satz steht";
}
function highlights(s, {sessions,exMap,cfgs,week}) { // höchstens drei, ehrlich, ohne künstliches Lob
  const b = bestsOf(s,sessions,exMap), L = [], bk = b.map(x=>x.id);
  if (b.length) { const x = b[0]; L.push(`${exMap[x.id].name} so stark wie nie: ${exMap[x.id].kind==="bw"&&!x.top.w?"":de1(x.top.w||0)+" kg × "}${x.top.r}`+(b.length>1?` und ${b.length-1} weitere Bestleistung${b.length>2?"en":""}`:"")); }
  const hit = s.ex.filter(e=>{ const c = cfgs[e.id], w = work(e); return c&&w.length>=c.sets&&w.slice(0,c.sets).every((x,i)=>x.r>=(c.rg?.[Math.min(i,c.rg.length-1)]?.lo??c.lo)); }).length; if (hit>1) L.push(`Bei ${hit} Übungen alle Sätze im Zielbereich`);
  const prev = sessions.filter(o=>o.date<s.date); for (const e of s.ex) { if (bk.includes(e.id)||!exMap[e.id]||!tracks(exMap[e.id])) continue; const p = series(prev,exMap[e.id]).at(-1), w = work(e); if (!p||w.length<2) continue; const a = avg(w.map(x=>x.rir).filter(v=>v!=null)), c = avg(p.sets.map(x=>x.rir).filter(v=>v!=null)); if (a!=null&&c!=null&&a-c>=1&&e.sets[0].w>=p.sets[0].w&&w.length>=p.sets.length) { L.push(`${exMap[e.id].name} fiel dir leichter als letztes Mal`); break; } }
  if (week&&week.n===week.goal) L.push("Dein Wochenziel ist geschafft"); const n = sessions.filter(o=>o.date<=s.date).length; if ([10,25,50,75,100,150,200,300,500].includes(n)) L.push(`Das war dein ${n}. Training`);
  return L.slice(0,3);
}

/* ---------- Ligen: Aufstieg nach eigenen Punkten ---------- */
const LEAGUES = ["Eisen","Bronze","Silber","Gold","Titan"], UP = 80;
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h,16777619); } h ^= h>>>15; h = Math.imul(h,2246822507); return ((h^h>>>13)>>>0)/4294967296; };
// Aufsteigen kann jede Person mit genug Punkten, unabhängig von anderen. Absteigen gibt es nicht.
const leagueOf = totals => Math.min(LEAGUES.length-1,totals.filter(p=>p>=UP).length);
const teamAvg = L => L.length?Math.round(avg(L.map(m=>m.p))):0;

/* ---------- Duelle ohne Server: beide tauschen Codes, jede App rechnet selbst ---------- */
// Trainingspensum: geplante Tage und Schnitt der Arbeitssätze pro Woche aus den vier Wochen davor, auf zehn gerundet
function loadOf(sessions,mon) { const L = sessions.filter(s=>s.date>=addDays(mon,-28)&&s.date<mon); if (!L.length) return 0;
  const wk = Math.min(4,Math.max(1,Math.ceil(diffDays(L.reduce((a,s)=>s.date<a?s.date:a,mon),mon)/7))); return Math.round(L.reduce((a,s)=>a+s.ex.filter(e=>!isCa(e.id)).flatMap(work).length,0)/wk/10)*10; }
function fair(a,b) { // a und b: {d: Tage, v: Sätze pro Woche}. Nur wer ähnlich viel trainiert, tritt gegeneinander an
  if (!a.d||!b.d) return {ok:false,why:"Der Code ist älter und nennt noch kein Pensum. Bitte um einen neuen."};
  if (Math.abs(a.d-b.d)>1) return {ok:false,why:`${b.d} statt ${a.d} Trainingstage pro Woche. Das wäre kein fairer Vergleich.`};
  if ((Math.max(a.v,b.v)+10)/(Math.min(a.v,b.v)+10)>1.75) return {ok:false,why:`Etwa ${b.v} statt ${a.v} Sätze pro Woche. Das wäre kein fairer Vergleich.`};
  return {ok:true,why:`Ähnliches Pensum: ${a.d===b.d?a.d:`${a.d} und ${b.d}`} Trainingstage pro Woche.`};
}
// Vier Wochen, jede ein Vergleich der Wochenpunkte. mine und theirs: {Montag: Punkte}
function duel(mine, theirs, mon) {
  const W = [3,2,1,0].map(k=>addDays(mon,-7*k)).map(m=>{ const a = mine[m], b = theirs[m], over = m<mon; return {mon:m,a:a??null,b:b??null,now:!over,r:!over||a==null||b==null?null:a>b?1:a<b?-1:0}; });
  return {weeks:W,won:W.filter(w=>w.r===1).length,lost:W.filter(w=>w.r===-1).length};
}

/* ---------- Freundescode: Spitzname, Punkte der letzten vier Wochen, Liga und Pensum ---------- */
const sum4 = s => Math.floor(hash(s)*1679616).toString(36).padStart(4,"0");
const teamCode = o => { const b = btoa(unescape(encodeURIComponent(JSON.stringify([o.id,o.n,o.mon,o.p,o.t,o.d||0,o.v||0,o.h||[]])))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); return `KTB-${b}-${sum4(b)}`; };
function readCode(text) {
  const m = String(text).match(/KTB-([\w-]+)-([0-9a-z]{4})(?![\w-])/); if (!m||sum4(m[1])!==m[2]) return null;
  try { const [id,n,mon,p,t,d,v,h] = JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/-/g,"+").replace(/_/g,"/"))))); return /^[\w-]{1,20}$/.test(id)&&/^\d{4}-\d\d-\d\d$/.test(mon)&&mondayOf(mon)===mon&&Number.isInteger(p)&&p>=0&&p<=100&&LEAGUES[t]&&String(n).trim()?{id,n:String(n).slice(0,20),mon,p,t,d:Number.isInteger(d)&&d>0&&d<8?d:null,v:Number.isInteger(v)&&v>0&&v<500?v:0,h:Array.isArray(h)?h.slice(0,3).map(x=>Number.isInteger(x)&&x>=0&&x<=100?x:null):[]}:null; } catch { return null; }
}
if (typeof module !== "undefined") module.exports = {mondayOf,weekScore,weekTask,weeksBack,exLevel,insights,nextInsight,calibration,setFeedback,highlights,leagueOf,fair,duel,loadOf,teamCode,readCode,teamAvg,trainedDays,LEAGUES,LV_KG};
