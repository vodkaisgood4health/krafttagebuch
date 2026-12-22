// Bewegungsbilder: eine gezeichnete Figur zwischen zwei Haltungen, aus Winkeln und festen Punkten berechnet. Keine fremden Bilder.
// Winkel: 0 zeigt nach unten, 90 nach vorn (rechts), 180 nach oben. v: s Seite, f vorn, h Blick vom Kopfende. A Anfang, B Ende.
// p Hüfte, t Oberkörper, a Arm [Ober, Unter], h Hand fest, l Bein [Ober, Unter], f Fuß fest, ln gestreckter Körper ab Fuß [x,y,Winkel]. Zusatz 2: zweites Bein, zweiter Arm.
// c Kabelrolle, b Bänke und Geräte [x1,y1,x2,y2,Breite], bar feste Stange, on Gewicht an Schulter (s) oder Hüfte (p). m Bewegung, x häufiger Fehler.
const POSES = (()=>{
  const up = [104,73], ft = [104,146], seat = [[84,117,120,117,7],[88,117,82,60,7],[100,120,100,150,5]], flat = [[56,113,136,113,8],[66,113,66,150,5],[128,113,128,150,5]], sit = {p:[104,108],f:[142,146]};
  const st = {p:up,t:178,f:ft}, hang = "langsam und ganz strecken";
  return {
  bench:{b:flat,A:{p:[128,103],t:-90,f:[164,146],a:[178,180]},B:{p:[128,103],t:-90,f:[164,146],a:[62,180]},m:"Kontrolliert zur Brust senken, dann kräftig hochdrücken.",x:"Die Ellenbogen stehen im rechten Winkel ab. Besser etwas näher am Körper."},
  incline:{b:[[84,124,126,124,8],[88,122,62,82,8],[104,124,104,150,5]],A:{p:[112,114],t:-142,f:[150,146],a:[176,180]},B:{p:[112,114],t:-142,f:[150,146],a:[40,178]},m:"Zur oberen Brust senken und senkrecht nach oben drücken.",x:"Die Bank steht zu steil, dann arbeiten vor allem die Schultern."},
  decline:{b:[[60,122,132,100,8],[72,122,72,150,5],[128,104,128,150,5]],A:{p:[128,92],t:-73,f:[162,118],a:[178,180]},B:{p:[128,92],t:-73,f:[162,118],a:[70,180]},m:"Zur unteren Brust senken, dann hochdrücken.",x:"Ohne festen Halt der Füße anfangen."},
  floorp:{A:{p:[128,138],t:-90,f:[164,146],a:[178,180]},B:{p:[128,138],t:-90,f:[164,146],a:[84,180]},m:"Senken, bis die Oberarme den Boden berühren, kurz ruhen, hochdrücken.",x:"Die Ellenbogen auf den Boden fallen lassen."},
  mpress:{b:seat,A:{...sit,t:178,a:[20,95]},B:{...sit,t:178,a:[86,90]},m:"Nach vorn drücken und langsam zurückführen, bis die Brust gedehnt ist.",x:"Die Schultern wandern nach vorn. Rücken am Polster lassen."},
  cpress:{c:[30,40],A:{p:[104,74],t:168,f:[122,146],f2:[78,146],a:[-8,95]},B:{p:[108,74],t:168,f:[122,146],f2:[78,146],a:[84,90]},m:"Nach vorn drücken, bis die Arme fast gestreckt sind, langsam zurück.",x:"Der Oberkörper dreht oder kippt mit."},
  fly:{v:"f",fw:1,A:{p:73,h:[65,31]},B:{p:73,h:[5,50]},m:"Die Arme im Bogen vor der Brust zusammenführen, langsam öffnen.",x:"Aus der Bewegung wird ein Drücken. Der Winkel im Ellenbogen bleibt gleich."},
  lfly:{v:"h",A:{a:[165,176]},B:{a:[84,104]},m:"Die Arme weit nach außen senken, bis die Brust dehnt, im Bogen zurück.",x:"Zu schwer wählen, dann wird ein Drücken daraus."},
  pushup:{A:{ln:[34,142,112.5],h:[140,147]},B:{ln:[34,142,97],h:[140,147]},m:"Die Brust fast bis zum Boden senken, dann hochdrücken.",x:"Die Hüfte hängt durch. Bauch und Gesäß anspannen."},
  kpushup:{A:{p:[94,118],t:113,l:[-58,-120],h:[136,147]},B:{p:[98,130],t:98,l:[-72,-120],h:[136,147]},m:"Die Brust fast bis zum Boden senken, dann hochdrücken.",x:"Die Hüfte bleibt hinten. Knie, Hüfte und Schultern bilden eine Linie."},
  ipushup:{b:[[128,112,170,112,9],[150,112,150,150,5]],A:{ln:[34,142,131],h:[140,108]},B:{ln:[34,142,118],h:[140,108]},m:"Die Brust zur Kante senken, dann hochdrücken.",x:"Die Hüfte hängt durch."},
  dpushup:{b:[[16,108,52,108,9],[34,108,34,150,5]],A:{ln:[34,102,92],h:[152,147]},B:{ln:[34,102,76],h:[146,147]},m:"Die Brust Richtung Boden senken, dann hochdrücken.",x:"Der Kopf sinkt vor der Brust ab."},
  pike:{A:{p:[92,84],t:52,f:[46,142],h:[150,146]},B:{p:[96,92],t:66,f:[46,142],h:[150,146]},m:"Den Kopf zwischen den Händen zum Boden senken und wieder hochdrücken.",x:"Die Hüfte sinkt ab und es wird ein normaler Liegestütz."},
  hspu:{b:[[134,-20,134,150,4]],A:{p:[118,50],t:2,l:[176,178],h:[116,147],n:0},B:{p:[118,76],t:2,l:[176,178],h:[116,147],n:0},eb:-1,m:"Langsam absenken, bis der Kopf den Boden fast berührt, dann hochdrücken.",x:"Ins Hohlkreuz fallen. Bauch und Gesäß fest anspannen."},
  dip:{b:[[84,88,130,88,5],[128,88,128,150,4]],A:{p:[104,80],t:172,l:[14,-70],h:[108,84]},B:{p:[98,101],t:156,l:[18,-76],h:[108,84]},eb:-1,m:"Absenken, bis die Oberarme etwa waagerecht sind, dann hochdrücken.",x:"Zu tief gehen, obwohl die Schulter vorn zieht."},
  bdip:{b:[[62,104,92,104,9],[76,104,76,150,5]],A:{p:[104,98],t:178,f:[160,146],h:[88,100]},B:{p:[108,116],t:172,f:[160,146],h:[88,100]},eb:-1,m:"Das Gesäß nah an der Bank absenken und wieder hochdrücken.",x:"Zu tief gehen, wenn die Schulter vorn zieht."},
  ohp:{v:"f",A:{p:73,a:[28,172]},B:{p:73,a:[170,178]},m:"Senkrecht nach oben drücken, bis die Arme gestreckt sind, langsam senken.",x:"Ins Hohlkreuz ausweichen. Bauch und Gesäß anspannen."},
  sohp:{v:"f",sit:1,A:{p:106,a:[52,172]},B:{p:106,a:[168,178]},m:"Nach oben drücken, bis die Arme fast gestreckt sind, langsam senken.",x:"Der untere Rücken löst sich vom Polster."},
  lat:{v:"f",A:{p:73,a:[8,12]},B:{p:73,a:[84,90]},m:"Die Arme seitlich bis auf Schulterhöhe heben, langsam senken.",x:"Mit Schwung aus der Hüfte arbeiten oder die Schultern hochziehen."},
  yraise:{v:"f",A:{p:73,a:[8,12]},B:{p:73,a:[142,146]},m:"Die Arme schräg nach oben zu einem Y heben, langsam senken.",x:"Die Schultern zu den Ohren ziehen."},
  front:{A:{...st,a:[6,10]},B:{...st,a:[90,92]},m:"Die Arme nach vorn bis auf Schulterhöhe heben, langsam senken.",x:"Den Oberkörper nach hinten werfen."},
  upright:{v:"f",A:{p:73,h:[12,76]},B:{p:73,h:[12,36]},m:"Nah am Körper nach oben ziehen, die Ellenbogen führen.",x:"Höher als bis auf Schulterhöhe ziehen, das belastet die Schulter."},
  shrug:{v:"f",A:{p:73,a:[6,6]},B:{p:73,a:[6,6],su:9},m:"Die Schultern gerade nach oben ziehen, kurz halten, senken.",x:"Die Schultern kreisen."},
  rear:{v:"f",fw:1,A:{p:73,h:[8,46]},B:{p:73,h:[66,30]},m:"Die Arme weit nach hinten außen öffnen, langsam zurück.",x:"Mit Schwung aus dem Rücken arbeiten."},
  bentrear:{A:{p:[88,78],t:104,f:[104,146],a:[0,4]},B:{p:[88,78],t:104,f:[104,146],a:[-30,-12],as:.38},m:"Die Arme seitlich heben, bis sie auf Höhe des Rückens sind, langsam senken.",x:"Zu schwer wählen und mit dem Rücken ziehen."},
  face:{c:[190,28],A:{...st,h:[150,32]},B:{...st,h:[116,20]},eb:-1,m:"Den Griff zum Gesicht ziehen, die Ellenbogen gehen nach außen und hinten.",x:"Den Oberkörper nach hinten lehnen."},
  extrot:{v:"f",A:{p:73,a:[4,-62]},B:{p:73,a:[4,80]},m:"Den Unterarm langsam nach außen drehen, der Ellenbogen bleibt am Körper.",x:"Zu viel Gewicht. Hier zählt saubere Kontrolle."},
  bentrow:{A:{p:[84,80],t:118,f:[104,146],a:[0,4]},B:{p:[84,80],t:118,f:[104,146],a:[-52,10]},m:"Zum Bauch ziehen, Schulterblätter zusammen, langsam ablassen.",x:"Bei jeder Wiederholung aufrichten und Schwung holen."},
  onerow:{b:[[112,112,176,112,8],[122,112,122,150,5],[168,112,168,150,5]],A:{p:[92,82],t:106,f:[84,146],l2:[24,-88],a:[0,4],h2:[146,108]},B:{p:[92,82],t:106,f:[84,146],l2:[24,-88],a:[-58,8],h2:[146,108]},m:"Den Ellenbogen nah am Körper nach hinten oben ziehen, langsam ablassen.",x:"Den Oberkörper mitdrehen."},
  chestrow:{b:[[86,124,126,82,8],[96,120,96,150,5]],A:{p:[82,110],t:134,l:[-50,-62],a:[4,6]},B:{p:[82,110],t:134,l:[-50,-62],a:[-46,14]},m:"Die Ellenbogen nach hinten ziehen, Schulterblätter zusammen, langsam ablassen.",x:"Die Brust hebt vom Polster ab."},
  seatrow:{b:[[78,118,112,118,8],[94,118,94,150,5],[160,112,160,146,6]],c:[186,92],A:{p:[96,108],t:170,f:[152,132],a:[74,84]},B:{p:[96,108],t:180,f:[152,132],a:[-24,82]},m:"Den Griff zum Bauch ziehen, Schulterblätter zusammen, langsam nach vorn lassen.",x:"Mit dem ganzen Oberkörper schaukeln."},
  invrow:{bar:[34,62],A:{ln:[146,142,-105],h:[34,62],fd:160},B:{ln:[146,142,-121],h:[34,62],fd:150},m:"Die Brust zur Stange ziehen, Schulterblätter zusammen, langsam strecken.",x:"Die Hüfte hängt durch."},
  pulldown:{v:"f",sit:1,cv:-34,A:{p:112,a:[160,166]},B:{p:112,a:[34,158]},m:"Zur oberen Brust ziehen, die Ellenbogen gehen nach unten, langsam strecken.",x:"Weit nach hinten lehnen und mit Schwung ziehen."},
  pullup:{v:"f",bar:-10,A:{p:92,h:[30,-10],lh:1},B:{p:58,h:[30,-10],lh:1},m:"Hochziehen, bis das Kinn über der Stange ist, "+hang+".",x:"Nur halbe Wege machen oder mit Schwung arbeiten."},
  chinup:{v:"f",bar:-10,A:{p:92,h:[17,-10],lh:1},B:{p:58,h:[17,-10],lh:1},m:"Hochziehen, bis das Kinn über der Stange ist, "+hang+".",x:"Unten nicht ganz strecken."},
  scappull:{v:"f",bar:-10,A:{p:92,h:[28,-10],lh:1,su:6},B:{p:88,h:[28,-10],lh:1,su:-3},m:"Mit gestreckten Armen nur die Schulterblätter nach unten ziehen, kurz halten.",x:"Die Arme beugen. Die Bewegung ist klein."},
  strpull:{c:[186,-20],A:{p:[96,76],t:158,f:[104,146],a:[140,138]},B:{p:[96,76],t:164,f:[104,146],a:[14,18]},m:"Die fast gestreckten Arme im Bogen zur Hüfte ziehen, oben dehnen lassen.",x:"Die Ellenbogen beugen, dann wird es ein Trizepsdrücken."},
  lpull:{b:flat,A:{p:[128,103],t:-90,f:[164,146],a:[178,184]},B:{p:[128,103],t:-90,f:[164,146],a:[240,250]},m:"Mit fast gestreckten Armen hinter den Kopf senken, bis es dehnt, im Bogen zurück.",x:"Die Rippen heben ab und der Rücken geht ins Hohlkreuz."},
  dead:{A:{p:[78,100],t:126,f:[104,146],a:[2,2]},B:{p:[103,73],t:178,f:[104,146],a:[4,4]},eq:"big",m:"Den Boden wegdrücken und aufstehen, das Gewicht bleibt nah am Körper.",x:"Der Rücken wird rund oder die Hüfte schießt zuerst hoch."},
  rdl:{A:{p:[103,73],t:178,f:[104,146],a:[4,4]},B:{p:[78,80],t:106,f:[104,146],a:[0,0]},m:"Die Hüfte nach hinten schieben, bis es hinten im Oberschenkel zieht, dann aufrichten.",x:"Die Knie beugen statt die Hüfte zu schieben."},
  srdl:{A:{p:[103,73],t:178,f:[104,146],a:[4,4],l2:[-4,-8]},B:{p:[98,76],t:100,f:[104,146],a:[0,0],l2:[-84,-86]},m:"Mit geradem Rücken nach vorn kippen, das freie Bein geht nach hinten, aufrichten.",x:"Die Hüfte dreht zur Seite auf."},
  morning:{on:"s",A:{p:[103,73],t:178,f:[104,146],a:[-34,150]},B:{p:[80,80],t:112,f:[104,146],a:[-90,84]},m:"Die Hüfte nach hinten schieben, der Oberkörper kippt nach vorn, aufrichten.",x:"Der Rücken wird rund. Lieber leichter und kürzer."},
  backext:{b:[[84,96,108,86,9],[70,142,82,146,6],[92,96,84,150,5]],A:{p:[96,84],t:78,sp:18,f:[58,138],a:[-85,55]},B:{p:[96,84],t:134,sp:0,f:[58,138],a:[-11,129]},m:"Aufrichten, bis der Körper eine Linie bildet, langsam senken.",x:"Oben ins Hohlkreuz überstrecken."},
  superman:{A:{p:[92,142],t:90,sp:0,l:[-90,-90],a:[90,90]},B:{p:[92,142],t:94,sp:-18,l:[-102,-104],a:[110,112]},m:"Brust und Beine leicht anheben, zwei Sekunden halten, senken.",x:"Den Kopf in den Nacken reißen. Der Blick bleibt am Boden."},
  birddog:{A:{p:[80,106],t:92,l:[0,-90],l2:[0,-90],a:[0,0],a2:[0,0]},B:{p:[80,106],t:92,l:[-88,-90],l2:[0,-90],a:[96,98],a2:[0,0]},m:"Einen Arm und das andere Bein strecken, kurz halten, Seite wechseln.",x:"Die Hüfte kippt zur Seite."},
  swing:{A:{p:[80,86],t:118,f:[104,146],a:[-22,-24]},B:{p:[104,73],t:180,f:[104,146],a:[82,86]},m:"Die Hüfte kräftig nach vorn strecken, das Gewicht schwingt bis Brusthöhe.",x:"Mit den Armen heben. Die Kraft kommt aus der Hüfte."},
  thrust:{on:"p",b:[[42,104,78,104,9],[58,104,58,150,5]],A:{p:[106,132],t:-128,f:[146,146],a:[60,70]},B:{p:[114,100],t:-92,f:[146,146],a:[70,86]},m:"Die Hüfte strecken, bis Oberkörper und Oberschenkel eine Linie bilden, kurz halten.",x:"Ins Hohlkreuz drücken, statt das Gesäß anzuspannen."},
  bridge:{on:"p",A:{p:[104,142],t:-90,f:[140,146],a:[90,90]},B:{p:[108,120],t:-65,f:[140,146],a:[76,84]},m:"Die Hüfte heben, bis Knie, Hüfte und Schultern eine Linie bilden, langsam senken.",x:"Ins Hohlkreuz drücken, statt das Gesäß anzuspannen."},
  slbridge:{on:"p",A:{p:[104,142],t:-90,f:[140,146],l2:[110,110],a:[90,90]},B:{p:[108,120],t:-65,f:[140,146],l2:[118,118],a:[76,84]},m:"Mit einem Bein die Hüfte heben, das andere bleibt gestreckt.",x:"Die Hüfte sinkt auf einer Seite ab."},
  pullthru:{c:[20,140],A:{p:[78,84],t:108,f:[104,146],a:[-30,-34]},B:{p:[103,73],t:180,f:[104,146],a:[-4,2]},m:"Die Hüfte nach vorn strecken und das Gesäß anspannen, langsam zurück.",x:"Mit den Armen ziehen."},
  kick:{c:[178,140],cf:1,A:{p:[100,74],t:158,f2:[104,146],l:[14,4],h:[142,56]},B:{p:[100,74],t:158,f2:[104,146],l:[-36,-42],h:[142,56]},eb:-1,m:"Das Bein aus der Hüfte nach hinten führen, langsam zurück.",x:"Den Rücken mitbewegen."},
  donkey:{A:{p:[80,106],t:92,l:[0,-90],l2:[0,-90],a:[0,0]},B:{p:[80,106],t:92,l:[-86,-182],l2:[0,-90],a:[0,0]},m:"Das gebeugte Bein nach hinten oben drücken, langsam senken.",x:"Ins Hohlkreuz ausweichen."},
  squat:{on:"s",A:{...st,a:[-34,150]},B:{p:[78,110],t:142,f:ft,a:[-58,118]},eq:"big",m:"Die Hüfte nach hinten unten senken, etwa bis die Oberschenkel waagerecht sind, aufstehen.",x:"Die Knie fallen nach innen oder die Fersen heben ab."},
  fsquat:{on:"s",fr:1,A:{...st,a:[82,206]},B:{p:[80,112],t:156,f:ft,a:[84,206]},eq:"big",m:"Aufrecht tief gehen, die Ellenbogen bleiben oben, dann aufstehen.",x:"Die Ellenbogen sinken und der Oberkörper kippt nach vorn."},
  goblet:{A:{...st,a:[24,150]},B:{p:[80,114],t:154,f:ft,a:[26,150]},m:"Zwischen die Knie absenken, aufrecht bleiben, hochdrücken.",x:"Das Gewicht zieht den Oberkörper nach vorn."},
  dbsquat:{A:{...st,a:[2,4]},B:{p:[78,110],t:146,f:ft,a:[2,2]},m:"Die Hüfte nach hinten unten senken, dann aufstehen.",x:"Der Rücken wird rund."},
  airsq:{A:{...st,a:[20,30]},B:{p:[78,112],t:146,f:ft,a:[92,94]},m:"Die Hüfte nach hinten unten senken, dann aufstehen.",x:"Die Fersen heben ab. Geh nur so tief, wie sie am Boden bleiben."},
  ohsquat:{A:{...st,a:[178,180]},B:{p:[80,112],t:166,f:ft,a:[180,180]},eq:"big",m:"Das Gewicht über dem Kopf halten und tief gehen, dann aufstehen.",x:"Die Arme beugen oder nach vorn kippen."},
  pistol:{A:{...st,a:[60,64],l2:[10,10]},B:{p:[82,120],t:144,f:ft,a:[92,94],l2:[82,84]},m:"Auf einem Bein tief gehen, das andere bleibt vorn gestreckt, aufstehen.",x:"Unten hineinfallen lassen."},
  wallsit:{b:[[68,20,68,150,5]],A:{p:[80,110],t:180,f:[118,146],a:[6,10]},B:{p:[80,110],t:180,f:[118,146],a:[6,10]},hold:1,m:"Den Rücken an der Wand halten, die Oberschenkel waagerecht, ruhig atmen.",x:"Mit den Händen auf den Knien abstützen."},
  legpress:{b:[[58,132,98,132,8],[62,132,34,92,8]],plate:1,A:{p:[84,122],t:-146,f:[148,84],a:[20,60]},B:{p:[84,122],t:-146,f:[122,98],a:[20,60]},m:"Langsam absenken, bis die Knie gut gebeugt sind, dann wegdrücken.",x:"Das Becken rollt ein. Geh nur so tief, wie der Rücken am Polster bleibt."},
  hack:{b:[[52,54,96,140,7]],on:"s",A:{p:[92,80],t:-158,f:[128,142],a:[40,150]},B:{p:[84,108],t:-158,f:[128,142],a:[40,150]},m:"Den Rücken am Polster lassen, tief gehen, über den ganzen Fuß hochdrücken.",x:"Die Fersen heben ab."},
  lunge:{A:{p:[104,73],t:180,f:[106,146],f2:[100,146],a:[2,2]},B:{p:[98,106],t:178,f:[132,146],l2:[-14,-84],a:[2,2]},m:"Großer Schritt, das hintere Knie Richtung Boden senken, kraftvoll zurück.",x:"Der Schritt ist zu kurz und die vordere Ferse hebt ab."},
  split:{b:[[30,112,62,112,9],[46,112,46,150,5]],A:{p:[96,78],t:174,f:[114,146],f2:[52,106],a:[2,2],k2:1},B:{p:[88,108],t:166,f:[114,146],f2:[52,106],a:[2,2],k2:1},m:"Gerade nach unten senken, bis das hintere Knie fast den Boden berührt, hochdrücken.",x:"Das Gewicht liegt auf dem hinteren Bein."},
  stepup:{b:[[112,120,162,120,9],[122,120,122,150,5],[152,120,152,150,5]],A:{p:[98,76],t:166,f2:[92,146],f:[126,112],a:[2,2]},B:{p:[126,40],t:178,f:[126,112],l2:[4,-10],a:[2,2]},m:"Über den ganzen vorderen Fuß hochsteigen, langsam wieder ab.",x:"Sich mit dem hinteren Fuß abdrücken."},
  legext:{b:seat,A:{p:[104,108],t:-172,l:[90,-6],a:[4,20]},B:{p:[104,108],t:-172,l:[90,86],a:[4,20]},w:"f",m:"Die Beine strecken, kurz halten, langsam senken.",x:"Mit Schwung arbeiten. Der Rücken bleibt am Polster."},
  curllie:{b:[[60,112,148,112,8],[72,112,72,150,5],[138,112,138,150,5]],A:{p:[100,102],t:90,l:[-90,-90],a:[14,30]},B:{p:[100,102],t:90,l:[-90,-204],a:[14,30]},w:"f",m:"Die Fersen zum Gesäß ziehen, langsam strecken.",x:"Die Hüfte hebt vom Polster ab."},
  curlsit:{b:seat,A:{p:[104,108],t:-172,l:[90,82],a:[4,20]},B:{p:[104,108],t:-172,l:[90,-24],a:[4,20]},w:"f",m:"Die Fersen nach unten hinten ziehen, langsam strecken.",x:"Das Gewicht zurückschnellen lassen."},
  nordic:{A:{p:[88,110],t:178,l:[0,-90],a:[20,120]},B:{p:[114,120],t:124,l:[-56,-90],a:[50,120]},m:"Den geraden Körper so langsam wie möglich nach vorn sinken lassen, zurückdrücken.",x:"In der Hüfte einknicken."},
  slider:{A:{p:[104,142],t:-90,f:[172,147],a:[90,90]},B:{p:[108,118],t:-64,f:[136,147],a:[76,84]},m:"Die Hüfte heben und die Fersen zum Gesäß ziehen, langsam strecken.",x:"Die Hüfte sinkt beim Strecken ab."},
  adduct:{v:"f",sit:1,A:{p:108,a:[10,14],f:[44,142],ko:1},B:{p:108,a:[10,14],f:[14,142]},m:"Die Knie zusammendrücken, kurz halten, langsam öffnen.",x:"Zu weit öffnen und in die Dehnung federn."},
  abduct:{v:"f",sit:1,A:{p:108,a:[10,14],f:[14,142]},B:{p:108,a:[10,14],f:[44,142],ko:1},m:"Die Knie nach außen drücken, kurz halten, langsam schließen.",x:"Mit Schwung arbeiten."},
  sideleg:{v:"f",one:1,A:{p:73,a:[10,14],f:[10,146]},B:{p:73,a:[10,14],f:[46,136]},m:"Das gestreckte Bein zur Seite heben, langsam senken.",x:"Der Oberkörper kippt zur anderen Seite."},
  calf:{b:[[108,150,136,150,8]],A:{...st,toe:[120,146],p:[104,78],f:[104,151],a:[2,2]},B:{p:[104,62],t:180,f:[106,134],toe:[120,146],a:[2,2]},m:"Ganz hoch auf die Zehen, kurz halten, langsam tief absenken.",x:"Federn. Oben und unten kurz anhalten."},
  calfsit:{b:[[74,116,108,116,8],[90,116,90,150,5],[136,150,164,150,8]],kn:1,A:{p:[98,106],t:178,f:[134,149],toe:[150,146],a:[34,76]},B:{p:[98,106],t:178,f:[136,134],toe:[150,146],a:[34,76]},m:"Die Fersen so hoch wie möglich heben, kurz halten, tief absenken.",x:"Federn statt kontrolliert zu bewegen."},
  tib:{A:{p:[88,74],t:176,f:[104,144],toe:[120,147],a:[2,2]},B:{p:[88,74],t:176,f:[104,144],toe:[117,133],a:[2,2]},m:"Die Zehen Richtung Schienbein ziehen, langsam senken.",x:"Die Hüfte bewegt sich mit."},
  curl:{A:{...st,a:[2,8]},B:{...st,a:[10,150]},m:"Beugen, ohne die Ellenbogen nach vorn zu schieben, langsam strecken.",x:"Mit dem Rücken Schwung holen."},
  ccurl:{c:[176,146],A:{...st,a:[2,14]},B:{...st,a:[10,146]},m:"Beugen, die Ellenbogen bleiben am Körper, langsam strecken.",x:"Der Oberkörper lehnt sich nach hinten."},
  preacher:{b:[[70,118,104,118,8],[88,118,88,150,5],[112,72,136,106,8]],A:{p:[94,108],t:164,f:[136,146],a:[36,42]},B:{p:[94,108],t:164,f:[136,146],a:[36,168]},m:"Beugen und langsam fast ganz strecken.",x:"Unten in die Streckung fallen lassen."},
  incurl:{b:[[84,124,126,124,8],[88,122,68,74,8],[104,124,104,150,5]],A:{p:[112,114],t:-158,f:[150,146],a:[-6,4]},B:{p:[112,114],t:-158,f:[150,146],a:[-2,146]},m:"Heben, ohne die Oberarme nach vorn zu nehmen.",x:"Die Schultern nach vorn rollen."},
  conc:{b:[[74,118,108,118,8],[90,118,90,150,5]],A:{p:[96,108],t:140,f:[134,146],a:[4,6]},B:{p:[96,108],t:140,f:[134,146],a:[4,136]},m:"Zur Schulter beugen, der Oberarm bleibt am Oberschenkel, langsam strecken.",x:"Den Oberkörper mit aufrichten."},
  highcurl:{v:"f",ch:1,A:{p:73,a:[92,94]},B:{p:73,a:[92,222]},m:"Die Hände zum Kopf ziehen, die Oberarme bleiben waagerecht.",x:"Die Ellenbogen sinken ab."},
  wrist:{b:[[74,118,108,118,8],[90,118,90,150,5]],A:{p:[96,108],t:150,f:[134,146],a:[20,86],wr:40},B:{p:[96,108],t:150,f:[134,146],a:[20,86],wr:140},m:"Nur das Handgelenk bewegen, langsam und mit ganzem Weg.",x:"Den Unterarm vom Oberschenkel abheben."},
  pushdown:{c:[136,-26],A:{p:[100,74],t:172,f:[104,146],a:[12,120]},B:{p:[100,74],t:172,f:[104,146],a:[8,14]},m:"Die Arme ganz strecken, langsam bis etwa zum rechten Winkel zurück.",x:"Die Ellenbogen wandern nach vorn oder außen."},
  skull:{b:flat,A:{p:[128,103],t:-90,f:[164,146],a:[190,186]},B:{p:[128,103],t:-90,f:[164,146],a:[194,288]},m:"Hinter die Stirn senken, nur die Unterarme bewegen, dann strecken.",x:"Die Ellenbogen gehen auseinander."},
  ohext:{A:{...st,a:[174,178]},B:{...st,a:[172,322]},m:"Hinter den Kopf senken, bis es dehnt, dann strecken.",x:"Ins Hohlkreuz ausweichen oder die Ellenbogen weit öffnen."},
  cohext:{c:[24,60],A:{p:[100,74],t:158,f:[124,146],f2:[80,146],a:[140,280]},B:{p:[100,74],t:158,f:[124,146],f2:[80,146],a:[134,128]},m:"Die Arme über dem Kopf nach vorn strecken, langsam zurück.",x:"Die Oberarme bewegen sich mit."},
  kickb:{A:{p:[88,80],t:112,f:[104,146],a:[-76,4]},B:{p:[88,80],t:112,f:[104,146],a:[-80,-84]},m:"Den Unterarm nach hinten strecken, kurz halten, langsam beugen.",x:"Den Oberarm sinken lassen."},
  crunch:{A:{p:[108,141],t:-90,sp:4,n:-98,f:[142,146],a:[200,320]},B:{p:[108,141],t:-93,sp:44,n:-142,f:[142,146],a:[156,274]},m:"Die Schulterblätter einrollend anheben, langsam senken.",x:"Am Kopf ziehen."},
  situp:{A:{p:[108,141],t:-90,f:[142,146],a:[160,280],n:-98},K:[{p:[108,141],t:-108,sp:48,n:-164,f:[142,146],a:[120,238]}],B:{p:[108,141],t:-160,sp:24,n:-192,f:[142,146],a:[86,200]},m:"Den Oberkörper ganz aufrichten, langsam abrollen.",x:"Mit Schwung nach oben reißen."},
  ccrunch:{c:[136,-26],A:{p:[84,112],t:168,sp:10,n:150,l:[0,-90],a:[80,196]},B:{p:[84,112],t:142,sp:72,n:44,l:[0,-90],a:[4,118]},m:"Den Rücken rund machen und die Rippen zum Becken ziehen, langsam zurück.",x:"Nur in der Hüfte abknicken."},
  legraise:{bar:[104,-34],A:{p:[104,60],t:180,l:[0,0],h:[104,-34]},B:{p:[112,60],t:204,sp:32,n:178,l:[104,100],h:[104,-34]},m:"Die Beine heben und das Becken einrollen, langsam senken.",x:"Schwingen. Lieber die Knie beugen."},
  kneeraise:{bar:[104,-34],A:{p:[104,60],t:180,l:[0,0],h:[104,-34]},B:{p:[112,59],t:206,sp:34,n:178,l:[128,14],h:[104,-34]},m:"Die Knie Richtung Brust ziehen, langsam senken.",x:"Schwung holen."},
  lyraise:{A:{p:[100,142],t:-90,l:[90,90],a:[90,90]},B:{p:[100,142],t:-90,l:[174,176],a:[90,90]},m:"Die gestreckten Beine heben, langsam fast bis zum Boden senken.",x:"Der untere Rücken hebt ab. Dann die Knie beugen."},
  revcrunch:{A:{p:[100,142],t:-90,l:[172,80],a:[90,90]},B:{p:[104,130],t:-50,sp:46,n:-94,l:[212,104],a:[80,92]},m:"Das Becken einrollen und die Knie Richtung Brust heben, langsam senken.",x:"Mit den Beinen Schwung holen."},
  deadbug:{A:{p:[104,142],t:-90,l:[176,88],l2:[176,88],a:[180,180],a2:[180,180]},B:{p:[104,142],t:-90,l:[98,94],l2:[176,88],a:[262,262],a2:[180,180]},m:"Einen Arm und das andere Bein strecken, zurück, Seite wechseln.",x:"Der untere Rücken löst sich vom Boden."},
  bicycle:{A:{p:[106,141],t:-94,sp:34,n:-134,l:[196,80],l2:[104,100],a:[176,300]},B:{p:[106,141],t:-94,sp:36,n:-136,l:[104,100],l2:[196,80],a:[176,300]},m:"Ellenbogen und gegenüberliegendes Knie zueinander führen, ruhig wechseln.",x:"Zu schnell werden und am Kopf ziehen."},
  plank:{A:{ln:[34,142,97],a:[0,90]},B:{ln:[34,142,97.5],a:[0,90]},hold:1,m:"Halten und ruhig weiteratmen. Bauch und Gesäß fest anspannen.",x:"Die Hüfte hängt durch oder steht zu hoch."},
  sidepl:{A:{ln:[34,140,99],a:[0,0],a2:[180,180]},B:{ln:[34,140,99.5],a:[0,0],a2:[180,180]},fs:.12,hold:1,m:"Auf dem Unterarm stützen, den Körper von Kopf bis Fuß gerade halten.",x:"Die Hüfte sinkt ab."},
  hollow:{A:{p:[104,140],t:-90,sp:24,n:-126,l:[104,106],a:[-112,-114]},B:{p:[104,140],t:-90,sp:26,n:-128,l:[106,108],a:[-114,-116]},hold:1,m:"Den unteren Rücken in den Boden drücken und die Spannung halten.",x:"Ins Hohlkreuz fallen. Dann die Beine höher nehmen."},
  climber:{A:{ln:[34,142,112.5],h:[140,147],l2:[66,-64]},K:[{ln:[34,142,112.5],h:[140,147],l2:[22,-100]}],B:{ln:[34,142,112.5],h:[140,147],l2:[-66,-68]},m:"Die Knie im Wechsel zügig Richtung Brust ziehen.",x:"Die Hüfte wandert nach oben."},
  twist:{v:"f",sitf:1,A:{p:128,h:[-26,104],asym:1},B:{p:128,h:[26,104],asym:1},m:"Den Oberkörper langsam von Seite zu Seite drehen.",x:"Nur die Arme bewegen."},
  wheel:{A:{p:[74,112],t:122,sp:16,l:[0,-90],h:[124,138]},B:{p:[104,122],t:98,l:[-46,-90],h:[193,138]},wh:1,eb:-1,m:"Nach vorn rollen, nur so weit der Rücken gerade bleibt, zurückziehen.",x:"Ins Hohlkreuz fallen."},
  pallof:{c:[20,48],A:{...st,h:[116,48]},B:{...st,h:[152,46]},m:"Die Hände gerade nach vorn drücken und dem Zug zur Seite widerstehen.",x:"Der Oberkörper dreht mit."},
  chop:{v:"f",asym:1,fw:1,A:{p:73,h:[30,-6],asym:1},B:{p:76,h:[-28,76],asym:1},m:"In einem Bogen quer am Körper vorbeiziehen, die Hüfte dreht leicht mit.",x:"Nur mit den Armen ziehen."},
  sidebend:{v:"f",A:{p:73,a:[2,4],lean:0},B:{p:73,a:[2,4],lean:20},m:"Zur Seite neigen und wieder aufrichten, die Hüfte bleibt ruhig.",x:"Nach vorn oder hinten ausweichen."},
  carry:{A:{p:[96,74],t:178,f:[116,144],f2:[78,142],a:[2,2]},B:{p:[104,74],t:178,f:[88,142],f2:[122,144],a:[2,2]},m:"Aufrecht und mit kleinen, ruhigen Schritten gehen.",x:"Zur Seite kippen oder die Schultern hängen lassen."},
  hangd:{v:"f",bar:-10,A:{p:92,h:[24,-10],lh:1},B:{p:91,h:[24,-10],lh:1},hold:1,m:"Ruhig hängen, die Schultern leicht aktiv, weiteratmen.",x:"Ganz in die Schultern hineinfallen."},
  jump:{A:{p:[80,108],t:138,f:ft,a:[-50,-40]},B:{p:[106,48],t:178,l:[0,-4],a:[150,160]},m:"Explosiv abspringen, weich und leise landen.",x:"Mit steifen Knien landen."},
  boxj:{b:[[142,118,190,118,9],[150,118,150,150,5],[182,118,182,150,5]],A:{p:[84,106],t:140,f:[104,146],a:[-50,-40]},B:{p:[150,72],t:146,f:[164,112],a:[70,90]},m:"Explosiv auf den Kasten springen, weich landen, herunter steigen.",x:"Den Kasten zu hoch wählen."},
  burpee:{A:{p:[101,114],t:112,f:[34,143],h:[140,147]},K:[{p:[86,116],t:110,f:[104,146],h:[143,147]}],B:{p:[106,50],t:178,f:[106,122],h:[112,-44]},m:"In den Stütz, Liegestütz, Füße zu den Händen, hochspringen.",x:"Die Hüfte im Stütz durchhängen lassen."},
  clean:{A:{p:[78,100],t:126,f:ft,a:[2,2]},K:[{p:[103,73],t:178,f:ft,a:[2,6]},{p:[102,76],t:176,f:ft,a:[-38,66]}],B:{p:[98,82],t:172,f:ft,a:[76,206]},eq:"big",m:"Zügig hochziehen, die Hüfte kräftig strecken und auf den Schultern auffangen.",x:"Zu früh mit den Armen ziehen."},
  snatch:{A:{p:[78,100],t:122,f:ft,a:[2,2]},K:[{p:[103,73],t:178,f:ft,a:[2,6]},{p:[101,78],t:174,f:ft,a:[40,168]}],B:{p:[92,92],t:166,f:ft,a:[178,182]},eq:"big",m:"In einem Zug nach oben beschleunigen und mit gestreckten Armen auffangen.",x:"Die Stange entfernt sich vom Körper."},
  ppress:{A:{p:[98,80],t:178,f:ft,h:[115,28]},B:{...st,h:[107,-22]},eq:"big",m:"Leicht in die Knie, dann mit Schwung aus den Beinen hochdrücken.",x:"Zu tief in die Knie gehen."},
  thruster:{A:{p:[80,112],t:156,f:ft,h:[111,62]},B:{...st,h:[107,-22]},m:"Tief gehen, aufstehen und im selben Zug über den Kopf drücken.",x:"Zwischen Kniebeuge und Drücken anhalten."},
  getup:{A:{p:[108,141],t:-90,f:[142,146],f2:[176,145],a:[-180,-180]},K:[{p:[108,141],t:-146,f:[142,146],f2:[176,145],a:[-180,-180]},{p:[108,106],t:-178,f:[140,146],f2:[78,147],a:[-180,-180]}],B:{p:[104,73],t:-180,f:[104,146],f2:[100,146],a:[-180,-180]},m:"Langsam aufstehen, der Arm mit dem Gewicht bleibt immer senkrecht.",x:"Das Gewicht aus den Augen verlieren."},
  neck:{b:flat,A:{p:[128,103],t:-90,f:[164,146],a:[60,90],n:-80},B:{p:[128,103],t:-90,f:[164,146],a:[60,90],n:-128},m:"Den Kopf langsam bewegen, ohne Schwung und mit wenig Gewicht.",x:"Ruckartig arbeiten."}
  };
})();
const moveSvg = (()=>{
  // Längen der Körperteile. Der Rumpf hat zwei Abschnitte, damit sich der Rücken einrollen kann (sp = Beugung nach vorn in Grad)
  const L = {T1:20,T2:26,U:26,F:24,H:38,C:36}, D = Math.PI/180, dir = (a,n) => [Math.sin(a*D)*n,Math.cos(a*D)*n], add = (p,q) => [p[0]+q[0],p[1]+q[1]], R = v => Math.round(v*10)/10, mix = (a,b,k) => a==null||b==null?(k<.5?a:b):Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*k):typeof a==="number"?a+(b-a)*k:k<.5?a:b;
  const ik = (o,t,a,b,s) => { let dx = t[0]-o[0], dy = t[1]-o[1], d = Math.hypot(dx,dy)||1; const m = Math.min(d,(a+b)*.995), q = (a*a-b*b+m*m)/(2*m), h = Math.sqrt(Math.max(0,a*a-q*q))*s; dx /= d; dy /= d; return [[o[0]+dx*q+dy*h,o[1]+dy*q-dx*h],[o[0]+dx*m,o[1]+dy*m]]; };
  const line = (...P) => ({d:"M"+P.map(p=>R(p[0])+" "+R(p[1])).join("L"),b:P});
  // Körperteil als Form, die sich verjüngt: r1 am Anfang, r2 am Ende, bu = Wölbung nach hinten (Wade) oder vorn
  const cap = (a,b,r1,r2,bu=0) => { const d = Math.hypot(b[0]-a[0],b[1]-a[1])||1, u = [(b[0]-a[0])/d,(b[1]-a[1])/d], n = [u[1],-u[0]], at = (p,r) => R(p[0]+n[0]*r)+" "+R(p[1]+n[1]*r), m = [a[0]+u[0]*d*.36,a[1]+u[1]*d*.36], rm = r1+(r2-r1)*.36;
    return {d:`M${at(a,r1)}Q${at(m,rm+1+(bu>0?bu*2:0))} ${at(b,r2)}A${r2} ${r2} 0 0 1 ${at(b,-r2)}Q${at(m,-rm-1+(bu<0?bu*2:0))} ${at(a,-r1)}A${r1} ${r1} 0 0 1 ${at(a,r1)}Z`,b:[[a[0]-r1,a[1]-r1],[a[0]+r1,a[1]+r1],[b[0]-r2,b[1]-r2],[b[0]+r2,b[1]+r2]],s:1}; };
  const off = (a,b,n,f=0,t=1,r=3.2,r2=r*.7) => { const d = Math.hypot(b[0]-a[0],b[1]-a[1])||1, u = [(b[0]-a[0])/d,(b[1]-a[1])/d], N = [u[1]*n,-u[0]*n], at = k => [a[0]+(b[0]-a[0])*k+N[0],a[1]+(b[1]-a[1])*k+N[1]]; return cap(at(f),at(t),r,r2); };
  function side(P,M) {
    const g = k => P[k]; let p = g("p"), t = g("t"); if (g("ln")) { const [x,y,a] = g("ln"); p = add([x,y],dir(a,L.H+L.C)); t = a; }
    const tu = t-(g("sp")||0), mid = add(p,dir(t,L.T1)), sh = add(mid,dir(tu,L.T2)), hn = g("n")??tu, hd = add(sh,dir(hn,19));
    const leg = (l,f) => { if (g("ln")&&!l&&!f) { const [x,y] = g("ln"); return [add([x,y],dir(t,L.C)),[x,y],-1]; } if (f) { const [k,a] = ik(p,f,L.H,L.C,1); return [k,a,0]; } const k = add(p,dir(l[0],L.H)); return [k,add(k,dir(l[1],L.C)),l[1]]; };
    const arm = (a,h) => { if (M.on==="s"&&!M.fr) { const e = add(sh,dir(tu-180-24,17)); return [e,add(sh,add(dir(tu,6),dir(tu-90,-1)))]; } if (h) return ik(sh,h,L.U,L.F,M.eb||-1); const z = g("as")??1, e = add(sh,dir(a[0],L.U*z)); return [e,add(e,dir(a[1],L.F*z*(M.fs||1)))]; };
    const l1 = leg(g("l"),g("f")), l2 = g("l2")||g("f2")?leg(g("l2"),g("f2")):null, a1 = arm(g("a"),g("h")), a2 = g("a2")||g("h2")?arm(g("a2"),g("h2")):null;
    // Fuß: am Boden waagerecht, sonst etwa im rechten Winkel zum Schienbein
    const foot = ([k,a,x],o=[0,0]) => { let to; if (g("toe")&&a===l1[1]) to = g("toe"); else if (g("fd")!=null) to = add(a,dir(g("fd"),13)); else if (g("ln")) to = [a[0]+4,a[1]+8]; else if (x) { const sh = Math.atan2(a[0]-k[0],a[1]-k[1])/D; to = add(a,dir(g("pt")?sh+g("pt"):sh+82,12)); } else to = [a[0]+12.5,a[1]+2.5]; const h = add(a,dir(Math.atan2(to[0]-a[0],to[1]-a[1])/D,-2.5)); return cap(add(h,o),add(to,o),3.9,2.6); };
    return {p,mid,sh,hd,hn,tu,t,l1,l2,a1,a2,foot,ds:g("wr")!=null?add(a1[1],dir(g("wr"),9)):null};
  }
  function parts(P,M,q,mus) {
    const O = [], S = (n,x,c,w) => O.push([n,x,c+(x.s?" s":""),w]), has = m => mus.includes(m);
    if (M.v==="f"||M.v==="h") {
      const c = 110, su = P.su||0, h = M.v==="h", p = h?0:P.p, sy = h?100:p-46-su, ln = P.lean||0, lx = Math.sin(ln*D)*46, W = 17;
      const sides = [1,-1].map(s=>{ const o = [c+lx+s*W,sy]; let e, w; if (M.fw) { const t = P.asym?[c+P.h[0]+s*3,P.h[1]]:[c+s*P.h[0],P.h[1]]; e = [o[0]+(t[0]-o[0])*.52+s*2,o[1]+(t[1]-o[1])*.52+3]; w = t; } else if (P.h) { const t = P.asym?[c+P.h[0]+s*3,P.h[1]]:[c+s*P.h[0],P.h[1]]; [e,w] = ik(o,t,L.U,L.F,P.h[1]<sy?-s:s); } else { e = add(o,dir(s*P.a[0],L.U)); w = add(e,dir(s*P.a[1],L.F)); } return {o,e,w,s}; });
      if (h) { S("bn",line([88,122],[132,122]),"mb",8); S("bn2",line([110,122],[110,150]),"mb",8); S("t",cap([101,104],[119,104],13,13),"mt"); }
      else {
        if (M.sit) S("st",line([c-19,p+9],[c+19,p+9]),"mb",8);
        const hp = s => [c+s*7.5,p]; for (const s of [1,-1]) { const f = M.one&&s<0?[10,146]:P.f||[P.lh?7:11,P.lh?p+72:146], F = [c+s*f[0],f[1]]; let k, a; if (M.sit) { k = [c+s*(P.ko?30:Math.max(12,f[0]*.72)),p+16]; a = F; } else if (M.sitf) { k = [c+s*17,p-13]; a = [c+s*15,146]; } else [k,a] = ik(hp(s),F,L.H,L.C,s); const id = s>0?"R":"L";
          S("c"+id,cap(k,a,5.6,3.4,s>0?1:-1),"ml"); S("h"+id,cap(hp(s),k,8,5.6),"ml"); if (has("Quadrizeps")||has("Beinbeuger")) S("q"+id,off(hp(s),k,0,.18,.82,4.6,3.4),"mm"); if (has("Waden")) S("w"+id,off(k,a,0,.12,.5,3.6,2.8),"mm"); S("f"+id,cap([a[0],a[1]+1],[a[0]+s*4,a[1]+4],3.8,3.2),"ml"); if (has("Gesäß")) S("g"+id,cap(add(hp(s),[s*2,-2]),add(hp(s),[s*4,5]),5.5,4.5),"mm"); }
        const a = [c+lx,sy]; S("nk",cap([a[0],sy],[a[0]+lx*.2,sy-10],4.6,4),"ma");
        const wx = c+lx*.35, wy = p-17, Pt = [[a[0]-W-1,sy-3],[a[0]+W+1,sy-3],[wx+10.5,wy],[c+13,p+3],[c-13,p+3],[wx-10.5,wy]]; const r = v => R(v[0])+" "+R(v[1]);
        S("t",{d:`M${r(Pt[0])}Q${R(a[0])} ${R(sy-8)} ${r(Pt[1])}Q${R(a[0]+W+2)} ${R(sy+14)} ${r(Pt[2])}L${r(Pt[3])}Q${c} ${R(p+9)} ${r(Pt[4])}L${r(Pt[5])}Q${R(a[0]-W-2)} ${R(sy+14)} ${r(Pt[0])}Z`,b:Pt,s:1},"mt");
      }
      const cx = c+lx; if (has("Brust")) for (const s of [1,-1]) S("b"+s,h?cap([c+s*3,97],[c+s*11,98],5,4):cap([cx+s*4,sy+10],[cx+s*11,sy+8],5,4),"mm"); if (has("Rücken")) for (const s of [1,-1]) S("r"+s,cap([cx+s*12,sy+8],[cx+s*6-lx*.4,sy+26],4.5,2.6),"mm"); if (has("Bauch")) S("tb",cap([c+lx*.55,p-23],[c+lx*.12,p-5],5,4),"mm");
      S("hd",h?cap([c,82],[c,86],8.5,8):cap([c+lx*1.3,sy-20],[c+lx*1.25,sy-15],8.4,7),"hd");
      for (const {o,e,w,s} of sides) { const id = s>0?"R":"L"; S("u"+id,cap(o,e,5.8,4.3),"ma"); if (has("Bizeps")||has("Trizeps")) S("bi"+id,off(o,e,0,.22,.86,3.6,3),"mm"); S("a"+id,cap(e,w,4.4,3),"ma"); if (!mus.length) S("fa"+id,off(e,w,0,.08,.75,3,2.2),"mm"); S("hn"+id,cap(w,add(w,[.1,.1]),3.7,3.7),"ma"); if (has("Schultern")) S("s"+id,cap(o,add(o,[(e[0]-o[0])*.22,(e[1]-o[1])*.22]),5.6,4.4),"mm"); }
      const [r,l] = sides.map(x=>x.w);
      if (M.bar!=null) S("bar",line([c-52,M.bar],[c+52,M.bar]),"me",4.5);
      else if (q==="bar") { S("w",line([l[0]-22,l[1]],[r[0]+22,r[1]]),"me",3.5); S("w1",line([l[0]-20,l[1]-13],[l[0]-20,l[1]+13]),"mw",6); S("w2",line([r[0]+20,r[1]-13],[r[0]+20,r[1]+13]),"mw",6); }
      else if (q==="db") for (const [i,x] of (P.asym?[r]:[l,r]).entries()) { S("wb"+i,line([x[0]-8,x[1]],[x[0]+8,x[1]]),"me",3.5); S("wl"+i,line([x[0]-8,x[1]-4.5],[x[0]-8,x[1]+4.5]),"mw",5); S("wr"+i,line([x[0]+8,x[1]-4.5],[x[0]+8,x[1]+4.5]),"mw",5); }
      else if (q==="ma") { if (M.cv!=null) { S("w",line([l[0]-8,l[1]+3],l,r,[r[0]+8,r[1]+3]),"me",4); S("cb",line([c,(l[1]+r[1])/2],[c,M.cv-6]),"mc",1.6); } else for (const [i,[x,s]] of [[l,-1],[r,1]].entries()) { if (P.asym&&!i) continue; S("cb"+i,line(x,/fly|lat|rear|highcurl|extrot/.test(M.id)?[c+s*(M.id==="lat"||M.id==="extrot"?-60:78),M.id==="lat"?146:M.id==="extrot"?x[1]:M.id==="highcurl"?20:14]:[x[0],x[1]]),"mc",1.6); S("w"+i,line([x[0],x[1]-4],[x[0],x[1]+4]),"me",5); } }
      return O;
    }
    const s = side(P,M), {p,mid,sh,hd,hn,tu,l1,l2,a1,a2} = s, far = [3,-1.2], fr = dir(tu-90,1), W = a1[1], up = M.on==="s"&&!M.fr;
    // Hintere Körperhälfte: eigene Haltung oder leicht versetzt dieselbe
    const L2 = l2||l1, o2 = l2?[1.5,-.5]:far, A2 = a2||(M.solo?null:a1), oa = a2?[1.5,-.5]:far;
    if (A2) { S("u2",cap(add(sh,oa),add(A2[0],oa),5,3.9),"mf"); S("a2",cap(add(A2[0],oa),add(A2[1],oa),4,2.8),"mf"); }
    S("c2",cap(add(L2[0],o2),add(L2[1],o2),5.4,3.3,-1.2),"mf"); S("h2",cap(add(p,o2),add(L2[0],o2),8,5.4),"mf"); S("f2",s.foot(L2,o2),"mf");
    if (M.on||M.kn) wt();
    S("nk",cap(sh,add(sh,dir(hn,10)),4.8,4.2),"ma"); S("ns",cap(add(hd,dir(hn-90,7)),add(hd,add(dir(hn-90,9.2),dir(hn,-1.5))),2.4,1.7),"hd"); S("hd",cap(add(hd,dir(hn,2.5)),add(hd,add(dir(hn,-4),dir(hn-90,1.5))),8.4,6.2),"hd");
    S("t1",cap(p,mid,9.4,8.2),"mt"); S("t2",cap(mid,add(sh,dir(tu,-3)),8.4,10),"mt");
    if (has("Brust")) S("tm",off(mid,sh,-4.6,.45,.82,4.4,3.6),"mm"); if (has("Rücken")) S("tr",off(mid,sh,5.4,.02,.86,3.2,3.6),"mm"); if (has("Bauch")) { S("tb",off(p,mid,-4.8,.15,1,3.2,3.4),"mm"); S("tc",off(mid,sh,-5,0,.28,3.3,3),"mm"); }
    S("c1",cap(l1[0],l1[1],5.8,3.5,-1.4),"ml"); S("h1",cap(p,l1[0],8.8,5.8),"ml");
    if (has("Quadrizeps")) S("q",off(p,l1[0],3.6,.16,.9,3.6,2.8),"mm"); if (has("Beinbeuger")) S("b",off(p,l1[0],-3.8,.2,.9,3.5,2.5),"mm"); if (has("Waden")) S("w0",off(l1[0],l1[1],-3.2,.08,.52,3.3,2.2),"mm"); S("f1",s.foot(l1),"ml"); if (has("Gesäß")) S("g",cap(add(p,add(dir(s.t+90,4.2),dir(s.t,2))),add(p,add(dir(s.t+90,3.8),dir(s.t,-4))),5.8,5),"mm");
    function at() { return up?add(sh,add(dir(tu,6),dir(tu-90,-3))):M.on==="s"?add(sh,add(dir(tu,3),dir(tu-90,8))):M.on==="p"?add(p,add(dir(s.t-90,12),dir(s.t,-3))):M.kn?[l1[0][0]-3,l1[0][1]-11]:M.w==="f"?add(l1[1],dir(Math.atan2(l1[1][0]-l1[0][0],l1[1][1]-l1[0][1])/D+(M.wb?-90:90),6)):s.ds||W; }
    function wt() { const a = at(), big = M.eq==="big"; if (q==="bar") S("w",a,"pl",big||M.on?17:14); else if (q==="db") { S("wb",line([a[0]-8,a[1]],[a[0]+8,a[1]]),"me",4); S("wl",line([a[0]-9,a[1]-4],[a[0]-9,a[1]+4]),"mw",6); S("wr",line([a[0]+9,a[1]-4],[a[0]+9,a[1]+4]),"mw",6); } }
    if (!(M.on||M.kn||M.wh)) wt(); if (M.wh) S("w",W,"pl",9);
    if (q==="ma"&&M.c) S("cb",line(M.cf?l1[1]:at(),M.c),"mc",1.6);
    S("u1",cap(sh,a1[0],6,4.4),"ma"); if (has("Bizeps")) S("bi",off(sh,a1[0],2.2,.2,.88,2.9,2.4),"mm"); if (has("Trizeps")) S("tz",off(sh,a1[0],-2.2,.2,.9,2.9,2.4),"mm"); S("a1",cap(a1[0],W,4.5,3),"ma"); if (!mus.length) S("fa",off(a1[0],W,0,.08,.75,3,2.2),"mm"); S("hn",cap(W,add(W,[.1,.1]),3.8,3.8),"ma"); if (has("Schultern")) S("sc",cap(sh,add(sh,[(a1[0][0]-sh[0])*.22,(a1[0][1]-sh[1])*.22]),5.8,4.6),"mm");
    if (q==="ma") { if (M.plate) { const u = Math.atan2(l1[1][0]-p[0],l1[1][1]-p[1])/D, m = add(l1[1],dir(u,5)); S("w",line(add(m,dir(u+90,20)),add(m,dir(u-90,20))),"mw",6); } else if (M.on==="s"||M.w==="f"||M.kn) { const a = at(); S("w",cap(add(a,[-2,0]),add(a,[2,0]),5,5),"mw"); } else if (!M.cf) S("w",line([W[0],W[1]-5],[W[0],W[1]+5]),"me",5); }
    return O;
  }
  const N = 12, ease = k => (1-Math.cos(k*Math.PI))/2;
  const frame = (M,k) => { const P = {}; for (const x of new Set([...Object.keys(M.A),...Object.keys(M.B)])) P[x] = x==="as"||x==="sp"?mix(M.A[x]??(x==="as"?1:0),M.B[x]??(x==="as"?1:0),k):mix(M.A[x],M.B[x],k); return P; };
  // Zwischenhaltungen: M.K sind weitere Schlüsselbilder zwischen A und B
  const pose = (M,k) => { const K = [M.A,...(M.K||[]),M.B], n = K.length-1, i = Math.min(n-1,Math.floor(k*n)); return frame({A:K[i],B:K[i+1]},k*n-i); };
  const fn = (id,kind,mus,still,one) => {
    const M = POSES[id]; if (!M) return ""; M.id = id; const q = kind==="bw"?"":kind, F = Array.from({length:N+1},(_,i)=>parts(pose(M,ease(i/N)),M,q,mus));
    const all = F.flat().flatMap(x=>Array.isArray(x[1])?[[x[1][0]-x[3],x[1][1]-x[3]],[x[1][0]+x[3],x[1][1]+x[3]]]:x[2]==="mc"?[]:x[1].b);
    for (const [a,b,c,d] of M.b||[]) all.push([a-4,b],[c+4,d]); const xs = all.map(p=>p[0]), ys = all.map(p=>p[1]), x0 = Math.min(...xs)-12, x1 = Math.max(...xs)+12, y0 = Math.min(...ys)-8, y1 = Math.max(158,...ys.map(y=>y+6)), prop = (M.b||[]).map(([a,b,c,d,w])=>`<path class="mb" d="M${a} ${b}L${c} ${d}" stroke-width="${w}"/>`).join(""), rail = Array.isArray(M.bar)?`<circle class="me" cx="${M.bar[0]}" cy="${M.bar[1]}" r="4.5"/>`:"";
    const T = [0]; for (let k=0;k<=N;k++) T.push(.05+k/N*.4); for (let k=1;k<=N;k++) T.push(.55+k/N*.45); const KT = T.map(v=>Math.round(v*1000)/1000).join(";");
    const draw = (i,anim) => F[i].map((x,j)=>{ const V = anim?[...F.map(g=>g[j]),...F.slice(0,-1).reverse().map(g=>g[j])]:null, circ = Array.isArray(x[1]), val = v => circ?String(v[1]):v[1].d, same = !V||V.every(v=>val(v)===val(x)), an = (a,f) => { const v = V.map(f); return `<animate attributeName="${a}" dur="3.6s" repeatCount="indefinite" values="${[v[0],...v].join(";")}" keyTimes="${KT}"/>`; };
      if (circ) { const cc = (c,r) => `<circle class="${c}" cx="${R(x[1][0])}" cy="${R(x[1][1])}" r="${r}">${same?"":an("cx",v=>R(v[1][0]))+an("cy",v=>R(v[1][1]))}</circle>`; return cc(x[2],x[3])+(x[3]>10?cc("ph",3.5):""); }
      return `<path class="${x[2]}" d="${x[1].d}"${x[3]?` stroke-width="${x[3]}"`:""}>${same?"":an("d",v=>v[1].d)}</path>`; }).join("");
    const box = (i,anim) => `<svg viewBox="${R(x0)} ${R(y0)} ${R(x1-x0)} ${R(y1-y0)}" aria-hidden="true"><path class="mg" d="M${R(x0)} 151H${R(x1)}"/>${prop}${draw(i,anim)}${rail}</svg>`, hold = M.hold||one;
    return `<div class="mv${still||hold?" two":""}" role="img" aria-label="${hold?"Bild der Haltung":"Bewegungsbild der Übung"}">${hold?box(0,false):still==="mid"?`<figure>${box(0)}</figure><figure>${box(N/2)}</figure><figure>${box(N)}</figure>`:still?`<figure>${box(0,false)}<figcaption>Anfang</figcaption></figure><figure>${box(N,false)}<figcaption>Ende</figcaption></figure>`:box(0,true)}</div>`;
  };
  fn.joints = id => { const M = POSES[id]; return M.v?null:Array.from({length:13},(_,i)=>side(pose(M,i/12),M)); };
  return fn;
})();
if (typeof module !== "undefined") module.exports = {POSES,moveSvg};
