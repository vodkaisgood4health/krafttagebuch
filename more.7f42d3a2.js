// Erweiterte Übungsliste. Eine Zeile je Übung:
// ID | Name | Gerät (l Langhantel, d Kurzhantel oder Kettlebell, k Maschine oder Kabel, b Körpergewicht, c Ausdauer) | Hauptmuskeln | Nebenmuskeln | Bewegungsbild aus moves.js | Namen in Hevy und Strong | Aufbau | Merkmal
// Muskeln: B Brust, R Rücken, S Schultern, Z Bizeps, T Trizeps, Q Quadrizeps, H Beinbeuger, G Gesäß, W Waden, A Bauch
// Merkmal: nw ohne Zusatzgewicht, jump Schnellkraft, hold Halteübung in Sekunden. „mit Unterstützung“ heißt: mehr Gewicht macht es leichter.
const MORE = `
bnpause|Bankdrücken mit Pause|l|B|T,S|bench|Pause Bench Press (Barbell);Bench Press - Paused|Wie beim Bankdrücken, unten aber eine Sekunde auf der Brust ruhen.
bnwide|Bankdrücken mit weitem Griff|l|B|S,T|bench|Bench Press - Wide Grip (Barbell)|Griff eine Handbreit weiter als sonst, Schulterblätter fest zusammen.
bndec|Negativ-Bankdrücken|l|B|T|decline|Decline Bench Press (Barbell)|Füße fest einhaken, Kopf liegt tiefer als die Hüfte.
bnfloor|Bodendrücken mit Langhantel|l|B|T|floorp|Floor Press (Barbell)|Auf dem Boden liegen, Stange aus niedriger Ablage nehmen.
bnsmith|Bankdrücken an der Multipresse|k|B|T,S|bench|Bench Press (Smith Machine)|Bank so stellen, dass die Stange über der unteren Brust läuft.
incsmith|Schrägbankdrücken an der Multipresse|k|B|S,T|incline|Incline Bench Press (Smith Machine)|Bank auf etwa 30 Grad, Stange läuft über der oberen Brust.
dbdec|Negativ-Bankdrücken mit Kurzhanteln|d|B|T|decline|Decline Bench Press (Dumbbell)|Füße einhaken, Hanteln über der unteren Brust starten.
dbfloor|Bodendrücken mit Kurzhanteln|d|B|T|floorp|Floor Press (Dumbbell)|Auf dem Rücken liegen, Knie aufgestellt, Hanteln über der Brust.
dbneutral|Kurzhantel-Bankdrücken mit neutralem Griff|d|B|T|bench|Bench Press - Neutral Grip (Dumbbell);Hex Press (Dumbbell)|Handflächen zeigen zueinander, Ellenbogen nah am Körper.
squeeze|Squeeze Press|d|B|T|bench|Squeeze Press (Dumbbell)|Die Hanteln die ganze Zeit fest gegeneinander drücken.
dbone|Einarmiges Bankdrücken|d|B|T,A|bench|Single Arm Bench Press (Dumbbell)|Eine Hantel über der Brust, Bauch fest, damit nichts kippt.
kbfloor|Bodendrücken mit Kettlebell|d|B|T|floorp|Floor Press (Kettlebell)|Kettlebell liegt am Unterarm an, Handgelenk gerade.
incdbfly|Schräge Fliegende mit Kurzhanteln|d|B|S|lfly|Incline Chest Fly (Dumbbell)|Bank auf etwa 30 Grad, Ellenbogen leicht gebeugt.
decfly|Negativ-Fliegende mit Kurzhanteln|d|B||lfly|Decline Chest Fly (Dumbbell)|Füße einhaken, Hanteln über der unteren Brust.
lowfly|Kabel-Fliegende von unten|k|B|S|fly|Low Cable Fly Crossovers;Cable Fly - Low to High|Rollen ganz unten, Hände wandern nach oben zur oberen Brust.
highfly|Kabel-Fliegende von oben|k|B||fly|Cable Fly Crossovers;Cable Crossover|Rollen ganz oben, Hände treffen sich vor dem Bauch.
seatfly|Kabel-Fliegende im Sitzen|k|B||fly|Seated Chest Flys (Cable)|Bank zwischen die Türme stellen, Rücken anlehnen.
cablepress|Brustdrücken am Kabel|k|B|T,S|cpress|Cable Chest Press;Chest Press (Cable)|Rolle auf Brusthöhe, Schrittstellung, Rücken zum Turm.
cponarm|Einarmiges Brustdrücken am Kabel|k|B|T,A|cpress|Single Arm Cable Press|Schrittstellung, eine Hand drückt, der Rumpf hält dagegen.
decpress|Negativ-Brustpresse|k|B|T|mpress|Decline Chest Press (Machine)|Sitz höher stellen, so dass die Griffe an der unteren Brust sind.
platepress|Svend Press|d|B|S|front|Svend Press;Plate Press|Scheibe oder Hantel mit den Handflächen vor der Brust zusammendrücken.
lmpress|Landmine-Drücken|l|S|B,T|cpress|Landmine Press;Single Arm Landmine Press (Barbell)|Stangenende auf Schulterhöhe, leichte Vorlage, Bauch fest.
lmchest|Landmine-Brustdrücken|l|B|S,T|cpress|Landmine Squeeze Press|Stangenende mit beiden Händen vor der Brust halten.
diam|Enge Liegestütze|b|T|B,S|pushup|Diamond Push Up;Push Up - Close Grip|Hände unter der Brust, Daumen und Zeigefinger berühren sich.|nw
pwide|Weite Liegestütze|b|B|S,T|pushup|Wide Push Up;Push Up (Wide)|Hände deutlich weiter als die Schultern.|nw
pinc|Liegestütze erhöht|b|B|T,S|ipushup|Incline Push Ups;Push Up (Incline)|Hände auf eine Bank oder Kante, je höher, desto leichter.|nw
pdec|Liegestütze mit erhöhten Füßen|b|B|S,T|dpushup|Decline Push Up;Push Up (Decline)|Füße auf eine Bank, Hände etwas weiter als die Schultern.|nw
pknee|Liegestütze auf den Knien|b|B|T,S|kpushup|Knee Push Up;Push Up (Knees)|Knie am Boden, Körper von Knie bis Kopf gerade.|nw
pweight|Liegestütze mit Gewicht|b|B|T,S|pushup|Push Up (Weighted)|Scheibe oder Weste auf den oberen Rücken.
pdef|Tiefe Liegestütze|b|B|S,T|pushup|Deficit Push Up|Hände auf Griffe oder Blöcke, die Brust geht tiefer als die Hände.|nw
parch|Bogenschützen-Liegestütze|b|B|T,S|pushup|Archer Push Up|Hände sehr weit, zu einer Seite absenken, der andere Arm bleibt gerade.|nw
pclap|Explosive Liegestütze|b|B|T|pushup|Clap Push Ups;Plyometric Push Up|Kräftig abdrücken, bis die Hände kurz abheben.|jump
pring|Liegestütze an Ringen|b|B|T,A|pushup|Ring Push Up|Ringe knapp über dem Boden, Ellenbogen nah am Körper.|nw
dipring|Dips an Ringen|b|B,T|S|dip|Ring Dips|Ringe nah am Körper halten, oben die Arme ganz strecken.
dipassist|Dips mit Unterstützung|k|B,T|S|dip|Chest Dip (Assisted);Triceps Dip (Assisted)|Das eingestellte Gewicht hilft dir. Mehr Gewicht heißt hier leichter.
dipmach|Dip-Maschine|k|T|B|mpress|Seated Dip Machine;Triceps Dip Machine|Sitz so einstellen, dass die Griffe neben der Hüfte liegen.
mpec|Einarmiger Butterfly|k|B||fly|Single Arm Pec Deck|Eine Seite arbeitet, der Rumpf bleibt gerade.
seatbbpress|Schulterdrücken im Sitzen|l|S|T|sohp|Seated Overhead Press (Barbell);Seated Shoulder Press (Barbell)|Lehne fast senkrecht, Stange auf Schulterhöhe.
ohpsmith|Schulterdrücken an der Multipresse|k|S|T|sohp|Shoulder Press (Smith Machine);Overhead Press (Smith Machine)|Bank so stellen, dass die Stange knapp vor dem Gesicht läuft.
dbseat|Kurzhantel-Schulterdrücken im Sitzen|d|S|T|sohp|Shoulder Press (Dumbbell) - Seated;Seated Overhead Press (Dumbbell)|Lehne fast senkrecht, Hanteln neben den Ohren.
arnold|Arnold Press|d|S|T|sohp|Arnold Press (Dumbbell)|Start mit Handflächen zum Gesicht, beim Drücken nach außen drehen.
dbohone|Einarmiges Schulterdrücken|d|S|T,A|ohp|Single Arm Overhead Press (Dumbbell)|Eine Hantel auf Schulterhöhe, Bauch und Gesäß fest.
kbpress|Kettlebell-Schulterdrücken|d|S|T|ohp|Kettlebell Shoulder Press;Kettlebell Press|Kettlebell liegt am Unterarm, Handgelenk gerade.
kbbottom|Kettlebell-Drücken kopfüber gehalten|d|S|T|ohp|Bottoms Up Press (Kettlebell)|Kettlebell am Griff mit der Kugel nach oben halten.
zpress|Z-Press|l|S|T,A|sohp|Z Press (Barbell)|Mit gestreckten Beinen am Boden sitzen, ganz ohne Lehne.
bnp|Nackendrücken|l|S|T|sohp|Behind the Neck Press (Barbell)|Stange hinter dem Kopf. Nur mit beweglichen, schmerzfreien Schultern.
cableohp|Schulterdrücken am Kabel|k|S|T|ohp|Shoulder Press (Cable)|Rollen unten, Griffe auf Schulterhöhe nehmen.
bradford|Bradford Press|l|S|T|ohp|Bradford Press|Leicht laden. Stange knapp über den Kopf heben, vorn und hinten senken.
latseat|Seitheben im Sitzen|d|S||lat|Seated Lateral Raise (Dumbbell)|Auf der Bankkante sitzen, Arme leicht gebeugt.
latmach|Seitheben an der Maschine|k|S||lat|Lateral Raise (Machine)|Drehpunkt der Maschine auf Höhe der Schultern einstellen.
latone|Einarmiges Seitheben am Kabel|k|S||lat|Single Arm Lateral Raise (Cable)|Rolle unten, Kabel läuft hinter oder vor dem Körper.
latlean|Seitheben in Schräglage|d|S||lat|Leaning Lateral Raise (Dumbbell)|Mit einer Hand festhalten und zur Seite lehnen.
latly|Seitheben im Liegen|d|S||lat|Lying Lateral Raise|Seitlich auf eine Schrägbank legen, sehr leicht beginnen.
yrdb|Y-Heben|d|S|R|yraise|Y Raise (Dumbbell);Incline Y Raise|Bäuchlings auf der Schrägbank oder stehend, Daumen nach oben.
yrcab|Y-Heben am Kabel|k|S|R|yraise|Y Raise (Cable)|Rollen unten, Kabel überkreuz greifen.
frontdb|Frontheben|d|S||front|Front Raise (Dumbbell)|Hanteln vor den Oberschenkeln, Arme leicht gebeugt.
frontbb|Frontheben mit Langhantel|l|S||front|Front Raise (Barbell)|Griff schulterbreit, Stange vor den Oberschenkeln.
frontcab|Frontheben am Kabel|k|S||front|Front Raise (Cable)|Rolle unten, Rücken zum Turm.
frontpl|Frontheben mit Scheibe|d|S||front|Plate Front Raise|Scheibe seitlich mit beiden Händen halten.
uprow|Aufrechtes Rudern|l|S|R,Z|upright|Upright Row (Barbell)|Griff etwas weiter als schulterbreit, das schont die Schultern.
uprowdb|Aufrechtes Rudern mit Kurzhanteln|d|S|R,Z|upright|Upright Row (Dumbbell)|Hanteln vor den Oberschenkeln, schulterbreit.
uprowcab|Aufrechtes Rudern am Kabel|k|S|R,Z|upright|Upright Row (Cable)|Rolle unten, breite Stange oder Seil.
rearcab|Reverse Fliegende am Kabel|k|S|R|rear|Rear Delt Reverse Fly (Cable);Reverse Fly (Cable)|Rollen auf Schulterhöhe, Kabel überkreuz greifen.
rearinc|Reverse Fliegende auf der Schrägbank|d|S|R|bentrear|Chest Supported Reverse Fly (Dumbbell);Incline Reverse Fly|Brust auf der Schrägbank ablegen, Arme hängen.
rearrow|Rudern für die hintere Schulter|d|S|R|bentrear|Rear Delt Row (Dumbbell)|Ellenbogen weit nach außen führen, nicht am Körper.
bandapart|Band auseinanderziehen|b|S|R|rear|Band Pull Apart;Band Pullaparts|Band schulterbreit auf Brusthöhe halten, Arme fast gestreckt.|nw
facerope|Face Pulls im Sitzen|k|S|R|face|Seated Face Pull (Cable)|Am Ruderzug sitzen, Rolle auf Gesichtshöhe.
exrotcab|Außenrotation am Kabel|k|S||extrot|External Rotation (Cable);Shoulder External Rotation|Rolle auf Ellenbogenhöhe, Handtuch zwischen Arm und Körper.
exrotdb|Außenrotation mit Kurzhantel|d|S||extrot|External Rotation (Dumbbell)|Auf der Seite liegen, Ellenbogen am Körper, sehr leicht.
exrotband|Außenrotation mit Band|b|S||extrot|External Rotation (Band)|Band auf Ellenbogenhöhe befestigen, Ellenbogen am Körper.|nw
inrotcab|Innenrotation am Kabel|k|S||extrot|Internal Rotation (Cable)|Rolle auf Ellenbogenhöhe, Hand zieht nach innen zum Bauch.
cubanp|Cuban Press|d|S|T|ohp|Cuban Press (Dumbbell)|Leichte Hanteln, Ellenbogen auf Schulterhöhe, erst drehen, dann drücken.
hspu|Handstand-Liegestütze|b|S|T|hspu|Handstand Push Up|Handstand an der Wand, Hände etwas weiter als schulterbreit.|nw
wallwalk|Wand hochlaufen|b|S|A|pike|Wall Walk|Im Liegestütz an der Wand starten, Füße hoch, Hände zur Wand.|nw
shrugbb|Schulterheben mit Langhantel|l|R||shrug|Shrug (Barbell)|Stange vor den Oberschenkeln, Arme lang.
shrugcab|Schulterheben am Kabel|k|R||shrug|Shrug (Cable)|Rolle unten, gerade Stange.
shrugmach|Schulterheben an der Maschine|k|R||shrug|Shrug (Machine)|Griffe seitlich, Arme lang lassen.
puwide|Klimmzüge weit|b|R|Z|pullup|Wide Pull Up;Pull Up (Wide)|Griff deutlich weiter als die Schultern.
puneutral|Klimmzüge mit neutralem Griff|b|R|Z|chinup|Pull Up (Neutral Grip);Neutral Grip Pull Up|Handflächen zeigen zueinander.
puassist|Klimmzüge mit Unterstützung|k|R|Z|pullup|Pull Up (Assisted)|Das eingestellte Gewicht hilft dir. Mehr Gewicht heißt hier leichter.
puband|Klimmzüge mit Band|b|R|Z|pullup|Pull Up (Band)|Band über die Stange legen, ein Knie oder Fuß hinein.|nw
puneg|Langsame Klimmzüge abwärts|b|R|Z|pullup|Negative Pull Up|Oben starten, zum Beispiel vom Kasten, fünf Sekunden absenken.|nw
chinassist|Untergriff-Klimmzüge mit Unterstützung|k|R,Z||chinup|Chin Up (Assisted)|Das eingestellte Gewicht hilft dir. Mehr Gewicht heißt hier leichter.
scap|Schulterblatt-Klimmzüge|b|R||scappull|Scapular Pull Ups|An der Stange hängen, Arme bleiben die ganze Zeit gestreckt.|nw
muscleup|Muscle-ups|b|R|B,T|pullup|Muscle Up|Kräftig bis zur Brust ziehen, über die Stange lehnen, hochdrücken.|nw
pucomm|Commando-Klimmzüge|b|R|Z|chinup|Commando Pull Up|Längs zur Stange, Hände hintereinander, Kopf wechselt die Seite.|nw
toweldpu|Handtuch-Klimmzüge|b|R|Z|chinup|Towel Pull Up|Zwei Handtücher über die Stange, fest greifen.|nw
pdclose|Latzug mit engem Griff|k|R|Z|pulldown|Lat Pulldown - Close Grip (Cable)|Enger Griff, Handflächen zueinander, Oberkörper leicht zurück.
pdneutral|Latzug neutraler Griff|k|R|Z|pulldown|Lat Pulldown - Neutral Grip (Cable);Neutral Grip Lat Pulldown;Latzug mit neutralem Griff;Latzug Parallelgriff|Schulterbreiter Parallelgriff, Handflächen zueinander, Ellenbogen nach unten ziehen.
pdunder|Latzug im Untergriff|k|R,Z||pulldown|Reverse Grip Lat Pulldown (Cable);Lat Pulldown - Underhand (Cable)|Schulterbreiter Griff, Handflächen zu dir.
pdwide|Latzug weit|k|R|Z|pulldown|Lat Pulldown - Wide Grip (Cable)|Griff deutlich weiter als die Schultern, Brust hoch.
pdone|Einarmiger Latzug|k|R|Z|pulldown|Single Arm Lat Pulldown|Ein Griff, Ellenbogen zur Hosentasche ziehen.
pdmach|Latzug an der Maschine|k|R|Z|pulldown|Lat Pulldown (Machine);Iso-Lateral Lat Pulldown|Sitz so einstellen, dass die Griffe oben gerade erreichbar sind.
pdneck|Latzug hinter den Kopf|k|R|Z|pulldown|Behind the Neck Lat Pulldown|Leicht laden. Nur mit beweglichen, schmerzfreien Schultern.
pdrope|Überzüge mit Seil|k|R||strpull|Rope Straight Arm Pulldown|Seil oben, leicht vorgebeugt, Arme fast gestreckt.
pullmach|Überzug-Maschine|k|R|B|lpull|Pullover (Machine)|Drehpunkt auf Höhe der Schultern einstellen.
pulldb|Überzüge mit Kurzhantel|d|R|B|lpull|Pullover (Dumbbell)|Hantel mit beiden Händen über der Brust, Arme leicht gebeugt.
pullbb|Überzüge mit Langhantel|l|R|B|lpull|Pullover (Barbell)|Schulterbreiter Griff, Arme leicht gebeugt.
pendlay|Pendlay-Rudern|l|R|Z|bentrow|Pendlay Row (Barbell)|Oberkörper waagerecht, die Stange liegt vor jeder Wiederholung am Boden ab.
rowunder|Langhantelrudern im Untergriff|l|R,Z||bentrow|Bent Over Row - Underhand (Barbell);Yates Row|Handflächen nach vorn, Oberkörper etwas aufrechter.
rowsmith|Rudern an der Multipresse|k|R|Z|bentrow|Bent Over Row (Smith Machine)|Vorgebeugt mit geradem Rücken, Stange nah an den Beinen.
seal|Seal Row|l|R|Z|chestrow|Seal Row (Barbell)|Bäuchlings auf einer erhöhten Bank, Arme hängen frei.
meadows|Meadows Row|l|R|Z|onerow|Meadows Row (Barbell)|Seitlich zum Landmine-Ende stehen, dickes Ende greifen.
lmrow|Landmine-Rudern|l|R|Z|bentrow|Landmine Row|Stange zwischen den Beinen, enger Griff, Rücken gerade.
dbrowtwo|Vorgebeugtes Rudern mit Kurzhanteln|d|R|Z|bentrow|Bent Over Row (Dumbbell)|Hüfte zurück, Rücken gerade, Hanteln hängen.
dbrowinc|Kurzhantelrudern auf der Schrägbank|d|R|Z|chestrow|Chest Supported Incline Row (Dumbbell);Incline Row (Dumbbell)|Brust auf der Bank bei etwa 45 Grad ablegen.
kroc|Kroc Row|d|R|Z|onerow|Kroc Row (Dumbbell)|Schwer und viele Wiederholungen, etwas Schwung ist erlaubt.
renegade|Renegade Row|d|R|A,Z|bentrow|Renegade Row (Dumbbell)|Liegestütz auf zwei Hanteln, Füße breit, abwechselnd rudern.
kbrow|Kettlebell-Rudern|d|R|Z|bentrow|Bent Over Row (Kettlebell)|Hüfte zurück, Rücken gerade, eine oder zwei Kettlebells.
gorilla|Gorilla Row|d|R|Z|bentrow|Gorilla Row (Kettlebell)|Breiter Stand, zwei Kettlebells am Boden, abwechselnd ziehen.
rowwide|Rudern am Kabel mit breitem Griff|k|R|S,Z|seatrow|Seated Cable Row - Wide Grip;Seated Row (Cable) - Bar Wide Grip|Breite Stange, Ellenbogen gehen nach außen.
rowone|Einarmiges Rudern am Kabel|k|R|Z|seatrow|Single Arm Cable Row|Ein Griff, der Rumpf bleibt gerade.
rowmach|Rudermaschine sitzend|k|R|Z|seatrow|Seated Row (Machine);Iso-Lateral Row (Machine)|Brustpolster so einstellen, dass du die Griffe gerade erreichst.
rowhigh|Hohes Rudern an der Maschine|k|R|Z|pulldown|High Row (Machine);Iso-Lateral High Row (Machine)|Knie fixieren, Griffe von schräg oben ziehen.
rowlow|Tiefes Rudern an der Maschine|k|R|Z|seatrow|Iso-Lateral Low Row;Low Row (Machine)|Brust anlehnen, Griffe Richtung Hüfte ziehen.
invfeet|Rudern an der Stange, Füße erhöht|b|R|Z|invrow|Inverted Row (Feet Elevated)|Füße auf eine Bank, Körper ganz gerade.|nw
ringrow|Rudern an Ringen|b|R|Z|invrow|Ring Row;TRX Row;Suspension Row|Je flacher du hängst, desto schwerer wird es.|nw
doorrow|Rudern mit Band|b|R|Z|seatrow|Seated Row (Band);Band Row|Band sicher um einen festen Punkt oder die Füße legen.|nw
bandpd|Latzug mit Band|b|R|Z|pulldown|Lat Pulldown (Band)|Band oben fest anbringen, davor knien.|nw
trowmach|T-Bar-Rudern mit Brustpolster|k|R|Z|chestrow|T Bar Row (Machine);Chest Supported T-Bar Row|Brust ans Polster, Füße fest auf die Platte.
dlrack|Kreuzheben von Blöcken|l|R|H,G|dead|Rack Pull (Barbell)|Stange auf Kniehöhe ablegen, Rücken gerade.
dldef|Kreuzheben mit Erhöhung|l|H,G|R,Q|dead|Deficit Deadlift (Barbell)|Auf einer flachen Scheibe stehen, tiefer als sonst starten.
dltrap|Kreuzheben mit Trap-Bar|l|Q,G|H,R|dead|Trap Bar Deadlift;Deadlift (Trap Bar)|In der Mitte der Stange stehen, Griffe seitlich.
dldb|Kreuzheben mit Kurzhanteln|d|H,G|R|dead|Deadlift (Dumbbell)|Hanteln seitlich der Füße, Rücken gerade.
dlkb|Kreuzheben mit Kettlebell|d|H,G|R|dead|Kettlebell Deadlift;Deadlift (Kettlebell)|Kettlebell zwischen den Füßen, Hüfte weit zurück.
dlsmith|Kreuzheben an der Multipresse|k|H,G|R|dead|Deadlift (Smith Machine)|Stange über der Fußmitte, Rücken gerade.
dlstiff|Kreuzheben mit gestreckten Beinen|l|H|G,R|rdl|Straight Leg Deadlift (Barbell);Stiff Leg Deadlift (Barbell)|Knie nur minimal gebeugt, Rücken gerade.
dlsnatch|Kreuzheben mit weitem Griff|l|R|H,G|dead|Snatch Grip Deadlift (Barbell)|Sehr weiter Griff, Hüfte etwas tiefer als sonst.
dlpause|Kreuzheben mit Pause|l|H,G|R|dead|Pause Deadlift (Barbell)|Kurz über dem Boden eine Sekunde anhalten.
rdlone|Einbeiniges rumänisches Kreuzheben|d|H|G|srdl|Single Leg Romanian Deadlift (Dumbbell);Romanian Deadlift - Single Leg|Auf einem Bein, Knie leicht gebeugt, Hüfte bleibt gerade.
rdlonebb|Einbeiniges Kreuzheben mit Langhantel|l|H|G|srdl|Single Leg Romanian Deadlift (Barbell)|Auf einem Bein, Knie leicht gebeugt, Hüfte bleibt gerade.
rdlstag|Kreuzheben im versetzten Stand|d|H|G|rdl|Staggered Stance Romanian Deadlift;B-Stance RDL|Ein Fuß steht hinten nur auf den Zehen zum Balancieren.
rdlsmith|Rumänisches Kreuzheben an der Multipresse|k|H|G|rdl|Romanian Deadlift (Smith Machine)|Stange nah an den Beinen, Hüfte nach hinten.
rdlcab|Rumänisches Kreuzheben am Kabel|k|H|G|pullthru|Romanian Deadlift (Cable)|Rolle unten, gerade Stange, ein Schritt Abstand.
rdlbw|Einbeiniges Kreuzheben ohne Gewicht|b|H|G|srdl|Single Leg Deadlift (Bodyweight)|Auf einem Bein, Arme hängen oder zur Seite.|nw
gm|Good Mornings|l|H|R,G|morning|Good Morning (Barbell)|Stange auf dem oberen Rücken, leicht beginnen.
gmseat|Good Mornings im Sitzen|l|R|H|morning|Seated Good Morning (Barbell)|Auf der Bank sitzen, sehr leicht beginnen.
gmband|Good Mornings mit Band|b|H|R|morning|Good Morning (Band)|Band unter den Füßen und über dem Nacken.|nw
backw|Rückenstrecker mit Gewicht|d|R|H,G|backext|Back Extension (Weighted);Back Extension (Weighted Hyperextension)|Hantel vor der Brust halten, Hüfte am Polster.
backmach|Rückenstrecker-Maschine|k|R||backext|Back Extension (Machine)|Polster an den oberen Rücken, Hüfte fest im Sitz.
revhyper|Umgekehrte Hyperextension|k|G|H,R|backext|Reverse Hyperextension|Oberkörper auflegen, die Beine heben.
ghr|Glute-Ham Raise|b|H|G|nordic|Glute Ham Raise|Füße fixieren, Knie auf dem Polster, Körper gerade.
nordic|Nordic Curls|b|H||nordic|Nordic Hamstrings Curls;Nordic Curl|Füße fest einklemmen, weiches Polster unter die Knie.|nw
slidec|Beinbeuger mit Gleitern|b|H|G|slider|Sliding Leg Curl;Hamstring Slider|Fersen auf Gleiter oder Handtuch, Hüfte oben.|nw
ballcurl|Beinbeuger auf dem Gymnastikball|b|H|G|slider|Stability Ball Leg Curl;Lying Leg Curl (Ball)|Fersen auf den Ball, Hüfte bleibt oben.|nw
curlstand|Beinbeuger stehend|k|H||curllie|Standing Leg Curl (Machine);Standing Leg Curls|Oberschenkel ans Polster, ein Bein arbeitet.
curlcab|Beinbeuger am Kabel|k|H||curllie|Leg Curl (Cable)|Fußschlaufe unten, bäuchlings oder stehend.
curlonel|Einbeiniger Beinbeuger|k|H||curllie|Single Leg Curl (Machine)|Ein Bein arbeitet, die Hüfte bleibt auf dem Polster.
curldb|Beinbeuger mit Kurzhantel|d|H||curllie|Dumbbell Leg Curl|Hantel zwischen die Füße klemmen, bäuchlings auf der Bank.
swingone|Einarmige Kettlebell-Schwünge|d|G|H,R|swing|Single Arm Kettlebell Swing|Eine Hand am Griff, der Rumpf dreht nicht mit.
thrustsm|Hip Thrust an der Multipresse|k|G|H|thrust|Hip Thrust (Smith Machine)|Schulterblätter auf der Bank, Stange gepolstert auf der Hüfte.
thrustm|Hip-Thrust-Maschine|k|G|H|thrust|Hip Thrust (Machine);Glute Bridge (Machine)|Gurt oder Polster auf der Hüfte, Füße schulterbreit.
thrustdb|Hip Thrust mit Kurzhantel|d|G|H|thrust|Hip Thrust (Dumbbell)|Hantel auf der Hüfte halten, Schulterblätter auf der Bank.
thrustbw|Hip Thrust ohne Gewicht|b|G|H|thrust|Hip Thrust (Bodyweight)|Schulterblätter auf einer Bank oder dem Sofa.|nw
thrustone|Einbeiniger Hip Thrust|b|G|H|thrust|Single Leg Hip Thrust|Ein Fuß am Boden, das andere Bein bleibt oben.|nw
bridgebb|Beckenheben mit Langhantel|l|G|H|bridge|Glute Bridge (Barbell)|Auf dem Boden liegen, Stange gepolstert auf der Hüfte.
bridgeone|Einbeiniges Beckenheben|b|G|H|slbridge|Single Leg Glute Bridge|Ein Fuß am Boden, das andere Bein gestreckt.|nw
bridgeband|Beckenheben mit Band|b|G|H|bridge|Glute Bridge (Band)|Band knapp über die Knie, Knie leicht nach außen drücken.|nw
frog|Frog Pumps|b|G||bridge|Frog Pumps|Fußsohlen aneinander, Knie fallen nach außen.|nw
pullthru|Kabelzug durch die Beine|k|G|H|pullthru|Cable Pull Through|Rücken zum Turm, Seil zwischen den Beinen greifen.
kickcab|Gesäß-Kickback am Kabel|k|G|H|kick|Glute Kickback (Cable);Standing Cable Glute Kickbacks|Fußschlaufe unten, am Turm festhalten.
kickm|Gesäß-Kickback an der Maschine|k|G|H|kick|Glute Kickback (Machine);Rear Kick (Machine)|Fuß auf die Platte, Rücken gerade.
donkey|Kickback im Vierfüßlerstand|b|G||donkey|Donkey Kicks;Glute Kickback on Floor|Hände unter den Schultern, Knie unter der Hüfte.|nw
hydrant|Fire Hydrants|b|G||donkey|Fire Hydrants|Vierfüßlerstand, das gebeugte Knie seitlich heben.|nw
clam|Clamshells|b|G||sideleg|Clamshell|Auf der Seite liegen, Füße zusammen, oberes Knie öffnen.|nw
abdcab|Abduktion am Kabel|k|G||sideleg|Hip Abduction (Cable)|Fußschlaufe unten, seitlich zum Turm stehen.
abdbw|Beinheben zur Seite|b|G||sideleg|Lateral Leg Raises;Side Leg Raise|Stehend oder auf der Seite liegend, Bein gestreckt.|nw
bandwalk|Seitgang mit Band|b|G||sideleg|Lateral Band Walks|Band um die Knöchel oder Knie, leicht in die Hocke, seitlich gehen.|nw
adduct|Adduktoren|k|||adduct|Hip Adduction (Machine)|Polster an der Innenseite der Knie, Rücken anlehnen.
adducab|Adduktion am Kabel|k|||sideleg|Hip Adduction (Cable)|Fußschlaufe unten, das Bein vor das Standbein ziehen.
copen|Copenhagen Plank|b||A|sidepl|Copenhagen Plank;Copenhagen Adduction|Oberes Bein auf einer Bank, Unterarm am Boden.|hold
sqpause|Kniebeuge mit Pause|l|Q|G,H|squat|Pause Squat (Barbell);Squat (Paused)|Unten zwei Sekunden halten, Spannung bleibt.
sqbox|Kniebeuge auf den Kasten|l|Q|G,H|squat|Box Squat (Barbell)|Kasten hinter dir, unten kurz absetzen, nicht entspannen.
sqsafety|Kniebeuge mit Safety-Bar|l|Q|G|squat|Safety Bar Squat;Squat (Safety Bar)|Polster auf den Schultern, Griffe vorn halten.
sqzerch|Zercher-Kniebeuge|l|Q|G,A|goblet|Zercher Squat (Barbell)|Stange in den Armbeugen halten, aufrecht bleiben.
sqoh|Überkopf-Kniebeuge|l|Q|S,G|ohsquat|Overhead Squat (Barbell)|Weiter Griff, Stange über der Fußmitte, leicht beginnen.
sqhigh|Kniebeuge mit hoher Hantelablage|l|Q|G|squat|High Bar Squat;Squat - High Bar (Barbell)|Stange auf dem Nackenmuskel, Oberkörper aufrecht.
sqlow|Kniebeuge mit tiefer Hantelablage|l|Q,G|H|squat|Low Bar Squat;Squat - Low Bar (Barbell)|Stange auf der hinteren Schulter, Hüfte weiter nach hinten.
sqpin|Kniebeuge aus der Ablage|l|Q|G|squat|Pin Squat (Barbell);Anderson Squat|Stange liegt unten auf den Sicherheitsablagen auf.
sqjeff|Jefferson-Kniebeuge|l|Q|G,H|dead|Jefferson Squat;Jefferson Deadlift|Über der Stange stehen, eine Hand vorn, eine hinten.
sqdb|Kniebeuge mit Kurzhanteln|d|Q|G|dbsquat|Squat (Dumbbell)|Hanteln seitlich, Füße etwa schulterbreit.
sqdbfront|Frontkniebeuge mit Kurzhanteln|d|Q|G|goblet|Front Squat (Dumbbell)|Hanteln auf den Schultern ablegen, Ellenbogen nach vorn.
sqsumodb|Sumo-Kniebeuge mit Kurzhantel|d|Q,G||dbsquat|Sumo Squat (Dumbbell)|Breiter Stand, Zehen nach außen, Hantel hängt mittig.
sqsumokb|Sumo-Kniebeuge mit Kettlebell|d|Q,G||dbsquat|Sumo Squat (Kettlebell)|Breiter Stand, Zehen nach außen, Kettlebell hängt mittig.
sqkb|Kettlebell-Frontkniebeuge|d|Q|G,A|goblet|Kettlebell Front Squat;Kettlebell Goblet Squat|Kettlebell am Brustbein oder in der Armbeuge halten.
sqheel|Kniebeuge mit erhöhten Fersen|d|Q||goblet|Heel Elevated Goblet Squat;Goblet Squat - Heels Elevated;Cyclist Squat|Fersen auf einen Keil oder eine Scheibe.
sqbelt|Gürtelkniebeuge|k|Q|G|dbsquat|Belt Squat (Machine)|Gewicht hängt am Hüftgürtel, der Rücken ist entlastet.
sqpend|Pendel-Kniebeuge|k|Q|G|hack|Pendulum Squat (Machine)|Schultern unter die Polster, Füße mittig.
sqv|V-Squat|k|Q|G|hack|V-Squat (Machine)|Schultern unter die Polster, Füße schulterbreit.
sqcab|Goblet-Kniebeuge am Kabel|k|Q|G|goblet|Goblet Squat (Cable)|Rolle unten, Griff vor der Brust halten.
sqlm|Landmine-Kniebeuge|l|Q|G|goblet|Landmine Squat|Stangenende mit beiden Händen vor der Brust.
sqsmsp|Bulgarische Kniebeuge an der Multipresse|k|Q|G|split|Bulgarian Split Squat (Smith Machine)|Hinterer Fuß auf der Bank, Stange auf dem Rücken.
sqsissy|Sissy Squat|b|Q||airsq|Sissy Squat|Festhalten, Knie nach vorn schieben, Hüfte bleibt gestreckt.|nw
sqpistol|Einbeinige Kniebeuge|b|Q|G|pistol|Pistol Squat|Arme nach vorn, freies Bein gestreckt vor dir.|nw
sqshrimp|Shrimp Squat|b|Q|G|pistol|Shrimp Squat|Hinteren Fuß festhalten, Knie sinkt Richtung Boden.|nw
sqcossack|Kosaken-Kniebeuge|b|Q|G|airsq|Cossack Squat|Sehr breiter Stand, zu einer Seite absinken, das andere Bein bleibt gerade.|nw
sqbox1|Einbeinige Kniebeuge auf die Bank|b|Q|G|pistol|Single Leg Box Squat;Pistol Squat to Box|Langsam auf eine Bank setzen und einbeinig aufstehen.|nw
sqsplit|Kniebeuge im Ausfallschritt|b|Q|G|lunge|Split Squat (Bodyweight)|Schrittstellung, die Füße bleiben stehen.|nw
sqsplitdb|Kniebeuge im Ausfallschritt mit Kurzhanteln|d|Q|G|lunge|Split Squat (Dumbbell)|Schrittstellung, die Füße bleiben stehen, Hanteln seitlich.
sqbulgbb|Bulgarische Kniebeuge mit Langhantel|l|Q|G|split|Bulgarian Split Squat (Barbell)|Hinterer Fuß auf der Bank, Stange auf dem Rücken.
sqbulgbw|Bulgarische Kniebeuge ohne Gewicht|b|Q|G|split|Bulgarian Split Squat (Bodyweight)|Hinterer Fuß auf einer Bank oder einem Stuhl.|nw
wallsit|Wandsitzen|b|Q||wallsit|Wall Sit|Rücken an die Wand, Knie etwa im rechten Winkel.|hold
lpone|Einbeinige Beinpresse|k|Q|G|legpress|Single Leg Press (Machine)|Ein Fuß mittig auf der Platte, Becken bleibt gerade.
lphigh|Beinpresse mit hohen Füßen|k|G,H|Q|legpress|Leg Press - High Feet;Leg Press - Wide Stance|Füße weit oben auf der Platte, etwas breiter.
lphor|Beinpresse waagerecht|k|Q|G|legpress|Leg Press Horizontal (Machine);Seated Leg Press (Machine)|Sitz so einstellen, dass die Knie gut gebeugt starten.
lebone|Einbeiniger Beinstrecker|k|Q||legext|Single Leg Extensions;Leg Extension - Single Leg|Ein Bein arbeitet, Rücken am Polster.
lebw|Beinstrecker im Knien|b|Q||nordic|Reverse Nordic Curl|Auf den Knien, gestreckt nach hinten lehnen.|nw
lungebb|Ausfallschritte mit Langhantel|l|Q|G,H|lunge|Lunge (Barbell)|Stange auf dem oberen Rücken, Schritt nach vorn.
lungewalk|Ausfallschritte im Gehen|d|Q|G,H|lunge|Walking Lunge (Dumbbell)|Hanteln seitlich, Schritt an Schritt durch den Raum.
lungerev|Ausfallschritte rückwärts|d|Q|G,H|lunge|Reverse Lunge (Dumbbell)|Hanteln seitlich, Schritt nach hinten. Schont die Knie.
lungerevbb|Ausfallschritte rückwärts mit Langhantel|l|Q|G,H|lunge|Reverse Lunge (Barbell)|Stange auf dem oberen Rücken, Schritt nach hinten.
lungeside|Seitliche Ausfallschritte|d|Q|G|goblet|Lateral Lunge (Dumbbell);Side Lunge|Großer Schritt zur Seite, das andere Bein bleibt gerade.
lungecurt|Knicks-Ausfallschritte|d|G|Q|lunge|Curtsy Lunge (Dumbbell)|Schritt schräg nach hinten hinter das Standbein.
lungewbw|Ausfallschritte im Gehen ohne Gewicht|b|Q|G,H|lunge|Walking Lunge (Bodyweight)|Hände an die Hüfte, Schritt an Schritt.|nw
lungerbw|Ausfallschritte rückwärts ohne Gewicht|b|Q|G,H|lunge|Reverse Lunge (Bodyweight)|Schritt nach hinten, vorderes Schienbein fast senkrecht.|nw
lungesm|Ausfallschritte an der Multipresse|k|Q|G|lunge|Lunge (Smith Machine);Split Squat (Smith Machine)|Schrittstellung unter der Stange, Füße bleiben stehen.
lungejump|Sprung-Ausfallschritte|b|Q|G|lunge|Jumping Lunge|Aus dem Ausfallschritt abspringen und die Beine wechseln.|jump
stepbb|Aufsteiger mit Langhantel|l|Q|G|stepup|Step Up (Barbell)|Stange auf dem Rücken, Kasten etwa auf Kniehöhe.
stepbw|Aufsteiger ohne Gewicht|b|Q|G|stepup|Step Up (Bodyweight)|Kasten oder stabile Stufe, ganzer Fuß darauf.|nw
stepdown|Absteiger vom Kasten|b|Q|G|stepup|Step Down;Lateral Step Down|Auf dem Kasten stehen, die Ferse langsam zum Boden senken.|nw
calfpress|Wadenheben an der Beinpresse|k|W||legpress|Calf Press (Machine);Calf Press on Leg Press|Fußballen auf die untere Kante, Knie fast gestreckt.
calfsmith|Wadenheben an der Multipresse|k|W||calf|Standing Calf Raise (Smith);Calf Raise (Smith Machine)|Fußballen auf eine Scheibe, Stange auf dem Rücken.
calfbb|Wadenheben mit Langhantel|l|W||calf|Standing Calf Raise (Barbell)|Stange auf dem Rücken, Fußballen auf eine Erhöhung.
calfone|Einbeiniges Wadenheben|b|W||calf|Single Leg Standing Calf Raise;Single Leg Calf Raise|Ein Fuß auf einer Stufe, an der Wand abstützen.|nw
calfonedb|Einbeiniges Wadenheben mit Kurzhantel|d|W||calf|Single Leg Standing Calf Raise (Dumbbell)|Ein Fuß auf einer Stufe, Hantel auf derselben Seite.
calfdonk|Donkey Calf Raise|k|W||calf|Donkey Calf Raise|Oberkörper vorgebeugt abstützen, Polster auf der Hüfte.
calfseatdb|Wadenheben sitzend mit Kurzhanteln|d|W||calfsit|Seated Calf Raise (Dumbbell)|Hanteln auf die Knie, Fußballen auf eine Erhöhung.
tib|Schienbeinheben|b|W||tib|Tibialis Raise|Rücken an die Wand, Füße einen Schritt davor.|nw
ezcurl|Curls mit SZ-Stange|l|Z||curl|EZ Bar Biceps Curl;Bicep Curl (EZ Bar)|Griff auf den schrägen Teilen der Stange, Ellenbogen am Körper.
drag|Drag Curls|l|Z||curl|Drag Curl|Die Stange am Körper entlang hochziehen, Ellenbogen gehen nach hinten.
revcurl|Curls im Obergriff|l|Z||curl|Reverse Curl (Barbell)|Handflächen nach unten, trifft auch den Unterarm.
revcurldb|Curls im Obergriff mit Kurzhanteln|d|Z||curl|Reverse Curl (Dumbbell)|Handflächen nach unten, leicht beginnen.
revcurlcab|Curls im Obergriff am Kabel|k|Z||ccurl|Reverse Curl (Cable)|Rolle unten, Handflächen nach unten.
altcurl|Kurzhantel-Curls im Wechsel|d|Z||curl|Bicep Curl - Alternating (Dumbbell)|Ein Arm nach dem anderen, Handfläche beim Heben nach oben drehen.
seatcurl|Kurzhantel-Curls im Sitzen|d|Z||incurl|Seated Bicep Curl (Dumbbell)|Lehne fast senkrecht, Arme hängen.
zottman|Zottman-Curls|d|Z||curl|Zottman Curl (Dumbbell)|Mit Handflächen nach oben heben, oben drehen, mit Obergriff senken.
crosscurl|Hammer-Curls über Kreuz|d|Z||curl|Cross Body Hammer Curl|Hantel zur gegenüberliegenden Schulter heben.
conc|Konzentrations-Curls|d|Z||conc|Concentration Curl|Im Sitzen den Oberarm innen am Oberschenkel abstützen.
spider|Spider Curls|d|Z||preacher|Spider Curl (Dumbbell);Spider Curl (Barbell)|Bäuchlings auf die Schrägbank, Arme hängen senkrecht.
preachdb|Scott-Curls mit Kurzhantel|d|Z||preacher|Preacher Curl (Dumbbell)|Oberarm liegt ganz auf dem Polster.
preachm|Bizepsmaschine|k|Z||preacher|Preacher Curl (Machine);Bicep Curl (Machine)|Drehpunkt auf Höhe der Ellenbogen einstellen.
preachcab|Scott-Curls am Kabel|k|Z||preacher|Preacher Curl (Cable)|Rolle unten, Oberarme auf dem Polster.
hamrope|Hammer-Curls mit Seil|k|Z||ccurl|Hammer Curl (Cable);Rope Cable Curl|Rolle unten, Seil greifen, Daumen zeigen nach oben.
curlonec|Einarmige Curls am Kabel|k|Z||ccurl|Single Arm Curl (Cable)|Rolle unten, ein Griff, Ellenbogen am Körper.
bayes|Curls hinter dem Körper am Kabel|k|Z||ccurl|Bayesian Curl;Behind the Back Curl (Cable)|Rücken zum Turm, der Arm startet hinter dem Körper.
highcurl|Curls am hohen Kabel|k|Z||highcurl|Overhead Curl (Cable);High Cable Curl|Zwischen zwei hohen Rollen stehen, Arme waagerecht.
curl21|21er Curls|l|Z||curl|21s Bicep Curl|Siebenmal untere Hälfte, siebenmal obere Hälfte, siebenmal ganz.
curlkb|Curls mit Kettlebell|d|Z||curl|Kettlebell Curl|Kettlebell am Griff oder an der Kugel halten.
curlband|Curls mit Band|b|Z||curl|Bicep Curl (Band)|Auf dem Band stehen, Ellenbogen am Körper.|nw
wristc|Unterarm-Curls|d|||wrist|Seated Palms Up Wrist Curl;Wrist Curl (Dumbbell)|Unterarme auf den Oberschenkeln, Handflächen nach oben.
wristr|Unterarm-Curls im Obergriff|d|||wrist|Seated Wrist Extension;Reverse Wrist Curl|Unterarme auf den Oberschenkeln, Handflächen nach unten.
wristbb|Unterarm-Curls mit Langhantel|l|||wrist|Seated Palms Up Wrist Curl (Barbell);Wrist Curl (Barbell)|Unterarme auf der Bank oder den Oberschenkeln.
grip|Handtrainer|d|||wrist|Hand Gripper;Gripper|Langsam ganz schließen, kurz halten.
pdrope2|Trizepsdrücken mit Seil|k|T||pushdown|Triceps Rope Pushdown;Triceps Pushdown (Cable - Rope)|Seil oben, unten die Enden leicht auseinanderziehen.
pdvbar|Trizepsdrücken mit V-Griff|k|T||pushdown|Triceps Pushdown - V Bar|V-Griff oben, Ellenbogen am Körper.
pdrev|Trizepsdrücken im Untergriff|k|T||pushdown|Triceps Pushdown - Reverse Grip|Handflächen nach oben, leichter als sonst.
pdsingle|Einarmiges Trizepsdrücken|k|T||pushdown|Single Arm Triceps Pushdown (Cable)|Ein Griff, Ellenbogen fest am Körper.
pdband|Trizepsdrücken mit Band|b|T||pushdown|Triceps Pushdown (Band)|Band oben sicher befestigen, Ellenbogen am Körper.|nw
skulldb|Stirndrücken mit Kurzhanteln|d|T||skull|Skullcrusher (Dumbbell);Triceps Extension Lying (Dumbbell)|Hanteln mit Handflächen zueinander, Oberarme bleiben ruhig.
skullez|Stirndrücken mit SZ-Stange|l|T||skull|Skullcrusher (EZ Bar);Lying Triceps Extension (EZ Bar)|Enger Griff auf den schrägen Teilen, Oberarme leicht nach hinten.
skullcab|Stirndrücken am Kabel|k|T||skull|Skullcrusher (Cable);Lying Triceps Extension (Cable)|Bank vor die untere Rolle, Oberarme bleiben ruhig.
jmpress|JM Press|l|T|B|skull|JM Press (Barbell)|Enger Griff, eine Mischung aus engem Bankdrücken und Stirndrücken.
tate|Tate Press|d|T||skull|Tate Press (Dumbbell)|Ellenbogen nach außen, Hanteln zur Brust klappen.
ohextbb|Trizepsstrecken über Kopf mit Langhantel|l|T||ohext|Triceps Extension (Barbell);Overhead Triceps Extension (Barbell)|Enger Griff, Oberarme neben dem Kopf.
ohextone|Einarmiges Trizepsstrecken über Kopf|d|T||ohext|Single Arm Triceps Extension (Dumbbell)|Eine Hantel, der Ellenbogen zeigt nach oben.
kickdb|Trizeps-Kickbacks|d|T||kickb|Triceps Kickback (Dumbbell)|Vorgebeugt, der Oberarm liegt am Körper an.
kickcabt|Trizeps-Kickbacks am Kabel|k|T||kickb|Triceps Kickback (Cable)|Rolle unten, vorgebeugt, Oberarm am Körper.
trimach|Trizepsmaschine|k|T||preacher|Triceps Extension (Machine)|Drehpunkt auf Höhe der Ellenbogen einstellen.
cgsmith|Enges Bankdrücken an der Multipresse|k|T|B|bench|Bench Press - Close Grip (Smith Machine)|Griff schulterbreit, Ellenbogen nah am Körper.
bodyext|Trizepsstrecken mit Körpergewicht|b|T||ipushup|Bodyweight Triceps Extension|Hände auf eine Stange oder Bank, Stirn Richtung Hände senken.|nw
plank|Unterarmstütz|b|A||plank|Plank|Ellenbogen unter den Schultern, Körper ganz gerade.|hold
planksw|Unterarmstütz mit Gewicht|b|A||plank|Plank (Weighted);Weighted Plank|Scheibe auf den unteren Rücken legen lassen.|hold
plankhi|Stütz auf den Händen|b|A|S|pushup|High Plank;Straight Arm Plank|Hände unter den Schultern, Körper ganz gerade.|hold
planktap|Schultertippen im Stütz|b|A|S|pushup|Plank Shoulder Taps|Im Liegestütz abwechselnd die Schultern antippen, Hüfte ruhig.|nw
sidepl|Seitstütz|b|A||sidepl|Side Plank|Ellenbogen unter der Schulter, Füße übereinander.|hold
hollow|Hollow Hold|b|A||hollow|Hollow Body Hold;Hollow Rock|Arme und Beine gestreckt knapp über dem Boden.|hold
lsit|L-Sitz|b|A|S|legraise|L-Sit Hold|An Griffen oder am Boden stützen, Beine waagerecht.|hold
vup|Klappmesser|b|A||situp|V Up;Jackknife Sit Up|Gestreckt liegen, Hände und Füße treffen sich oben.|nw
situpf|Sit-ups|b|A||situp|Sit Up;Sit Up (Bodyweight)|Knie gebeugt, Füße am Boden.|nw
situpw|Sit-ups mit Gewicht|d|A||situp|Sit Up (Weighted)|Hantel oder Scheibe vor der Brust halten.
situpdec|Sit-ups auf der Negativbank|b|A||situp|Decline Sit Up;Decline Crunch|Füße einhaken, langsam absenken.
crunchw|Crunches mit Gewicht|d|A||crunch|Crunch (Weighted)|Scheibe vor der Brust halten, unterer Rücken am Boden.
crunchm|Bauchmaschine|k|A||ccrunch|Crunch (Machine);Ab Crunch Machine|Polster an die Brust, die Kraft kommt aus dem Bauch.
crunchrev|Umgekehrte Crunches|b|A||revcrunch|Reverse Crunch|Auf dem Rücken liegen, Knie über der Hüfte.|nw
crunchob|Schräge Crunches|b|A||bicycle|Oblique Crunch;Cross Body Crunch|Schulter Richtung gegenüberliegendes Knie führen.|nw
bicyc|Fahrrad-Crunches|b|A||bicycle|Bicycle Crunch|Hände locker an den Kopf, Beine wechseln im Takt.|nw
lyraise|Beinheben im Liegen|b|A||lyraise|Lying Leg Raise|Hände neben oder unter das Gesäß, unterer Rücken am Boden.|nw
kneer|Knieheben im Hang|b|A||kneeraise|Hanging Knee Raise|An der Stange hängen, Schultern aktiv.|nw
capt|Beinheben am Stützgerät|b|A||kneeraise|Leg Raise Parallel Bars;Captain's Chair Leg Raise;Knee Raise Parallel Bars|Unterarme auf den Polstern, Rücken angelehnt.
toesbar|Zehen zur Stange|b|A||legraise|Toes to Bar|An der Stange hängen, die Füße bis zur Stange führen.|nw
flutter|Beinschlag|b|A||lyraise|Flutter Kicks|Beine knapp über dem Boden abwechselnd auf und ab.|nw
scissor|Beinschere|b|A||lyraise|Scissor Kicks;Scissor Crossover Kick|Beine knapp über dem Boden abwechselnd kreuzen.|nw
deadbug|Dead Bug|b|A||deadbug|Dead Bug|Auf dem Rücken, Arme und Knie nach oben, unterer Rücken am Boden.|nw
birddog|Bird Dog|b|R|G,A|birddog|Bird Dog|Vierfüßlerstand, Rücken gerade.|nw
climber|Bergsteiger|b|A|Q|climber|Mountain Climber|Liegestützposition, Hände unter den Schultern.|nw
twist|Russian Twist|b|A||twist|Russian Twist (Bodyweight)|Im Sitzen leicht zurücklehnen, Füße am Boden oder angehoben.|nw
twistw|Russian Twist mit Gewicht|d|A||twist|Russian Twist (Weighted)|Leicht zurücklehnen, Hantel oder Scheibe vor dem Bauch.
twistm|Rumpfdrehmaschine|k|A||twist|Torso Rotation (Machine)|Kleinen Drehwinkel einstellen, langsam bewegen.
pallof|Pallof Press|k|A||pallof|Pallof Press;Cable Core Palloff Press|Seitlich zum Turm stehen, Griff vor der Brust.
chop|Holzhacker am Kabel|k|A|S|chop|Cable Twist (Down to Up);Wood Chop (Cable)|Rolle oben, seitlich zum Turm stehen.
chopup|Holzhacker von unten|k|A|S|chop|Cable Twist (Up to Down);Low to High Wood Chop|Rolle unten, Griff mit beiden Händen quer nach oben führen.
lmtwist|Landmine-Drehungen|l|A|S|chop|Landmine 180;Landmine Twist|Stangenende mit gestreckten Armen von Hüfte zu Hüfte führen.
sidebend|Seitbeugen|d|A||sidebend|Side Bend (Dumbbell)|Eine Hantel auf einer Seite, die andere Hand am Kopf.
sidebcab|Seitbeugen am Kabel|k|A||sidebend|Side Bend (Cable)|Rolle unten, seitlich zum Turm stehen.
wheelst|Bauchroller im Stehen|b|A||wheel|Ab Wheel (Standing);Standing Ab Wheel Rollout|Sehr schwer. Erst kurze Wege, eine Wand kann bremsen.
rollbar|Ausrollen mit Langhantel|l|A||wheel|Barbell Rollout|Auf den Knien, runde Scheiben auf der Stange.
dragonf|Dragon Flag|b|A||lyraise|Dragon Flag|An der Bank hinter dem Kopf festhalten, Körper gerade senken.|nw
heeltap|Fersentippen|b|A||crunch|Heel Taps|Auf dem Rücken, seitlich zu den Fersen greifen.|nw
vacuum|Bauch einziehen|b|A||plank|Stomach Vacuum;Vacuum|Ausatmen, Bauchnabel nach innen ziehen und halten.|hold
farmer|Farmer's Walk|d|R|A|carry|Farmers Walk;Farmer's Carry|Schwere Hanteln seitlich, Schultern zurück. Sekunden eintragen.|hold
suitcase|Koffertragen|d|A|R|carry|Suitcase Carry|Nur auf einer Seite Gewicht, aufrecht bleiben. Sekunden eintragen.|hold
ohcarry|Überkopftragen|d|S|A|carry|Overhead Carry|Gewicht mit gestrecktem Arm über dem Kopf. Sekunden eintragen.|hold
deadhang|Aushängen|b|R||hangd|Dead Hang|Schulterbreit an die Stange hängen.|hold
sledpush|Schlitten schieben|k|Q|G,W|carry|Sled Push|Arme gestreckt, Körper schräg, kurze kräftige Schritte.
sledpull|Schlitten ziehen|k|R|H,G|carry|Sled Pull|Rückwärts gehen oder mit dem Seil heranziehen.
clean|Umsetzen|l|G|Q,R,S|clean|Clean (Barbell);Power Clean (Barbell);Power Clean|Stange über der Fußmitte, Rücken gerade. Technik am besten zeigen lassen.
hangclean|Umsetzen aus dem Hang|l|G|Q,R,S|clean|Hang Clean (Barbell);Hang Power Clean|Start knapp über den Knien, Rücken gerade.
cleanjerk|Umsetzen und Stoßen|l|G|Q,S,T|clean|Clean and Jerk (Barbell)|Erst umsetzen, dann mit den Beinen über den Kopf stoßen.
cleanpress|Umsetzen und Drücken|l|S|G,Q,T|clean|Clean and Press (Barbell)|Erst umsetzen, dann über den Kopf drücken.
snatch|Reißen|l|G|Q,R,S|snatch|Snatch (Barbell);Power Snatch|Weiter Griff. Technik am besten zeigen lassen, leicht beginnen.
hangsn|Reißen aus dem Hang|l|G|Q,R,S|snatch|Hang Snatch (Barbell)|Weiter Griff, Start knapp über den Knien.
jerk|Stoßen|l|S|T,Q|ppress|Split Jerk (Barbell);Push Jerk|Stange auf den Schultern, aus den Beinen stoßen und auffangen.
highpull|Hohes Ziehen|l|R|S,G|upright|High Pull (Barbell);Clean High Pull|Aus der Hüfte beschleunigen, Ellenbogen hoch.
kbclean|Kettlebell-Umsetzen|d|G|R,S|clean|Kettlebell Clean|Kettlebell nah am Körper zur Schulter führen.
kbsnatch|Kettlebell-Reißen|d|G|R,S|snatch|Kettlebell Snatch|Aus dem Schwung in einem Zug über den Kopf.
kbcp|Kettlebell-Umsetzen und Drücken|d|S|G,T|clean|Kettlebell Clean and Press|Zur Schulter umsetzen, dann über den Kopf drücken.
kbhalo|Kettlebell-Halo|d|S|A|ohext|Kettlebell Halo;Kettlebell Around the World|Kettlebell langsam um den Kopf kreisen, leicht beginnen.
kbwind|Windmühle|d|A|S,H|srdl|Kettlebell Windmill|Arm oben gestreckt, Hüfte zur Seite schieben, Blick zum Gewicht.
getup|Türkisches Aufstehen|d|S|A,G|getup|Turkish Get Up (Kettlebell);Kettlebell Turkish Get Up|Auf dem Rücken starten, Arm mit Gewicht senkrecht.
thrustbb|Thruster|l|Q|S,G,T|thruster|Thruster (Barbell)|Stange auf den Schultern, Füße schulterbreit.
thrustdb2|Thruster mit Kurzhanteln|d|Q|S,G,T|thruster|Thruster (Dumbbell)|Hanteln auf Schulterhöhe, Füße schulterbreit.
mansn|Man Makers|d|R|B,S,Q|thruster|Man Maker;Man Makers|Liegestütz auf Hanteln, rudern, aufstehen, drücken.
ballslam|Ballwurf auf den Boden|d|A|R,S|snatch|Ball Slams;Medicine Ball Slam|Ball über den Kopf heben und kräftig auf den Boden werfen.|jump
wallball|Wall Balls|d|Q|S,G|thruster|Wall Ball|Tief gehen und den Ball beim Aufstehen an die Wand werfen.
burpee|Burpees|b|Q|B,S|burpee|Burpee|Genug Platz, weicher Stand.|nw
burpeeb|Burpees mit Kastensprung|b|Q|B,S|burpee|Burpee Box Jump;Burpee Over the Bar|Burpee, dann auf den Kasten springen.|nw
jumpsq|Sprungkniebeugen|b|Q|G,W|jump|Jump Squat;Squat Jump|Füße schulterbreit, halbe Hocke.|jump
jumptuck|Hocksprünge|b|Q|A,W|jump|Tuck Jump|Beim Sprung die Knie zur Brust ziehen.|jump
depth|Tiefsprünge|b|Q|W,G|jump|Depth Jump;Drop Jump|Vom niedrigen Kasten treten, kurz landen, sofort hochspringen.|jump
jacks|Hampelmänner|b|W|S|jump|Jumping Jack|Beine und Arme gleichzeitig öffnen und schließen.|nw
highknee|Kniehebelauf|b|Q|A,W|climber|High Knees|Auf der Stelle laufen, Knie bis Hüfthöhe.|nw
bearc|Bärengang|b|A|S,Q|donkey|Bear Crawl|Vierfüßlerstand, Knie knapp über dem Boden, vorwärts krabbeln.|hold
inch|Raupengang|b|A|H,S|pike|Inchworm|Aus dem Stand mit den Händen in den Stütz und zurück laufen.|nw
neckfl|Nackenbeugen|d|||neck|Lying Neck Curls;Neck Curl (Plate)|Auf dem Rücken liegen, Kopf frei, sehr leichtes Gewicht auf der Stirn.
neckex|Nackenstrecken|d|||neck|Lying Neck Extension;Neck Extension (Plate)|Bäuchlings, Kopf frei, sehr leichtes Gewicht am Hinterkopf.
frontlev|Front Lever|b|R|A|invrow|Front Lever Hold|An der Stange waagerecht halten, zum Einstieg mit angezogenen Knien.|hold
frontlevr|Front-Lever-Heben|b|R|A|legraise|Front Lever Raise|Aus dem Hang mit gestreckten Armen in die Waagerechte.|nw
planche|Planche-Lehnen|b|S|B,A|pushup|Planche Lean;Frog Stand|Im Stütz die Schultern weit vor die Hände schieben.|hold
handst|Handstand halten|b|S|A|hspu|Handstand Hold|Bauch zur Wand, Arme gestreckt.|hold
treadinc|Bergauf gehen|c||||Incline Walk;Treadmill Incline|Steigung zwischen 5 und 15 Prozent.
hike|Wandern|c||||Hiking|Festes Schuhwerk, gleichmäßiges Tempo.
airbike|Air Bike|c||||Air Bike;Assault Bike|Sitz auf Hüfthöhe, Arme und Beine arbeiten zusammen.
skierg|SkiErg|c||||Skiing Machine;SkiErg|Aus dem Rumpf ziehen, Arme und Hüfte zusammen.
battle|Battle Ropes|c||||Battle Ropes|Leichte Hocke, Bauch fest, Wellen aus den Schultern.
hiit|Intervalltraining|c||||HIIT;High Intensity Interval Training|Kurze harte Abschnitte, dazwischen locker bewegen.
aerobic|Aerobic|c||||Aerobics;Zumba;Dancing|Bequeme Schuhe, im Takt bleiben.
boxing|Boxen|c||||Boxing;Kickboxing|Handgelenke bandagieren, Hände oben halten.
yoga|Yoga|c||||Yoga|Ruhig atmen, nie in den Schmerz hinein.
stretch|Dehnen|c||||Stretching;Mobility|Jede Position ruhig etwa 30 Sekunden halten.
pilates|Pilates|c||||Pilates|Langsam bewegen, der Rumpf bleibt fest.
climb|Klettern|c||||Climbing;Bouldering|Aufwärmen, Arme möglichst lang lassen.
soccer|Ballsport|c||||Football;Soccer;Basketball|Gut aufwärmen, vor allem Sprunggelenke und Oberschenkel.
skate|Inlineskaten|c||||Skating|Schützer tragen, Knie leicht gebeugt.
bnlarsen|Larsen Press|l|B|T,S|bench|Larsen Press (Barbell);Larsen Press|Bankdrücken mit ausgestreckten Beinen, die Fersen berühren den Boden nicht. Leichter laden als sonst.
bnfeet|Bankdrücken mit Füßen auf der Bank|l|B|T,S|bench|Feet Up Bench Press;Feet Up Bench Press (Barbell)|Füße auf die Bank stellen, Rücken bleibt flach. Leichter laden als sonst.
bnspoto|Spoto Press|l|B|T,S|bench|Spoto Press;Spoto Press (Barbell)|Zwei Finger breit über der Brust kurz anhalten, dann drücken.
bntempo|Bankdrücken mit langsamem Absenken|l|B|T,S|bench|Tempo Bench Press;Bench Press (Tempo);Tempo Bench Press (Barbell)|Drei Sekunden senken, dann zügig drücken.
bnrev|Bankdrücken im Untergriff|l|B|T,S|bench|Reverse Grip Bench Press;Bench Press (Reverse Grip)|Handflächen zeigen zum Kopf, Daumen fest um die Stange. Nur mit Helfer oder Ablage.
bnpin|Bankdrücken aus der Ablage|l|B,T|S|bench|Pin Press;Bench Pin Press;Pin Press (Barbell)|Sicherungen auf Brusthöhe oder etwas höher, jede Wiederholung startet dort aus der Ruhe.
bnboard|Board Press|l|T,B|S|bench|Board Press;Board Press (Barbell)|Ein Brett auf der Brust verkürzt den Weg. Gut für das letzte Stück beim Bankdrücken.
bndecsm|Negativ-Bankdrücken an der Multipresse|k|B|T|decline|Decline Bench Press (Smith Machine)|Füße einhaken, Stange läuft über der unteren Brust.
inccg|Enges Schrägbankdrücken|l|B,T|S|incline|Close Grip Incline Bench Press;Incline Bench Press - Close Grip (Barbell)|Griff schulterbreit, Bank auf etwa 30 Grad.
incpause|Schrägbankdrücken mit Pause|l|B|S,T|incline|Paused Incline Bench Press;Incline Bench Press (Paused)|Eine Sekunde auf der oberen Brust ruhen.
incneut|Kurzhantel-Schrägbankdrücken mit neutralem Griff|d|B|S,T|incline|Incline Bench Press - Neutral Grip (Dumbbell);Neutral Grip Incline Dumbbell Press|Handflächen zeigen zueinander, Bank auf etwa 30 Grad.
inclow|Kurzhantel-Schrägbankdrücken mit flacher Neigung|d|B|S,T|incline|Low Incline Bench Press (Dumbbell);Low Incline Dumbbell Press|Bank nur eine Stufe hochstellen, etwa 15 Grad.
dbalt|Kurzhantel-Bankdrücken im Wechsel|d|B|T,A|bench|Alternating Bench Press (Dumbbell);Alternating Dumbbell Bench Press|Eine Hantel bleibt oben, während die andere arbeitet.
flypress|Fly Press|d|B|T,S|bench|Fly Press (Dumbbell);Dumbbell Fly Press|Mischung aus Fliegenden und Drücken: weit nach außen senken, Ellenbogen etwas mehr beugen als bei Fliegenden.
cpplate|Brustpresse mit Scheiben|k|B|T,S|mpress|Hammer Chest Press;Chest Press (Plate Loaded);Iso-Lateral Chest Press (Machine);Hammer Strength Chest Press|Sitz so einstellen, dass die Griffe auf Höhe der unteren Brust sind.
cpone|Einarmige Brustpresse|k|B|T,A|mpress|Single Arm Chest Press (Machine)|Eine Seite arbeitet, die andere Hand hält sich am Sitz fest.
cpwide|Brustpresse mit weitem Griff|k|B|S,T|mpress|Wide Chest Press (Machine);Chest Press - Wide Grip (Machine)|Die äußeren Griffe nehmen, Ellenbogen etwas unter Schulterhöhe.
cpneut|Brustpresse mit neutralem Griff|k|B|T,S|mpress|Chest Press - Neutral Grip (Machine);Neutral Grip Chest Press|Handflächen zeigen zueinander, Ellenbogen nah am Körper.
inccpplate|Schrägbankpresse mit Scheiben|k|B|S,T|mpress|Incline Chest Press (Plate Loaded);Iso-Lateral Incline Press (Machine);Hammer Incline Press|Sitz so einstellen, dass die Griffe auf Höhe der oberen Brust starten.
inccabfly|Kabel-Fliegende auf der Schrägbank|k|B|S|lfly|Incline Cable Fly;Incline Chest Fly (Cable)|Bank auf etwa 30 Grad zwischen die Kabel stellen, Rollen ganz unten.
flatcabfly|Kabel-Fliegende auf der Flachbank|k|B|S|lfly|Lying Cable Fly;Flat Bench Cable Fly;Chest Fly - Lying (Cable)|Bank zwischen die Kabel stellen, Rollen ganz unten.
onecabfly|Einarmige Kabel-Fliegende|k|B|S|fly|Single Arm Cable Fly;Single Arm Chest Fly (Cable)|Ein Griff, die freie Hand hält sich fest. Der Oberkörper dreht nicht mit.
dipchest|Dips vorgebeugt für die Brust|b|B|T,S|dip|Chest Dip (Weighted);Leaning Dip;Chest Focused Dip|Oberkörper nach vorn neigen, Ellenbogen dürfen etwas nach außen.
diptri|Dips aufrecht für den Trizeps|b|T|B,S|dip|Triceps Dip (Weighted);Upright Dip;Triceps Focused Dip|Oberkörper aufrecht, Ellenbogen nah am Körper.
poffset|Versetzte Liegestütze|b|B|T,A|pushup|Offset Push Up;Offset Pushups;Staggered Push Up|Eine Hand etwas weiter vorn als die andere, nach jedem Satz wechseln.|nw
pslow|Liegestütze langsam abwärts|b|B|T|pushup|Eccentric Push Up;Eccentric Pushups;Negative Push Up|Fünf Sekunden senken, über die Knie wieder hoch.|nw
bandpress|Brustdrücken mit Band|b|B|T,S|cpress|Chest Press (Band);Band Chest Press|Band auf Brusthöhe hinter dir befestigen.|nw
bandfly|Fliegende mit Band|b|B|S|fly|Chest Fly (Band);Band Chest Fly|Band auf Brusthöhe befestigen, Arme leicht gebeugt.|nw
adsmith|AD Press an der Multipresse|k|S|B,T|sohp|AD Press;AD Press (Smith Machine);Seated Anterior Delt Press (AD);Anterior Delt Press|AD steht für die vordere Schulter. Bank steil auf etwa 75 Grad, Ellenbogen vor dem Körper, nur bis etwa Kinnhöhe senken.
addb|AD Press mit Kurzhanteln|d|S|B,T|sohp|AD Press (Dumbbell)|Bank steil auf etwa 75 Grad, Ellenbogen vor dem Körper, nur bis etwa Kinnhöhe senken.
ohpplate|Schulterpresse mit Scheiben|k|S|T|sohp|Shoulder Press (Plate Loaded);Iso-Lateral Shoulder Press (Machine);Hammer Shoulder Press|Sitz so einstellen, dass die Griffe auf Schulterhöhe starten.
ohpneut|Kurzhantel-Schulterdrücken mit neutralem Griff|d|S|T|sohp|Neutral Grip Shoulder Press (Dumbbell);Shoulder Press - Neutral Grip (Dumbbell)|Handflächen zeigen zueinander, Ellenbogen etwas vor dem Körper.
shpone|Einarmige Schulterpresse|k|S|T,A|sohp|Single Arm Shoulder Press (Machine)|Eine Seite arbeitet, die andere Hand hält sich fest.
shpneut|Schulterpresse mit neutralem Griff|k|S|T|sohp|Shoulder Press - Neutral Grip (Machine);Neutral Grip Shoulder Press (Machine)|Die inneren Griffe nehmen, Handflächen zueinander.
bnpsm|Nackendrücken an der Multipresse|k|S|T|sohp|Behind-The-Neck Press (Smith Machine);Behind The Neck Press (Smith Machine)|Nur mit beweglichen, schmerzfreien Schultern, höchstens bis Ohrhöhe senken.
viking|Viking Press|k|S|T|ohp|Viking Press;Viking Press (Machine)|Zwei parallele Griffe, leicht nach vorn gelehnt stehen.
bandohp|Schulterdrücken mit Band|b|S|T|ohp|Shoulder Press (Band);Overhead Press (Band)|Auf dem Band stehen, Griffe auf Schulterhöhe.|nw
lu|Lu Raise|d|S|R||Lu Raise;Lu Raises;Lu Raise (Plate)|Leichte Hanteln oder Scheiben, Daumen zeigen nach oben.
latcabbeh|Seitheben am Kabel hinter dem Körper|k|S||lat|Behind The Back Lateral Raise (Cable);Behind The Back Cable Lateral Raise|Rolle unten, das Kabel läuft hinter deinem Rücken.
latcabmid|Seitheben am Kabel auf Handhöhe|k|S||lat|Lateral Raise - Wrist Height (Cable);Cable Lateral Raise (Hand Height)|Rolle auf Höhe der hängenden Hand, dann ist es schon unten schwer.
latcuff|Seitheben am Kabel mit Handschlaufe|k|S||lat|Cuffed Lateral Raise (Cable);Cuffed Cable Lateral Raise|Schlaufe ums Handgelenk statt Griff, die Hand bleibt locker.
latpart|Seitheben mit halbem Weg|d|S||lat|Partial Lateral Raise (Dumbbell);Lateral Raise Partials|Nur die untere Hälfte der Bewegung, dafür etwas schwerer.
latcabpart|Seitheben am Kabel mit halbem Weg|k|S||lat|Partial Lateral Raise (Cable)|Nur die untere Hälfte der Bewegung.
latinc|Seitheben bäuchlings auf der Schrägbank|d|S|||Chest Supported Lateral Raise (Dumbbell);Incline Lateral Raise (Dumbbell);Prone Incline Lateral Raise|Brust auf die Schrägbank legen, so hilft kein Schwung.
latmone|Einarmiges Seitheben an der Maschine|k|S||lat|Single Arm Lateral Raise (Machine)|Eine Seite arbeitet, die andere Hand hält sich fest.
latband|Seitheben mit Band|b|S||lat|Lateral Raise (Band);Band Lateral Raise|Auf dem Band stehen, Arme fast gestreckt.|nw
frontspider|Frontheben bäuchlings auf der Schrägbank|d|S|||Spider Front Raises;Spider Front Raise;Prone Incline Front Raise|Brust auf die Schrägbank legen, Arme hängen senkrecht.
frontrope|Frontheben am Kabel mit Seil|k|S||front|Front Raise - Rope (Cable);Rope Front Raise (Cable)|Rücken zum Kabel, Seil zwischen den Beinen greifen.
rearone|Einarmige Reverse Fliegende am Kabel|k|S|R|rear|Single Arm Rear Delt Fly (Cable);Single Arm Reverse Fly (Cable)|Rolle auf Schulterhöhe, der Arm bleibt fast gestreckt.
rearmone|Einarmiger Reverse Butterfly|k|S|R|rear|Single Arm Rear Delt Fly (Machine);Single Arm Reverse Pec Deck|Eine Seite arbeitet, die Brust bleibt am Polster.
rearlie|Reverse Fliegende im Liegen|d|S|R||Lying Rear Lateral Raise;Lying Rear Delt Raise (Dumbbell)|Bäuchlings auf eine Bank legen, Arme hängen neben der Bank.
rearband|Reverse Fliegende mit Band|b|S|R|rear|Reverse Fly (Band);Rear Delt Fly (Band)|Band auf Schulterhöhe befestigen, Arme fast gestreckt.|nw
rearrowcab|Rudern für die hintere Schulter am Kabel|k|S|R|face|Rear Delt Row (Cable);Cable Rear Delt Row|Breiter Griff, Ellenbogen auf Schulterhöhe nach hinten.
faceband|Face Pulls mit Band|b|S|R|face|Face Pull (Band);Band Face Pull|Band auf Gesichtshöhe befestigen.|nw
uprowez|Aufrechtes Rudern mit SZ-Stange|l|S|Z|upright|Upright Row (EZ Bar)|Griff etwa schulterbreit, Ellenbogen höchstens auf Schulterhöhe.
uprowsm|Aufrechtes Rudern an der Multipresse|k|S|Z|upright|Upright Row (Smith Machine)|Griff etwa schulterbreit, Ellenbogen höchstens auf Schulterhöhe.
kelso|Kelso Shrug|d|R|S||Kelso Shrug;Kelso Shrugs;Kelso Shrug (Dumbbell);Chest Supported Shrug|Brust auf die Schrägbank legen, Arme bleiben die ganze Zeit gestreckt.
kelsom|Kelso Shrug an der Rudermaschine|k|R|S||Kelso Shrug (Machine);Kelso Shrug (Cable)|Brust ans Polster, Arme bleiben die ganze Zeit gestreckt.
shrugin|Shrug-in am Kabel|k|R|S||Cable Paused Shrug-in;Cable Shrug-in;Shrug-in (Cable)|Zwei Rollen etwa auf Hüfthöhe, seitlich weit auseinander.
shrugbeh|Schulterheben hinter dem Rücken|l|R||shrug|Behind The Back Shrug;Behind The Back Shrug (Barbell)|Stange hinter dem Körper aus der Ablage nehmen.
shrugpow|Power Shrug|l|R|H||Power Shrug;Power Shrug (Barbell)|Leichte Vorlage aus der Hüfte, Arme bleiben lang.
shrugsm|Schulterheben an der Multipresse|k|R||shrug|Shrug (Smith Machine)|Stange auf Höhe der Oberschenkel, Arme gestreckt.
shrugtrap|Schulterheben mit Trap-Bar|l|R||shrug|Shrug (Trap Bar);Trap Bar Shrug|In der Mitte stehen, Griffe seitlich, Arme gestreckt.
shruginc|Schulterheben auf der Schrägbank|d|R|S||Incline Shrug (Dumbbell);Incline Dumbbell Shrug|Brust auf die Schrägbank legen, Schultern nach oben hinten ziehen.
latrow|Einarmiges Latrudern am Kabel|k|R|Z|seatrow|Single Arm Lat Cable Row;Single Arm Lat Row (Cable);Lat Focused Cable Row;Cable Lat Row|Rolle etwas über Hüfthöhe, Ellenbogen eng am Körper Richtung Hüfte ziehen.
rowcabneut|Rudern am Kabel mit neutralem Griff|k|R|Z|seatrow|Seated Row - Neutral Grip (Cable);Neutral Grip Seated Cable Row|Schulterbreiter Parallelgriff, Handflächen zueinander.
rowcabunder|Rudern am Kabel im Untergriff|k|R,Z||seatrow|Seated Row - Underhand (Cable);Underhand Seated Cable Row;Reverse Grip Cable Row|Handflächen nach oben, Ellenbogen eng am Körper.
rowcabrope|Rudern am Kabel mit Seil|k|R|Z|seatrow|Seated Row - Rope (Cable);Rope Cable Row|Seilenden am Ende der Bewegung auseinanderziehen.
rowcabhigh|Hohes Rudern am Kabel|k|R|S,Z||High Row (Cable);Kneeling High Row (Cable);Half Kneeling High Row|Rolle über Kopfhöhe, schräg nach unten ziehen.
rowmone|Einarmiges Rudern an der Maschine|k|R|Z|seatrow|Single Arm Iso Row;Single Arm Row (Machine);Single Arm Seated Row (Machine)|Eine Seite arbeitet, die Brust bleibt am Polster.
rowmwide|Rudermaschine mit weitem Griff|k|R|S,Z|chestrow|Seated Row - Wide Grip (Machine);Wide Grip Chest Supported Row (Machine);Wide Grip Row (Machine)|Die breiten Griffe nehmen, Ellenbogen gehen nach außen.
rowmneut|Rudermaschine mit neutralem Griff|k|R|Z|chestrow|Seated Row - Neutral Grip (Machine);Neutral Grip Row (Machine)|Handflächen zueinander, Ellenbogen nah am Körper.
trowwide|T-Bar-Rudern mit weitem Griff|l|R|S,Z|bentrow|T Bar Row - Wide Grip;Wide Grip T-Bar Row|Breite Griffe, Ellenbogen gehen nach außen.
trowclose|T-Bar-Rudern mit engem Griff|l|R|Z|bentrow|T Bar Row - Close Grip;Close Grip T-Bar Row|V-Griff unter die Stange, Ellenbogen eng am Körper.
rowbbwide|Langhantelrudern mit weitem Griff|l|R|S,Z|bentrow|Bent Over Row - Wide Grip (Barbell);Wide Grip Barbell Row|Breiter Griff, Stange zur unteren Brust ziehen.
helms|Helms Row|d|R|Z|bentrow|Helms Row;Helms Row (Dumbbell)|Oberste Brust an der Lehne der Schrägbank abstützen, Beine bleiben stehen.
dbrowunder|Kurzhantelrudern im Untergriff|d|R,Z||bentrow|Reverse Grip Dumbbell Row;Bent Over Row - Underhand (Dumbbell)|Handflächen zeigen nach vorn, Ellenbogen eng am Körper.
dbrowflare|Kurzhantelrudern für den oberen Rücken|d|R|S,Z|chestrow|Upper Back Row (Dumbbell);Flared Elbow Dumbbell Row|Brust auf der Schrägbank, Ellenbogen gehen weit nach außen.
sealdb|Seal Row mit Kurzhanteln|d|R|Z|chestrow|Seal Row (Dumbbell)|Bäuchlings auf einer erhöhten Bank, Arme hängen frei.
pdmag|Latzug mit weitem Parallelgriff|k|R|Z|pulldown|Lat Pulldown - Wide Neutral Grip (Cable);MAG Grip Lat Pulldown;Lat Pulldown (MAG Grip)|Breiter Griff, Handflächen zueinander.
pdkneel|Einarmiger Latzug im Knien|k|R|Z||Half Kneeling Lat Pulldown;Single Arm Lat Pulldown - Kneeling (Cable);Kneeling Lat Pulldown|Ein Knie am Boden, Rolle hoch, Ellenbogen zur Hüfte ziehen.
pdplate|Latzug-Maschine mit Scheiben|k|R|Z|pulldown|Lat Pulldown (Plate Loaded);Hammer Lat Pulldown|Oberschenkel fest unter das Polster, Griffe zur oberen Brust.
pdcross|Latzug über Kreuz am Kabelturm|k|R|Z|pulldown|Cross Cable Lat Pulldown;Crossover Lat Pulldown;Double Cable Lat Pulldown|Rechte Hand greift das linke Kabel und umgekehrt, Ellenbogen zur Hüfte.
pdassneut|Neutrale Klimmzüge mit Unterstützung|k|R|Z|chinup|Pull-Up (Neutral Grip, Assisted);Neutral Grip Pull Up (Assisted)|Handflächen zueinander. Mehr Gewicht heißt mehr Hilfe.
puwideass|Weite Klimmzüge mit Unterstützung|k|R|Z|pullup|Wide Grip Pull Up (Assisted)|Breiter Griff. Mehr Gewicht heißt mehr Hilfe.
puclose|Enge Klimmzüge|b|R|Z|pullup|Close Grip Pull Up;Pull Up - Close Grip|Hände enger als die Schultern, Handflächen nach vorn.
puring|Klimmzüge an Ringen|b|R|Z|pullup|Ring Pull Up|Ringe dürfen sich mitdrehen, Schultern tief halten.
puarch|Bogenschützen-Klimmzüge|b|R|Z|pullup|Archer Pull Up|Ein Arm zieht, der andere bleibt lang und stützt nur.|nw
putempo|Klimmzüge mit Pause oben|b|R|Z|pullup|Paused Pull Up;Tempo Pull Up|Oben eine Sekunde halten, langsam ablassen.
invunder|Rudern an der Stange im Untergriff|b|R,Z||invrow|Inverted Row - Underhand;Reverse Grip Inverted Row|Handflächen zu dir, Körper ganz gerade.|nw
pullone|Einarmige Überzüge am Kabel|k|R||strpull|Single Arm Straight Arm Pulldown;Single Arm Pullover (Cable);Single Arm Lat Prayer|Ein Griff, Arm fast gestreckt, Hand zur Hosentasche.
pulllie|Überzüge am Kabel im Liegen|k|R|B|lpull|Lying Cable Pullover;Lying Pullover (Cable);Incline Pullover (Cable)|Bank mit dem Kopfende vor das Kabel stellen, Rolle unten.
pullband|Überzüge mit Band|b|R||strpull|Straight Arm Pulldown (Band);Band Pullover|Band oben befestigen, Arme fast gestreckt.|nw
rdldef|Rumänisches Kreuzheben mit Erhöhung|l|H,G|R|rdl|Deficit Romanian Deadlift;Romanian Deadlift - Deficit (Barbell)|Auf einer flachen Scheibe stehen, damit die Stange tiefer kommt.
rdlwide|Rumänisches Kreuzheben mit weitem Griff|l|H,G|R|rdl|Snatch Grip Romanian Deadlift;Romanian Deadlift - Snatch Grip (Barbell)|Breiter Griff, die Stange bleibt nah an den Beinen.
rdlpause|Rumänisches Kreuzheben mit Pause|l|H,G|R|rdl|Paused Romanian Deadlift;Romanian Deadlift (Paused)|Unten in der Dehnung zwei Sekunden halten.
rdltrap|Rumänisches Kreuzheben mit Trap-Bar|l|H,G|R|rdl|Romanian Deadlift (Trap Bar);Trap Bar Romanian Deadlift|In der Mitte stehen, Hüfte weit zurück.
rdltrapst|Trap-Bar-Kreuzheben im versetzten Stand|l|H,G|R|rdl|B-Stance Romanian Deadlift (Trap Bar)|Ein Fuß trägt fast alles, der andere steht nur mit der Spitze dahinter.
rdlkb|Rumänisches Kreuzheben mit Kettlebell|d|H,G|R|rdl|Romanian Deadlift (Kettlebell)|Kettlebell nah an den Beinen führen, Hüfte weit zurück.
stiffdb|Kreuzheben mit gestreckten Beinen und Kurzhanteln|d|H,G|R|rdl|Stiff Leg Deadlift (Dumbbell);Straight Leg Deadlift (Dumbbell)|Knie fast gestreckt, Hanteln nah an den Beinen.
sumodb|Sumo-Kreuzheben mit Kurzhantel|d|G,H|Q|dead|Sumo Deadlift (Dumbbell)|Breiter Stand, Hantel senkrecht zwischen den Füßen.
sumokb|Sumo-Kreuzheben mit Kettlebell|d|G,H|Q|dead|Sumo Deadlift (Kettlebell)|Breiter Stand, Kettlebell zwischen den Füßen.
sumopause|Sumo-Kreuzheben mit Pause|l|G,H|Q,R|dead|Paused Sumo Deadlift;Sumo Deadlift (Paused)|Eine Handbreit über dem Boden zwei Sekunden halten.
gmsafety|Good Mornings mit Safety-Bar|l|H,G|R|morning|Safety Bar Good Morning;Good Morning (Safety Bar)|Knie leicht gebeugt, Hüfte weit zurück, Rücken gerade.
backglute|Rückenstrecker für das Gesäß|b|G,H|R|backext|Glute Back Extension;Glute Focused Back Extension;45 Degree Hip Extension|Polster unter der Hüfte, oberer Rücken leicht rund, Gesäß fest anspannen.
backone|Einbeiniger Rückenstrecker|b|G,H|R|backext|Single Leg Back Extension;Single Leg Hyperextension|Nur ein Fuß ist eingehakt, die Hüfte bleibt gerade.
curlsitone|Einbeiniger Beinbeuger sitzend|k|H||curlsit|Single Leg Seated Leg Curl;Seated Leg Curl - Single Leg (Machine)|Ein Bein arbeitet, das Oberschenkelpolster sitzt fest.
nordicband|Nordic Curls mit Band|b|H|G|nordic|Band Assisted Nordic Curl;Nordic Curl (Band)|Das Band hält dich von oben, so gelingt der ganze Weg.|nw
thrustfeet|Hip Thrust mit erhöhten Füßen|b|G|H|thrust|Feet Elevated Hip Thrust;Hip Thrust - Feet Elevated|Rücken und Füße auf je einer Bank, Hüfte ganz strecken.
thrustst|Hip Thrust im versetzten Stand|l|G|H|thrust|B-Stance Hip Thrust;B-Stance Hip Thrust (Barbell)|Ein Fuß trägt fast alles, der andere steht nur auf der Ferse.
thrustband|Hip Thrust mit Band|b|G|H|thrust|Hip Thrust (Band);Banded Hip Thrust|Band um die Oberschenkel, Knie nach außen drücken.|nw
bridgesm|Beckenheben an der Multipresse|k|G|H|bridge|Glute Bridge (Smith Machine)|Polster um die Stange, Füße nah am Gesäß.
frogw|Frog Pumps mit Gewicht|d|G|||Frog Pump (Weighted);Frog Pump (Dumbbell);Weighted Frog Pump|Fußsohlen aneinander, Hantel auf der Hüfte halten.
kickx|Gesäß-Kickback über Kreuz|k|G|||Kickback Crossovers;Kickback Crossover (Cable);Curtsy Kickback (Cable)|Schlaufe am Fuß, das Bein zieht schräg nach hinten außen.
kickband|Gesäß-Kickback mit Band|b|G|H|kick|Glute Kickback (Band);Banded Glute Kickback|Band um die Knöchel, an der Wand abstützen.|nw
abdlean|Abduktoren vorgebeugt|k|G|||Leaning Hip Abductor (Machine);Hip Abductor - Leaning Forward (Machine);Hip Abduction Lean Forward|An der Abduktorenmaschine mit geradem Rücken nach vorn lehnen.
sqplatz|Platz Squat|l|Q|G|squat|Platz Squat;Platz Squat (Barbell)|Enger Stand, Fersen erhöht, Knie wandern weit nach vorn, sehr tief.
sqtempo|Kniebeuge mit langsamem Absenken|l|Q,G|H|squat|Tempo Squat;Squat (Tempo);Tempo Squat (Barbell)|Drei Sekunden senken, dann zügig hoch.
sqsmfeet|Multipresse-Kniebeuge mit Füßen vorn|k|Q,G||hack|Squat - Feet Forward (Smith Machine)|Füße einen Schritt vor der Stange, Rücken bleibt senkrecht.
sqfrontsm|Frontkniebeuge an der Multipresse|k|Q|G|fsquat|Front Squat (Smith Machine)|Stange liegt vorn auf den Schultern, Ellenbogen hoch.
sqheelbb|Langhantel-Kniebeuge mit erhöhten Fersen|l|Q|G|squat|Heel Elevated Squat (Barbell);Barbell Squat - Heels Elevated|Fersen auf einen Keil oder zwei kleine Scheiben, Oberkörper aufrecht.
sqspan|Spanish Squat|b|Q||airsq|Spanish Squat;Spanish Squat (Band)|Dickes Band in den Kniekehlen, nach hinten lehnen, Schienbeine senkrecht.|nw
hackrev|Hackenschmidt-Kniebeuge rückwärts|k|G,Q|H||Reverse Hack Squat;Reverse Hack Squat (Machine)|Gesicht zum Polster, Hüfte nach hinten schieben.
hackclose|Hackenschmidt-Kniebeuge mit engem Stand|k|Q|G|hack|Hack Squat - Close Stance;Narrow Stance Hack Squat|Füße eng und tief auf der Platte, Fersen bleiben unten.
hackbb|Hackenschmidt-Kniebeuge mit Langhantel|l|Q|G||Hack Squat (Barbell);Barbell Hack Squat|Die Stange steht hinter den Fersen am Boden.
lpclose|Beinpresse mit engem Stand|k|Q|G|legpress|Leg Press - Close Stance;Narrow Stance Leg Press|Füße hüftbreit oder enger, Fersen bleiben auf der Platte.
lpwide|Beinpresse mit weitem Stand|k|Q,G|H|legpress|Sumo Leg Press;Wide Stance Leg Press|Füße weit, Spitzen etwas nach außen, Knie folgen den Fußspitzen.
lplow|Beinpresse mit tiefen Füßen|k|Q|G|legpress|Leg Press - Low Feet;Low Foot Leg Press;Leg Press (Quad Focused)|Füße tief auf der Platte. Nur so tief, wie die Fersen unten bleiben.
splitffe|Split Squat mit erhöhtem Vorderfuß|d|Q,G||split|Split Squat Front Foot Elevated (Dumbbell);Front Foot Elevated Split Squat|Vorderer Fuß auf einer Scheibe oder Stufe.
splitffesm|Split Squat an der Multipresse mit erhöhtem Vorderfuß|k|Q,G||split|Split Squat Front Foot Elevated (Smith Machine)|Vorderer Fuß auf einer Scheibe oder Stufe, Stange auf dem Rücken.
splitdef|Bulgarische Kniebeuge mit Erhöhung|d|Q,G|H|split|Deficit Bulgarian Split Squat;Bulgarian Split Squat - Deficit (Dumbbell)|Vorderer Fuß auf einer Scheibe, hinterer Fuß auf der Bank.
lungewalkbb|Ausfallschritte im Gehen mit Langhantel|l|Q,G|H|lunge|Walking Lunge (Barbell)|Stange auf dem Rücken, ruhige gleich lange Schritte.
lungedef|Ausfallschritte rückwärts von der Erhöhung|d|G,Q|H|lunge|Deficit Reverse Lunge;Reverse Lunge - Deficit (Dumbbell)|Auf einer flachen Stufe stehen, weit nach hinten treten.
stepside|Seitliche Aufsteiger|d|Q,G||stepup|Lateral Step Up (Dumbbell);Lateral Step Up;Side Step Up|Seitlich zur Bank stehen, nur mit dem oberen Bein drücken.
lelean|Beinstrecker mit zurückgelehntem Oberkörper|k|Q||legext|Leg Extension - Leaning Back (Machine);Leaning Back Leg Extension;Reclined Leg Extension|Lehne weit zurück, Gesäß bleibt auf dem Sitz.
calfpressone|Einbeiniges Wadenheben an der Beinpresse|k|W|||Single Leg Calf Raise (Leg Press);Single Leg Calf Press|Ein Ballen auf die untere Kante der Platte.
calfhack|Wadenheben an der Hackenschmidt-Maschine|k|W|||Calf Raise (Hack Squat);Hack Squat Calf Raise|Ballen auf die untere Kante der Platte, Knie fast gestreckt.
calfmone|Einbeiniges Wadenheben an der Maschine|k|W||calf|Single Leg Calf Raise (Machine);Single Leg Standing Calf Raise (Machine)|Ein Ballen auf der Stufe, Knie gestreckt.
calfseatone|Einbeiniges Wadenheben sitzend|k|W||calfsit|Single Leg Seated Calf Raise;Seated Calf Raise - Single Leg (Machine)|Ein Ballen auf der Stufe, das Polster liegt auf dem Oberschenkel.
tibm|Schienbeinheben mit Gewicht|k|W||tib|Tibialis Raise (Machine);Tibialis Raise (Weighted);Tib Bar Raise|Fußspitzen kräftig zum Schienbein ziehen.
liecab|Curls am Kabel im Liegen|k|Z|||Lying Cable Curl;Lying Bicep Curl (Cable)|Auf dem Rücken vor der unteren Rolle liegen, Füße Richtung Kabel.
cabez|Curls am Kabel mit SZ-Griff|k|Z||ccurl|Bicep Curl - EZ Bar (Cable);EZ Bar Cable Curl;Bicep Curl - Straight Bar (Cable)|Rolle unten, Ellenbogen bleiben am Körper.
curlwide|Langhantel-Curls mit weitem Griff|l|Z||curl|Wide Grip Bicep Curl (Barbell);Wide Grip Barbell Curl|Griff weiter als die Schultern, Ellenbogen am Körper.
curlclose|Langhantel-Curls mit engem Griff|l|Z||curl|Close Grip Bicep Curl (Barbell);Close Grip Bicep Curl (EZ Bar);Close Grip Barbell Curl|Hände enger als die Schultern.
curlstrict|Curls mit dem Rücken an der Wand|l|Z||curl|Strict Curl;Strict Bicep Curl (Barbell);Strict Curl (EZ Bar)|Rücken und Gesäß bleiben an der Wand, so hilft kein Schwung.
hamseat|Hammer-Curls im Sitzen|d|Z||curl|Seated Hammer Curl (Dumbbell);Seated Hammer Curl|Rücken an der Lehne, Daumen zeigen nach oben.
haminc|Hammer-Curls auf der Schrägbank|d|Z||incurl|Incline Hammer Curl (Dumbbell);Incline Hammer Curl|Lehne auf etwa 60 Grad, Daumen zeigen nach oben.
hampreach|Scott-Hammer-Curls|d|Z||preacher|Preacher Hammer Curl (Dumbbell);Hammer Preacher Curl|Oberarm liegt auf dem Pult, Daumen zeigt nach oben.
preachbb|Scott-Curls mit Langhantel|l|Z||preacher|Preacher Curl (Barbell - Straight Bar);Straight Bar Preacher Curl|Gerade Stange, unten nicht ganz durchstrecken.
preachmone|Einarmige Bizepsmaschine|k|Z||preacher|Single Arm Preacher Curl (Machine);Single Arm Bicep Curl (Machine)|Oberarm liegt auf dem Polster, eine Seite arbeitet.
spiderez|Spider Curls mit SZ-Stange|l|Z|||Spider Curl (EZ Bar);Spider Curl (Barbell)|Bäuchlings auf der Schrägbank, Oberarme senkrecht.
spidercab|Spider Curls am Kabel|k|Z|||Spider Curl (Cable)|Bank vor die untere Rolle stellen, Oberarme senkrecht.
inccabcurl|Schrägbank-Curls am Kabel|k|Z||incurl|Incline Curl (Cable);Incline Cable Curl;Incline Bicep Curl (Cable)|Bank zwischen zwei untere Rollen, Arme hängen hinter dem Körper.
concab|Konzentrations-Curls am Kabel|k|Z|||Concentration Curl (Cable)|Rolle unten, Oberarm am Oberschenkel abstützen.
revcurlez|Curls im Obergriff mit SZ-Stange|l|Z||curl|Reverse Bicep Curl (EZ Bar);Reverse Curl (EZ Bar)|Handrücken zeigen nach oben, Handgelenk gerade.
revpreach|Scott-Curls im Obergriff|l|Z||preacher|Reverse Preacher Curl (EZ Bar);Reverse Preacher Curl|Oberarme auf dem Pult, Handrücken nach oben. Leicht laden.
waiter|Waiter Curl|d|Z||curl|Waiter Curl;Waiter Curl (Dumbbell)|Eine Hantel senkrecht, beide Hände unter der oberen Scheibe.
wristcab|Unterarm-Curls am Kabel|k|Z||wrist|Wrist Curl (Cable);Cable Wrist Curl|Rolle unten, Unterarme auf den Oberschenkeln ablegen.
wristbeh|Unterarm-Curls hinter dem Rücken|l|Z|||Behind The Back Wrist Curl (Barbell);Behind The Back Wrist Curl|Stange hinter dem Gesäß halten, nur die Handgelenke bewegen.
wristroll|Handgelenkroller|d|Z|||Wrist Roller|Arme vor dem Körper, das Seil gleichmäßig auf- und abrollen.
pinch|Scheiben halten|d|Z|||Plate Pinch;Plate Pinch Hold|Zwei Scheiben mit der glatten Seite nach außen, nur mit Fingern und Daumen halten.|hold
katana|Katana Extension|k|T||cohext|Katana Extension;Katana Tricep Extension;Katana Extension (Cable)|Kabel schräg hinter dir, der Arm streckt sich nach oben außen, als würdest du ein Schwert ziehen.
pdinc|Trizepsdrücken am Kabel auf der Schrägbank|k|T|||Incline Pushdown (Cable);Incline Tricep Pushdown (Cable)|Rücken an der Schrägbank, Kabel kommt von hinten oben.
pdcrossx|Trizepsstrecken über Kreuz am Kabel|k|T||pushdown|Cross Cable Tricep Extension;Crossover Tricep Extension (Cable);Dual Cable Tricep Extension|Rechte Hand greift das linke Kabel und umgekehrt, Arme nach unten außen strecken.
pdonerev|Einarmiges Trizepsdrücken im Untergriff|k|T||pushdown|Single Arm Reverse Grip Tricep Pushdown;Single Arm Reverse Grip Pushdown (Cable)|Handfläche zeigt nach oben, Ellenbogen bleibt am Körper.
ohextez|Trizepsstrecken über Kopf mit SZ-Stange|l|T||ohext|Overhead Extension (EZ Bar);Seated Overhead Extension (EZ Bar);French Press;Overhead Tricep Extension (EZ Bar)|Im Stehen oder Sitzen, Ellenbogen zeigen nach oben.
ohextcabone|Einarmiges Trizepsstrecken über Kopf am Kabel|k|T||cohext|Single Arm Overhead Tricep Extension (Cable);Single Arm Overhead Tricep Extension;Overhead Triceps Extension - Single Arm (Cable)|Rücken zum Kabel, Ellenbogen zeigt nach vorn oben.
ohextrope|Trizepsstrecken über Kopf mit Seil|k|T||cohext|Overhead Tricep Extension - Rope (Cable);Rope Overhead Tricep Extension|Rücken zum Kabel, Seilenden oben auseinanderziehen.
ohextm|Trizepsstrecken über Kopf an der Maschine|k|T||ohext|Overhead Tricep Extension (Machine)|Ellenbogen auf dem Polster lassen, ganz strecken.
ohextband|Trizepsstrecken über Kopf mit Band|b|T||cohext|Overhead Tricep Extension (Band)|Auf dem Band stehen oder es hinter dir befestigen.|nw
jmsm|JM Press an der Multipresse|k|T|B|skull|JM Press (Smith Machine)|Stange Richtung Kinn senken, Ellenbogen zeigen nach vorn. Leicht beginnen.
jmdb|JM Press mit Kurzhanteln|d|T|B|skull|JM Press (Dumbbell)|Handflächen zueinander, Hanteln neben das Kinn senken.
skullinc|Stirndrücken auf der Schrägbank|l|T||skull|Incline Skull Crusher (EZ Bar);Incline Skullcrusher (Barbell);Incline Tricep Extension (EZ Bar)|Bank auf etwa 30 Grad, Stange hinter den Kopf senken.
skullone|Einarmiges Stirndrücken|d|T||skull|Single Arm Skull Crusher (Dumbbell)|Die freie Hand stützt den Oberarm.
trimone|Einarmige Trizepsmaschine|k|T||pushdown|Single Arm Tricep Extension (Machine)|Eine Seite arbeitet, der Oberarm bleibt am Polster.
cgdb|Enges Kurzhantel-Bankdrücken|d|T,B|S|bench|Close Grip Bench Press (Dumbbell);Close Grip Dumbbell Press|Hanteln eng nebeneinander, Ellenbogen nah am Körper.
situpdecw|Sit-ups auf der Negativbank mit Gewicht|d|A||situp|Decline Sit Up (Weighted);Decline Crunch (Weighted)|Scheibe vor der Brust halten, Füße einhaken.
crunchcabsit|Crunches am Kabel im Sitzen|k|A|||Seated Cable Crunch;Seated Crunch (Cable)|Rücken zum Kabel, Seil neben den Kopf, nur den Bauch einrollen.
crunchcabside|Seitliche Crunches am Kabel|k|A|||Side Crunch (Cable);Oblique Crunch (Cable)|Seitlich zum Kabel knien, Rippen zur Hüfte ziehen.
crunchball|Crunches auf dem Gymnastikball|b|A||crunch|Crunch (Stability Ball);Stability Ball Crunch;Swiss Ball Crunch|Der untere Rücken liegt auf dem Ball, Füße fest am Boden.
kneerobl|Schräges Knieheben im Hang|b|A||kneeraise|Hanging Oblique Knee Raise;Oblique Hanging Knee Raise|Knie abwechselnd zur rechten und linken Schulter ziehen.
captknee|Knieheben am Stützgerät|b|A||kneeraise|Knee Raise (Captain's Chair);Captain's Chair Knee Raise|Unterarme auf den Polstern, Becken am Ende einrollen.
crunchrevinc|Umgekehrte Crunches auf der Negativbank|b|A||revcrunch|Decline Reverse Crunch;Reverse Crunch - Decline|Kopf oben, an der Bank festhalten, Becken einrollen.
plankup|Vom Unterarmstütz hochdrücken|b|A|T,B|plank|Plank Ups;Plank Up;Up Down Plank|Erst eine, dann die andere Hand aufsetzen und wieder zurück.|nw
plankjack|Unterarmstütz mit Beinsprung|b|A||plank|Plank Jacks;Plank Jack|Füße auseinander und zusammen springen, Hüfte bleibt ruhig.|nw
sideplhip|Seitstütz mit Hüftheben|b|A||sidepl|Dynamic Side Plank;Side Plank Hip Dip;Side Plank Hip Lifts|Hüfte langsam senken und wieder heben.
bodysaw|Unterarmstütz vor und zurück|b|A||plank|Body Saw;Body Saw Plank|Füße auf Gleitern, den ganzen Körper wenige Zentimeter vor und zurück schieben.|nw
suitmarch|Marschieren mit Kettlebell|d|A|S|carry|Kettlebell Suitcase March;Farmer Carry March In Place;Suitcase March|Auf der Stelle gehen, Knie hoch, Oberkörper bleibt gerade.
kbpush|Kettlebell-Schwungdrücken|d|S|T,Q|ppress|KB Single Arm Push Press;Push Press (Kettlebell)|Kurz in die Knie, dann mit den Beinen Schwung holen.
dbpush|Schwungdrücken mit Kurzhanteln|d|S|T,Q|ppress|Push Press (Dumbbell)|Kurz in die Knie, dann mit den Beinen Schwung holen.
kbthrust|Thruster mit Kettlebells|d|Q,S|G,T|thruster|Double KB Thrusters;Thruster (Kettlebell)|Kettlebells an den Schultern, aus der Kniebeuge direkt hochdrücken.
kblunge|Ausfallschritte rückwärts mit Kettlebell|d|G,Q|H|lunge|KB Rack Position Reverse Lunge;Reverse Lunge (Kettlebell)|Kettlebell an der Schulter halten, ruhig nach hinten treten.
neckside|Nackenbeugen zur Seite|b||||Lateral Neck Flexion;Neck Side Flexion;Lateral Neck Curl|Auf der Seite liegen, Kopf langsam heben und senken. Ohne oder mit sehr wenig Gewicht beginnen.
neckharn|Nackenstrecken mit Geschirr|k||||Neck Extension (Harness);Neck Harness Extension|Sehr leicht beginnen, kleine und langsame Bewegung.
sprint|Sprints|c||||Sprints;Sprinting;Sprint|Erst gut warm laufen, dann kurze schnelle Strecken mit langen Gehpausen.
ruck|Gehen mit Rucksack|c||||Rucking;Weighted Walk;Ruck|Mit etwa fünf Kilo beginnen, Rucksack eng am Rücken.
`.trim().split("\n").map(l=>{ const [id,name,k,p,s,pose,al,set,x] = l.split("|"), M = {B:"Brust",R:"Rücken",S:"Schultern",Z:"Bizeps",T:"Trizeps",Q:"Quadrizeps",H:"Beinbeuger",G:"Gesäß",W:"Waden",A:"Bauch"}, kind = {l:"bar",d:"db",k:"ma",b:"bw",c:"ca"}[k], ms = t => t?t.split(",").map(m=>M[m]):[];
  return {e:{id,name,kind,p:ms(p),s:ms(s),more:true,...(x?{[x]:true}:{}),...(x==="hold"&&kind==="bw"?{nw:true}:{}),...(/mit Unterstützung/.test(name)?{assist:true}:{})},al:al.split(";").map(t=>t.trim()),pose,set}; });
// Eigene Bewegung und Fehler, wo das Bewegungsbild nicht genau passt: ID | Bewegung | Fehler. „-“ ohne Bild, „^“ nur die Haltung zeigen
const MORE_TEXT = Object.fromEntries(`
inrotcab|-Den Unterarm langsam nach innen zum Bauch drehen, der Ellenbogen bleibt am Körper.
revhyper|-Die Beine heben, bis sie eine Linie mit dem Rücken bilden, langsam senken.|Mit Schwung arbeiten und ins Hohlkreuz fallen.
curlstand|-Die Ferse zum Gesäß ziehen, kurz halten, langsam strecken.|Der Oberschenkel wandert nach vorn.
curlcab|-Die Ferse zum Gesäß ziehen, kurz halten, langsam strecken.|Der Oberschenkel wandert nach vorn.
hydrant|-Das gebeugte Knie zur Seite heben, kurz halten, langsam senken.|Die Hüfte kippt zur anderen Seite.
clam|-Das obere Knie öffnen, die Füße bleiben zusammen, langsam schließen.|Das Becken rollt nach hinten.
bandwalk|-Kleine Schritte zur Seite, die Spannung im Band bleibt immer erhalten.|Die Knie fallen nach innen.
adducab|-Das gestreckte Bein nach innen vor das Standbein ziehen, langsam zurück.|Der Oberkörper kippt mit.
sqcossack|-Zu einer Seite absinken, die Ferse bleibt am Boden, Seite wechseln.|Der Rücken wird rund.
sqsissy|-Die Knie weit nach vorn schieben, der Körper lehnt gerade zurück, wieder aufrichten.|In der Hüfte einknicken. Bei Knieschmerzen weglassen.
lebw|-Den geraden Körper langsam nach hinten lehnen, mit den Oberschenkeln zurückziehen.|In der Hüfte einknicken.
lungeside|-In das Knie des Schrittbeins sinken, das andere Bein bleibt gerade, zurückdrücken.|Die Ferse hebt ab.
stepdown|-Die Ferse des freien Beins langsam zum Boden senken, dann wieder hochdrücken.|Das Knie fällt nach innen.
calfpress|-Die Platte nur mit den Fußballen wegdrücken, langsam tief zurück.|Die Knie beugen und strecken sich mit.
planktap|-Abwechselnd eine Hand zur anderen Schulter führen, die Hüfte bleibt ruhig.|Die Hüfte schaukelt. Füße breiter stellen.
wallwalk|-Schritt für Schritt höher laufen, bis die Brust nah an der Wand ist, langsam zurück.|Ins Hohlkreuz fallen.
grip|-Den Griff langsam schließen, kurz halten, langsam öffnen.|Nur halbe Wege machen.
highknee|-Die Knie im schnellen Wechsel bis auf Hüfthöhe heben.|Nach hinten lehnen.
jacks|-Mit kleinen Sprüngen Arme und Beine öffnen und schließen.|Hart auf den Fersen landen.
bearc|-Hand und gegenüberliegenden Fuß gleichzeitig vorsetzen, die Knie bleiben knapp über dem Boden.|Die Hüfte wandert nach oben.
inch|-Mit den Händen in den Stütz laufen, die Füße folgen in kleinen Schritten.|Im Stütz die Hüfte durchhängen lassen.
sledpush|-Mit kurzen, kräftigen Schritten schieben.|Der Rücken wird rund.
sledpull|-Gleichmäßig ziehen, die Spannung im Seil bleibt.|Ruckartig anreißen.
kbhalo|-Das Gewicht eng um den Kopf führen, dann die Richtung wechseln.|Der Kopf weicht dem Gewicht aus.
kbwind|-Zur Seite nach unten neigen, der obere Arm bleibt senkrecht, wieder aufrichten.|Den Arm oben beugen.
frontlev|^Den ganzen Körper waagerecht halten und weiteratmen.|Die Hüfte knickt ein.
planche|^Die Schultern weit vor die Hände bringen und die Spannung halten.|Die Ellenbogen beugen sich.
lsit|-Die Beine waagerecht halten, Schultern nach unten drücken, weiteratmen.|Die Schultern sinken zu den Ohren.
handst|^Lang werden, Bauch und Gesäß anspannen, ruhig weiteratmen.|Ins Hohlkreuz fallen.
plankhi|^Halten und ruhig weiteratmen. Bauch und Gesäß fest anspannen.|Die Hüfte hängt durch.
copen|-Die Hüfte heben und halten, das obere Bein trägt mit.|Die Hüfte sinkt ab. Anfangs das Knie auflegen.
dipmach|-Die Griffe nach unten drücken, bis die Arme fast gestreckt sind, langsam zurück.|Die Schultern ziehen zu den Ohren.
heeltap|-Mit angehobenen Schultern abwechselnd links und rechts zur Ferse greifen.|Den Kopf nach vorn reißen.
dragonf|-Den gestreckten Körper so langsam wie möglich absenken und wieder heben.|In der Hüfte einknicken.
vacuum|-Den Bauch einziehen, halten und flach weiteratmen.|Die Luft lange anhalten.
bodyext|-Die Ellenbogen beugen, bis die Stirn nah an den Händen ist, dann strecken.|Die Ellenbogen gehen weit auseinander.
jmpress|-Richtung Hals senken, die Ellenbogen gehen nach vorn, dann strecken.|Zu schwer beginnen.
tate|-Die Hanteln mit den Ellenbogen nach außen zur Brust klappen, dann strecken.|Die Oberarme bewegen sich mit.
trimach|-Die Griffe nach unten drücken, bis die Arme gestreckt sind, langsam zurück.|Die Ellenbogen heben vom Polster ab.
platepress|-Die Arme nach vorn strecken und dabei fest zusammendrücken, langsam zurück.|Der Druck lässt beim Strecken nach.
cubanp|-Die Unterarme nach oben drehen, dann drücken, auf gleichem Weg zurück.|Zu schwer wählen.
flutter|-Kleine, ruhige Schläge auf und ab.|Der untere Rücken hebt ab.
scissor|-Die gestreckten Beine im Wechsel übereinander führen.|Der untere Rücken hebt ab.
muscleup|-Kräftig bis zur Brust ziehen, über die Stange lehnen und hochdrücken.|Mit einem Arm zuerst über die Stange kommen.
pucomm|-Hochziehen, der Kopf geht abwechselnd links und rechts an der Stange vorbei.|Nur halbe Wege machen.
puneg|Oben anfangen und etwa fünf Sekunden lang absenken.|Das letzte Stück fallen lassen.
wallball|Tief gehen, aufstehen und den Ball an die Wand werfen, weich fangen.|Den Ball zu tief fangen.
ballslam|-Den Ball über den Kopf heben und mit dem ganzen Körper auf den Boden werfen.|Der Rücken wird beim Aufheben rund.
mansn|-Liegestütz, je Seite einmal rudern, aufstehen und über den Kopf drücken.|Zu schwer beginnen.
curl21|Je sieben halbe Wiederholungen unten und oben, dann sieben ganze.|Zu schwer beginnen.
bradford|Die Stange im Wechsel vor und hinter dem Kopf senken, knapp darüber hinweg.|Zu schwer beginnen.
lmtwist|-Das Stangenende im Bogen von einer Seite zur anderen führen.|Nur mit den Armen arbeiten.
twistm|-Den Rumpf langsam drehen, kurz halten, zurück.|Mit Schwung drehen.
toesbar|-Die Beine heben, bis die Füße die Stange berühren, langsam senken.|Unkontrolliert schwingen.
frontlevr|-Den gestreckten Körper bis in die Waagerechte heben, langsam senken.|Die Arme beugen.
sqjeff|Aufstehen, das Gewicht bleibt zwischen den Beinen, langsam absenken.|Der Oberkörper dreht sich.
renegade|-Im Stütz abwechselnd eine Hantel zur Hüfte ziehen.|Die Hüfte dreht mit.
chopup|-In einem Bogen von unten quer nach oben ziehen, die Hüfte dreht leicht mit.|Nur mit den Armen ziehen.
latly|-Den oberen Arm bis etwa zur Senkrechten heben, langsam senken.|Mit Schwung arbeiten.
bandapart|Das Band auseinanderziehen, bis es die Brust berührt, langsam zurück.|Die Schultern zu den Ohren ziehen.
burpeeb|-Burpee, dann auf den Kasten springen und herunter steigen.|Den Kasten zu hoch wählen.
kbcp|-Das Gewicht zur Schulter führen, kurz sammeln, über den Kopf drücken.|Das Gewicht schlägt auf den Unterarm.
cleanpress|-Zügig zur Schulter ziehen, sammeln, über den Kopf drücken.|Der Rücken wird beim Anheben rund.
cleanjerk|-Zügig zur Schulter ziehen, sammeln, mit den Beinen über den Kopf stoßen.|Zu früh mit den Armen ziehen.
swingone|Die Hüfte kräftig nach vorn strecken, das Gewicht schwingt bis Brusthöhe.|Der Oberkörper dreht sich mit.
rowhigh|-Die Griffe zur Brust ziehen, Schulterblätter zusammen, langsam strecken.|Mit dem Oberkörper Schwung holen.
curldb|-Die Hantel mit den Füßen zum Gesäß ziehen, langsam strecken.|Zu schwer beginnen, die Hantel rutscht.
sidebcab|-Zur Seite neigen und wieder aufrichten, die Hüfte bleibt ruhig.|Nach vorn oder hinten ausweichen.
climber|Die Knie im Wechsel zügig Richtung Brust ziehen.|Die Hüfte wandert nach oben.
farmer|Aufrecht und mit kleinen, ruhigen Schritten gehen.|Die Schultern hängen lassen.
ohcarry|-Mit gestrecktem Arm langsam gehen, die Rippen bleiben unten.|Ins Hohlkreuz ausweichen.
treadinc|Aufrecht gehen und die Arme mitschwingen.|Sich an den Griffen festhalten.
hike|So gehen, dass du noch reden kannst.|Bergab mit gestreckten Knien aufsetzen.
airbike|Gleichmäßig treten und mit den Armen mitarbeiten.|Zu schnell beginnen.
skierg|Zügig nach unten ziehen, ruhig zurück nach oben.|Nur mit den Armen ziehen.
battle|Schnelle, gleichmäßige Wellen bis zum Anker schicken.|Aufrecht und steif stehen.
hiit|Jeder Abschnitt zügig, aber so, dass auch der letzte noch gelingt.|Schon den ersten Abschnitt mit voller Kraft laufen.
aerobic|Weich auftreten und locker atmen.|Die Knie durchstrecken.
boxing|Aus der Hüfte drehen, locker bleiben, Hände schnell zurück.|Mit gebeugtem Handgelenk treffen.
yoga|Langsam in jede Haltung gehen und wieder heraus.|Mit Schwung in die Dehnung federn.
stretch|Bis zu einem leichten Ziehen gehen und ruhig atmen.|In den Schmerz hinein dehnen.
pilates|Mit der Atmung bewegen, klein und sauber.|Die Luft anhalten.
climb|Mit den Beinen hochdrücken, Arme lang lassen.|Alles aus den Armen ziehen.
soccer|Locker beginnen, erst nach einigen Minuten sprinten.|Kalt in schnelle Richtungswechsel gehen.
skate|Seitlich abdrücken, tief bleiben.|Mit gestreckten Knien fahren.
lu|-Mit fast gestreckten Armen seitlich heben und weiter bis über den Kopf, genauso langsam zurück.|Mit Schwung arbeiten oder zu schwer laden.
latinc|-Die Arme seitlich bis auf Schulterhöhe heben, kurz halten, langsam senken.|Die Brust von der Bank abheben.
frontspider|-Die Arme gestreckt nach vorn oben heben, bis sie in Verlängerung des Rumpfs stehen.|Mit Schwung aus dem Rücken helfen.
rearlie|-Die Arme fast gestreckt zur Seite heben, bis sie auf Höhe des Rückens sind.|Die Schulterblätter stark zusammenziehen, statt aus der Schulter zu heben.
kelso|-Nur die Schulterblätter nach hinten zusammenziehen, kurz halten, wieder weit nach vorn lassen.|Die Ellenbogen beugen und daraus Rudern machen.
kelsom|-Nur die Schulterblätter nach hinten zusammenziehen, kurz halten, wieder weit nach vorn lassen.|Die Ellenbogen beugen und daraus Rudern machen.
shrugin|-Die Schultern nach oben und zur Mitte ziehen, eine Sekunde halten, langsam ablassen.|Mit den Armen ziehen.
shrugpow|-Mit einem kleinen Hüftstoß die Schultern kräftig zu den Ohren ziehen, kontrolliert ablassen.|Mit den Armen ziehen oder den Rücken rund werden lassen.
shruginc|-Die Schultern schräg nach oben hinten ziehen, kurz halten, langsam ablassen.|Die Ellenbogen beugen.
rowcabhigh|-Die Griffe schräg nach unten zur unteren Brust ziehen, Schulterblätter zusammen, langsam zurück.|Den Oberkörper mit nach hinten werfen.
pdkneel|-Den Ellenbogen seitlich am Körper nach unten zur Hüfte ziehen, oben den Rücken lang werden lassen.|Zur Seite kippen, um Gewicht zu bewegen.
frogw|-Die Knie fallen nach außen, die Hüfte ganz strecken, oben kurz halten.|Ins Hohlkreuz drücken.
kickx|-Das Bein gestreckt schräg nach hinten außen führen, kurz halten, langsam zurück.|Das Becken mitdrehen.
abdlean|-Die Knie nach außen drücken, kurz halten, langsam schließen.|Mit Schwung auseinanderreißen.
hackrev|-Die Hüfte weit nach hinten schieben, tief gehen, über die Fersen hochdrücken.|Den unteren Rücken rund werden lassen.
hackbb|-Mit geradem Rücken aus den Beinen aufstehen, die Stange bleibt nah hinter den Beinen.|Den Rücken runden, weil die Fersen abheben.
calfpressone|-Die Ferse tief sinken lassen, dann über den Ballen ganz strecken, oben kurz halten.|Kleine, wippende Bewegungen.
calfhack|-Die Fersen tief sinken lassen, dann über die Ballen ganz strecken, oben kurz halten.|Die Knie mitbeugen.
liecab|-Die Hände zur Stirn beugen, Oberarme bleiben neben dem Körper, langsam strecken.|Die Ellenbogen vom Boden abheben.
spiderez|-Beugen, bis die Unterarme senkrecht stehen, langsam ganz strecken.|Die Oberarme nach hinten ziehen.
spidercab|-Beugen, bis die Hände auf Schulterhöhe sind, langsam ganz strecken.|Die Oberarme nach hinten ziehen.
concab|-Die Hand zur Schulter beugen, oben kurz halten, langsam strecken.|Mit dem Oberkörper nachhelfen.
wristbeh|-Die Stange in die Finger rollen lassen, dann die Handgelenke einrollen.|Mit den Armen ziehen.
wristroll|-Abwechselnd mit beiden Händen aufrollen, genauso langsam wieder ablassen.|Das Gewicht einfach fallen lassen.
pinch|-Aufrecht stehen und die Scheiben fest zusammendrücken, bis der Griff fast nachgibt. Vorher absetzen.|Die Füße unter den Scheiben stehen lassen.
pdinc|-Die Arme nach unten strecken, bis die Ellenbogen gerade sind, langsam zurück.|Die Oberarme mitbewegen.
crunchcabsit|-Den Bauch einrollen, Rippen Richtung Becken, langsam wieder aufrichten.|Nur aus der Hüfte beugen.
crunchcabside|-Schräg zur Seite einrollen, kurz halten, langsam zurück.|Mit dem Arm ziehen.
neckside|-Den Kopf langsam seitlich zur Schulter heben, langsam zurück, dann die Seite wechseln.|Ruckartige Bewegungen.
neckharn|-Den Kopf langsam aus leichter Beugung aufrichten, kurz halten, langsam zurück.|Den Nacken ganz nach hinten überstrecken.
sprint|Kurze Strecken schnell laufen, dazwischen gehen, bis der Atem wieder ruhig ist.|Kalt mit voller Kraft starten.
ruck|Zügig gehen, Oberkörper aufrecht, kleine Schritte bergab.|Gleich mit viel Gewicht beginnen.
`.trim().split("\n").map(l=>{ const [id,m,x] = l.split("|"), f = /^[-^]/.test(m)?m[0]:""; return [id,{m:f?m.slice(1):m,x,f}]; }));
// Bewegungsbilder der ersten Übungen
const POSE_OF = Object.fromEntries("bench:bench incbench:incline cgbench:bench dbbench:bench incdb:incline chestpress:mpress fly:fly dip:dip pushup:pushup ohp:ohp dbohp:ohp shpress:sohp lat:lat cablelat:lat reardelt:rear facepull:face pullup:pullup chinup:chinup pulldown:pulldown row:bentrow dbrow:onerow cablerow:seatrow chestrow:chestrow deadlift:dead sumo:dead rdl:rdl squat:squat frontsquat:fsquat hack:hack legpress:legpress split:split lunge:lunge legext:legext legcurl:curllie hipthrust:thrust calf:calf curl:curl dbcurl:curl hammer:curl cablecurl:ccurl pushdown:pushdown skull:skull ohext:cohext crunch:ccrunch legraise:legraise dbrdl:rdl goblet:goblet stepup:stepup smithsquat:squat legcurlsit:curlsit backext:backext abduct:abduct glutebridge:bridge dbcalf:calf calfsit:calfsit pecdeck:fly dbfly:lfly inccp:mpress trow:bentrow pullover:strpull shrug:shrug dbrear:bentrear preacher:preacher incurl:incurl dbext:ohext benchdip:bdip situp:crunch abwheel:wheel airsquat:airsq bwlunge:lunge bridge:bridge invrow:invrow pike:pike superman:superman bwcalf:calf boxjump:boxj broadjump:jump pushpress:ppress swing:swing".split(" ").map(t=>t.split(":")));
for (const {e,pose} of MORE) if (pose&&MORE_TEXT[e.id]?.f!=="-") POSE_OF[e.id] = pose;
if (typeof module !== "undefined") module.exports = {MORE,MORE_TEXT,POSE_OF};
