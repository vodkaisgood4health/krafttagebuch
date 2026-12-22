// Kurze Technikhinweise: erst Aufbau, dann Bewegung, dann der häufigste Fehler.
const TECH = Object.fromEntries(`
airsquat|Füße etwa schulterbreit, Zehen leicht nach außen, Arme nach vorn.|Hüfte nach hinten unten senken, bis die Oberschenkel etwa waagerecht sind, dann aufstehen.|Die Fersen heben ab. Geh nur so tief, wie sie am Boden bleiben.
bwlunge|Aufrecht stehen, Füße hüftbreit.|Großer Schritt, hinteres Knie Richtung Boden senken, über den ganzen vorderen Fuß wieder hoch.|Der Schritt ist zu kurz und die vordere Ferse hebt ab.
bridge|Auf den Rücken legen, Füße nah am Gesäß aufstellen.|Hüfte heben, bis Knie, Hüfte und Schultern eine Linie bilden, kurz halten, langsam senken.|Ins Hohlkreuz drücken, statt das Gesäß anzuspannen.
invrow|Stange oder Ringe auf Hüfthöhe, die etwas trägt. Darunter hängen, Körper gerade. Ein Tisch nur, wenn er sicher nicht kippt.|Brust zur Stange ziehen, Schulterblätter zusammen, langsam strecken.|Die Hüfte hängt durch.
pike|Liegestütz, dann Hüfte hoch, bis der Körper ein umgedrehtes V bildet.|Kopf zwischen den Händen zum Boden senken und wieder hochdrücken.|Die Hüfte sinkt ab und es wird ein normaler Liegestütz.
superman|Auf den Bauch legen, Arme neben den Kopf.|Brust und Arme leicht anheben, Schulterblätter zusammen, zwei Sekunden halten.|Den Kopf in den Nacken reißen. Der Blick bleibt am Boden.
bwcalf|Fußballen auf eine Stufe, an der Wand abstützen.|Ganz hoch auf die Zehen, kurz halten, langsam tief absenken.|Zu schnell wippen.
boxjump|Stabile Kiste, anfangs höchstens kniehoch. Einen halben Schritt davor stehen.|Arme schwingen, kraftvoll abspringen, leise mit gebeugten Knien landen. Herunter steigen, nicht springen.|Die Kiste ist zu hoch und du landest in tiefer Hocke.
broadjump|Füße hüftbreit, freie, rutschfeste Fläche.|Arme und Hüfte nach hinten, dann nach vorn abspringen und weich landen. Kurz stehen, neu ansetzen.|Die Knie fallen bei der Landung nach innen.
pushpress|Stange vorn auf den Schultern, Griff etwas weiter als die Schultern.|Kurz in die Knie, mit den Beinen kräftig strecken und die Stange über den Kopf drücken.|Zu tief in die Knie gehen. Es ist nur ein kurzer Ansatz.
swing|Kugel einen Schritt vor dir, Rücken gerade, Hüfte nach hinten.|Kugel zwischen die Beine schwingen, dann Hüfte schnell strecken. Die Arme führen nur.|Aus den Armen heben oder in die Knie gehen statt in die Hüfte.
run|Bequeme Schuhe, die ersten fünf Minuten sehr locker.|Kurze, leise Schritte, Schultern locker.|Zu schnell anfangen. Locker heißt: Du kannst in ganzen Sätzen sprechen.
bike|Sattel so hoch, dass das Knie unten leicht gebeugt bleibt.|Gleichmäßig treten, Schultern locker, lieber zügig als mit viel Widerstand.|Der Sattel ist zu tief, das belastet die Knie.
rower|Füße fest, Rücken gerade, Arme lang.|Erst Beine, dann Rücken, dann Arme. Zurück in umgekehrter Reihenfolge.|Mit den Armen zuerst ziehen.
cross|Aufrecht stehen, ganzer Fuß auf der Fläche.|Gleichmäßig treten und mit den Armen mitarbeiten.|Auf den Griffen abstützen.
walk|Feste Schuhe, Arme frei.|So zügig gehen, dass du schneller atmest, aber noch reden kannst. Eine Steigung macht es schwerer.|Zu gemütlich gehen.
swim|Ruhig einschwimmen.|Lang gleiten und regelmäßig ausatmen, auch unter Wasser.|Die Luft anhalten.
stairs|Aufrecht, ganzer Fuß auf der Stufe.|Gleichmäßig steigen, Tempo so wählen, dass du durchhältst.|Sich mit den Armen hochziehen.
rope|Seil so lang, dass die Griffe bis zu den Achseln reichen.|Kleine Sprünge auf den Fußballen, das Seil aus den Handgelenken drehen.|Zu hoch springen.
bench|Schulterblätter nach hinten unten ziehen, Füße fest auf den Boden, Griff etwas weiter als die Schultern.|Stange kontrolliert zur unteren Brust senken, dann nach oben und leicht Richtung Gesicht drücken.|Ellenbogen stehen im rechten Winkel ab. Besser etwa 45 bis 70 Grad zum Körper.
incbench|Bank auf etwa 30 Grad, Schulterblätter zusammen, Füße fest.|Stange zur oberen Brust senken und senkrecht nach oben drücken.|Die Bank steht zu steil, dann arbeiten vor allem die Schultern.
cgbench|Griff etwa schulterbreit, Handgelenke gerade über den Unterarmen.|Stange zur unteren Brust senken, Ellenbogen nah am Körper, Arme ganz strecken.|Der Griff ist zu eng, das belastet die Handgelenke.
dbbench|Hanteln auf die Oberschenkel stellen und mit Schwung zurücklegen, Schulterblätter zusammen.|Bis auf Brusthöhe senken, dann nach oben und leicht zueinander drücken.|Hanteln oben zusammenschlagen und dabei die Spannung verlieren.
incdb|Bank auf etwa 30 Grad, Schulterblätter zusammen.|Hanteln neben die obere Brust senken und nach oben drücken.|Nur halbe Wege machen, weil das Gewicht zu schwer ist.
chestpress|Sitz so einstellen, dass die Griffe auf Höhe der mittleren Brust sind.|Nach vorn drücken, langsam zurückführen, bis die Brust gedehnt ist.|Die Schultern wandern nach vorn. Rücken am Polster lassen.
fly|Rollen auf Schulterhöhe oder darüber, ein Schritt nach vorn, Ellenbogen leicht gebeugt.|Arme im Bogen vor der Brust zusammenführen, langsam öffnen.|Aus der Bewegung wird ein Drücken. Der Winkel im Ellenbogen bleibt gleich.
dip|Mit gestreckten Armen stützen, Schultern weg von den Ohren.|Absenken, bis die Oberarme etwa waagerecht sind, dann hochdrücken. Vorgebeugt trifft es mehr die Brust.|Zu tief gehen, obwohl die Schulter vorn zieht.
pushup|Hände etwas weiter als die Schultern, Körper von Kopf bis Fuß gerade.|Brust fast bis zum Boden senken, dann hochdrücken.|Die Hüfte hängt durch. Bauch und Gesäß anspannen.
ohp|Griff knapp außerhalb der Schultern, Stange auf der oberen Brust, Gesäß anspannen.|Dicht am Gesicht vorbei nach oben drücken, bis sie über dem Kopf steht.|Starkes Hohlkreuz. Dann ist es meist zu schwer.
dbohp|Aufrecht sitzen, Lehne fast senkrecht, Hanteln auf Ohrhöhe.|Nach oben drücken, ohne die Hanteln zusammenzuschlagen.|Unten zu früh umkehren.
shpress|Sitz so hoch, dass die Griffe auf Schulterhöhe starten.|Nach oben drücken und langsam ablassen.|Schultern zu den Ohren ziehen.
lat|Leicht nach vorn neigen, Ellenbogen minimal gebeugt.|Arme seitlich bis auf Schulterhöhe heben, langsam senken.|Schwung holen. Lieber leichter und sauber.
cablelat|Seitlich zum Kabelzug stehen, Rolle unten, Kabel hinter oder vor dem Körper.|Arm bis auf Schulterhöhe heben, langsam zurück.|Den Körper wegkippen, um höher zu kommen.
reardelt|Brust ans Polster, Griffe auf Schulterhöhe.|Arme im weiten Bogen nach hinten führen, kurz halten.|Mit dem oberen Rücken reißen statt die hintere Schulter arbeiten zu lassen.
facepull|Seil auf Gesichtshöhe, ein Schritt zurück.|Zum Gesicht ziehen, Ellenbogen hoch, Hände am Ende nach hinten drehen.|Zu schwer wählen und ins Hohlkreuz gehen.
pullup|Griff etwas weiter als die Schultern, aus dem Hang erst die Schulterblätter senken.|Hochziehen, bis das Kinn über der Stange ist, langsam ablassen.|Unten nicht ganz aushängen.
chinup|Handflächen zu dir, Griff schulterbreit.|Brust Richtung Stange ziehen, langsam ablassen.|Mit den Beinen Schwung holen.
pulldown|Oberschenkel fest unters Polster, Griff etwas weiter als die Schultern.|Stange zur oberen Brust ziehen, Ellenbogen nach unten führen, langsam strecken.|Weit nach hinten lehnen und mit Schwung ziehen.
row|Hüfte zurück, Oberkörper weit nach vorn, Rücken gerade.|Stange zum Bauch ziehen, Schulterblätter zusammen, kontrolliert ablassen.|Der Oberkörper richtet sich bei jeder Wiederholung auf.
dbrow|Eine Hand auf der Bank abstützen, Rücken gerade.|Hantel Richtung Hüfte ziehen, unten lang werden lassen.|Den Körper mit nach oben drehen.
cablerow|Aufrecht sitzen, Knie leicht gebeugt.|Griff zum Bauch ziehen, Schultern vorn kurz dehnen lassen.|Mit dem Oberkörper vor und zurück schaukeln.
chestrow|Brust fest ans Polster, Griffe mit langen Armen erreichbar.|Ellenbogen nach hinten führen, kurz halten, langsam zurück.|Die Brust löst sich vom Polster.
deadlift|Stange über der Fußmitte, Griff knapp neben den Beinen, Rücken gerade, Bauch fest.|Den Boden wegdrücken, die Stange bleibt am Bein, oben aufrecht stehen.|Der Rücken wird beim Anheben rund. Dann Gewicht runter.
sumo|Breiter Stand, Zehen nach außen, Hände zwischen den Beinen.|Knie nach außen drücken, Boden wegschieben, aufrecht enden.|Die Hüfte schießt zuerst hoch.
rdl|Aus dem Stand beginnen, Knie leicht gebeugt und so halten.|Hüfte nach hinten schieben, Stange am Bein entlang, bis die Beinrückseite zieht.|Zu tief gehen und dabei den Rücken runden.
squat|Stange auf dem oberen Rücken, Füße etwa schulterbreit, tief in den Bauch atmen.|Zwischen die Beine absenken, Knie Richtung Zehen, dann aus dem ganzen Fuß hochdrücken.|Die Knie fallen nach innen oder die Fersen heben ab.
frontsquat|Stange auf den vorderen Schultern, Ellenbogen hoch.|Aufrecht absenken und hochdrücken, Ellenbogen oben lassen.|Die Ellenbogen sinken und die Stange rollt nach vorn.
hack|Rücken und Hüfte am Polster, Füße schulterbreit.|Tief absenken, soweit die Hüfte am Polster bleibt, dann hochdrücken.|Die Knie oben hart durchstrecken.
legpress|Füße schulterbreit auf die Platte, unterer Rücken am Polster.|Absenken, bis das Becken gerade noch liegen bleibt, dann drücken.|Zu tief, dann rollt das Becken ein.
split|Hinterer Fuß auf der Bank, vorderer weit genug davor.|Senkrecht nach unten, vorderer Fuß bleibt flach, hochdrücken.|Der Schritt ist zu kurz und die Ferse hebt ab.
lunge|Aufrecht, Hanteln neben dem Körper.|Großer Schritt, hinteres Knie fast bis zum Boden, abdrücken.|Das vordere Knie kippt nach innen.
legext|Drehpunkt der Maschine auf Kniehöhe, Polster knapp über dem Fuß.|Bein strecken, oben kurz halten, langsam ablassen.|Das Gewicht hochreißen und fallen lassen.
legcurl|Bäuchlings, Knie knapp hinter der Polsterkante.|Fersen zum Gesäß ziehen, langsam strecken.|Die Hüfte hebt vom Polster ab.
hipthrust|Schulterblätter an der Bank, Stange gepolstert auf der Hüfte, Schienbeine oben senkrecht.|Hüfte strecken, Gesäß oben fest anspannen, Rippen unten lassen.|Ins Hohlkreuz drücken statt die Hüfte zu strecken.
calf|Fußballen auf der Kante, Knie fast gestreckt.|Ferse tief senken, unten kurz bleiben, ganz hoch.|Wippen mit kurzem Weg.
curl|Aufrecht, Griff schulterbreit, Ellenbogen an der Seite.|Stange heben, oben anspannen, langsam ablassen.|Mit der Hüfte Schwung holen.
dbcurl|Arme lang, Handflächen drehen beim Heben nach oben.|Heben, bis der Bizeps ganz angespannt ist, langsam senken.|Die Ellenbogen wandern nach vorn.
hammer|Handflächen zeigen zueinander.|Ohne Drehen heben und langsam senken.|Mit dem Oberkörper mitschwingen.
cablecurl|Rolle unten, einen kleinen Schritt zurück.|Beugen, ohne die Ellenbogen zu bewegen.|Unten die Spannung ganz verlieren.
pushdown|Ellenbogen an die Seite, leicht nach vorn neigen.|Nach unten drücken, bis die Arme gestreckt sind, langsam zurück.|Die Ellenbogen wandern mit nach oben.
skull|Stange mit gestreckten Armen über der Stirn, eher etwas dahinter.|Nur in den Ellenbogen beugen, zur Stirn oder dahinter senken, strecken.|Die Ellenbogen gehen weit auseinander.
ohext|Rücken zum Kabel, Hände hinter dem Kopf.|Arme nach vorn oben strecken, langsam beugen, bis es dehnt.|Hohlkreuz machen.
crunch|Vor dem Kabel knien, Seil neben dem Kopf.|Rippen Richtung Becken einrollen, langsam zurück.|Aus der Hüfte beugen statt einzurollen.
legraise|Ruhig hängen oder auf dem Rücken liegen.|Beine heben und das Becken am Ende mit einrollen.|Pendeln und Schwung nutzen.
dbrdl|Hanteln vor den Beinen, Knie leicht gebeugt.|Hüfte nach hinten schieben, Rücken gerade, bis die Beinrückseite zieht.|Aus der Bewegung wird eine Kniebeuge.
goblet|Hantel senkrecht vor der Brust halten.|Zwischen die Knie absenken, aufrecht bleiben, hochdrücken.|Die Hantel zieht den Oberkörper nach vorn.
stepup|Bank etwa kniehoch, ganzer Fuß darauf.|Über das obere Bein hochdrücken, langsam absteigen.|Sich mit dem unteren Fuß abstoßen.
smithsquat|Füße etwas vor die Stange stellen.|Tief absenken und durch den ganzen Fuß drücken.|Die Sicherung vergessen. Anschläge vorher einstellen.
legcurlsit|Drehpunkt auf Kniehöhe, Oberschenkel fest fixiert.|Unterschenkel nach unten ziehen, langsam strecken.|Zu früh umkehren, bevor das Bein fast gestreckt ist.
backext|Polster knapp unter der Hüfte.|Mit geradem Rücken senken, über Gesäß und Beine aufrichten.|Oben überstrecken.
abduct|Aufrecht oder leicht vorgebeugt sitzen.|Knie nach außen drücken, langsam schließen.|Mit Schwung aufdrücken.
glutebridge|Auf dem Rücken, Füße nah am Gesäß, Hantel auf der Hüfte.|Hüfte heben, Gesäß oben anspannen.|Mit den Zehen drücken statt über die Ferse.
dbcalf|Fußballen auf einer Stufe, freie Hand hält sich fest.|Ferse tief senken, ganz nach oben drücken.|Zu schnell und zu kurz.
calfsit|Polster auf den Oberschenkeln, Fußballen auf der Kante.|Unten kurz dehnen, dann ganz hoch.|Wippen statt den ganzen Weg zu nutzen.
pecdeck|Griffe auf Brusthöhe, Rücken am Polster.|Arme vorn zusammenführen, langsam öffnen, bis es dehnt.|Die Schultern rollen nach vorn.
dbfly|Flach liegen, Ellenbogen leicht gebeugt.|Arme weit öffnen, im Bogen wieder schließen.|Zu schwer wählen. Hier zählt die Dehnung.
inccp|Sitz so, dass die Griffe auf Höhe der oberen Brust sind.|Schräg nach oben drücken, langsam zurück.|Der Rücken löst sich vom Polster.
trow|Hüfte zurück, Rücken gerade, Brust hoch.|Zum Bauch ziehen, Schulterblätter zusammen, langsam ablassen.|Bei jeder Wiederholung aufrichten.
pullover|Rolle oben, leicht nach vorn beugen, Arme fast gestreckt.|Griff im Bogen zur Hüfte ziehen, oben dehnen lassen.|Die Ellenbogen beugen, dann wird es ein Trizepsdrücken.
shrug|Hanteln seitlich, Arme lang.|Schultern gerade nach oben ziehen, kurz halten, senken.|Die Schultern kreisen.
dbrear|Hüfte zurück, Oberkörper fast waagerecht.|Arme seitlich heben, kleine Finger führen, langsam senken.|Zu schwer wählen und mit dem Rücken ziehen.
preacher|Achseln an die Polsterkante, Oberarme liegen auf.|Beugen und langsam fast ganz strecken.|Unten in die Streckung fallen lassen.
incurl|Bank auf etwa 60 Grad, Arme hängen nach hinten.|Heben, ohne die Oberarme nach vorn zu nehmen.|Den Kopf und die Schultern nach vorn rollen.
dbext|Hantel mit gestrecktem Arm über dem Kopf.|Hinter den Kopf senken, dann strecken.|Der Ellenbogen kippt nach außen.
benchdip|Hände auf der Bankkante, Gesäß nah an der Bank.|Absenken, bis die Oberarme fast waagerecht sind, hochdrücken.|Zu tief gehen, wenn die Schulter vorn zieht.
situp|Füße aufstellen, unterer Rücken am Boden.|Schulterblätter einrollend anheben, langsam senken.|Am Kopf ziehen.
abwheel|Auf den Knien, Bauch fest, Becken leicht eingerollt.|Nach vorn rollen, nur so weit der Rücken gerade bleibt, zurückziehen.|Ins Hohlkreuz fallen.
`.trim().split("\n").map(l=>{ const [id,a,b,c] = l.split("|"); return [id,[a,b,c]]; }));
{ const [ML,MT,PO] = typeof MORE!=="undefined"?[MORE,MORE_TEXT,POSES]:(m=>[m.MORE,m.MORE_TEXT,require("./moves.js").POSES])(require("./more.js")); for (const {e,pose,set} of ML) { const o = MT[e.id]||{}, P = PO[pose]||{}; TECH[e.id] = [set,o.m||P.m,o.x||P.x]; } }
if (typeof module !== "undefined") module.exports = {TECH};
