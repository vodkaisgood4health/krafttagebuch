// Kraftmeter: Stärke bei selbst gewählten Übungen, Vergleich mit veröffentlichten Daten, regelmäßiger Kraftcheck
if (typeof require !== "undefined" && typeof diffDays === "undefined") Object.assign(globalThis, require("./data.js"), require("./logic.js"));
/* Vergleich 1: 105.122 Menschen, die seit 2012 an Kraftdreikampf-Wettkämpfen ohne Ausrüstung teilgenommen haben, je ihr bester Wert, ab 18 Jahren.
   Quelle: OpenPowerlifting, gemeinfrei (openpowerlifting.org), Verbände USAPL, IPF, EPF und ÖVK. Je Zeile: mittleres Körpergewicht, dann der Wert,
   den 5, 25, 50, 75 und 95 % höchstens schaffen, in kg, für unter 40-Jährige. */
const COMP = {M:{Squat:[[59,90,122,145,168,198],[66,110,142,165,185,220],[74,125,158,180,200,235],[82,138,170,192,215,252],[91,148,182,205,230,272],[103,158,195,222,250,290],[123,160,205,238,272,330]],Bench:[[58,60,78,92,110,135],[66,72,92,105,120,145],[74,82,102,115,130,155],[82,90,110,125,142,168],[91,98,120,135,150,180],[103,102,128,145,165,192],[123,102,132,155,182,220]],Deadlift:[[59,112,152,175,200,235],[66,140,175,195,220,252],[74,155,188,210,232,270],[82,165,200,225,245,285],[91,178,210,235,260,300],[103,185,222,245,272,317],[123,182,227,250,282,330]]},F:{Squat:[[47,55,75,90,108,130],[52,65,85,100,115,140],[57,70,92,108,125,150],[63,73,95,112,130,155],[70,80,102,120,138,168],[80,80,108,125,148,182],[98,82,112,138,160,200]],Bench:[[47,30,42,50,62,78],[52,38,45,55,65,85],[57,38,50,60,70,90],[63,40,52,62,72,92],[70,42,55,65,78,98],[80,45,58,68,80,105],[99,48,60,70,85,110]],Deadlift:[[47,75,98,115,132,158],[52,85,108,122,140,165],[57,90,112,130,148,175],[63,95,118,135,152,180],[70,100,122,140,160,190],[80,102,128,145,165,200],[98,105,130,150,170,205]]}};
const COMP_N = "105.122", PCT = [5,25,50,75,95];
const COMP_AGE = {M:{Squat:[.91,.85,.71],Bench:[1,.96,.83],Deadlift:[.91,.86,.76]},F:{Squat:[.88,.81,.68],Bench:[.94,.89,.76],Deadlift:[.92,.87,.8]}};
/* Vergleich 2: Bankdrücken im Verhältnis zum Körpergewicht, 7.180 Besucher einer Gesundheitsklinik (Cooper Institute). Nicht repräsentativ, aber näher am Alltag. */
const FIT = {M:[[.72,.9,1.06,1.26,1.63],[.65,.81,.93,1.08,1.35],[.59,.74,.84,.96,1.2],[.53,.66,.75,.87,1.05],[.49,.6,.68,.79,.94]],F:[[.44,.53,.65,.77,1.01],[.39,.49,.57,.65,.82],[.35,.45,.52,.6,.77],[.31,.41,.46,.53,.68],[.26,.39,.45,.53,.72]]};
const LIFT = {squat:"Squat",bench:"Bench",deadlift:"Deadlift",sumo:"Deadlift"};
function pctOf(v, t) { // Prozentrang zwischen den bekannten Stützwerten, darunter und darüber nur „unter 5“ und „über 95“
  if (v<t[0]) return 4; if (v>=t[4]) return 96; for (let i=0; i<4; i++) if (v<t[i+1]) return Math.round(PCT[i]+(PCT[i+1]-PCT[i])*(v-t[i])/(t[i+1]-t[i]));
}
function compare(id, kg, {sex,bw,age}) {
  const L = LIFT[id]; if (!L||!COMP[sex]||!(bw>=35&&bw<=220)||!(kg>0)) return null;
  const R = COMP[sex][L], i = R.findIndex(r=>r[0]>=bw), a = i<0?R.at(-1):i?R[i-1]:R[0], b = i<0?R.at(-1):R[i], k = a===b?0:(bw-a[0])/(b[0]-a[0]), g = age>=60?2:age>=50?1:age>=40?0:-1, m = g<0?1:COMP_AGE[sex][L][g];
  const out = {comp:pctOf(kg,PCT.map((_,j)=>(a[j+1]+(b[j+1]-a[j+1])*k)*m))};
  if (L==="Bench") out.fit = pctOf(kg/bw,FIT[sex][age>=60?4:age>=50?3:age>=40?2:age>=30?1:0]);
  return out;
}
const pctTxt = p => p<5?"bei den unteren 5 %":p>95?"stärker als mehr als 95 %":`stärker als etwa ${p} %`;
// Schlüsselübungen: selbst gewählt, sonst die großen Übungen, die am häufigsten vorkommen
function keyLifts(chosen, sessions, exMap) {
  const has = chosen?.filter(id=>exMap[id]&&tracks(exMap[id])); if (has?.length) return has;
  const n = {}; for (const s of sessions) for (const e of s.ex) if (work(e).length) n[e.id] = (n[e.id]||0)+1;
  const big = ["squat","bench","deadlift","ohp","row","pullup","legpress","chestpress","rdl","pulldown"], L = big.filter(id=>n[id]).slice(0,4);
  return L.length?L:Object.keys(n).filter(id=>exMap[id]&&tracks(exMap[id])&&!exMap[id].nw).sort((a,b)=>n[b]-n[a]).slice(0,4);
}
// Bester Wert in den vier Wochen bis zu einem Tag. Einzelne schwache Tage verfälschen so nichts.
const bestUntil = (h,date) => { const v = h.filter(p=>p.date<=date&&diffDays(p.date,date)<28).map(p=>p.v); return v.length?Math.max(...v):null; };
/* Kraftcheck: läuft von selbst im gewählten Abstand mit. Start = 100. Gespeichert wird nichts, alles folgt aus den Trainings. */
function checks(sessions, keys, exMap, weeks, today) {
  const H = keys.map(id=>series(sessions,exMap[id])), first = H.filter(h=>h.length).map(h=>h[0].date).sort()[0]; if (!first||!weeks) return [];
  // Verkettet: Jede Übung zählt nur gegen ihren eigenen letzten Stand. Eine neue Übung im Durchschnitt verschiebt ihn deshalb nicht.
  const last = H.map(()=>null), out = []; let ix = 100;
  for (let d=addDays(first,13); d<=today; d=addDays(d,weeks*7)) { const v = {}, q = []; let n = 0; H.forEach((h,i)=>{ const x = bestUntil(h,d); if (x==null) return; n++; v[keys[i]] = x; if (last[i]) q.push(x/last[i]); last[i] = x; }); if (q.length) ix *= avg(q); out.push({date:d,v,n,ix:n?ix:null}); }
  return out;
}
const nextCheck = (sessions, keys, exMap, weeks, today) => { const C = checks(sessions,keys,exMap,weeks,today); return C.length?addDays(C.at(-1).date,weeks*7):null; };
// Testtraining: Aufwärmen, dann ein ehrlicher Satz mit etwa 88 % des geschätzten Maximums
function testSets(ex, best, bar, step) {
  if (ex.kind==="bw") return [{w:0,r:Math.max(1,Math.round(best.r||8)),rir:null,warm:false,done:false,test:true}];
  const w = roundTo(best.v*.88,step); return [...warmups(w,bar,step,ex.kind==="bar"),{w,r:4,rir:null,warm:false,done:false,test:true}];
}
/* ---------- Körperwerte ---------- */
// Geglätteter Verlauf: Tagesschwankungen von ein bis zwei Kilo sind normal und kein Trend
function bodyTrend(days, key) {
  const P = days.filter(d=>d[key]>0).sort((a,b)=>a.date<b.date?-1:1).map(d=>({date:d.date,v:d[key]})); let m = null, last = null;
  for (const p of P) { const a = last?1-Math.exp(-Math.max(1,diffDays(last,p.date))/7):1; m = m==null?p.v:m+(p.v-m)*a; p.m = m; last = p.date; }
  const l = P.at(-1), from = l&&P.filter(p=>diffDays(p.date,l.date)<=28), span = from?.length>1?diffDays(from[0].date,l.date):0;
  return {pts:P,now:l?.m??null,perWeek:span>=10&&from.length>=3?(l.m-from[0].m)/span*7:null};
}
/* ---------- Ausdauer ---------- */
const caSets = (sessions,from,to) => sessions.filter(s=>s.date>=from&&s.date<=to).flatMap(s=>s.ex.filter(e=>isCa(e.id)).flatMap(e=>work(e).map(x=>({...x,id:e.id,date:s.date}))));
// Anstrengende Minuten zählen doppelt, wie bei der Empfehlung der WHO
const whoMin = L => L.reduce((a,x)=>a+x.r*(x.ef===3?2:1),0);
/* Startgewichte für Anfänger: grobes Maximum als Anteil am Körpergewicht, Männer und Frauen. Beinpresse, Brustpresse, Schulterpresse und Rudern
   nach den Anfängerwerten von strengthlevel.com (abgerufen 2026-12-22, dort in kg bei 80 und 60 kg Körpergewicht), die übrigen Übungen von Claude daran angelehnt geschätzt. */
const FIRST = {legpress:[1.15,.87],chestpress:[.42,.19],shpress:[.3,.14],cablerow:[.51,.37],chestrow:[.45,.3],pulldown:[.5,.32],inccp:[.36,.16],legcurl:[.35,.25],legext:[.4,.28],calf:[.6,.45],pushdown:[.2,.1],
  dbrdl:[.2,.14],goblet:[.3,.2],stepup:[.12,.08],dbcurl:[.12,.06],dbbench:[.2,.09],incdb:[.18,.08],dbrow:[.25,.13],dbohp:[.14,.07],dbcalf:[.25,.18],dbext:[.14,.08],glutebridge:[.3,.25],
  hipthrust:[.6,.5],squat:[.5,.35],bench:[.5,.25],row:[.4,.25],ohp:[.28,.15],rdl:[.55,.4],deadlift:[.75,.5]};
const FIRST_K = {leicht:.7,mittel:.92,kraft:1.2};
// Gewicht für lo Wiederholungen mit drei in Reserve. Sehr hohes Körpergewicht macht die Muskeln nicht im selben Maß stärker
function firstWeight(id, lo, {bw,sex,how}) {
  const f = FIRST[id], k = FIRST_K[how]; if (!f||!k||!(bw>=30&&bw<=300)) return null;
  const x = sex==="M"?f[0]:sex==="F"?f[1]:(f[0]+f[1])/2*.9; return Math.min(100,Math.max(45,bw))*x*k/(1+(lo+3)/30);
}
if (typeof module !== "undefined") module.exports = {FIRST,firstWeight,compare,pctOf,pctTxt,keyLifts,checks,nextCheck,testSets,bodyTrend,caSets,whoMin,bestUntil,LIFT,COMP};
