// Übungen: [id, Name, Gerät, Hauptmuskeln, Nebenmuskeln]
// Gerät: bar = Langhantel, db = Kurzhantel, ma = Maschine/Kabel, bw = Körpergewicht, ca = Ausdauer (Wiederholungen sind dann Minuten)
// Merkmal nw: ohne Zusatzgewicht gedacht, es zählen nur Wiederholungen. jump: Schnellkraft, hier zählt Qualität statt Steigerung.
const MUSCLES = ["Brust","Rücken","Schultern","Bizeps","Trizeps","Quadrizeps","Beinbeuger","Gesäß","Waden","Bauch"];
const KINDS = {bar:"Langhantel", db:"Kurzhantel", ma:"Maschine oder Kabel", bw:"Körpergewicht", ca:"Ausdauer"};
const STEP = {bar:2.5, db:2, ma:2.5, bw:2.5, ca:1};
const EXERCISES = [
["bench","Bankdrücken","bar","Brust","Trizeps,Schultern"],
["incbench","Schrägbankdrücken","bar","Brust","Schultern,Trizeps"],
["cgbench","Enges Bankdrücken","bar","Trizeps","Brust,Schultern"],
["dbbench","Kurzhantel-Bankdrücken","db","Brust","Trizeps,Schultern"],
["incdb","Kurzhantel-Schrägbankdrücken","db","Brust","Schultern,Trizeps"],
["chestpress","Brustpresse","ma","Brust","Trizeps,Schultern"],
["fly","Kabel-Fliegende","ma","Brust",""],
["dip","Dips","bw","Brust,Trizeps","Schultern"],
["pushup","Liegestütze","bw","Brust","Trizeps,Schultern"],
["ohp","Schulterdrücken","bar","Schultern","Trizeps"],
["dbohp","Kurzhantel-Schulterdrücken","db","Schultern","Trizeps"],
["shpress","Schulterpresse","ma","Schultern","Trizeps"],
["lat","Seitheben","db","Schultern",""],
["cablelat","Seitheben am Kabel","ma","Schultern",""],
["reardelt","Reverse Butterfly","ma","Schultern","Rücken"],
["facepull","Face Pulls","ma","Schultern","Rücken"],
["pullup","Klimmzüge","bw","Rücken","Bizeps"],
["chinup","Klimmzüge im Untergriff","bw","Rücken,Bizeps",""],
["pulldown","Latzug","ma","Rücken","Bizeps"],
["row","Langhantelrudern","bar","Rücken","Bizeps"],
["dbrow","Kurzhantelrudern","db","Rücken","Bizeps"],
["cablerow","Rudern am Kabel","ma","Rücken","Bizeps"],
["chestrow","Rudern mit Brustauflage","ma","Rücken","Bizeps"],
["deadlift","Kreuzheben","bar","Beinbeuger,Gesäß","Rücken,Quadrizeps"],
["sumo","Sumo-Kreuzheben","bar","Gesäß,Quadrizeps","Beinbeuger,Rücken"],
["rdl","Rumänisches Kreuzheben","bar","Beinbeuger","Gesäß,Rücken"],
["squat","Kniebeuge","bar","Quadrizeps","Gesäß"],
["frontsquat","Frontkniebeuge","bar","Quadrizeps","Gesäß"],
["hack","Hackenschmidt-Kniebeuge","ma","Quadrizeps","Gesäß"],
["legpress","Beinpresse","ma","Quadrizeps","Gesäß"],
["split","Bulgarische Kniebeuge","db","Quadrizeps","Gesäß"],
["lunge","Ausfallschritte","db","Quadrizeps","Gesäß"],
["legext","Beinstrecker","ma","Quadrizeps",""],
["legcurl","Beinbeuger","ma","Beinbeuger",""],
["hipthrust","Hip Thrust","bar","Gesäß","Beinbeuger"],
["calf","Wadenheben","ma","Waden",""],
["curl","Langhantel-Curls","bar","Bizeps",""],
["dbcurl","Kurzhantel-Curls","db","Bizeps",""],
["hammer","Hammer-Curls","db","Bizeps",""],
["cablecurl","Curls am Kabel","ma","Bizeps",""],
["pushdown","Trizepsdrücken am Kabel","ma","Trizeps",""],
["skull","Stirndrücken","bar","Trizeps",""],
["ohext","Trizepsstrecken über Kopf","ma","Trizeps",""],
["crunch","Crunches am Kabel","ma","Bauch",""],
["legraise","Beinheben","bw","Bauch",""],
["dbrdl","Rumänisches Kreuzheben mit Kurzhanteln","db","Beinbeuger","Gesäß,Rücken"],
["goblet","Goblet-Kniebeuge","db","Quadrizeps","Gesäß"],
["stepup","Aufsteiger auf die Bank","db","Quadrizeps,Gesäß",""],
["smithsquat","Kniebeuge an der Multipresse","ma","Quadrizeps","Gesäß"],
["legcurlsit","Beinbeuger sitzend","ma","Beinbeuger",""],
["backext","Rückenstrecker","bw","Beinbeuger,Gesäß","Rücken"],
["abduct","Abduktoren","ma","Gesäß",""],
["glutebridge","Glute Bridge mit Kurzhantel","db","Gesäß","Beinbeuger"],
["dbcalf","Wadenheben mit Kurzhantel","db","Waden",""],
["calfsit","Wadenheben sitzend","ma","Waden",""],
["pecdeck","Butterfly","ma","Brust",""],
["dbfly","Fliegende mit Kurzhanteln","db","Brust",""],
["inccp","Schrägbankpresse","ma","Brust","Schultern,Trizeps"],
["trow","T-Bar-Rudern","bar","Rücken","Bizeps"],
["pullover","Überzüge am Kabel","ma","Rücken",""],
["shrug","Schulterheben","db","Rücken",""],
["dbrear","Vorgebeugtes Seitheben","db","Schultern","Rücken"],
["preacher","Scott-Curls","bar","Bizeps",""],
["incurl","Schrägbank-Curls","db","Bizeps",""],
["dbext","Trizepsstrecken mit Kurzhantel","db","Trizeps",""],
["benchdip","Dips an der Bank","bw","Trizeps","Brust"],
["situp","Crunches","bw","Bauch",""],
["abwheel","Bauchroller","bw","Bauch",""],
["airsquat","Kniebeuge ohne Gewicht","bw","Quadrizeps","Gesäß","nw"],
["bwlunge","Ausfallschritte ohne Gewicht","bw","Quadrizeps","Gesäß","nw"],
["bridge","Beckenheben","bw","Gesäß,Beinbeuger","","nw"],
["invrow","Rudern an der Stange, waagerecht","bw","Rücken","Bizeps","nw"],
["pike","Liegestütze mit hoher Hüfte","bw","Schultern","Trizeps","nw"],
["superman","Rückenheben am Boden","bw","Rücken","Gesäß","nw"],
["bwcalf","Wadenheben ohne Gewicht","bw","Waden","","nw"],
["boxjump","Kastensprünge","bw","Quadrizeps","Gesäß,Waden","jump"],
["broadjump","Standweitsprünge","bw","Gesäß","Quadrizeps,Waden","jump"],
["pushpress","Schwungdrücken","bar","Schultern","Trizeps,Quadrizeps"],
["swing","Kettlebell-Schwünge","db","Gesäß","Beinbeuger,Rücken"],
["run","Laufen","ca","",""],
["bike","Radfahren","ca","",""],
["rower","Rudergerät","ca","",""],
["cross","Crosstrainer","ca","",""],
["walk","Zügiges Gehen","ca","",""],
["swim","Schwimmen","ca","",""],
["stairs","Treppensteigen","ca","",""],
["rope","Seilspringen","ca","",""]
].map(([id,name,kind,p,s,x]) => ({id, name, kind, p:p?p.split(","):[], s:s?s.split(","):[], ...(x?{[x]:true}:{})}));
const MORE_L = typeof MORE!=="undefined"?MORE:require("./more.js").MORE; EXERCISES.push(...MORE_L.map(m=>m.e));
// Halteübungen zählen Sekunden. Bei ihnen und bei Unterstützung sagt Gewicht mal Zahl nichts über die Leistung
const HOLD = new Set(EXERCISES.filter(e=>e.hold).map(e=>e.id)), isHold = id => HOLD.has(id), NOLOAD = new Set(EXERCISES.filter(e=>e.hold||e.assist).map(e=>e.id));
// Ausdauer erkennt man an der Übung, auch wo nur die ID bekannt ist. Eigene Übungen kommen in app.js dazu.
const CARDIO = new Set(EXERCISES.filter(e=>e.kind==="ca").map(e=>e.id)), isCa = id => CARDIO.has(id);
// Nur bei diesen Übungen ist ein Krafttrend sinnvoll
const tracks = ex => ex.kind!=="ca"&&!ex.jump&&!ex.assist&&!(ex.hold&&ex.kind!=="bw");

// Namen in Strong und Hevy. Der erste wird beim Export benutzt.
const ALIAS = {run:["Running","Treadmill","Running (Treadmill)","Joggen"],bike:["Cycling","Cycling (Indoor)","Stationary Bike","Spinning","Fahrrad"],rower:["Rowing (Machine)","Rowing Machine"],cross:["Elliptical Machine","Elliptical Trainer"],walk:["Walking","Gehen"],swim:["Swimming"],stairs:["Stair Machine","Climbing Stairs"],rope:["Jump Rope"],airsquat:["Squat (Bodyweight)","Air Squat"],bwlunge:["Lunge (Bodyweight)"],bridge:["Glute Bridge (Bodyweight)"],invrow:["Inverted Row","Inverted Row (Bodyweight)"],pike:["Pike Pushup"],superman:["Superman"],bwcalf:["Standing Calf Raise (Bodyweight)"],boxjump:["Box Jump"],broadjump:["Broad Jump"],pushpress:["Push Press"],swing:["Kettlebell Swing"],bench:["Bench Press (Barbell)"],incbench:["Incline Bench Press (Barbell)"],cgbench:["Bench Press - Close Grip (Barbell)","Close Grip Bench Press"],dbbench:["Bench Press (Dumbbell)"],incdb:["Incline Bench Press (Dumbbell)"],chestpress:["Chest Press (Machine)"],fly:["Cable Crossover","Cable Fly Crossovers","Chest Fly (Cable)"],dip:["Chest Dip","Triceps Dip","Dip"],pushup:["Push Up"],ohp:["Overhead Press (Barbell)","Shoulder Press (Barbell)","Military Press (Barbell)"],dbohp:["Shoulder Press (Dumbbell)","Overhead Press (Dumbbell)","Seated Shoulder Press (Dumbbell)"],shpress:["Shoulder Press (Machine Plates)","Seated Shoulder Press (Machine)","Shoulder Press (Machine)"],lat:["Lateral Raise (Dumbbell)"],cablelat:["Lateral Raise (Cable)","Single Arm Lateral Raise (Cable)"],reardelt:["Reverse Fly (Machine)","Rear Delt Reverse Fly (Machine)"],facepull:["Face Pull (Cable)"],pullup:["Pull Up","Pull Up (Weighted)"],chinup:["Chin Up","Chin Up (Weighted)"],pulldown:["Lat Pulldown (Cable)","Lat Pulldown (Machine)"],row:["Bent Over Row (Barbell)"],dbrow:["Bent Over One Arm Row (Dumbbell)","Bent Over Row (Dumbbell)","Dumbbell Row"],cablerow:["Seated Row (Cable)","Seated Cable Row - V Grip (Cable)","Seated Cable Row - Bar Grip","Seated Cable Row - Bar Wide Grip"],chestrow:["Seated Row (Machine)","Chest Supported Row (Machine)","Iso-Lateral Row (Machine)"],deadlift:["Deadlift (Barbell)"],sumo:["Sumo Deadlift (Barbell)","Sumo Deadlift"],rdl:["Romanian Deadlift (Barbell)"],squat:["Squat (Barbell)"],frontsquat:["Front Squat (Barbell)","Front Squat"],hack:["Hack Squat","Hack Squat (Machine)"],legpress:["Leg Press","Leg Press (Machine)","Leg Press Horizontal (Machine)"],split:["Bulgarian Split Squat","Bulgarian Split Squat (Dumbbell)"],lunge:["Lunge (Dumbbell)"],legext:["Leg Extension (Machine)"],legcurl:["Lying Leg Curl (Machine)"],hipthrust:["Hip Thrust (Barbell)"],calf:["Standing Calf Raise (Machine)","Calf Press on Leg Press","Calf Press (Machine)"],curl:["Bicep Curl (Barbell)"],dbcurl:["Bicep Curl (Dumbbell)"],hammer:["Hammer Curl (Dumbbell)"],cablecurl:["Bicep Curl (Cable)"],pushdown:["Triceps Pushdown (Cable - Straight Bar)","Triceps Pushdown","Triceps Rope Pushdown"],skull:["Skullcrusher (Barbell)"],ohext:["Triceps Extension (Cable)","Overhead Triceps Extension (Cable)"],crunch:["Cable Crunch"],legraise:["Hanging Leg Raise","Hanging Knee Raise","Leg Raise"],dbrdl:["Romanian Deadlift (Dumbbell)"],goblet:["Goblet Squat (Kettlebell)","Goblet Squat"],stepup:["Step-up","Dumbbell Step Up"],smithsquat:["Squat (Smith Machine)"],legcurlsit:["Seated Leg Curl (Machine)"],backext:["Back Extension","Back Extension (Hyperextension)"],abduct:["Hip Abductor (Machine)","Hip Abduction (Machine)"],glutebridge:["Glute Bridge (Dumbbell)","Glute Bridge"],dbcalf:["Standing Calf Raise (Dumbbell)"],calfsit:["Seated Calf Raise (Machine)","Seated Calf Raise (Plate Loaded)"],pecdeck:["Pec Deck (Machine)","Butterfly (Pec Deck)","Chest Fly (Machine)"],dbfly:["Chest Fly (Dumbbell)"],inccp:["Incline Chest Press (Machine)"],trow:["T Bar Row"],pullover:["Pullover (Cable)","Straight Arm Lat Pulldown (Cable)"],shrug:["Shrug (Dumbbell)"],dbrear:["Reverse Fly (Dumbbell)","Rear Delt Reverse Fly (Dumbbell)"],preacher:["Preacher Curl (Barbell)"],incurl:["Incline Curl (Dumbbell)","Seated Incline Curl (Dumbbell)"],dbext:["Triceps Extension (Dumbbell)","Single Arm Triceps Extension (Dumbbell)"],benchdip:["Bench Dip"],situp:["Crunch","Sit Up"],abwheel:["Ab Wheel"]};

const x = (id,sets,lo,hi,rir=2,rest=120) => ({id,sets,lo,hi,rir,rest});
const PROGRAMS = [
 {name:"Ganzkörper", info:"3 Tage pro Woche", text:"Jeder Muskel dreimal, kurze Woche. Passt, wenn du viele andere Termine hast.", days:[
  {id:"a",name:"Ganzkörper A",ex:[x("squat",3,5,8,2,180),x("bench",3,5,8,2,180),x("cablerow",3,8,12),x("lat",3,12,20,1,75),x("legcurl",2,10,15,1,90),x("dbcurl",2,10,15,1,75)]},
  {id:"b",name:"Ganzkörper B",ex:[x("rdl",3,6,10,2,180),x("ohp",3,5,8,2,180),x("pulldown",3,8,12),x("legpress",3,10,15),x("pushdown",2,10,15,1,75),x("calf",3,10,15,1,75)]},
  {id:"c",name:"Ganzkörper C",ex:[x("squat",3,8,10,2,180),x("incdb",3,8,12),x("row",3,6,10,2,150),x("legcurl",2,10,15,1,90),x("cablelat",3,12,20,1,75),x("crunch",3,10,15,1,75)]}]},
 {name:"Oberkörper und Unterkörper", info:"4 Tage pro Woche", text:"Jeder Muskel zweimal, mit einem schweren und einem leichteren Tag.", days:[
  {id:"a",name:"Oberkörper schwer",ex:[x("bench",4,4,6,2,180),x("row",4,6,8,2,150),x("ohp",3,6,8,2,150),x("pulldown",3,8,12),x("dbcurl",3,8,12,1,75),x("pushdown",3,10,15,1,75)]},
  {id:"b",name:"Unterkörper schwer",ex:[x("squat",4,4,6,2,210),x("rdl",3,6,10,2,180),x("legpress",3,8,12),x("legcurl",3,8,12,1,90),x("calf",4,8,12,1,75)]},
  {id:"c",name:"Oberkörper Volumen",ex:[x("incdb",3,8,12),x("cablerow",3,10,12),x("lat",4,12,20,1,75),x("fly",3,12,15,1,75),x("hammer",3,10,15,1,75),x("ohext",3,10,15,1,75)]},
  {id:"d",name:"Unterkörper Volumen",ex:[x("deadlift",3,4,6,2,210),x("split",3,8,12),x("legext",3,12,15,1,90),x("legcurl",3,10,15,1,90),x("crunch",3,10,15,1,75)]}]},
 {name:"Push, Pull, Beine", info:"3 bis 6 Tage pro Woche", text:"Viel Volumen pro Einheit. Die drei Tage laufen einfach im Kreis.", days:[
  {id:"a",name:"Push",ex:[x("bench",4,5,8,2,180),x("dbohp",3,8,12),x("incdb",3,8,12),x("lat",4,12,20,1,75),x("pushdown",3,10,15,1,75)]},
  {id:"b",name:"Pull",ex:[x("row",4,6,10,2,150),x("pullup",3,5,10,2,150),x("cablerow",3,10,12),x("facepull",3,12,20,1,75),x("dbcurl",4,8,12,1,75)]},
  {id:"c",name:"Beine",ex:[x("squat",4,5,8,2,180),x("rdl",3,8,10,2,150),x("legpress",3,10,15),x("legcurl",3,10,15,1,90),x("calf",4,10,15,1,75)]}]},
 {name:"Grundübungen im Wechsel", info:"3 Tage pro Woche", block:8, text:"Zwei Einheiten im Wechsel, wenige Übungen, jedes Mal ein kleines Stück schwerer. Passt, solange du noch schnell stärker wirst. Jede achte Woche ist leicht.", days:[
  {id:"a",name:"Einheit A",ex:[{...x("squat",3,5,5,2,180),prog:"lin"},{...x("bench",3,5,5,2,180),prog:"lin"},{...x("row",3,5,8,2,150),prog:"lin"},x("crunch",2,10,15,2,75)]},
  {id:"b",name:"Einheit B",ex:[{...x("squat",3,5,5,2,180),prog:"lin"},{...x("ohp",3,5,5,2,180),prog:"lin"},{...x("deadlift",2,5,5,2,210),prog:"lin"},x("pulldown",3,8,12,2,120)]}]},
 {name:"Kraftblock mit Spitzensatz", info:"4 Tage pro Woche", block:5, text:"Ein schwerer Satz, danach leichtere Sätze derselben Übung. Vier Wochen Aufbau, dann eine leichte Woche. Für alle, die ihre großen Übungen steigern wollen.", days:[
  {id:"a",name:"Kniebeuge",ex:[{...x("squat",1,3,5,1,240),back:{sets:3,pct:12,lo:5,hi:6}},x("rdl",3,6,8,2,150),x("legcurl",3,8,12,1,90),x("crunch",3,10,15,1,75)]},
  {id:"b",name:"Bankdrücken",ex:[{...x("bench",1,3,5,1,240),back:{sets:4,pct:12,lo:5,hi:6}},x("row",4,6,8,2,150),x("lat",3,12,20,1,75),x("pushdown",3,10,15,1,75)]},
  {id:"c",name:"Kreuzheben",ex:[{...x("deadlift",1,3,5,1,240),back:{sets:2,pct:15,lo:4,hi:6}},x("legpress",3,8,12,2,150),x("cablerow",3,8,12,2,120),x("calf",3,8,12,1,75)]},
  {id:"d",name:"Schulterdrücken",ex:[{...x("ohp",1,3,5,1,240),back:{sets:3,pct:12,lo:5,hi:6}},x("incdb",3,8,12,2,120),x("pullup",3,5,10,2,150),x("dbcurl",3,10,15,1,75)]}]},
 {name:"Nur Kurzhanteln", info:"3 Tage pro Woche", block:6, text:"Ganzkörper für zuhause mit Kurzhanteln und einer Bank. Jede sechste Woche ist leicht.", days:[
  {id:"a",name:"Kurzhanteln A",ex:[x("goblet",3,8,12,2,120),x("dbbench",3,8,12,2,120),x("dbrow",3,8,12,2,90),x("lat",3,12,20,1,60),x("dbcurl",2,10,15,1,60)]},
  {id:"b",name:"Kurzhanteln B",ex:[x("dbrdl",3,8,12,2,120),x("dbohp",3,8,12,2,120),x("split",3,8,12,2,90),x("dbrear",3,12,20,1,60),x("dbext",2,10,15,1,60)]},
  {id:"c",name:"Kurzhanteln C",ex:[x("lunge",3,8,12,2,90),x("incdb",3,8,12,2,120),x("dbrow",3,10,15,2,90),x("dbcalf",3,12,20,1,60),x("hammer",2,10,15,1,60)]}]},
 {name:"Ohne Geräte", info:"3 Tage pro Woche", text:"Ganzkörper nur mit deinem Körper. Steigern heißt hier mehr und langsamere Wiederholungen.", days:[
  {id:"a",name:"Körper A",ex:[x("airsquat",3,12,20,2,75),x("pushup",3,8,20,2,90),x("superman",3,10,15,2,60),x("situp",3,10,20,2,60)]},
  {id:"b",name:"Körper B",ex:[x("bwlunge",3,10,20,2,75),x("pike",3,5,12,2,90),x("bridge",3,12,20,2,60),x("bwcalf",3,15,25,1,60)]},
  {id:"c",name:"Körper C",ex:[x("airsquat",3,15,25,2,75),x("pushup",3,8,20,2,90),x("superman",3,10,15,2,60),x("situp",3,12,20,2,60)]}]}
];
const CYCLE = ["Vor der Periode","Periode","Regelschmerzen"];
const TAGS = ["Schulter zwickt","Ellenbogen zwickt","Rücken zwickt","Knie zwickt","Stress","Wenig Zeit","Muskelkater","Krank"];
// Namen vergleichbar machen: Umlaute, Bindestriche, Mehrzahl und Schreibweisen fallen weg
const FOLD = {ä:"a",ö:"o",ü:"u",ß:"ss",é:"e"};
const fold = s => s.toLowerCase().replace(/[äöüßé]/g,c=>FOLD[c]).replace(/push[- ]?downs?\b/g,"pushdown").replace(/pull[- ]?ups?\b/g,"pullup").replace(/chin[- ]?ups?\b/g,"chinup").replace(/push[- ]?ups?\b/g,"pushup").replace(/skull[- ]?crushers?\b/g,"skullcrusher").replace(/pull[- ]?downs?\b/g,"pulldown").replace(/\bflyes?\b/g,"fly").replace(/\btriceps\b/g,"tricep").replace(/\bbiceps\b/g,"bicep").replace(/one[- ]arm(ed)?\b/g,"single arm").replace(/\bt[- ]bar\b/g,"tbar").replace(/[^a-z0-9]+/g," ").trim();
const nameKey = s => [...new Set(fold(s).split(" ").map(w=>w.length>4?w.replace(/s$/,""):w))].sort().join(" ");
// Suche: jedes Wort muss vorkommen, die Reihenfolge ist egal
const SYN = [[/\bkh\b/g,"kurzhantel"],[/\blh\b/g,"langhantel"],[/\bkb\b/g,"kettlebell"],[/\bdbs?\b/g,"dumbbell"],[/\bbb\b/g,"barbell"],[/\b(bizeps|trizeps)curls?\b/g,"$1 curl"],[/\bneutral(er|em|en|e)\b/g,"neutral"],[/\beng(er|em|en|e)\b/g,"eng"],[/\bweit(er|em|en|e)\b/g,"weit"],[/\beinarmig\w*/g,"einarmig"],[/\beinbeinig\w*/g,"einbeinig"],[/\b(smith( machine)?|multi(press)?)\b/g,"multipresse"],[/\bseitheber?n?\b/g,"seitheben"]];
const ohneEnde = w => w.length>5?w.replace(/(en|n|e|s)$/,""):w;
const LEER = new Set("mit am an der dem im in the with on auf und griff grip arm".split(" ")), HAYS = new Map();
const findWords = (hay,q) => {
  let h = HAYS.get(hay); if (!h) HAYS.set(hay,h = " "+fold(hay)+" ");
  const go = t => { if (h.includes(t)) return true; const z = t.replace(/ /g,""); if (z.length>3&&h.split(" ").some((w,i,W)=>w&&z.startsWith(w)&&W.slice(i).join("").startsWith(z))) return true; for (const [r,x] of SYN) t = t.replace(r,x); const L = t.split(" ").filter(w=>!LEER.has(w)); return L.length>0&&L.every(w=>h.includes(w.length<3?" "+w:ohneEnde(w))); };
  const t = fold(q); return !t||go(t)||/[aou]e/.test(t)&&go(t.replace(/([aou])e/g,"$1"));
};
// Namen, wie sie in Boostcamp-Programmen stehen
const BOOST = {rower:["1km Row"],situp:["Abs Crunch (Bodyweight)","Abs Crunch"],crunchm:["Abs Crunch (Machine)"],crunchw:["Abs Crunch (Weighted)"],altcurl:["Alternating Dumbbell Curl"],row:["Barbell Row"],lowfly:["Cable Fly (Low To High)"],highfly:["Cable Fly (High To Low)"],cablerow:["Cable Low Row","Seated Cable Row","Rudern am Kabel mit engem Griff"],dbrowinc:["Chest Supported Row (Dumbbell)"],cgsmith:["Close Grip Bench Press (Smith Machine)"],cgbench:["Bench Press (Close Grip)"],kbrow:["Double KB Alternating Bent Over Rows"],kbpress:["Double KB Alternating Overhead Press","Overhead Press (Kettlebell)"],pulldb:["Dumbbell Bench Pullover"],bayes:["Face Away Cable Curl","Bayesian Curl"],farmer:["Farmer's Walk (Weighted)","Farmer's Walk"],sqheel:["Heel Elevated Squats","Heel Elevated Squat"],legcurl:["Hamstring Curl","Leg Curl"],planktap:["High Plank Shoulder Taps"],adduct:["Hip Adductor (Machine)"],abduct:["Hip Abductor (Machine)"],backext:["Hyperextension"],swing:["KB Swings"],pullover:["Lat Prayer","Lat Pullover","Standing Pullover (Cable)","Straight Arm Pulldown"],latly:["Lying Side Lateral Raise"],neckfl:["Neck Flexion","Neck Curl"],neckex:["Neck Extension"],latone:["One Arm Lateral Raise (Cable)"],dbext:["Overhead Extension (Dumbbell)","Overhead Tricep Extension (Dumbbell)"],dbfly:["Pec Fly (Dumbbell)"],pullthru:["Pull Through (Cable)"],rearcab:["Rear Delt Fly (Cable)","Reverse Cable Flye"],dbrear:["Rear Delt Fly (Dumbbell)"],reardelt:["Rear Delt Fly (Machine)","Reverse Pec Deck"],renegade:["Renegade Rows"],crunchrev:["Reverse Abs Crunch (Bodyweight)"],revcurldb:["Reverse Bicep Curl (Dumbbell)"],revcurlcab:["Reverse Cable Curl"],pdrev:["Reverse Grip Push Down"],run:["Run"],walk:["Walk"],seatfly:["Seated Chest Fly (Cable)"],dipmach:["Seated Dip (Machine)"],seatcurl:["Seated Dumbbell Curl"],legcurlsit:["Seated Hamstring Curl"],ohpsmith:["Seated Military Press (Smith Machine)","Shoulder Press Smith Machine"],rowwide:["Seated Wide-Grip Row (Cable)"],pdsingle:["Single Arm Pushdown","Single Arm Tricep Extension (Cable)"],dbrow:["Single Arm Row (Dumbbell)"],rowone:["Single Arm Row (Cable)"],skull:["Skull Crusher","Skull Crusher (Barbell)"],skullez:["Skull Crusher (EZ Bar)"],skulldb:["Skull Crusher (Dumbbell)"],stairs:["Stair Climber"],dbohp:["Standing Shoulder Press (Dumbbell)"],dbseat:["Seated Shoulder Press (Dumbbell)","Seated Overhead Press (Dumbbell)"],calf:["Straight Leg Calf Raise"],pdrope2:["Tricep Rope Push Down (Cable)"],pdunder:["Underhand Lat Pulldown"],pdvbar:["V-Handle Tricep Pushdown (Cable)"],pdwide:["Wide Grip Lat Pulldown"],pdclose:["Lat Pulldown (Close Grip)"],pdneutral:["Lat Pulldown (Neutral Grip)"],puwide:["Wide Grip Pull-Up"],puneutral:["Pull-Up (Neutral Grip, Weighted)","Pull-Up (Neutral Grip, Bodyweight)","Pull-Up (Neutral Grip)"],puassist:["Pull-Up (Assisted)"],chinassist:["Chin-Up (Assisted)"],dipassist:["Dip (Assisted)"],calfpress:["Calf Raise (Leg Press)"],capt:["Leg Raise (Captain's Chair)"],shpress:["Overhead Press (Machine)"],preachdb:["Preacher Curl (Dumbbell)"],preachm:["Preacher Curl (Machine)"],situpf:["Sit Up"],lungewalk:["Walking Lunge (Dumbbell)"],trimach:["Tricep Extension (Machine)"]};
{ const seen = new Set(Object.values(ALIAS).flat().map(n=>n.toLowerCase())); for (const {e,al} of MORE_L) { const L = al.filter(n=>n&&!seen.has(n.toLowerCase())); L.forEach(n=>seen.add(n.toLowerCase())); ALIAS[e.id] = L.length?L:[e.name]; } }
for (const [id,L] of Object.entries(BOOST)) { for (const n of L) for (const k in ALIAS) if (k!==id&&ALIAS[k].length>1) ALIAS[k] = ALIAS[k].filter(m=>m.toLowerCase()!==n.toLowerCase()); (ALIAS[id] ||= []).push(...L.filter(n=>!ALIAS[id].includes(n))); }
if (typeof module !== "undefined") module.exports = {nameKey,findWords,CYCLE,isHold,NOLOAD,CARDIO,isCa,tracks,ALIAS,MUSCLES,KINDS,STEP,EXERCISES,PROGRAMS,TAGS};
