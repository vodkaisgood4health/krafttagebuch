// Plan-Baukasten, Plan aus Text, Import und Export. Reine Logik ohne Oberfläche.
if (typeof require !== "undefined" && typeof STEP === "undefined") Object.assign(globalThis, require("./data.js"));
if (typeof require !== "undefined" && typeof iso === "undefined") Object.assign(globalThis, require("./logic.js"));

const SLOTS = { // Übungen nach Vorliebe, die erste passende gewinnt
  hpress:["main","bench","dbbench","pushup"], ipress:["sec","incdb","inccp","pushup"], vpress:["main","ohp","dbohp"], vpress2:["sec","dbohp","shpress","ohp"],
  vpull:["sec","pulldown","pullup"], vpull2:["sec","pullup","pulldown","chinup"], row:["main","row","dbrow"], row2:["sec","cablerow","chestrow","dbrow"],
  squat:["main","squat","goblet"], squat2:["sec","legpress","frontsquat","split"], single:["sec","split","lunge"], hinge:["sec","rdl","dbrdl"], hinge2:["main","deadlift","dbrdl"],
  curlleg:["iso","legcurl","legcurlsit","backext"], ext:["iso","legext","stepup","lunge"], glute:["sec","hipthrust","glutebridge"],
  side:["iso","lat","cablelat"], rear:["iso","facepull","reardelt","dbrear"], fly:["iso","fly","pecdeck","dbfly"], bi:["iso","dbcurl","cablecurl"], bi2:["iso","hammer","incurl","dbcurl"],
  tri:["iso","pushdown","dbext"], tri2:["iso","ohext","skull","dbext"], calf:["iso","calf","dbcalf"], abs:["iso","crunch","legraise"]
};
const SPLITS = {
  2:[["Ganzkörper A","squat hpress row2 curlleg side bi calf"],["Ganzkörper B","hinge vpress vpull squat2 fly tri abs"]],
  3:[["Ganzkörper A","squat hpress row2 side curlleg bi calf"],["Ganzkörper B","hinge vpress vpull squat2 tri rear abs"],["Ganzkörper C","single ipress row curlleg side bi2 tri2"]],
  4:[["Oberkörper A","hpress row vpress2 vpull bi tri side"],["Unterkörper A","squat hinge squat2 curlleg calf abs"],["Oberkörper B","vpress vpull2 ipress row2 side bi2 tri2"],["Unterkörper B","hinge2 single ext curlleg calf abs"]],
  5:[["Oberkörper","hpress row vpress2 vpull bi tri"],["Unterkörper","squat hinge squat2 curlleg calf abs"],["Push","vpress ipress fly side tri2"],["Pull","vpull2 row2 rear bi2 bi"],["Beine","hinge2 single ext curlleg calf glute"]],
  6:[["Push A","hpress vpress2 ipress side tri"],["Pull A","row vpull row2 rear bi"],["Beine A","squat hinge squat2 curlleg calf"],["Push B","vpress ipress fly side tri2"],["Pull B","vpull2 row2 rear bi2 bi"],["Beine B","hinge2 single ext curlleg calf abs"]]
};
const EQUIP = {full:["Studio",["bar","db","ma","bw"]],home:["Langhantel und Kurzhanteln",["bar","db","bw"]],db:["Nur Kurzhanteln",["db","bw"]],body:["Ohne Geräte",["bw"]]};
Object.assign(SLOTS,{ // Reine Isolation als Ersatz, Schnellkraft und Ausdauer
  chestiso:["iso","fly","pecdeck","dbfly"], backiso:["iso","pullover","shrug"], abduct:["iso","abduct","glutebridge"], core:["iso","abwheel","legraise","situp"], cgrip:["sec","cgbench","dip","benchdip"],
  jump:["pow","boxjump","broadjump"], power:["pow","pushpress","swing","boxjump"], swing:["pow","swing","broadjump"]
});
// Ohne Geräte und für Einsteiger passen andere Übungen besser
const NOGEAR = {squat:"airsquat",squat2:"bwlunge",single:"bwlunge",hinge:"bridge",hinge2:"bridge",glute:"bridge",hpress:"pushup",ipress:"pushup",vpress:"pike",vpress2:"pike",row:"superman",row2:"superman",vpull:"superman",calf:"bwcalf",abs:"situp",core:"situp",tri:"benchdip",tri2:"benchdip",fly:"pushup",side:"pike",ext:"bwlunge",curlleg:"bridge",power:"broadjump",jump:"broadjump"};
const GEAR_BW = ["pullup","chinup","dip","invrow","backext","abwheel","boxjump","legraise"]; // Körpergewicht, aber mit Stange, Bank oder Kasten
const EASY = {squat:["legpress","goblet"],squat2:["goblet","legpress"],single:["stepup"],hinge:["dbrdl"],hinge2:["dbrdl"],hpress:["chestpress","dbbench"],ipress:["inccp","incdb"],vpress:["shpress","dbohp"],vpress2:["dbohp","shpress"],vpull:["pulldown"],vpull2:["pulldown"],row:["cablerow","dbrow"],row2:["chestrow","cablerow","dbrow"],abs:["situp"]};
const EASY_SPLITS = {1:[["Ganzkörper","squat hpress row2 hinge vpress abs"]],2:[["Ganzkörper A","squat hpress row curlleg abs"],["Ganzkörper B","hinge vpress vpull single abs"]],3:[["Ganzkörper A","squat hpress row curlleg abs"],["Ganzkörper B","hinge vpress vpull single calf"],["Ganzkörper C","squat2 ipress row2 glute abs"]]};
Object.assign(EASY_SPLITS,{4:[["Oberkörper A","hpress row vpress bi abs"],["Unterkörper A","squat hinge curlleg calf abs"],["Oberkörper B","vpull ipress row2 side tri"],["Unterkörper B","squat2 single glute curlleg abs"]]});
EASY_SPLITS[5] = [...EASY_SPLITS[4],["Ganzkörper","squat hpress row vpress abs"]]; EASY_SPLITS[6] = [...EASY_SPLITS[4],["Oberkörper C","hpress row vpress bi tri"],["Unterkörper C","squat hinge single calf abs"]];
SPLITS[1] = [["Ganzkörper","squat hpress row2 hinge vpress vpull abs"]];
/* Ausdauer: mix verbindet Kraft und Ausdauer, endure betont Ausdauer, fit ist Athletik, keep hält beides mit wenig Aufwand.
   steady = gleichmäßig, inter = Abschnitte, short = kurz nach dem Krafttraining, long = lang und locker */
const CA = {steady:[1,20,40,0],long:[1,30,75,0],inter:[4,4,4,150],short:[1,10,20,0],easyin:[6,1,1,90]}, CAN = ["bike","run","rower","cross","walk","swim"];
const GKA = "squat hpress row2 hinge abs", GKB = "hinge2 vpress vpull single abs", OK = "hpress row vpress vpull bi tri", UK = "squat hinge single calf abs";
const MIX = {
  mix:{1:[["Kraft und Ausdauer",GKA+" steady"]],2:[["Kraft A und Ausdauer",GKA+" steady"],["Kraft B und Tempo",GKB+" inter"]],3:[["Kraft A",GKA+" short"],["Ausdauer","long"],["Kraft B und Tempo",GKB+" inter"]],
    4:[["Oberkörper",OK],["Ausdauer","long"],["Unterkörper",UK],["Tempo und Rumpf","inter core abs"]],5:[["Oberkörper",OK],["Ausdauer","steady"],["Unterkörper",UK],["Tempo und Rumpf","inter core abs"],["Ganzkörper",GKB]],6:[["Oberkörper",OK],["Ausdauer","steady"],["Unterkörper",UK],["Tempo und Rumpf","inter core abs"],["Ganzkörper",GKB],["Lang und locker","long"]]},
  endure:{1:[["Ausdauer und Kraft","steady squat hpress row2"]],2:[["Lang und Kraft A","steady squat hpress row2"],["Tempo und Kraft B","inter hinge vpress vpull"]],3:[["Lang und locker","long"],["Kraft",GKA],["Tempo und Kraft","inter single vpress vpull abs"]],
    4:[["Lang und locker","long"],["Kraft A",GKA],["Tempo","inter core"],["Kraft B",GKB]],5:[["Lang und locker","long"],["Kraft A",GKA],["Tempo","inter core"],["Kraft B",GKB],["Locker","steady"]],6:[["Lang und locker","long"],["Kraft A",GKA],["Tempo","inter core"],["Kraft B",GKB],["Locker","steady"],["Noch einmal locker","steady"]]},
  cardio:{1:[["Ausdauer","steady"]],2:[["Locker","steady"],["Tempo","inter"]],3:[["Lang und locker","long"],["Tempo","inter"],["Locker","steady"]],4:[["Lang und locker","long"],["Tempo","inter"],["Locker","steady"],["Noch einmal locker","steady"]],
    5:[["Lang und locker","long"],["Tempo","inter"],["Locker A","steady"],["Locker B","steady"],["Locker C","steady"]],6:[["Lang und locker","long"],["Tempo A","inter"],["Locker A","steady"],["Locker B","steady"],["Tempo B","inter"],["Locker C","steady"]]},
  fit:{1:[["Athletik","jump squat hpress row2 core"]],2:[["Schnell und stark A","jump squat hpress row2 core"],["Schnell und stark B","power hinge2 vpull single inter"]],3:[["Schnell und stark A","jump squat hpress row2 core"],["Tempo und Rumpf","inter swing core abs"],["Schnell und stark B","power hinge2 vpull single abs"]],
    4:[["Unterkörper schnell","jump squat single hinge core"],["Oberkörper kräftig","power hpress vpull row2 abs"],["Tempo und Rumpf","inter swing core"],["Ganzkörper","jump hinge2 vpress vpull single"]],5:[["Unterkörper schnell","jump squat single hinge core"],["Oberkörper kräftig","power hpress vpull row2 abs"],["Tempo und Rumpf","inter swing core"],["Ganzkörper","jump hinge2 vpress vpull single"],["Ausdauer","steady"]],6:[["Unterkörper schnell","jump squat single hinge core"],["Oberkörper kräftig","power hpress vpull row2 abs"],["Tempo und Rumpf","inter swing core"],["Ganzkörper","jump hinge2 vpress vpull single"],["Ausdauer","steady"],["Tempo leicht","inter abs"]]},
  keep:{1:[["Ganzkörper",GKA+" vpull vpress"]],2:[["Ganzkörper A",GKA+" steady"],["Ganzkörper B",GKB+" steady"]],3:[["Ganzkörper A",GKA],["Ausdauer","long"],["Ganzkörper B",GKB]],4:[["Ganzkörper A",GKA],["Ausdauer","steady"],["Ganzkörper B",GKB],["Lang und locker","long"]]}
};
const GOALS = {muscle:["Muskeln",{main:[3,6,10,2,150],sec:[3,8,12,2,120],iso:[3,10,15,1,75]}],both:["Kraft und Muskeln",{main:[4,4,8,2,180],sec:[3,8,12,2,120],iso:[3,10,15,1,75]}],strength:["Kraft",{main:[5,3,6,2,210],sec:[3,6,10,2,150],iso:[2,10,15,1,75]}],
  mix:["Kraft und Ausdauer",{main:[3,5,8,2,150],sec:[3,8,12,2,90],iso:[2,10,15,2,60]}],fit:["Athletik",{pow:[4,3,3,3,120],main:[4,3,6,2,150],sec:[3,6,10,2,100],iso:[3,8,15,2,60]}],endure:["Ausdauer",{main:[3,5,8,2,120],sec:[2,8,12,2,90],iso:[2,10,20,2,60]}],cardio:["Nur Ausdauer",{}],keep:["Halten",{main:[2,5,8,2,150],sec:[2,6,10,2,120],iso:[1,10,15,1,60]}]};
const GOAL_TXT = {cardio:"Nur Ausdauer, überwiegend locker. Für Muskeln und Knochen werden zusätzlich zwei kurze Krafteinheiten pro Woche empfohlen, die kannst du jederzeit ergänzen.",muscle:"Viele Sätze im mittleren Bereich, jeder Muskel mehrmals pro Woche.",both:"Schwere Grundübungen, dahinter Volumen.",strength:"Wenige Wiederholungen, hohe Gewichte, lange Pausen.",mix:"Kraft und Ausdauer zu gleichen Teilen. Das Tempotraining liegt möglichst nicht direkt vor schweren Beinen.",fit:"Erst springen oder werfen, solange du frisch bist, dann schwer heben, dazu Rumpf und Tempo.",endure:"Vor allem Ausdauer. Zwei kurze Krafteinheiten schützen Muskeln und Gelenke.",keep:"Gesund bleiben und Kraft halten mit wenig Aufwand. Das Gewicht bleibt hoch, die Zahl der Sätze sinkt."};
const FOCUS = {Brust:"fly",Rücken:"row2",Schultern:"side",Bizeps:"bi",Trizeps:"tri",Quadrizeps:"ext",Beinbeuger:"curlleg",Gesäß:"glute",Waden:"calf",Bauch:"abs"};
// Schwerpunkte passen sich dem Ziel an: Bei Ausdauer heißt das viele Wiederholungen mit kurzer Pause
const FOCUS_MAX = 3, LONG = [3,15,25,2,45];
const FOCUS_Q = {muscle:"Welche Muskeln sollen besonders wachsen?",both:"Welche Muskeln sind dir besonders wichtig?",strength:"Wo willst du besonders stark werden?",mix:"Welche Muskeln sind dir besonders wichtig?",fit:"Wo willst du besonders kräftig werden?",endure:"Welche Muskeln sollen besonders ausdauernd werden?",keep:"Was soll auf keinen Fall schwächer werden?"};
const FOCUS_TXT = {endure:"Diese Muskeln bekommen eigene Sätze mit 15 bis 25 Wiederholungen und kurzer Pause.",keep:"Diese Muskeln bekommen einen Satz mehr."};
const focusEx = (m,equip) => { const K = EQUIP[equip][1], k = FOCUS[m]; return EXERCISES.filter(e=>e.p.includes(m)&&K.includes(e.kind)&&!(equip==="body"&&GEAR_BW.includes(e.id))&&[...SLOTS[k].slice(1),...(equip==="body"?[NOGEAR[k]]:[])].includes(e.id)); };
const canFocus = equip => Object.keys(FOCUS).filter(m=>focusEx(m,equip).length);
// Ohne Geräte gibt es auch kein Rudergerät und keinen Crosstrainer
const canCardio = equip => CAN.filter(id=>equip!=="body"||!["rower","cross"].includes(id));
// Vorlieben: Grundübungen (mehrere Gelenke) und Isolationsübungen (ein Gelenk) bevorzugen oder weglassen
const TO_COMP = {side:"vpress2",rear:"row2",fly:"ipress",bi:"vpull2",bi2:"vpull2",tri:"cgrip",tri2:"cgrip",ext:"single",curlleg:"hinge",calf:"",abs:"",core:""}, TO_ISO = {hpress:"chestiso",ipress:"chestiso",vpress:"side",vpress2:"side",vpull:"backiso",vpull2:"backiso",row:"rear",row2:"rear",squat:"ext",squat2:"ext",single:"abduct",hinge:"curlleg",hinge2:"curlleg",glute:"abduct",cgrip:"tri"};
function prefer(slots, comp, iso) { // comp und iso: "" normal, "more" bevorzugt, "none" weglassen
  let S = slots.map(k=>{ const t = SLOTS[k]?.[0]; if (!t||t==="pow") return k;
    if (iso==="none"&&t==="iso") return TO_COMP[k]??""; if (comp==="none"&&t!=="iso") return TO_ISO[k]||"";
    if (comp==="more"&&iso!=="more"&&t==="iso"&&TO_COMP[k]) return TO_COMP[k]; if (iso==="more"&&comp!=="more"&&t==="sec"&&TO_ISO[k]) return TO_ISO[k]; return k; });
  return [...new Set(S)].filter(Boolean);
}
const dropSec = c => c.last==="drop"?(c.drops||1)*40:0;
const cfgMin = c => { const n = c.sets+(c.back?.sets||0); return isCa(c.id) ? (c.sets*c.lo*60+(c.sets-1)*(c.rest||0))/60 : (n*((c.sp||(c.ss?0:c.rest))+40)+dropSec(c))/60; };
const dayMin = d => { const n = c => c.sets+(c.back?.sets||0), p = d.ex.some(c=>c.ss)?pauses(d.ex.map(c=>({id:c.id,cfg:c,sets:Array.from({length:n(c)},()=>({}))}))):d.ex.map(c=>n(c)*(c.rest||120)); return d.ex.reduce((a,c,i)=>a+(isCa(c.id)?cfgMin(c):(n(c)*40+dropSec(c)+p[i])/60),0); };
// Ausdauerminuten pro Durchlauf. Die WHO nennt 150 bis 300 Minuten moderat oder die Hälfte davon anstrengend.
const caMin = days => days.reduce((a,d)=>a+d.ex.filter(c=>isCa(c.id)).reduce((b,c)=>b+(c.sets>1?2*c.sets*c.lo:(c.lo+c.hi)/2),0),0);

function buildPlan({days=4,goal="both",equip="full",time=60,focus=[],comp="",iso="",cardio="bike",level="",vol=0}) {
  if (goal==="cardio") { equip = "full"; focus = []; } if (!canCardio(equip).includes(cardio)) cardio = "run"; focus = focus.filter(m=>canFocus(equip).includes(m)).slice(0,FOCUS_MAX); if (equip==="body") comp = iso = ""; if (goal==="strength"&&comp==="none") comp = "";
  const map = Object.fromEntries(EXERCISES.map(e=>[e.id,e])), kinds = EQUIP[equip][1], used = {}, neu = level==="neu", T = MIX[goal]||(equip==="body"&&days>3?{[days]:Array.from({length:days},(_,i)=>["Ganzkörper "+"ABCDEF"[i],EASY_SPLITS[3][i%3][1]])}:neu||equip==="body"?EASY_SPLITS:SPLITS);
  const lower = ["Quadrizeps","Beinbeuger","Gesäß","Waden"], N = [...Object.keys(T).map(Number)].filter(n=>n<=days).pop()||1; let turn = 0;
  const out = T[N].map(([name,slots],i) => {
    let S = prefer(slots.split(" "),comp,iso); if (!S.length) S = ["abs"];
    const fit = []; if (!CA[S[0]]||S.length>2) for (const m of focus) {
      const s = goal==="endure"?FOCUS[m]:prefer([FOCUS[m]],comp,iso)[0]||FOCUS[m], fits = !/Ober|Unter|Push|Pull|Beine/.test(name) || (lower.includes(m)||m==="Bauch" ? /Unter|Beine/.test(name) : /Ober/.test(name) || (["Brust","Schultern","Trizeps"].includes(m)?/Push/:/Pull/).test(name));
      if (fits&&!fit.includes(s)) fit.push(s);
    }
    if (fit.length) { // Erst Grundübungen, dann die Schwerpunkte. Bei wenig Zeit einer je Tag, die Tage wechseln sich ab
      S = S.filter(k=>!fit.includes(k)); const skip = S.filter((k,j)=>j<2&&(CA[k]||SLOTS[k][0]==="pow")).length, one = time<45&&fit.length>1, t = one?turn++%fit.length:0, F = [...fit.slice(t),...fit.slice(0,t)];
      S.splice(skip+2,0,...(one?F.slice(0,1):F)); if (one) S.push(...F.slice(1)); }
    const ex = [], d = {id:"abcdef"[i],name,ex}, only = S.every(k=>CA[k]), budget = time+3;
    // Die Zeit für Ausdauer ist fest eingeplant, der Rest geht an die Kraft
    const cas = S.filter(k=>CA[k]).map(k=>{ let [sets,lo,hi,rest] = CA[neu&&k==="inter"?"easyin":k]; if (sets===1&&!only) { lo = Math.min(lo,Math.max(8,Math.round(time/3))); hi = Math.min(hi,Math.max(lo,Math.round(time/2))); } if (sets===1&&only) { lo = Math.min(lo,time); hi = Math.max(lo,Math.min(hi,time)); } if (sets===4&&time<45) sets = 3; return [k,{id:cardio,sets,lo,hi,rir:2,rest}]; }), caT = cas.reduce((a,[,c])=>a+cfgMin(c),0);
    for (const k of S) {
      const cc = cas.find(x=>x[0]===k); if (cc) { ex.push(cc[1]); continue; }
      const [type,...ids0] = SLOTS[k], ids = [...(neu&&equip!=="body"?EASY[k]||[]:[]),...ids0,...(equip==="body"&&NOGEAR[k]?[NOGEAR[k]]:[])], easy = !kinds.includes("db")&&NOGEAR[k];
      const ok = [...new Set(easy?[NOGEAR[k],...ids]:ids)].filter(id=>kinds.includes(map[id].kind)&&!(equip==="body"&&GEAR_BW.includes(id))&&!ex.some(e=>e.id===id)), at = id => ok.indexOf(id);
      const id = neu||easy ? ok[0] : [...ok].sort((a,b)=>(used[a]||0)-(used[b]||0)||at(a)-at(b))[0]; if (!id) continue;
      const e = map[id]; let [sets,lo,hi,rir,rest] = GOALS[goal][1][type]||(type==="pow"?[3,3,5,3,120]:GOALS[goal][1].sec);
      if (neu) { const [a,b,p] = {strength:[6,10,120],muscle:[10,15,90]}[goal]||[8,12,90]; sets = vol?Math.min(4,vol+(type==="iso"&&vol>1?1:2)):Math.min(sets,2); lo = Math.max(lo,a); hi = Math.max(hi,b); rir = vol?2:3; rest = p; }
      const long = goal==="endure"&&focus.some(m=>FOCUS[m]===k&&e.p.includes(m)); if (long) [sets,lo,hi,rir,rest] = LONG;
      else if (focus.some(m=>e.p.includes(m))) sets = Math.min(5,sets+1);
      if (type==="iso"&&iso==="more"||type!=="iso"&&comp==="more"&&sets<4) sets = Math.min(4,sets+1);
      if (e.kind==="bw"&&!e.jump&&!long) { lo = Math.max(lo,5); hi = Math.max(hi,e.nw?20:12); }
      if (id==="swing") { lo = 10; hi = 15; } if (id==="pushpress") { lo = 3; hi = 5; }
      const c = {id,sets,lo,hi,rir,rest,...(goal==="keep"?{prog:"keep"}:{})}, kN = ex.filter(x=>!isCa(x.id)).length;
      if (kN>=(caT?2:3) && ex.reduce((a,x)=>a+(isCa(x.id)?0:cfgMin(x)),0)+caT+cfgMin(c)>budget) continue;
      ex.push(c); used[id] = (used[id]||0)+1;
    }
    while (dayMin(d)>budget && ex.some(e=>e.sets>2&&!isCa(e.id))) ex.filter(e=>!isCa(e.id)).reduce((a,b)=>b.sets>=a.sets?b:a).sets--;
    return d;
  }).filter(d=>d.ex.length);
  const nm = MIX[goal]?GOALS[goal][0]:equip==="body"?"Ganzkörper ohne Geräte":{1:"Ganzkörper",2:"Ganzkörper",3:"Ganzkörper",4:"Ober- und Unterkörper",5:"Oberkörper, Unterkörper, Push, Pull, Beine",6:"Push, Pull, Beine"}[N];
  return {type:"program",name:`${neu&&!MIX[goal]?"Einstieg":nm}, ${N} ${N===1?"Tag":"Tage"}`,days:out,...(goal==="keep"?{mode:"keep"}:{})};
}
// Auf Erhalt umstellen: gleiche Übungen, gleiches Gewicht, etwa die Hälfte der Sätze
const keepPlan = p => ({...JSON.parse(JSON.stringify(p)),mode:"keep",name:p.name.replace(/ \(Erhalt\)$/,"")+" (Erhalt)",block:0,days:p.days.map(d=>({...d,ex:d.ex.map(({back,last,drops,...c})=>({...c,sets:isCa(c.id)?c.sets:Math.min(2,Math.max(1,Math.ceil(c.sets/2))),prog:"keep"}))}))});

/* ---------- Übungen an fremden Namen erkennen ---------- */
const EQ_WORDS = [["ca",/running|treadmill|cycling|elliptical|laufen|joggen|radfahren|ergometer|crosstrainer|schwimmen|swimming/],["bar",/barbell|langhantel|\blh\b|ez[- ]?bar|sz/],["db",/dumbbell|kurzhantel|\bkh\b|kettlebell/],["ma",/cable|machine|smith|kabel|maschine|gerät|multipresse/],["bw",/bodyweight|body weight|weighted|assisted|körpergewicht/]];
const kindOf = s => EQ_WORDS.find(([,r])=>r.test(s.toLowerCase()))?.[0];
const base = s => s.toLowerCase().replace(/\(.*?\)/g," ").replace(/barbell|dumbbell|langhantel|kurzhantel|\b(lh|kh)\b/g," ").replace(/[^a-zäöüß]+/g," ").replace(/\b(\w{4,})s\b/g,"$1").trim();
const noGear = s => nameKey(s).split(" ").filter(w=>!/^(barbell|dumbbell|cable|machine|langhantel|kurzhantel|kabel|maschine|lh|kh|weighted|bodyweight)$/.test(w)).join(" ");
function matcher(custom=[]) {
  const T = []; for (const e of [...EXERCISES,...custom]) for (const n of [e.name,...(ALIAS[e.id]||[])]) T.push({id:e.id,raw:n.toLowerCase().trim(),key:nameKey(n),k2:noGear(n),b:base(n),k:e.kind});
  return name => {
    const raw = name.toLowerCase().trim(), b = base(name), k = kindOf(name), k0 = nameKey(name), k2 = noGear(name), fit = t => !k||t.k===k, hit = T.find(t=>t.raw===raw)||T.find(t=>t.key===k0)||T.find(t=>t.k2===k2&&fit(t))||T.find(t=>t.b===b&&(!k||t.k===k));
    return hit?.id||null;
  };
}
const GUESS = [["Brust",/bench|chest|brust|fly|bank/],["Beinbeuger",/leg curl|deadlift|kreuzheben|hamstring|beinbeug|good ?morning/],["Quadrizeps",/squat|kniebeug|leg|lunge|bein/],["Gesäß",/glute|hip|gesäß|po\b/],["Waden",/calf|wade/],["Trizeps",/tri[cz]ep|skull|pushdown/],["Bizeps",/bi[cz]ep|curl/],["Schultern",/shoulder|schulter|press|raise|delt|seithe/],["Rücken",/row|pull|lat|back|ruder|zug|rück/],["Bauch",/ab |abs|crunch|plank|core|bauch|sit/]];
const newExercise = (name,i) => { const g = GUESS.find(([,r])=>r.test(name.toLowerCase())); return {id:"c"+Date.now().toString(36)+i.toString(36),name:name.trim().slice(0,60),kind:kindOf(name)||"ma",p:g&&kindOf(name)!=="ca"?[g[0]]:[],s:[]}; };

// Plan aus Text: Zeilen wie „Bankdrücken 3x8-12“, alles andere ist ein Tagesname
function parsePlan(text, custom=[]) {
  const find = matcher(custom), days = [], neu = []; let d = null, grp = null;
  for (let line of text.split(/\r?\n/)) {
    line = line.replace(/^[\s\-*•#>|]+|[*_|]+/g," ").replace(/^\s*\d+[.)]\s+/,"").trim(); if (!line) continue;
    const ab = line.match(/^([A-H])\d[.):]?\s+(?=.*\d\s*[x×*])/); if (ab) line = line.slice(ab[0].length); // „A1) Bankdrücken 4x6“ und „A2) Rudern 4x8“ gehören zusammen
    line = line.replace(/(\d\s*(?:x|×|\*|sätze?|sets?)\s*)(?:amrap|max\b)/i,"$18-20 AMRAP"); // „3 x AMRAP“
    const m = line.match(/(\d{1,2})\s*(?:x|×|\*|sätze?\s*(?:mit|à|a|zu|x)?|sets?\s*(?:of|x)?)\s*(\d{1,2})(?:\s*(?:-|–|bis|to)\s*(\d{1,2}))?/i);
    const mi = !m&&line.match(/(\d{1,3})(?:\s*(?:-|–|bis)\s*(\d{1,3}))?\s*min/i), cid = mi&&find(line.slice(0,mi.index).replace(/[:,\-–(]+\s*$/,"").trim()||line.slice(mi.index+mi[0].length).trim()); // „Laufen 30 min“
    if (cid&&isCa(cid)) { if (!d) { d = {id:"t0",name:"Tag 1",ex:[]}; days.push(d); } d.ex.push({id:cid,sets:1,lo:+mi[1],hi:Math.max(+mi[1],+(mi[2]||mi[1])),rir:2,rest:0}); grp = null; continue; }
    if (!m) { grp = null; if (/^(pause|hinweis|notiz|ziel|rest)\b/i.test(line)) continue; d = {id:"t"+days.length,name:line.replace(/[:\s]+$/,"").slice(0,40),ex:[]}; days.push(d); continue; }
    const name = (line.slice(0,m.index)||line.slice(m.index+m[0].length)).replace(/[:,\-–(]+\s*$/,"").trim(); if (!name) continue;
    if (!d) { d = {id:"t0",name:"Tag 1",ex:[]}; days.push(d); }
    let id = find(name)||neu.find(e=>e.name.toLowerCase()===name.toLowerCase())?.id; if (!id) { const e = newExercise(name,neu.length); neu.push(e); id = e.id; }
    const lo = Math.max(1,+m[2]), hi = Math.max(lo,+(m[3]||m[2])), rir = line.match(/rir\s*(\d)/i), rest = line.match(/(\d+)\s*(min|sek|s(?![a-zäöü]))/i);
    d.ex.push({id,sets:Math.max(1,Math.min(10,+m[1])),lo,hi,rir:rir?Math.min(5,+rir[1]):2,rest:rest?Math.min(900,+rest[1]*(/min/i.test(rest[2])?60:1)):120});
    const eg = line.match(/\(\s*(\d{1,2}\s*[-–]\s*\d{1,2}(?:\s*[,\/]\s*\d{1,2}\s*[-–]\s*\d{1,2})+)\s*\)/); // „2x6-10 (6-8, 8-10)“: eigener Bereich je Satz
    if (eg) { const c = d.ex.at(-1); if (c.sets>1) setRg(c,eg[1].split(/[,\/]/).map(x=>x.split(/[-–]/).map(Number)).map(([a,b])=>({lo:Math.max(1,Math.min(a,b)),hi:Math.max(a,b,1)})).slice(0,c.sets)); }
    if (/amrap|so viele wie möglich/i.test(line)||line[m.index+m[0].length]==="+") d.ex.at(-1).last = "am"; else if (/\bdrop/i.test(line)) { const c = d.ex.at(-1); c.last = "drop"; if (/(2|zwei|two)\s*x?\s*drop/i.test(line)) c.drops = 2; }
    if (ab&&ab[1]===grp) d.ex.at(-2).ss = "1"; if (ab&&/wechsel|altern/i.test(line)) d.ex.at(-1).sp = Math.min(600,rest?d.ex.at(-1).rest:90); grp = ab?ab[1]:null;
  }
  for (const d of days) d.ex.forEach((c,i)=>{ if (!c.ss&&!d.ex[i-1]?.ss) delete c.sp; });
  return {days:days.filter(d=>d.ex.length),neu};
}

/* ---------- CSV ---------- */
function parseCSV(text) {
  text = text.replace(/^\ufeff/,""); const first = text.slice(0,(text+"\n").search(/[\r\n]/)), sep = [";","\t",","].reduce((a,b)=>first.split(b).length>first.split(a).length?b:a), rows = []; let row = [], v = "", q = false;
  for (let i=0; i<text.length; i++) { const c = text[i];
    if (q) { if (c==='"') { if (text[i+1]==='"') { v += '"'; i++; } else q = false; } else v += c; }
    else if (c==='"') q = true; else if (c===sep) { row.push(v); v = ""; } else if (c==="\n"||c==="\r") { if (c==="\r"&&text[i+1]==="\n") i++; row.push(v); v = ""; if (row.some(x=>x!=="")) rows.push(row); row = []; } else v += c; }
  row.push(v); if (row.some(x=>x!=="")) rows.push(row); return rows;
}
const MON = {jan:0,feb:1,mar:2,mär:2,mrz:2,apr:3,may:4,mai:4,jun:5,jul:6,aug:7,sep:8,oct:9,okt:9,nov:10,dec:11,dez:11};
function csvDate(s) {
  s = String(s).trim(); let m = s.match(/^(\d{4})-(\d\d)-(\d\d)(?:[T ](\d\d?):(\d\d)(?::(\d\d))?)?/); if (m) return new Date(+m[1],m[2]-1,+m[3],+(m[4]??12),+(m[5]||0),+(m[6]||0));
  const t = s.match(/(\d\d?):(\d\d)\s*(am|pm)?/i); let h = t?+t[1]:12; if (/pm/i.test(t?.[3])&&h<12) h += 12; if (/am/i.test(t?.[3])&&h===12) h = 0;
  const D = s.match(/^(\d\d?)\.?\s+([a-zäöü]{3})[a-zäöü]*\.?,?\s+(\d{4})/i), U = s.match(/^([a-zäöü]{3})[a-zäöü]*\.?\s+(\d\d?),?\s+(\d{4})/i), [d,mo,y] = D?[D[1],D[2],D[3]]:U?[U[2],U[1],U[3]]:[];
  const k = MON[mo?.toLowerCase()]; return k==null?null:new Date(+y,k,+d,h,t?+t[2]:0);
}
const LB = .45359237, csvNum = v => { v = String(v??"").trim(); if (!v) return null; if (/,\d{1,2}$/.test(v)) v = v.replace(/\./g,"").replace(",","."); const n = Number(v.replace(/,/g,"")); return Number.isFinite(n)?n:null; };
// Liest Exporte von Hevy und Strong. unitUnknown: Datei nennt keine Einheit, bitte nachfragen.
function importCSV(text, custom=[], lbs=false, asCa=[]) { // asCa: Namen, die auf Nachfrage als Ausdauer gelten
  const R = parseCSV(text), H = (R.shift()||[]).map(h=>h.trim().toLowerCase()), col = (...n) => { for (const k of n) { const i = H.findIndex(h=>h===k||h.startsWith(k+" (")); if (i>=0) return i; } return -1; };
  const hevy = H.includes("exercise_title"), strong = !hevy&&H.includes("exercise name")&&H.includes("set order"); if (!hevy&&!strong) return null;
  const C = hevy ? {t:col("title"),d:col("start_time"),e:col("end_time"),x:col("exercise_title"),n:col("exercise_notes"),wn:col("description"),o:col("set_type"),w:col("weight_kg","weight_lbs","weight_lb"),r:col("reps"),p:col("rpe"),sc:col("duration_seconds"),km:col("distance_km","distance_miles")}
    : {t:col("workout name"),d:col("date"),e:-1,x:col("exercise name"),n:col("notes"),wn:col("workout notes"),o:col("set order"),w:col("weight"),r:col("reps"),p:col("rpe"),u:col("weight unit"),sc:col("seconds"),km:col("distance"),du:col("duration","workout duration")};
  const head = H[C.w]||"", known = hevy||/kg|lb/.test(head)||C.u>=0, isLb = r => C.u>=0?/lb/i.test(r[C.u]):known?/lb/.test(head):lbs;
  const find = matcher(custom), neu = [], S = {}; let skipped = 0; const hold = {}, names = new Set();
  for (const r of R) {
    const g = k => C[k]>=0?(r[C[k]]??"").trim():"", o = g("o").toLowerCase(), name = g("x"), d = csvDate(g("d")), sec = csvNum(g("sc")), rep0 = csvNum(g("r")), reps = !(rep0>0)&&sec>0&&isHold(find(name))?sec:rep0;
    const caId = !(reps>0)&&sec>=60&&d&&!/rest|note/.test(o)&&find(name), km0 = csvNum(g("km")), own = !(reps>0)&&!caId&&name&&d&&!/rest|note/.test(o)&&(sec>=300||sec>=60&&(km0>0||asCa.includes(name))), isC = own||caId&&isCa(caId);
    if (!(reps>0)&&sec>=60&&sec<300&&!(km0>0)&&!caId&&name&&d&&!/rest|note/.test(o)) hold[name] = (hold[name]||0)+1;
    if (/rest|note/.test(o)||!name||!d||!(reps>0)&&!isC) { skipped++; continue; }
    let w = csvNum(g("w"))??0; if (w<0||w>1500) { skipped++; continue; } if (isLb(r)) w = Math.round(w*LB*4)/4; else w = Math.round(w*100)/100;
    let id = find(name)||neu.find(e=>e.name.toLowerCase()===name.toLowerCase().slice(0,60))?.id; if (!id) { const e = newExercise(name,neu.length); if (own) { e.kind = "ca"; e.p = []; CARDIO.add(e.id); } neu.push(e); id = e.id; } names.add(id);
    const start = d.getTime(), key = "s-"+start, end = hevy?csvDate(g("e"))?.getTime():(m=>m?start+((+m[1]||0)*60+(+m[2]||0))*6e4:null)(g("du").match(/^(?:(\d+)h)?\s*(?:(\d+)m)?$/));
    const s = S[key] ||= {type:"s",id:key,date:iso(d),start,end:end||null,dayId:null,name:g("t")||"Training",bw:null,src:hevy?"Hevy":"Strong",ex:[],wn:g("wn")};
    let e = s.ex.find(e=>e.id===id); if (!e) s.ex.push(e = {id,note:"",sets:[]}); if (g("n")&&!e.note) e.note = g("n").slice(0,500);
    const rpe = csvNum(g("p")); e.sets.push({w,r:Math.round(reps),rir:rpe>=5&&rpe<=10?Math.min(5,Math.round(10-rpe)):/fail|^f$/.test(o)?0:null,warm:/warm|^w$/.test(o),done:true,.../drop|^d$/.test(o)?{drop:true}:{}}); if (isC) { const x = e.sets.at(-1), km = csvNum(g("km"))*(/mile/.test(H[C.km]||"")?1.609:1); Object.assign(x,{w:0,r:Math.max(1,Math.round(sec/60)),rir:null}); if (km>0) x.km = Math.round(km*100)/100; }
  }
  const list = Object.values(S).sort((a,b)=>a.start-b.start); return {app:hevy?"Hevy":"Strong",sessions:list,neu,skipped,hold:Object.keys(hold),unitUnknown:!known,known:names.size-neu.length};
}
// TCX-Datei von Polar Flow, Garmin und anderen: Zeit, Strecke und Puls je Einheit
function parseTCX(text) {
  const tag = (s,t) => s.match(new RegExp(`<(?:\\w+:)?${t}[^>]*>([\\s\\S]*?)</(?:\\w+:)?${t}>`))?.[1], all = (s,t) => [...s.matchAll(new RegExp(`<(?:\\w+:)?${t}(?:\\s[^>]*)?>[\\s\\S]*?</(?:\\w+:)?${t}>`,"g"))].map(m=>m[0]);
  return all(text,"Activity").map(a=>{ const laps = all(a,"Lap"), at = new Date((tag(a,"Id")||laps[0]?.match(/StartTime="([^"]+)"/)?.[1]||"").trim()), val = (l,t) => +tag(tag(l,t)||"","Value")||0; if (isNaN(at)||!laps.length) return null;
    const head = l => l.split(/<(?:\w+:)?Track[\s>]/)[0], S = laps.map(l=>({s:+tag(head(l),"TotalTimeSeconds")||0,m:+tag(head(l),"DistanceMeters")||0,hr:val(head(l),"AverageHeartRateBpm"),mx:val(head(l),"MaximumHeartRateBpm")})), sec = S.reduce((x,l)=>x+l.s,0), wh = S.filter(l=>l.hr), hs = wh.reduce((x,l)=>x+l.s,0); let hr = hs?wh.reduce((x,l)=>x+l.hr*l.s,0)/hs:0, mx = Math.max(0,...S.map(l=>l.mx));
    if (!hr) { const P = all(a,"HeartRateBpm").map(p=>+tag(p,"Value")).filter(v=>v>30&&v<250); if (P.length) { hr = P.reduce((x,v)=>x+v,0)/P.length; mx = P.reduce((x,v)=>Math.max(x,v),0); } }
    return sec<60?null:{start:at.getTime(),date:iso(at),sport:{Running:"run",Biking:"bike"}[a.match(/Sport="(\w+)"/)?.[1]]||null,min:Math.round(sec/60),km:Math.round(S.reduce((x,l)=>x+l.m,0)/10)/100,hr:Math.round(hr)||null,mx:mx||null}; }).filter(Boolean);
}
const q = v => /[",;\n\r]/.test(v)?`"${String(v).replace(/"/g,'""')}"`:String(v);
// strong: Aufbau wie ein Strong-Export (Kilogramm). Sonst Tabelle für Excel und Numbers mit deutschem Komma.
function exportCSV(sessions, days, exMap, strong) {
  const by = Object.fromEntries(days.map(d=>[d.date,d])), L = [], de = v => v==null?"":String(v).replace(".",",");
  // Zeilen, die eine Tabelle als Formel lesen würde, bekommen ein Hochkomma.
  const safe = v => /^[=+\-@\t]/.test(v)?"'"+v:v;
  L.push(strong?"Date,Workout Name,Duration,Exercise Name,Set Order,Weight,Reps,Distance,Seconds,Notes,Workout Notes,RPE":"Datum;Training;Übung;Satz;Aufwärmen;Gewicht kg;Wiederholungen;In Reserve;Geschätztes Maximum;Notiz zur Übung;Notiz zum Tag;Schlaf;Energie;Markierungen;Minuten;Kilometer;Puls;Körpergewicht;Körperfett %;Sekunden gehalten");
  for (const s of sessions) for (const e of s.ex) e.sets.filter(x=>x.done&&x.r>0).forEach((x,i)=>{
    const t = new Date(s.start||day(s.date).getTime()), m = s.end&&s.start?Math.max(1,Math.round((s.end-s.start)/6e4)):60, n = exMap[e.id]?.name||e.id, d = by[s.date]||{};
    L.push(strong?[`${s.date} ${pad(t.getHours())}:${pad(t.getMinutes())}:${pad(t.getSeconds())}`,s.name,m>=60?`${Math.floor(m/60)}h ${m%60}m`:`${m}m`,ALIAS[e.id]?.[0]||n,x.warm?"W":x.drop?"D":i+1-e.sets.slice(0,i).filter(y=>y.warm).length,x.w||0,isCa(e.id)||isHold(e.id)?0:x.r,isCa(e.id)?x.km||0:0,isCa(e.id)?x.r*60:isHold(e.id)?x.r:0,e.note||"",d.note||"",x.rir==null?"":10-x.rir].map(q).join(",")
      :[s.date,safe(s.name),safe(n),i+1,x.warm?"ja":"",de(x.w||0),isCa(e.id)||isHold(e.id)?"":x.r,x.rir??"",x.warm||isCa(e.id)||NOLOAD.has(e.id)?"":de(Math.round(e1rm(x.w||0,x.r,x.rir)*10)/10),safe(e.note||""),safe(d.note||""),d.sleep||"",d.energy||"",(d.tags||[]).join(", "),isCa(e.id)?x.r:"",de(x.km),x.hr||"",de(d.bw),de(d.bf),isHold(e.id)?x.r:""].map(q).join(";"));
  });
  return (strong?"":"\ufeff")+L.join("\r\n")+"\r\n";
}
if (typeof module !== "undefined") module.exports = {canFocus,canCardio,focusEx,FOCUS_MAX,parseTCX,keepPlan,prefer,caMin,cfgMin,GOAL_TXT,MIX,buildPlan,parsePlan,importCSV,exportCSV,parseCSV,csvDate,matcher,dayMin,SPLITS,EQUIP,GOALS,FOCUS};
