
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const CFG = window.LERNINSEL_CONFIG || {};
const API_OK = !!(CFG.supabaseUrl && CFG.supabasePublishableKey);
const MAIN = $("#appMain");

const KEYS = {
  role: "lerninsel_v8_role",
  teacherAuth: "lerninsel_v8_teacher_auth",
  teacherRoom: "lerninsel_v8_teacher_room",
  teacherCodes: "lerninsel_v9_teacher_codes",
  studentSession: "lerninsel_v8_student_session",
  parentSession: "lerninsel_v8_parent_session",
  localProgress: "lerninsel_v8_local_progress",
  localProfile: "lerninsel_v8_local_profile"
};

const SUBJECTS = [
  {id:"mathe", name:"Mathe", icon:"➗"},
  {id:"englisch", name:"Englisch", icon:"🇬🇧"},
  {id:"deutsch", name:"Deutsch", icon:"📖"},
  {id:"gsel1", name:"GSEL 1", icon:"🗺️"},
  {id:"gsel2", name:"GSEL 2", icon:"🏴‍☠️"},
  {id:"natur", name:"Natur", icon:"🌿"}
];

const AVATARS = ["🦊","🐼","🐧","🦉","🐢","🐬","🦖","🐝","🐙","🦜","🐯","🐸"];

const DEFAULT_CONTENT = [
  {
    id:"g2-piraten-lernen-grundlagen",subject:"gsel2",topic:"Piraten",kind:"lesson",type:"lesson",
    title:"Piraten, Kaperfahrer und Kaperbrief",summary:"Die wichtigsten Unterschiede einfach erklärt.",
    sections:[
      {heading:"Was sind Piraten?",text:"Piraten überfallen Schiffe oder Orte an der Küste. Sie nehmen Waren oder Geld als Beute. Sie handeln ohne staatliche Erlaubnis."},
      {heading:"Was ist ein Kaperfahrer?",text:"Ein Kaperfahrer greift ebenfalls Schiffe an. Er hat dafür aber eine Erlaubnis von einem Herrscher oder Staat. Meist gilt sie nur im Krieg und gegen bestimmte Feinde."},
      {heading:"Was ist ein Kaperbrief?",text:"Ein Kaperbrief ist die schriftliche Erlaubnis für einen Kaperfahrer. Darin steht, welche feindlichen Schiffe er angreifen darf."},
      {heading:"Warum wurden Kaperbriefe vergeben?",text:"Ein Herrscher konnte damit dem Gegner schaden, ohne alle Schiffe und Soldaten selbst stellen zu müssen. Kaperfahrer erhielten dafür einen Teil der Beute."}
    ],
    memory:"Pirat = ohne staatliche Erlaubnis. Kaperfahrer = mit Kaperbrief."
  },
  {
    id:"g2-piraten-lernen-vitalien",subject:"gsel2",topic:"Piraten",kind:"lesson",type:"lesson",
    title:"Die Vitalienbrüder",summary:"Störtebeker, Kaperfahrt und die Hanse.",
    sections:[
      {heading:"Am Anfang",text:"Die Vitalienbrüder waren zunächst Kaperfahrer. Sie kämpften im Ostseeraum im Zusammenhang mit den Konflikten zwischen Dänemark und Schweden."},
      {heading:"Später",text:"Später wurden sie für die Hanse zum Problem. Sie griffen Handelsschiffe an und waren auch in Nordseegebieten aktiv."},
      {heading:"Störtebeker",text:"Klaus Störtebeker ist der bekannteste Name, der mit den Vitalienbrüdern verbunden wird. Viele Geschichten über ihn sind später entstanden und historisch nicht sicher belegt."}
    ],
    memory:"Die Vitalienbrüder waren zuerst Kaperfahrer und wurden später zu Gegnern der Hanse."
  },
  {
    id:"g2-piraten-lernen-portroyal",subject:"gsel2",topic:"Piraten",kind:"lesson",type:"lesson",
    title:"Port Royal, Anne Bonny und Mary Read",summary:"Karibik und berühmte Piratinnen.",
    sections:[
      {heading:"Port Royal",text:"Port Royal lag auf Jamaika und war im 17. Jahrhundert ein wichtiger Hafen. Dort trafen sich Händler, Seeleute, Freibeuter und Piraten."},
      {heading:"Anne Bonny und Mary Read",text:"Anne Bonny und Mary Read wurden als Piratinnen bekannt. Zeugen berichteten, dass beide bei Angriffen Männerkleidung trugen, sonst auch Frauenkleidung. Ob sie damit ihr Geschlecht verbergen wollten, ist nicht sicher belegt."},
      {heading:"Piratenjäger",text:"Begnadigte Piraten konnten später selbst gegen Piraten vorgehen. Dafür gab es legalen Verdienst und teilweise hohe Belohnungen."}
    ],
    memory:"Port Royal war ein wichtiger Hafen in der Karibik. Anne Bonny und Mary Read wurden als Piratinnen berühmt."
  },

  // Sandokan: nach den Buchseiten 14–15 vereinfacht, ohne die Buchfotos.
  {
    id:"g2-sandokan-lesson",subject:"gsel2",topic:"Piraten",kind:"lesson",type:"lesson",
    title:"Sandokan",summary:"Der Tiger von Malaysia – Buchseiten 14–15 einfach erklärt.",
    videoUrl:"https://youtu.be/yjhgH7lSrfw?si=Flf1UmVRVwwUO_dk",
    videoLabel:"Sandokan – Film auf YouTube (von der Lehrkraft verlinkt).",
    sections:[
      {heading:"Wer ist Sandokan?",text:"Sandokan ist die Hauptfigur in den Abenteuerromanen von Emilio Salgari. Er trägt den Beinamen „Tiger von Malaysia“. In der Geschichte ist er ein Pirat, der mit seinen Gefährten gegen europäische Kolonialherren kämpft. Sein Gegenspieler ist James Brooke."},
      {heading:"Was bedeutet Kolonialherrschaft?",text:"Kolonialherrschaft bedeutet: Ein fremder Staat oder dessen Vertreter bestimmen über ein Gebiet und seine Menschen. Sie kontrollieren zum Beispiel Handel, Land und politische Entscheidungen. Manche Einheimische wehrten sich dagegen."},
      {heading:"Die Fernsehserie von 1976",text:"In der italienischen Fernsehserie spielt Kabir Bedi die Hauptfigur. Sandokan kämpft im 19. Jahrhundert von der Insel Mompracem aus gegen die britischen Eroberer. Sein Freund Yanez unterstützt ihn. Auch die Engländerin Marianna spielt eine wichtige Rolle. Das ist eine Abenteuergeschichte, kein Dokumentarfilm."},
      {heading:"Gab es Sandokan wirklich?",text:"Der Buchtext berichtet von einem Mann namens Sandokan, der im 19. Jahrhundert am Fluss Kinabatangan im Norden Borneos gelebt haben soll. Bewohner der Region erzählten von ihm, und der Text verweist auf eine Familie mit diesem Namen. Ob dieser Mann genau der Romanfigur entspricht, ist nicht gesichert."},
      {heading:"Sandokan und Syarif Osman",text:"Laut Buchtext kämpfte Sandokan an der Seite von Syarif Osman gegen die britische Herrschaft. Osman soll eine rote Fahne mit einem Tigerkopf benutzt haben. Sandokan soll 1845 geholfen haben, eine Festung gegen die Briten zu verteidigen. Diese Angaben sind überlieferte Berichte, keine gesicherten Einzelheiten über die Romanfigur."},
      {heading:"Warum nennen manche Menschen ihn einen Freiheitskämpfer?",text:"Wer die britische Kolonialherrschaft ablehnte, konnte Sandokan als Verteidiger seiner Heimat ansehen. Andere sahen in ihm einen Piraten. Beides zeigt, dass Menschen dieselbe Person unterschiedlich beurteilen können. Für eine Bewertung muss man ihre Handlungen und die Sicht der Betroffenen betrachten."},
      {heading:"Wo liegt Mompracem?",text:"Mompracem ist in den Romanen Sandokans Insel und sein Zufluchtsort. Alte Karten zeigen tatsächlich eine Insel mit diesem Namen vor der Küste Borneos. Später verschwand der Name von den Karten. Journalisten vermuteten, dass sie der heutigen Insel Keraman (auch Kuraman geschrieben) entspricht. Das ist eine Vermutung, kein sicherer Beweis."},
      {heading:"Die Karten M2 bis M4 verstehen",text:"M2 zeigt Südostasien: Malaysia liegt auf der Malaiischen Halbinsel und teilweise auf Borneo, Indonesien umfasst unter anderem Sumatra und Java. Sandakan liegt an der Nordostküste Borneos im heutigen malaysischen Bundesstaat Sabah. M3 zeigt die vermutete Lage Mompracems vor Nordwestborneo. M4 zeigt Kolonialgebiete um 1914 – also deutlich später als die für Sandokan genannten Ereignisse um 1845."},
      {heading:"Kolonialmächte um 1914 (M4)",text:"Britischer Einfluss: heutiges Malaysia und Singapur, außerdem das britische Schutzgebiet Brunei. Niederländische Herrschaft: das heutige Indonesien. Französische Herrschaft: die heutigen Staaten Vietnam, Laos und Kambodscha. Portugiesische Herrschaft: der östliche Teil Timors, heute Timor-Leste. Das sind die heutigen Ländernamen; die damaligen Staaten und Grenzen waren anders."}
    ],
    memory:"Merke: Romanfigur, überlieferte Geschichte und historische Belege sind nicht dasselbe. Die Karte M4 zeigt die Lage 1914, nicht genau die Zeit um 1845."
  },
  {
    id:"g2-sandokan-q1",subject:"gsel2",topic:"Piraten",kind:"homework",type:"writing",
    title:"Sandokan – Aufgabe 1: Karte M2",summary:"Sandakan auf der Übersichtskarte finden.",
    question:"Setze den Ortspunkt und den Namen der Stadt Sandakan in die Karte M2 in deinem Buch ein. Beschreibe kurz, wo du die Stadt einzeichnest.",
    helps:[
      "Suche auf M2 zuerst die große Insel Borneo. Der nördliche Teil gehört zu Malaysia.",
      "Sandakan liegt im Nordosten von Borneo, im Bundesstaat Sabah, an der Küste zur Sulusee. Zeichne den Punkt dort ein."
    ],
    finalText:"Ich zeichne Sandakan an der Nordostküste der Insel Borneo in den malaysischen Bundesstaat Sabah ein. Die Stadt liegt an der Sulusee."
  },
  {
    id:"g2-sandokan-q2",subject:"gsel2",topic:"Piraten",kind:"homework",type:"writing",
    title:"Sandokan – Aufgabe 2: Film",summary:"Kurze Inhaltsangabe zum Fernsehmehrteiler.",
    question:"Informiere dich über den Film bzw. Fernsehmehrteiler Sandokan von 1976. Schreibe mit eigenen Worten eine kurze Inhaltsangabe weiter. Die Buchseite gibt den Anfang vor: Sandokan kämpft im 19. Jahrhundert von Mompracem aus gegen die Engländer; sein Gegner ist James Brooke.",
    helps:[
      "Denke an drei Fragen: Wer ist die Hauptfigur? Gegen wen kämpft sie? Welche Menschen sind an ihrer Seite?",
      "Wichtige Namen: Sandokan, sein Freund Yanez, sein Gegner James Brooke und Marianna. Schreibe sachlich im Präsens; erfinde keine Filmszenen."
    ],
    finalText:"In dem Fernsehmehrteiler kämpft der Pirat Sandokan im 19. Jahrhundert gegen die britischen Eroberer in Südostasien. Sein Gegner ist James Brooke, der in Sarawak Macht ausübt. Von Mompracem aus versucht Sandokan, sich gegen ihn zu wehren. Sein Freund Yanez unterstützt ihn. Außerdem lernt Sandokan die Engländerin Marianna kennen."
  },
  {
    id:"g2-sandokan-q3",subject:"gsel2",topic:"Piraten",kind:"homework",type:"writing",
    title:"Sandokan – Aufgabe 3: Kolonialmächte",summary:"Heutige Länder mit Karte M4 zuordnen.",
    question:"Bestimme mit M4, welche heutigen Gebiete und Staaten in dieser Region unter britischer, niederländischer, portugiesischer oder französischer Herrschaft standen. Beachte: M4 zeigt 1914, nicht genau das Jahr 1845.",
    helps:[
      "Lies die Legende unter M4. Suche zuerst die alten Namen Britisch-Malaya, Niederländisch-Ostindien, Französisch-Indochina und Osttimor.",
      "Übersetze die damaligen Bezeichnungen in heutige Ländernamen. Hinweis: Ein Schutzgebiet ist nicht genau dasselbe wie eine direkt verwaltete Kolonie."
    ],
    finalText:"Um 1914: Großbritannien – Teile des heutigen Malaysia und Singapur; Brunei stand unter britischem Schutz. Niederlande – das heutige Indonesien. Frankreich – das heutige Vietnam, Laos und Kambodscha. Portugal – Osttimor, heute Timor-Leste. Die Grenzen und Herrschaftsformen waren nicht überall so wie heute."
  },
  {
    id:"g2-sandokan-q4",subject:"gsel2",topic:"Piraten",kind:"homework",type:"writing",
    title:"Sandokan – Aufgabe 4: Mompracem",summary:"Die vermutete Lage der Insel beschreiben.",
    question:"Beschreibe mit M3 und dem Text „Wo liegt Mompracem?“ die genaue Lage der Insel Mompracem. Unterscheide zwischen der Karte und der Vermutung der Journalisten.",
    helps:[
      "Sieh auf M3: Welche große Insel liegt südöstlich davon? Welche Stadt ist in der Nähe?",
      "Nutze Ortsbegriffe: vor der Nordwestküste Borneos, im Südchinesischen Meer, vor dem heutigen Malaysia. Der Buchtext vermutet, dass Mompracem die heutige Insel Keraman/Kuraman ist."
    ],
    finalText:"Mompracem soll vor der Nordwestküste Borneos im Südchinesischen Meer gelegen haben, vor dem heutigen malaysischen Bundesstaat Sabah. Auf M3 liegt sie im Bereich nahe Kota Kinabalu. Der Buchtext berichtet, dass Journalisten Mompracem mit der heutigen Insel Keraman/Kuraman in Verbindung bringen. Das ist jedoch nicht sicher bewiesen."
  },
  {
    id:"g2-sandokan-q5",subject:"gsel2",topic:"Piraten",kind:"homework",type:"writing",
    title:"Sandokan – Aufgabe 5: Freiheitskämpfer?",summary:"Die Aussage eines Bewohners aus Sarawak begründet bewerten.",
    question:"„Sandokan war kein Krimineller, sondern ein Freiheitskämpfer.“ Bewerte diese Aussage eines Bewohners aus Sarawak. Begründe deine Meinung mit dem Text und erkläre, warum jemand anderer Meinung sein könnte.",
    helps:[
      "Sammle zuerst zwei Informationen aus dem Text: Gegen wen soll Sandokan gekämpft haben? Mit wem war er verbündet?",
      "Schreibe mindestens einen Satz, der die Aussage unterstützt, und einen Gegenpunkt. Unterscheide zwischen der Romanfigur, überlieferten Berichten und sicheren historischen Belegen.",
      "Ein möglicher Aufbau: „Ich kann die Aussage verstehen, weil ... Allerdings ... Deshalb denke ich ...“"
    ],
    finalText:"Ich kann die Aussage verstehen, weil Sandokan laut dem Text zusammen mit Syarif Osman gegen die britische Kolonialherrschaft kämpfte. Menschen aus der Region konnten ihn deshalb als Verteidiger ihrer Heimat ansehen. Gleichzeitig wird Sandokan als Pirat beschrieben. Ohne genauere Belege zu seinen Handlungen lässt sich nicht sicher sagen, ob er ausschließlich ein Freiheitskämpfer war. Wichtig ist, aus wessen Sicht man ihn beurteilt."
  },
  {id:"g2-sandokan-practice-1",subject:"gsel2",topic:"Piraten",kind:"practice",type:"mcq",
   title:"Wo liegt Sandakan?",question:"Wo liegt die Stadt Sandakan heute?",options:["An der Nordostküste Borneos in Malaysia","Auf Java in Indonesien","Auf der Malaiischen Halbinsel bei Kuala Lumpur","Im Osten von Thailand"],correct:0},
  {id:"g2-sandokan-practice-2",subject:"gsel2",topic:"Piraten",kind:"practice",type:"mcq",
   title:"Wer war James Brooke?",question:"Welche Rolle spielt James Brooke in der Sandokan-Geschichte?",options:["Sandokans britischer Gegenspieler","Sandokans Freund Yanez","Der Schriftsteller des Romans","Der Kapitän der Vitalienbrüder"],correct:0},
  {id:"g2-sandokan-practice-3",subject:"gsel2",topic:"Piraten",kind:"practice",type:"mcq",
   title:"Was ist über Mompracem sicher?",question:"Was lässt sich aus dem Text über Mompracem ableiten?",options:["Alte Karten zeigen eine Insel mit diesem Namen, die heutige Zuordnung bleibt unsicher","Mompracem war sicher Java","Es gab die Insel nachweislich nie","Mompracem liegt heute mitten in Bangkok"],correct:0},
  {id:"g2-sandokan-practice-4",subject:"gsel2",topic:"Piraten",kind:"practice",type:"mcq",
   title:"Was zeigt M4?",question:"Warum kann M4 nicht alle Machtverhältnisse zur Zeit des historischen Sandokan genau zeigen?",options:["Weil M4 die Verhältnisse von 1914 zeigt, Sandokans Geschichte aber um 1845 spielt","Weil M4 nur die Karibik zeigt","Weil M4 gar keine Grenzen enthält","Weil Malaysia in Europa liegt"],correct:0},

  {id:"g2-piraten-practice-fc1",subject:"gsel2",topic:"Piraten",kind:"practice",type:"flashcard",
   title:"Flashkarte: Pirat",question:"Was ist ein Pirat?",answer:"Ein Pirat überfällt Schiffe oder Küstenorte und handelt dabei ohne staatliche Erlaubnis."},
  {id:"g2-piraten-practice-fc2",subject:"gsel2",topic:"Piraten",kind:"practice",type:"flashcard",
   title:"Flashkarte: Kaperfahrer",question:"Was unterscheidet einen Kaperfahrer von einem Piraten?",answer:"Ein Kaperfahrer hat eine staatliche Erlaubnis, meist einen Kaperbrief."},
  {id:"g2-piraten-practice-fc3",subject:"gsel2",topic:"Piraten",kind:"practice",type:"flashcard",
   title:"Flashkarte: Kaperbrief",question:"Was ist ein Kaperbrief?",answer:"Eine schriftliche Erlaubnis, bestimmte feindliche Schiffe anzugreifen."},
  {id:"g2-piraten-practice-mcq1",subject:"gsel2",topic:"Piraten",kind:"practice",type:"mcq",
   title:"Piraten oder Kaperfahrer?",question:"Wer handelt mit staatlicher Erlaubnis?",options:["Pirat","Kaperfahrer","Händler","Hafenmeister"],correct:1},
  {id:"g2-piraten-practice-mcq2",subject:"gsel2",topic:"Piraten",kind:"practice",type:"mcq",
   title:"Warum Kaperbriefe?",question:"Warum vergaben Herrscher Kaperbriefe?",options:["Um Gegner zu schwächen","Damit Schiffe schneller wurden","Damit Häfen größer wurden","Um neue Karten zu zeichnen"],correct:0},
  {id:"g2-piraten-practice-mcq3",subject:"gsel2",topic:"Piraten",kind:"practice",type:"mcq",
   title:"Vitalienbrüder",question:"Für wen wurden die Vitalienbrüder später zum Problem?",options:["Für die Hanse","Für die Römer","Für die Wikinger","Für die Maya"],correct:0},
  {id:"g2-piraten-practice-cloze",subject:"gsel2",topic:"Piraten",kind:"practice",type:"cloze",
   title:"Lückentext",question:"Setze die passenden Wörter ein.",
   template:"Ein {0} handelt ohne staatliche Erlaubnis. Ein {1} besitzt einen Kaperbrief.",
   gaps:[
     {options:["Pirat","Händler","Soldat"],correct:0},
     {options:["Kaperfahrer","Fischer","Koch"],correct:0}
   ]},

  {
    id:"g2-piraten-homework-1",subject:"gsel2",topic:"Piraten",kind:"homework",type:"guided",
    title:"Anne Bonny: Wie wurde sie Piratin?",summary:"Geführte Hilfe zur Hausaufgabe.",
    question:"Erkläre kurz, wie Anne Bonny Piratin wurde.",
    steps:[
      {prompt:"Wo hielt sich Anne Bonny häufig auf?",options:["In Piratentavernen","In einem Kloster","In einer Burg"],correct:0},
      {prompt:"Mit wem floh sie schließlich?",options:["Mit Calico Jack","Mit einem Händler","Mit einem Richter"],correct:0},
      {prompt:"Was machten sie danach?",options:["Sie stahlen ein Schiff und überfielen andere Schiffe","Sie eröffneten eine Schule","Sie wurden Fischer"],correct:0}
    ],
    finalText:"Anne Bonny hielt sich häufig in Piratentavernen auf und verliebte sich in Calico Jack. Weil eine Trennung von ihrem Ehemann schwierig war, floh sie mit Jack. Gemeinsam stahlen sie ein Schiff und überfielen andere Schiffe."
  },
  {
    id:"g2-piraten-homework-2",subject:"gsel2",topic:"Piraten",kind:"homework",type:"guided",
    title:"Warum wurden Frauen an Bord oft nicht erkannt?",summary:"Geführte Hilfe zur Hausaufgabe.",
    question:"Erkläre, warum Frauen auf Piratenschiffen oft nicht erkannt wurden.",
    steps:[
      {prompt:"Welche Kleidung trugen Anne Bonny und Mary Read auf See?",options:["Männerkleidung","Festkleider","Uniformen der Hanse"],correct:0},
      {prompt:"Was schlossen viele Menschen damals aus der Kleidung?",options:["Sie hielten die Personen für Männer","Sie hielten sie für Händler","Sie hielten sie für Kinder"],correct:0}
    ],
    finalText:"Anne Bonny und Mary Read trugen auf See Männerkleidung. Kleidung zeigte damals stark, welcher Gruppe jemand zugerechnet wurde. Deshalb wurden sie häufig für Männer gehalten."
  },

  {id:"g2-piraten-quiz-1",subject:"gsel2",topic:"Piraten",kind:"quiz",type:"mcq",title:"Quizfrage 1",
   question:"Was ist der wichtigste Unterschied zwischen Pirat und Kaperfahrer?",options:["Kaperfahrer hat staatliche Erlaubnis","Piraten fahren nur nachts","Kaperfahrer haben größere Schiffe","Piraten leben nur in der Karibik"],correct:0},
  {id:"g2-piraten-quiz-2",subject:"gsel2",topic:"Piraten",kind:"quiz",type:"mcq",title:"Quizfrage 2",
   question:"Was ist ein Kaperbrief?",options:["Eine Landkarte","Eine schriftliche Erlaubnis für Angriffe auf bestimmte Feinde","Ein Vertrag für einen Hafen","Eine Liste der Beute"],correct:1},
  {id:"g2-piraten-quiz-3",subject:"gsel2",topic:"Piraten",kind:"quiz",type:"mcq",title:"Quizfrage 3",
   question:"Warum vergaben Herrscher Kaperbriefe?",options:["Um Gegner zu schwächen","Um Piratenkleidung zu bestimmen","Um neue Häfen zu bauen","Um Schiffe zu verkaufen"],correct:0},
  {id:"g2-piraten-quiz-4",subject:"gsel2",topic:"Piraten",kind:"quiz",type:"mcq",title:"Quizfrage 4",
   question:"Mit wem werden die Vitalienbrüder besonders verbunden?",options:["Klaus Störtebeker","Marco Polo","Kolumbus","Napoleon"],correct:0},
  {id:"g2-piraten-quiz-5",subject:"gsel2",topic:"Piraten",kind:"quiz",type:"mcq",title:"Quizfrage 5",
   question:"Wo lag Port Royal?",options:["Jamaika","Island","Norwegen","Indien"],correct:0},
  {id:"g2-piraten-quiz-6",subject:"gsel2",topic:"Piraten",kind:"quiz",type:"mcq",title:"Quizfrage 6",
   question:"Welche Kleidung trugen Anne Bonny und Mary Read laut Zeugen bei Angriffen?",options:["Sie trugen Männerkleidung","Sie waren nie an Deck","Sie sprachen nicht","Sie hatten Masken"],correct:0},
  {id:"g2-piraten-quiz-7",subject:"gsel2",topic:"Piraten",kind:"quiz",type:"mcq",title:"Quizfrage 7",
   question:"Für wen wurden die Vitalienbrüder später zum Problem?",options:["Für die Hanse","Für die Römer","Für die Wikinger","Für die Ägypter"],correct:0},
  {id:"g2-piraten-quiz-8",subject:"gsel2",topic:"Piraten",kind:"quiz",type:"mcq",title:"Quizfrage 8",
   question:"Was konnten begnadigte Piraten später tun?",options:["Als Piratenjäger arbeiten","König werden","Nur noch an Land leben","Keine Schiffe mehr sehen"],correct:0},
  // Somalia: stark vereinfachte aktuelle Einheit zu Piraterie vor der Küste.
  // Grundlage: bpb, UN, Weltbank und IMO; Stand Oktober 2026.
  {
    id:"g2-somalia-piracy-lesson-1",subject:"gsel2",topic:"Somalia – Piraterie",kind:"lesson",type:"lesson",
    title:"Somalia und Piraterie – ganz einfach",summary:"Warum es Piraten vor Somalia gab und warum das Thema noch aktuell ist.",diagram:"somalia-piracy",
    sections:[
      {heading:"Wo liegt Somalia?",text:"Somalia liegt im Osten Afrikas am Horn von Afrika. Das Land hat eine lange Küste am Golf von Aden und am Indischen Ozean. In der Nähe fahren viele Handelsschiffe zwischen Europa und Asien."},
      {heading:"Warum konnte Piraterie wachsen?",text:"Seit 1991 gab es in Somalia lange Zeit Bürgerkrieg und nur einen schwachen Staat. Die Küste konnte deshalb nicht gut kontrolliert werden. Dazu kamen Armut und wenige Arbeitsplätze. Auch illegale Fischerei ausländischer Schiffe sorgte in Küstenorten für Wut. Das erklärt aber nicht alles."},
      {heading:"Was machten die Piratengruppen?",text:"Piratengruppen griffen Schiffe an und entführten Schiffe und Besatzungen. Danach forderten sie Geld für die Freilassung. Das nennt man Lösegeld. Später war das oft organisierte Kriminalität und kein romantisches Piratenabenteuer."},
      {heading:"Warum war das ein großes Problem?",text:"Für Seeleute waren die Angriffe gefährlich. Außerdem liegt vor Somalia eine wichtige Schifffahrtsroute. Unsicherheit dort kann Transporte verzögern und verteuern."},
      {heading:"Was wurde dagegen getan?",text:"Viele Staaten arbeiteten zusammen. Kriegsschiffe überwachten wichtige Seewege, Handelsschiffe verbesserten ihren Schutz und Piraterie wurde stärker verfolgt. Dadurch gingen die Angriffe nach dem Höhepunkt um 2011 deutlich zurück."},
      {heading:"Und heute?",text:"Piraterie vor Somalia ist nicht verschwunden. Nach mehreren ruhigeren Jahren gab es wieder mehr Vorfälle. Die Internationale Seeschifffahrts-Organisation IMO warnte 2026 erneut vor einer Zunahme im Golf von Aden und in den Gewässern vor Somalia."},
      {heading:"Wichtig",text:"Somalia ist nicht gleich Piraterie. Die große Mehrheit der Menschen in Somalia hat damit nichts zu tun. Piraterie wird von kleinen kriminellen Gruppen ausgeübt."}
    ],
    memory:"Merke: Schwacher Staat + Armut + wenig Kontrolle machten Piraterie leichter. Ziel war meist Lösegeld. Somalia ist aber nicht „ein Land voller Piraten“."
  },
  {
    id:"g2-somalia-piracy-lesson-2",subject:"gsel2",topic:"Somalia – Piraterie",kind:"lesson",type:"lesson",
    title:"Ursache und Folge",summary:"So hängt das Piratenproblem vereinfacht zusammen.",
    sections:[
      {heading:"1. Krise im Land",text:"Bürgerkrieg und ein schwacher Staat machten das Leben für viele Menschen schwer."},
      {heading:"2. Wenig Kontrolle auf See",text:"Somalia hatte lange keine starke Küstenwache, die die lange Küste überall schützen konnte."},
      {heading:"3. Kriminelle Gruppen nutzen die Lage",text:"Gruppen begannen Schiffe zu entführen und Lösegeld zu verlangen."},
      {heading:"4. Piraterie wird zum Geschäft",text:"Mit hohen Lösegeldern wurde Piraterie für organisierte Gruppen sehr lukrativ."},
      {heading:"5. Internationale Gegenmaßnahmen",text:"Schutzmaßnahmen auf Schiffen, internationale Marineeinsätze und Strafverfolgung senkten die Zahl der Angriffe deutlich."}
    ],
    memory:"Nicht eine einzige Ursache erklärt Piraterie. Mehrere Probleme kamen zusammen."
  },

  {id:"g2-somalia-piracy-practice-1",subject:"gsel2",topic:"Somalia – Piraterie",kind:"practice",type:"mcq",title:"Wo liegt Somalia?",question:"Welche Aussage stimmt?",options:["Somalia liegt in Ostafrika am Horn von Afrika.","Somalia liegt in Südamerika.","Somalia ist eine Insel im Atlantik.","Somalia liegt in Nordeuropa."],correct:0},
  {id:"g2-somalia-piracy-practice-2",subject:"gsel2",topic:"Somalia – Piraterie",kind:"practice",type:"mcq",title:"Warum ist die Lage wichtig?",question:"Warum ist die Gegend vor Somalia für die Schifffahrt wichtig?",options:["Dort verläuft eine wichtige Route zwischen Europa und Asien.","Dort dürfen nur Fischer fahren.","Dort gibt es keine Handelsschiffe.","Dort endet jeder Seeweg."],correct:0},
  {id:"g2-somalia-piracy-practice-3",subject:"gsel2",topic:"Somalia – Piraterie",kind:"practice",type:"mcq",title:"Warum konnte Piraterie wachsen?",question:"Welche Antwort passt am besten?",options:["Bürgerkrieg, schwacher Staat, Armut und wenig Kontrolle auf See spielten zusammen.","Nur das Wetter war schuld.","Piraterie wurde von der Regierung vorgeschrieben.","Es gab dort keine Menschen, die Handel trieben."],correct:0},
  {id:"g2-somalia-piracy-practice-4",subject:"gsel2",topic:"Somalia – Piraterie",kind:"practice",type:"mcq",title:"Was war meist das Ziel?",question:"Was wollten organisierte Piratengruppen vor Somalia meist erreichen?",options:["Lösegeld bekommen.","Neue Länder entdecken.","Wissenschaftliche Forschung betreiben.","Häfen bauen."],correct:0},
  {id:"g2-somalia-piracy-practice-5",subject:"gsel2",topic:"Somalia – Piraterie",kind:"practice",type:"mcq",title:"Was half gegen Piraterie?",question:"Welche Maßnahmen halfen, die Angriffe zu verringern?",options:["Internationale Überwachung, besserer Schutz der Schiffe und Strafverfolgung.","Mehr Piratenflaggen.","Weniger Nachrichten über das Thema.","Alle Handelsschiffe wurden abgeschafft."],correct:0},
  {id:"g2-somalia-piracy-practice-6",subject:"gsel2",topic:"Somalia – Piraterie",kind:"practice",type:"mcq",title:"Mythos oder Wirklichkeit?",question:"Welche Aussage ist richtig?",options:["Nur kleine kriminelle Gruppen betreiben Piraterie; die meisten Menschen in Somalia haben damit nichts zu tun.","Jeder Fischer in Somalia ist Pirat.","Alle Menschen in Somalia leben von Piraterie.","Piraterie gibt es nur in Somalia."],correct:0},
  {id:"g2-somalia-piracy-practice-7",subject:"gsel2",topic:"Somalia – Piraterie",kind:"practice",type:"mcq",title:"Ist das Thema heute vorbei?",question:"Was stimmt für 2026?",options:["Nein. Nach ruhigeren Jahren gab es wieder mehr Vorfälle.","Ja. Seit 2012 gab es keinen einzigen Vorfall mehr.","Piraterie wurde weltweit abgeschafft.","Der Golf von Aden ist für Schiffe geschlossen."],correct:0},
  {id:"g2-somalia-piracy-practice-8",subject:"gsel2",topic:"Somalia – Piraterie",kind:"practice",type:"builder",title:"Ursache und Folge ordnen",question:"Bringe die vereinfachte Entwicklung in eine sinnvolle Reihenfolge.",parts:["Bürgerkrieg und schwacher Staat.","Die Küste wird nur wenig kontrolliert.","Kriminelle Gruppen entführen Schiffe.","Sie verlangen Lösegeld.","Internationale Gegenmaßnahmen verringern viele Angriffe."],correctOrder:[0,1,2,3,4]},

  {
    id:"g2-somalia-piracy-homework-1",subject:"gsel2",topic:"Somalia – Piraterie",kind:"homework",type:"writing",
    title:"Aufgabe 1 – Warum Piraterie?",summary:"Mit Satzanfängen und kleinen Hilfen.",
    question:"Erkläre in 3 bis 4 kurzen Sätzen, warum Piraterie vor Somalia entstehen konnte.",
    helps:[
      "Beginne mit: Seit 1991 gab es in Somalia …",
      "Nenne danach zwei Punkte: schwacher Staat, wenig Kontrolle an der Küste, Armut oder wenige Arbeitsplätze.",
      "Schlusssatz: Kriminelle Gruppen nutzten diese Lage und …"
    ],
    finalText:"Seit 1991 gab es in Somalia lange Zeit Bürgerkrieg und einen schwachen Staat. Die lange Küste konnte nur schlecht kontrolliert werden. Dazu kamen Armut und wenige Arbeitsplätze. Kriminelle Gruppen nutzten diese Lage und entführten Schiffe, um Lösegeld zu verlangen."
  },
  {
    id:"g2-somalia-piracy-homework-2",subject:"gsel2",topic:"Somalia – Piraterie",kind:"homework",type:"writing",
    title:"Aufgabe 2 – Warum ist der Golf von Aden wichtig?",summary:"Die Lage mit der Schifffahrt verbinden.",
    question:"Erkläre in 2 bis 3 Sätzen, warum Piraterie vor Somalia auch für andere Länder ein Problem ist.",
    helps:[
      "Viele Handelsschiffe fahren dort vorbei.",
      "Die Route verbindet Europa und Asien.",
      "Angriffe können Transporte gefährlicher, langsamer und teurer machen."
    ],
    finalText:"Vor Somalia und durch den Golf von Aden fahren viele Handelsschiffe zwischen Europa und Asien. Piratenangriffe gefährden Seeleute und können Transporte verzögern und verteuern. Deshalb betrifft das Problem nicht nur Somalia."
  },
  {
    id:"g2-somalia-piracy-homework-3",subject:"gsel2",topic:"Somalia – Piraterie",kind:"homework",type:"writing",
    title:"Aufgabe 3 – Nicht alle sind Piraten",summary:"Eine faire Aussage über Somalia formulieren.",
    question:"Warum ist der Satz „Somalia ist ein Piratenland“ unfair? Schreibe 2 bis 3 Sätze.",
    helps:[
      "Denke daran: Wer betreibt Piraterie – alle Menschen oder kleine Gruppen?",
      "Somalia hat Millionen Einwohner mit ganz unterschiedlichen Berufen und Lebensgeschichten.",
      "Beginne zum Beispiel: Der Satz ist unfair, weil …"
    ],
    finalText:"Der Satz ist unfair, weil nur kleine kriminelle Gruppen Piraterie betreiben. Die große Mehrheit der Menschen in Somalia hat damit nichts zu tun. Man sollte ein ganzes Land nicht mit den Taten weniger Menschen gleichsetzen."
  },

  {id:"g2-somalia-piracy-quiz-1",subject:"gsel2",topic:"Somalia – Piraterie",kind:"quiz",type:"mcq",title:"Quizfrage 1",question:"An welchem Meer liegt Somalia unter anderem?",options:["Indischer Ozean","Nordsee","Ostsee","Karibisches Meer"],correct:0},
  {id:"g2-somalia-piracy-quiz-2",subject:"gsel2",topic:"Somalia – Piraterie",kind:"quiz",type:"mcq",title:"Quizfrage 2",question:"Was bedeutet Lösegeld?",options:["Geld, das für die Freilassung verlangt wird.","Geld für einen Hafenplatz.","Ein Lohn für Fischer.","Eine Steuer auf Lebensmittel."],correct:0},
  {id:"g2-somalia-piracy-quiz-3",subject:"gsel2",topic:"Somalia – Piraterie",kind:"quiz",type:"mcq",title:"Quizfrage 3",question:"Welche Entwicklung half Piraterie vor Somalia zu begünstigen?",options:["Bürgerkrieg und ein schwacher Staat.","Eine besonders starke Küstenwache.","Zu wenige Schiffe auf dem Meer.","Ein Verbot von Fischerei."],correct:0},
  {id:"g2-somalia-piracy-quiz-4",subject:"gsel2",topic:"Somalia – Piraterie",kind:"quiz",type:"mcq",title:"Quizfrage 4",question:"Was geschah nach dem Höhepunkt um 2011?",options:["Die Zahl der Angriffe ging durch Gegenmaßnahmen deutlich zurück.","Alle Schiffe wurden Piratenschiffe.","Der Golf von Aden trocknete aus.","Somalia bekam keine Küste mehr."],correct:0},
  {id:"g2-somalia-piracy-quiz-5",subject:"gsel2",topic:"Somalia – Piraterie",kind:"quiz",type:"mcq",title:"Quizfrage 5",question:"Welche Aussage ist für 2026 richtig?",options:["Piraterie ist nicht verschwunden und es gab wieder mehr Vorfälle.","Piraterie existiert weltweit nicht mehr.","Seit 2012 gab es vor Somalia keine Vorfälle.","Der Seeweg wurde dauerhaft geschlossen."],correct:0},
  {id:"g2-somalia-piracy-quiz-6",subject:"gsel2",topic:"Somalia – Piraterie",kind:"quiz",type:"mcq",title:"Quizfrage 6",question:"Welche Aussage über Somalia ist fair?",options:["Piraterie wird von kleinen kriminellen Gruppen betrieben, nicht von der gesamten Bevölkerung.","Alle Menschen in Somalia sind Piraten.","Jeder Küstenbewohner arbeitet für Piraten.","Somalia besteht nur aus Piratenhäfen."],correct:0},

  {
    id:"m-winkel-lernen-1",subject:"mathe",topic:"Winkelmessen",kind:"lesson",type:"lesson",
    title:"Winkel mit dem Geodreieck messen",summary:"So legst du das Geodreieck richtig an.",
    videoUrl:"https://www.youtube.com/watch?v=-GrYGqMHwxg",
    videoLabel:"Lernvideo: Winkel messen und zeichnen",
    sections:[
      {heading:"1. Mittelpunkt auf den Scheitelpunkt",text:"Lege den Mittelpunkt des Geodreiecks genau auf den Scheitelpunkt des Winkels."},
      {heading:"2. Grundlinie auf einen Schenkel",text:"Drehe das Geodreieck so, dass die Grundlinie genau auf einem Schenkel des Winkels liegt."},
      {heading:"3. Richtige Skala ablesen",text:"Beginne bei der 0 auf dem angelegten Schenkel. Lies dort ab, wo der zweite Schenkel die Gradskala trifft."}
    ],
    memory:"Mittelpunkt auf den Scheitelpunkt · Grundlinie auf einen Schenkel · bei 0 beginnen."
  },
  {
    id:"m-winkel-practice-35",subject:"mathe",topic:"Winkelmessen",kind:"practice",type:"anglemeasure",
    title:"Winkel messen: 35°",question:"Lege das Geodreieck richtig an und miss den Winkel.",targetAngle:35,baseDeg:0
  },
  {
    id:"m-winkel-practice-70",subject:"mathe",topic:"Winkelmessen",kind:"practice",type:"anglemeasure",
    title:"Winkel messen: 70°",question:"Lege das Geodreieck richtig an und miss den Winkel.",targetAngle:70,baseDeg:18
  },
  {
    id:"m-winkel-practice-115",subject:"mathe",topic:"Winkelmessen",kind:"practice",type:"anglemeasure",
    title:"Winkel messen: 115°",question:"Lege das Geodreieck richtig an und miss den Winkel.",targetAngle:115,baseDeg:-14
  },
  {
    id:"m-winkel-practice-145",subject:"mathe",topic:"Winkelmessen",kind:"practice",type:"anglemeasure",
    title:"Winkel messen: 145°",question:"Lege das Geodreieck richtig an und miss den Winkel.",targetAngle:145,baseDeg:8
  },
  {
    id:"m-winkel-quiz-1",subject:"mathe",topic:"Winkelmessen",kind:"quiz",type:"mcq",title:"Quizfrage 1",
    question:"Wo muss der Mittelpunkt des Geodreiecks liegen?",options:["Auf dem Scheitelpunkt des Winkels","Auf dem zweiten Schenkel","Irgendwo auf der Grundlinie","Am Rand des Blattes"],correct:0
  },
  {
    id:"m-winkel-quiz-2",subject:"mathe",topic:"Winkelmessen",kind:"quiz",type:"mcq",title:"Quizfrage 2",
    question:"Was muss beim Messen auf einem Schenkel des Winkels liegen?",options:["Die Grundlinie des Geodreiecks","Die lange Außenkante oben","Nur eine Ecke des Geodreiecks","Die Beschriftung 90°"],correct:0
  },
  {
    id:"m-winkel-quiz-3",subject:"mathe",topic:"Winkelmessen",kind:"quiz",type:"mcq",title:"Quizfrage 3",
    question:"An welcher Zahl musst du auf dem angelegten Schenkel mit dem Ablesen beginnen?",options:["0","45","90","180"],correct:0
  },
  {
    id:"m-winkel-quiz-4",subject:"mathe",topic:"Winkelmessen",kind:"quiz",type:"mcq",title:"Quizfrage 4",
    question:"Ein Winkel misst 70°. Welche Aussage stimmt?",options:["Er ist kleiner als ein rechter Winkel","Er ist genau ein rechter Winkel","Er ist größer als 90°","Er ist ein gestreckter Winkel"],correct:0
  },
  {
    id:"g1-grundherrschaft-lesson-1",subject:"gsel1",topic:"Grundherrschaft",kind:"lesson",type:"lesson",
    title:"Grundherrschaft – ganz einfach",summary:"Wer besitzt das Land? Was müssen Bauern tun?",
    sections:[
      {heading:"Was ist eine Grundherrschaft?",text:"Im Mittelalter gehörte viel Land einem Grundherrn. Das konnte ein Adeliger, ein Bischof oder ein Kloster sein. Bauern lebten und arbeiteten auf diesem Land. Viele Bauern waren vom Grundherrn abhängig."},
      {heading:"Was bekam der Bauer?",text:"Der Bauer durfte Land nutzen und dort wohnen und arbeiten. Der Grundherr sollte ihn außerdem schützen."},
      {heading:"Was musste der Bauer geben?",text:"Der Bauer musste Abgaben leisten. Das konnten zum Beispiel Getreide, Eier, Hühner, Schweine, Lämmer, Flachs oder Geld sein."},
      {heading:"Was ist Frondienst?",text:"Frondienst bedeutet: Der Bauer musste für den Grundherrn arbeiten. Er half zum Beispiel auf den Feldern, bei der Ernte, bei Tieren oder bei Reparaturen."},
      {heading:"Wer war der Meier?",text:"Der Meier war ein Verwalter. Er achtete darauf, dass die Bauern ihre Arbeiten erledigten und ihre Abgaben abgaben."},
      {heading:"Was bedeutete unfrei?",text:"Unfreie Bauern konnten nicht über alles selbst entscheiden. Sie waren vom Willen des Grundherrn abhängig und mussten sich an seine Abgaben- und Dienstregeln halten."},
      {heading:"Warum wurden Bauern abhängig?",text:"Krieg, schlechte Ernten oder Hunger konnten Bauern in Not bringen. Ein Grundherr konnte helfen und Schutz geben. Dafür verloren Bauern oft einen Teil ihrer Freiheit."}
    ],
    memory:"Grundherr = besitzt Land und bietet Schutz · Bauer = arbeitet und gibt Abgaben · Meier = verwaltet und kontrolliert."
  },
  {
    id:"g1-grundherrschaft-lesson-aufbau",subject:"gsel1",topic:"Grundherrschaft",kind:"lesson",type:"lesson",
    title:"So war eine Grundherrschaft aufgebaut",summary:"Ein einfaches Schaubild mit Herrenhof, Meier und Bauernhöfen.",diagram:"grundherrschaft",
    sections:[
      {heading:"Herrenhof oder Fronhof",text:"Der wichtigste Hof gehörte direkt zum Grundherrn. Dort lebte der Grundherr manchmal selbst. Häufig leitete ein Meier den Hof."},
      {heading:"Bauernhöfe",text:"In der Umgebung lagen die kleineren Höfe der Bauern. Die Bauern bewirtschafteten ihr Land und mussten zusätzlich Abgaben und Frondienste leisten."},
      {heading:"Ganz kurz",text:"Grundherr oben – Meier verwaltet – Bauern arbeiten und leisten Abgaben. Dafür bekommen die Bauern Landnutzung und Schutz."}
    ],
    memory:"Herrenhof/Fronhof → Meier → Bauernhöfe."
  },

  {id:"g1-grundherrschaft-practice-1",subject:"gsel1",topic:"Grundherrschaft",kind:"practice",type:"mcq",title:"Was ist Grundherrschaft?",question:"Welche Erklärung ist richtig?",options:["Land gehört einem Grundherrn. Bauern arbeiten darauf und sind oft von ihm abhängig.","Alle Bauern besitzen ihr Land völlig frei.","Eine Grundherrschaft ist nur eine Burg.","Eine Grundherrschaft ist ein mittelalterlicher Markt."],correct:0},
  {id:"g1-grundherrschaft-practice-2",subject:"gsel1",topic:"Grundherrschaft",kind:"practice",type:"mcq",title:"Wer macht was?",question:"Welche Zuordnung stimmt?",options:["Grundherr besitzt Land · Meier verwaltet · Bauer arbeitet","Bauer besitzt alles · Grundherr arbeitet für ihn · Meier ist Ritter","Meier besitzt das Königreich · Bauer ist Bischof · Grundherr ist Knecht","Alle drei haben genau dieselben Aufgaben"],correct:0},
  {id:"g1-grundherrschaft-practice-3",subject:"gsel1",topic:"Grundherrschaft",kind:"practice",type:"mcq",title:"Abgaben",question:"Was konnten Bauern als Abgabe geben?",options:["Getreide, Eier, Tiere oder Geld","Fernseher und Computer","Nur Waffen","Gar nichts"],correct:0},
  {id:"g1-grundherrschaft-practice-4",subject:"gsel1",topic:"Grundherrschaft",kind:"practice",type:"mcq",title:"Frondienst",question:"Was bedeutet Frondienst?",options:["Der Bauer arbeitet für den Grundherrn.","Der Bauer macht Urlaub.","Der Bauer wird König.","Der Grundherr arbeitet jeden Tag für den Bauern."],correct:0},
  {id:"g1-grundherrschaft-practice-5",subject:"gsel1",topic:"Grundherrschaft",kind:"practice",type:"mcq",title:"Warum abhängig?",question:"Warum konnten Bauern von einem Grundherrn abhängig werden?",options:["Wegen Krieg, schlechter Ernten, Hunger oder weil sie Schutz brauchten.","Weil sie ein Auto kaufen wollten.","Weil es keine Landwirtschaft gab.","Weil jeder Bauer Ritter werden musste."],correct:0},
  {id:"g1-grundherrschaft-practice-6",subject:"gsel1",topic:"Grundherrschaft",kind:"practice",type:"builder",title:"Merksatz bauen",question:"Bringe den Merksatz in die richtige Reihenfolge.",parts:["Der Grundherr besitzt Land.","Die Bauern arbeiten und leisten Abgaben.","Der Meier kontrolliert Arbeit und Abgaben.","Dafür bekommen die Bauern Landnutzung und Schutz."],correctOrder:[0,1,2,3]},

  {
    id:"g1-grundherrschaft-homework-1",subject:"gsel1",topic:"Grundherrschaft",kind:"homework",type:"guided",
    title:"Aufgabe 1 – Grundherrschaft erklären",summary:"Buchseite 15 · Aufgabe 1 mit kleinen Hilfen.",
    question:"Beschreibe, was man unter Grundherrschaft versteht.",
    steps:[
      {prompt:"Wem gehörte viel Land?",options:["Dem Grundherrn","Jedem Bauern allein","Nur den Händlern"],correct:0},
      {prompt:"Wer arbeitete auf dem Land?",options:["Bauern","Nur Ritter","Nur Mönche"],correct:0},
      {prompt:"Wie waren viele Bauern zum Grundherrn?",options:["Abhängig","Seine Lehrer","Seine Könige"],correct:0}
    ],
    finalText:"Grundherrschaft bedeutet: Ein Grundherr besaß Land. Bauern lebten und arbeiteten auf diesem Land. Viele Bauern waren vom Grundherrn abhängig und mussten Abgaben und Dienste leisten."
  },
  {
    id:"g1-grundherrschaft-homework-2",subject:"gsel1",topic:"Grundherrschaft",kind:"homework",type:"guided",
    title:"Aufgabe 2 – Aufbau erklären",summary:"Buchseite 15 · Aufgabe 2 mit Hilfe zum Schaubild.",
    question:"Erkläre, wie eine Grundherrschaft aufgebaut war.",
    steps:[
      {prompt:"Wie hieß der wichtigste Hof?",options:["Herrenhof oder Fronhof","Marktplatz","Ritterhof"],correct:0},
      {prompt:"Wer verwaltete den Hof oft vor Ort?",options:["Der Meier","Der Schmied","Der Bote"],correct:0},
      {prompt:"Was lag um den Herrenhof herum?",options:["Bauernhöfe","Nur Burgen","Nur Klöster"],correct:0}
    ],
    finalText:"Zur Grundherrschaft gehörte ein Herrenhof oder Fronhof. Dort arbeitete oft ein Meier als Verwalter. In der Umgebung lagen die Höfe der Bauern. Die Bauern arbeiteten und leisteten Abgaben und Frondienste."
  },
  {
    id:"g1-grundherrschaft-homework-3",subject:"gsel1",topic:"Grundherrschaft",kind:"homework",type:"guided",
    title:"Aufgabe 3 – Abgaben nennen",summary:"Buchseite 15 · Aufgabe 3 mit Auswahlhilfe.",
    question:"Liste Beispiele für Abgaben auf, die Bauern leisten mussten.",
    steps:[
      {prompt:"Welche Lebensmittel konnten Abgaben sein?",options:["Getreide und Eier","Bonbons und Pizza","Nur Salz"],correct:0},
      {prompt:"Welche Tiere konnten als Abgabe verlangt werden?",options:["Hühner, Schweine oder Lämmer","Nur Pferde","Keine Tiere"],correct:0},
      {prompt:"Konnte auch Geld verlangt werden?",options:["Ja","Nein, niemals","Nur vom König"],correct:0}
    ],
    finalText:"Bauern mussten zum Beispiel Getreide, Eier, Hühner, Schweine oder Lämmer abgeben. Auch Flachs oder Geld konnten als Abgabe verlangt werden."
  },
  {
    id:"g1-grundherrschaft-homework-4",subject:"gsel1",topic:"Grundherrschaft",kind:"homework",type:"choicewriting",
    title:"Aufgabe 4 – Wähle A oder B",summary:"Buchseite 15 · Meier oder Bauerndialog mit Hilfestellung.",
    question:"Wähle die Variante, die du bearbeiten sollst.",
    variants:[
      {
        id:"A",title:"A – Du bist der Meier",
        question:"Stell dir vor, du bist der Meier auf dem Fronhof. Berichte über deine Aufgaben.",
        guide:["Der Meier verwaltet den Hof für den Grundherrn.","Er kontrolliert die Frondienste der Bauern.","Er achtet darauf, dass die Abgaben geleistet werden."],
        starter:"Als Meier auf dem Fronhof muss ich …",
        example:"Als Meier auf dem Fronhof verwalte ich den Hof für den Grundherrn. Ich kontrolliere, ob die Bauern ihre Frondienste erledigen und ihre Abgaben abgeben. Außerdem kümmere ich mich darum, dass die Arbeiten auf dem Hof erledigt werden."
      },
      {
        id:"B",title:"B – Zwei Bauern diskutieren",
        question:"Schreibe einen kurzen Dialog: Soll ein Bauer sich in die Abhängigkeit eines Grundherrn begeben? Was spricht dafür und was dagegen?",
        guide:["Dafür: Schutz, Hilfe in Not, eventuell kein eigener Kriegsdienst.","Dagegen: weniger Freiheit, Abgaben, Frondienste, Abhängigkeit.","Lass beide Bauern mindestens einen Grund nennen."],
        starter:"Bauer 1: Ich würde zu einem Grundherrn gehen, weil …\nBauer 2: Ich würde lieber frei bleiben, weil …",
        example:"Bauer 1: Ich würde zu einem Grundherrn gehen, weil er mich schützen kann.\nBauer 2: Ich würde lieber frei bleiben, weil ich sonst Abgaben und Frondienste leisten muss.\nBauer 1: In einer Notlage kann seine Hilfe aber wichtig sein.\nBauer 2: Dafür müsste ich einen Teil meiner Freiheit aufgeben."
      }
    ]
  },
  {
    id:"g1-grundherrschaft-homework-5",subject:"gsel1",topic:"Grundherrschaft",kind:"homework",type:"writing",
    title:"Aufgabe 5 – Bewerten",summary:"Buchseite 15 · mit drei Hilfen und Beispiel zum Vergleichen.",
    question:"Bewerte, was die Grundherrschaft für abhängige Menschen bedeutete.",
    helps:[
      "Denke zuerst an die Vorteile: Schutz, Landnutzung und Hilfe in Not.",
      "Denke dann an die Nachteile: Abgaben, Frondienste, weniger Freiheit und Abhängigkeit.",
      "Beginne zum Beispiel so: Für abhängige Bauern hatte die Grundherrschaft Vorteile und Nachteile. …"
    ],
    finalText:"Für abhängige Bauern hatte die Grundherrschaft Vorteile und Nachteile. Sie konnten Land nutzen und bekamen Schutz. Dafür mussten sie Abgaben und Frondienste leisten und waren vom Willen des Grundherrn abhängig. Deshalb bedeutete die Grundherrschaft für sie auch einen Verlust an Freiheit."
  },

  {
    id:"g1-staende-lernen-1",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"lesson",type:"lesson",
    title:"Die drei Stände einfach erklärt",summary:"Wer gehörte zu welchem Stand und welche Aufgaben hatte er?",
    sections:[
      {heading:"Was ist ein Stand?",text:"Im Mittelalter war die Gesellschaft in große Gruppen eingeteilt. Diese Gruppen nannte man Stände. Meist entschied die Geburt darüber, zu welchem Stand ein Mensch gehörte. Ein Wechsel in einen anderen Stand war nur selten möglich."},
      {heading:"1. Stand: die Geistlichen",text:"Zum ersten Stand gehörten zum Beispiel Bischöfe, Äbtissinnen, Priester, Mönche und Nonnen. Ihre wichtigste Aufgabe war die Religion: beten, Gottesdienste feiern und sich um das kirchliche Leben kümmern."},
      {heading:"2. Stand: der Adel",text:"Zum zweiten Stand gehörten der König, Herzöge, Grafen und Ritter. Sie herrschten über Land, entschieden über vieles und sollten das Land und die Menschen schützen. Viele Adlige besaßen Land und hatten mehr Rechte als andere Menschen."},
      {heading:"3. Stand: Bauern und arbeitende Menschen",text:"Zum dritten Stand gehörte der größte Teil der Bevölkerung. Viele waren Bauern. Sie arbeiteten auf den Feldern, stellten Lebensmittel her und mussten häufig Abgaben leisten. Sie hatten im Vergleich zum Adel nur wenige Rechte."},
      {heading:"Konnte man den Stand wechseln?",text:"Meist blieb ein Mensch in dem Stand, in den er hineingeboren wurde. Es gab aber Ausnahmen. Zum Beispiel konnte eine Tochter aus einer adligen Familie in ein Kloster gehen und Nonne werden."}
    ],
    memory:"1. Stand = Geistliche · 2. Stand = Adel · 3. Stand = Bauern und andere arbeitende Menschen."
  },
  {
    id:"g1-staende-lernen-verteilung",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"lesson",type:"lesson",
    title:"Unterrichtsbild: Die mittelalterliche Ständegesellschaft",summary:"Das neue Tafelbild mit Gruppen, Aufgaben und Größenverhältnissen.",
    diagram:"estate-pyramid",
    sections:[
      {heading:"Die Ordnung galt als gottgewollt",text:"Das Schaubild zeigt die Gesellschaft als feste, von Gott gewollte Ordnung. Der Stand wurde meist durch die Geburt bestimmt und blieb gewöhnlich bis zum Tod bestehen. Die Ordnung war streng hierarchisch."},
      {heading:"König, Geistliche und Adel",text:"An der Spitze steht der König. Zum ersten Stand gehören Geistliche wie Bischöfe, Äbte, Pfarrer, Mönche und Nonnen. Zum zweiten Stand gehören Adlige wie Herzöge, Grafen und Ritter. Zusammen bilden diese oberen Gruppen im Schaubild nur ungefähr 1 Prozent der Bevölkerung."},
      {heading:"Bauern",text:"Die Bauern bilden mit ungefähr 90 Prozent den mit Abstand größten Teil der Bevölkerung. Viele von ihnen sind unfrei oder von einem Feudalherrn abhängig. Auch Knechte und Mägde gehören zu diesem Bereich."},
      {heading:"Stadtbewohner und Randgruppen",text:"Ungefähr 9 Prozent leben im städtischen Bereich. Genannt werden Kaufleute und Patrizier, Handwerksmeister, Händler, Gesellen und Lohnarbeiter. Außerdem zeigt das Bild Randgruppen und Bettler."},
      {heading:"Die drei Aufgaben",text:"Der erste Stand betet, der zweite Stand schützt und der dritte Stand arbeitet. Diese einfache Einteilung sollte erklären und rechtfertigen, warum die Gruppen unterschiedliche Rechte, Aufgaben und Lebensbedingungen hatten."}
    ],
    memory:"Obere Stände ca. 1 % · Bauern ca. 90 % · Stadtbevölkerung und weitere Gruppen ca. 9 %."
  },
  {
    id:"g1-staende-lernen-m2",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"lesson",type:"lesson",
    title:"M2 verstehen: Was zeigt das Bild?",summary:"Das Bild Schritt für Schritt erklärt.",
    diagram:"three-estates",
    sections:[
      {heading:"Oben: Christus",text:"Ganz oben steht Christus. Damit zeigt der Zeichner: Die Ordnung der Gesellschaft soll von Gott kommen und von ihm gewollt sein."},
      {heading:"Links: die Geistlichen",text:"Die Geistlichen sollen beten. Auf dem Bild stehen sie für den ersten Stand und für die Kirche."},
      {heading:"Rechts: Adel und Ritter",text:"Der Adel soll beschützen. Ritter und Herrscher stehen für den zweiten Stand. Sie sollen für Sicherheit sorgen und das Land verteidigen."},
      {heading:"Unten: die Arbeitenden",text:"Bauern und andere arbeitende Menschen sollen arbeiten. Sie stehen für den dritten Stand und versorgen die Gesellschaft mit Lebensmitteln und Arbeit."},
      {heading:"Was will der Zeichner damit sagen?",text:"Der Zeichner stellt die drei Stände nicht als zufällige Einteilung dar. Er zeigt sie als feste Ordnung: Jeder Stand hat seine Aufgabe, und diese Ordnung soll von Gott bestimmt sein. So wurde erklärt, warum Menschen sehr unterschiedliche Rechte und Aufgaben hatten."}
    ],
    memory:"Die Bildaussage: Jeder Stand hat eine Aufgabe – beten, beschützen oder arbeiten – und diese Ordnung wird als von Gott gewollt dargestellt."
  },
  {
    id:"g1-staende-lernen-kritik",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"lesson",type:"lesson",
    title:"War diese Ordnung wirklich für alle gerecht?",summary:"Warum die Ständeordnung später kritisiert wurde.",
    sections:[
      {heading:"Lange Zeit",text:"Viele Menschen glaubten, die Ständeordnung sei von Gott gewollt. Deshalb wurde sie lange kaum infrage gestellt."},
      {heading:"Später gab es Kritik",text:"Ab dem 13. Jahrhundert wurde häufiger darüber nachgedacht, ob diese Ordnung gerecht war. Manche meinten, Bauern seien besonders wichtig, weil alle Menschen von ihrer Arbeit und ihren Lebensmitteln abhängig waren."},
      {heading:"Gleichheit vor Gott",text:"Auch innerhalb der Kirche gab es Gruppen, die stärker betonten, dass alle Menschen vor Gott gleich sind. Einige Orden lebten bewusst in Armut und Demut."}
    ],
    memory:"Die Ständeordnung wurde lange als gottgewollt angesehen, später aber zunehmend kritisiert."
  },
  {
    id:"g1-staende-lernen-kloster",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"lesson",type:"lesson",
    title:"Klöster im Mittelalter",summary:"Wie Mönche und Nonnen lebten und welche Aufgaben Klöster hatten.",
    sections:[
      {heading:"Leben im Kloster",text:"Mönche und Nonnen lebten gemeinsam in einem abgeschlossenen Kloster. Geleitet wurde es von einem Abt oder einer Äbtissin."},
      {heading:"Wichtige Regeln",text:"Zum Klosterleben gehörten Armut, Gehorsam und der Verzicht auf Ehe und Familie. Beten und Arbeiten gehörten zum Alltag."},
      {heading:"Aufgaben der Klöster",text:"Klöster übernahmen viele Aufgaben, für die heute zum Beispiel Schulen, Universitäten, Krankenhäuser oder soziale Einrichtungen zuständig sind. Sie halfen Armen und Kranken und vermittelten Wissen über Landwirtschaft und Handwerk."}
    ],
    memory:"Klöster waren nicht nur Orte des Gebets, sondern auch wichtige Orte für Bildung, Hilfe, Landwirtschaft und Handwerk."
  },

  {id:"g1-staende-practice-fc1",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"flashcard",
   title:"Flashkarte: Stand",question:"Was bedeutet „Stand“ im Mittelalter?",answer:"Ein Stand war eine gesellschaftliche Gruppe mit bestimmten Aufgaben, Rechten und Ansehen. Meist wurde man in seinen Stand hineingeboren."},
  {id:"g1-staende-practice-fc2",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"flashcard",
   title:"Flashkarte: erster Stand",question:"Wer gehörte zum ersten Stand?",answer:"Die Geistlichen, zum Beispiel Bischöfe, Priester, Mönche und Nonnen."},
  {id:"g1-staende-practice-fc3",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"flashcard",
   title:"Flashkarte: zweiter Stand",question:"Wer gehörte zum zweiten Stand?",answer:"Der Adel, zum Beispiel König, Herzöge, Grafen und Ritter."},
  {id:"g1-staende-practice-fc4",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"flashcard",
   title:"Flashkarte: dritter Stand",question:"Wer gehörte zum dritten Stand?",answer:"Vor allem Bauern und andere arbeitende Menschen. Sie bildeten den größten Teil der Bevölkerung."},

  {id:"g1-staende-practice-mcq1",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"mcq",
   title:"Aufgabe: drei Stände",question:"Welche Reihenfolge stimmt?",options:["Geistliche – Adel – Bauern und Arbeitende","Adel – Bauern – Geistliche","Bauern – Geistliche – Adel","Ritter – Händler – Könige"],correct:0},
  {id:"g1-staende-practice-mcq2",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"mcq",
   title:"Aufgabe: M2",question:"Welche Aussage passt am besten zu M2?",options:["Jeder Stand hat eine bestimmte Aufgabe, und die Ordnung wird als von Gott gewollt dargestellt.","Alle Menschen hatten dieselben Rechte.","Jeder konnte seinen Stand frei wählen.","Nur Bauern gehörten zur Gesellschaft."],correct:0},
  {id:"g1-staende-practice-mcq3",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"mcq",
   title:"Aufgabe: Kloster",question:"Welche Aufgabe hatten Klöster zusätzlich zum Gebet?",options:["Sie halfen bei Bildung, Kranken- und Armenfürsorge.","Sie waren nur Burgen für Ritter.","Sie dienten nur als Märkte.","Sie waren ausschließlich Gefängnisse."],correct:0},
  {id:"g1-staende-practice-verteilung-1",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"mcq",
   title:"Größte Gruppe",question:"Welche Gruppe stellt im neuen Schaubild ungefähr 90 Prozent der Bevölkerung?",options:["Bauern","Geistliche","Adlige","Kaufleute und Patrizier"],correct:0},
  {id:"g1-staende-practice-verteilung-2",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"mcq",
   title:"Gottgewollte Ordnung",question:"Was bedeutet im Schaubild „gottgewollte Ordnung“?",options:["Die Einteilung der Gesellschaft wurde als von Gott bestimmt dargestellt.","Jeder durfte seinen Stand täglich wechseln.","Nur der König durfte beten.","Alle Menschen hatten dieselben Rechte."],correct:0},

  {
    id:"g1-staende-homework-m2",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"homework",type:"guided",
    title:"M2 erklären: Wie wird die Ständeordnung begründet?",summary:"Geführte Hilfe zur Bildauswertung.",
    question:"Erkläre mit dem Bild M2, wie der Zeichner die Aufteilung der Gesellschaft in drei Stände begründet.",
    steps:[
      {prompt:"Wer steht ganz oben im Bild?",options:["Christus","Ein Bauer","Ein Ritter"],correct:0},
      {prompt:"Welche drei Aufgaben werden den Ständen zugeordnet?",options:["beten – beschützen – arbeiten","reisen – handeln – feiern","lernen – bauen – kämpfen"],correct:0},
      {prompt:"Welche Vorstellung steckt dahinter?",options:["Die Ordnung wird als von Gott gewollt dargestellt.","Jeder darf seinen Stand selbst wählen.","Die Stände sollen jedes Jahr wechseln."],correct:0}
    ],
    finalText:"Der Zeichner stellt die Ständeordnung als von Gott gewollt dar. Christus steht über den drei Ständen. Die Geistlichen sollen beten, der Adel soll beschützen und die Bauern beziehungsweise Arbeitenden sollen arbeiten. Dadurch wirkt die Aufteilung der Gesellschaft wie eine feste, von Gott bestimmte Ordnung."
  },
  {
    id:"g1-staende-homework-aufgabe5-s13",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"homework",type:"choicewriting",
    title:"Hausaufgabe – Aufgabe 5, Seite 13",summary:"Buchseite 13 · wähle den Buchweg A oder B",assignedDate:"2026-09-22",
    question:"Aufgabe 5 hat im Buch zwei Varianten. Wähle den Buchweg A oder B, der dir zugeteilt wurde, und verfasse deine Antwort.",
    variants:[
      {
        id:"A",title:"Buchweg A – Lebenswege früher und heute",
        question:"Wie steht es heute mit der Zugehörigkeit durch Geburt? Frage deine Eltern, ob sie anders leben als deine Großeltern.",
        guide:["Frage nach Beruf, Ausbildung, Wohnort oder Alltag deiner Großeltern.","Vergleiche damit das Leben deiner Eltern.","Erkläre, ob die Geburt heute noch genauso stark über den eigenen Lebensweg entscheidet wie im Mittelalter."],
        starter:"Meine Eltern leben anders als meine Großeltern, weil …",
        example:"Meine Eltern leben in einigen Bereichen anders als meine Großeltern. Sie konnten ihren Beruf und ihren Wohnort freier wählen. Heute entscheidet die Geburt nicht mehr wie im Mittelalter über einen festen Stand, trotzdem können Herkunft und Geld weiterhin Einfluss auf die Möglichkeiten eines Menschen haben."
      },
      {
        id:"B",title:"Buchweg B – bewusst einfach leben",
        question:"Auch heute leben Menschen bewusst einfach, zum Beispiel in einem Orden. Recherchiere Beispiele.",
        guide:["Suche ein oder zwei konkrete Gemeinschaften oder Orden aus.","Beschreibe kurz, worauf die Menschen verzichten und warum.","Mögliche Beispiele sind Franziskaner, Klarissen oder andere klösterliche Gemeinschaften."],
        starter:"Ein Beispiel für bewusst einfaches Leben ist …",
        example:"Ein Beispiel sind die Franziskaner. Sie orientieren sich am Vorbild von Franz von Assisi und legen Wert auf ein einfaches Leben, Gemeinschaft und Hilfe für andere. Auch Klarissen leben in einer klösterlichen Gemeinschaft und verzichten auf persönlichen Luxus."
      }
    ]
  },
  {
    id:"g1-staende-roleplay-1",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"practice",type:"roleplay",
    title:"Rollenspiel: Ein Tag im Mittelalter",question:"Wähle eine Rolle und entscheide in zwei Alltagssituationen.",
    roles:[
      {
        id:"bauer",icon:"🌾",name:"Bauer oder Bäuerin",profile:"Du gehörst zum dritten Stand. Du arbeitest auf dem Land, erzeugst Lebensmittel und musst häufig Abgaben oder Dienste leisten.",
        scenes:[
          {title:"Die Ernte",text:"Die Erntezeit beginnt. Der Grundherr fordert außerdem einen Teil deiner Ernte.",options:[
            {text:"Ich arbeite auf dem Feld und leiste die verlangten Abgaben.",feedback:"Das entspricht dem Alltag vieler abhängiger Bauern. Sie arbeiteten hart und mussten Abgaben oder Dienste leisten."},
            {text:"Ich bestimme ab heute selbst über das ganze Land.",feedback:"Das wäre für die meisten Bauern nicht möglich gewesen. Über Land und Rechte bestimmten meist Grundherren und Adlige."}
          ]},
          {title:"Gefahr für das Dorf",text:"Räuber bedrohen die Umgebung. Von welchem Stand wird Schutz erwartet?",options:[
            {text:"Vom Adel und von den Rittern.",feedback:"Genau. Nach der Vorstellung der Ständeordnung sollte der zweite Stand die Menschen und das Land beschützen."},
            {text:"Nur von den Bauernkindern.",feedback:"Nein. Schutz und Verteidigung wurden dem Adel und den Rittern als Aufgabe zugeschrieben."}
          ]}
        ],summary:"Du hast erlebt, wie viel Arbeit der dritte Stand leistete und wie wenig frei viele Bauern über ihr Leben bestimmen konnten."
      },
      {
        id:"ritter",icon:"🛡️",name:"Ritter oder Adlige",profile:"Du gehörst zum zweiten Stand. Du besitzt mehr Rechte und sollst herrschen, Land verwalten und Schutz bieten.",
        scenes:[
          {title:"Unruhe im Gebiet",text:"Ein Dorf bittet um Schutz. Welche Aufgabe passt zu deinem Stand?",options:[
            {text:"Ich organisiere den Schutz des Gebiets.",feedback:"Das passt zur mittelalterlichen Vorstellung: Der Adel sollte beschützen und verteidigen."},
            {text:"Ich ziehe ins Kloster und leite den Gottesdienst.",feedback:"Gebet und kirchliche Aufgaben gehörten vor allem zum ersten Stand, den Geistlichen."}
          ]},
          {title:"Leben mit Vorrechten",text:"Wer hatte in der Ständeordnung meist mehr Land und politische Rechte?",options:[
            {text:"Adlige und hohe Geistliche.",feedback:"Richtig. Die oberen Stände besaßen meist mehr Land, Ansehen und Rechte als Bauern."},
            {text:"Alle Menschen genau gleich.",feedback:"Nein. Rechte und Lebensbedingungen waren je nach Stand sehr ungleich verteilt."}
          ]}
        ],summary:"Du hast erlebt, dass der Adel Schutz bieten sollte, zugleich aber deutlich mehr Rechte und Besitz hatte."
      },
      {
        id:"kloster",icon:"🙏",name:"Mönch oder Nonne",profile:"Du gehörst zum ersten Stand. Dein Alltag besteht aus Gebet, Arbeit und dem Leben in einer klösterlichen Gemeinschaft.",
        scenes:[
          {title:"Ein kranker Reisender",text:"Ein kranker Mensch bittet am Kloster um Hilfe.",options:[
            {text:"Das Kloster versorgt ihn nach seinen Möglichkeiten.",feedback:"Das passt. Klöster übernahmen im Mittelalter unter anderem Kranken- und Armenfürsorge."},
            {text:"Das Kloster ist ausschließlich für Ritterturniere da.",feedback:"Nein. Klöster waren Orte des Gebets, der Arbeit, Bildung und Fürsorge."}
          ]},
          {title:"Der Tagesablauf",text:"Was gehört besonders zum Leben in einem Kloster?",options:[
            {text:"Beten und arbeiten.",feedback:"Richtig. Gebet, Arbeit, Gehorsam und das gemeinschaftliche Leben prägten den Alltag."},
            {text:"Nur Handel und Feste feiern.",feedback:"Nein. Klosterleben war von Regeln, Gebet, Arbeit und Verzicht geprägt."}
          ]}
        ],summary:"Du hast erlebt, dass Klöster religiöse Orte waren, aber auch Bildung, Arbeit und Hilfe für andere ermöglichten."
      },
      {
        id:"handwerk",icon:"🔨",name:"Handwerker oder Handwerkerin",profile:"Du gehörst zum dritten Stand und lebst in einer Stadt. Du lernst und arbeitest in einem Handwerk.",
        scenes:[
          {title:"In der Werkstatt",text:"Was prägt deinen Alltag am stärksten?",options:[
            {text:"Ich stelle Waren her und lerne mein Handwerk.",feedback:"Das passt. Lehrlinge, Gesellen und Meister arbeiteten in städtischen Werkstätten."},
            {text:"Ich entscheide als König über das ganze Reich.",feedback:"Nein. Ein Handwerker gehörte zum arbeitenden dritten Stand, nicht zum Königtum."}
          ]},
          {title:"Stand durch Geburt",text:"Kannst du deinen gesellschaftlichen Stand völlig frei auswählen?",options:[
            {text:"Meist nicht; Herkunft und Geburt bestimmen sehr viel.",feedback:"Richtig. Ein Wechsel war möglich, aber für die meisten Menschen selten und schwierig."},
            {text:"Ja, jeder wechselt seinen Stand jedes Jahr.",feedback:"Nein. Die Ständeordnung war fest und wurde meist durch Geburt bestimmt."}
          ]}
        ],summary:"Du hast erlebt, dass auch Stadtbewohner arbeiteten und zur Gesellschaft gehörten, ihre Möglichkeiten aber von Herkunft und Ordnung begrenzt waren."
      }
    ]
  },

  {id:"g1-staende-quiz-1",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"quiz",type:"mcq",title:"Quizfrage 1",
   question:"Wer gehörte zum ersten Stand?",options:["Geistliche","Bauern","Ritter","Händler"],correct:0},
  {id:"g1-staende-quiz-2",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"quiz",type:"mcq",title:"Quizfrage 2",
   question:"Wer gehörte zum zweiten Stand?",options:["Adlige und Ritter","Mönche und Nonnen","Bauern","Handwerker allein"],correct:0},
  {id:"g1-staende-quiz-3",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"quiz",type:"mcq",title:"Quizfrage 3",
   question:"Welcher Stand umfasste den größten Teil der Bevölkerung?",options:["Der dritte Stand","Der erste Stand","Der zweite Stand","Keiner der Stände"],correct:0},
  {id:"g1-staende-quiz-4",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"quiz",type:"mcq",title:"Quizfrage 4",
   question:"Was zeigt M2 über die Ständeordnung?",options:["Sie wird als von Gott gewollt dargestellt.","Sie soll jeden Monat wechseln.","Alle Menschen sind Ritter.","Nur Geistliche dürfen arbeiten."],correct:0},
  {id:"g1-staende-quiz-5",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"quiz",type:"mcq",title:"Quizfrage 5",
   question:"Was gehörte zu den Aufgaben mittelalterlicher Klöster?",options:["Bildung sowie Armen- und Krankenfürsorge","Nur der Bau von Burgen","Nur Handel mit Schiffen","Nur das Einsammeln von Steuern"],correct:0},
  {id:"g1-staende-quiz-6",subject:"gsel1",topic:"Die drei Stände im Mittelalter",kind:"quiz",type:"mcq",title:"Quizfrage 6",
   question:"Warum wurde die Ständeordnung später kritisiert?",options:["Weil manche die Bedeutung der Bauern und die Gleichheit der Menschen stärker betonten.","Weil es keine Bauern mehr gab.","Weil Ritter keine Rüstungen mehr trugen.","Weil Klöster verboten wurden."],correct:0}
,
  {id:"d-balladen-lesson-1",subject:"deutsch",topic:"Balladen",kind:"lesson",type:"lesson",title:"Balladen erkennen",summary:"Geschichte, Spannung, Gefühle und Gedichtform.",sections:[
    {heading:"Was ist eine Ballade?",text:"Eine Ballade erzählt eine Geschichte in Gedichtform. In den Unterrichtsnotizen werden besonders Geschichte/Handlung, Spannung, Gefühle und die Gedichtform als Merkmale genannt."},
    {heading:"John Maynard",text:"In der Ballade fährt ein Schiff über den Eriesee. Auf dem Schiff bricht Feuer aus. John Maynard bleibt am Steuer, bringt das Schiff zum Ufer und rettet die Fahrgäste. Er selbst stirbt und wird anschließend geehrt."},
    {heading:"Inhaltsangabe",text:"Eine Inhaltsangabe ist kurz und sachlich. Sie wird im Präsens, in eigenen Worten, in der dritten Person und in zeitlicher Reihenfolge geschrieben. Eigene Meinung und künstliche Spannung gehören nicht hinein."}
  ],memory:"Inhaltsangabe = Präsens + sachlich + eigene Worte + richtige Reihenfolge."},
  {id:"d-balladen-practice-1",subject:"deutsch",topic:"Balladen",kind:"practice",type:"mcq",title:"Regel der Inhaltsangabe",question:"Welche Formulierung passt zu einer Inhaltsangabe?",options:["Das Schiff fährt über den Eriesee.","Ich finde John Maynard unglaublich mutig!","Plötzlich passiert etwas unfassbar Schreckliches!","Du musst dir vorstellen, wie schlimm das ist."],correct:0},
  {id:"d-balladen-practice-2",subject:"deutsch",topic:"Balladen",kind:"practice",type:"mcq",title:"Welche Zeitform?",question:"In welcher Zeitform wird die Inhaltsangabe geschrieben?",options:["Präsens","Präteritum","Futur","Perfekt"],correct:0},
  {
    id:"d-balladen-homework-main",subject:"deutsch",topic:"Balladen",kind:"homework",type:"writing",
    title:"John Maynard: Inhaltsangabe Schritt für Schritt",
    summary:"Aus Einleitung und vier kleinen Abschnitten entsteht deine vollständige Inhaltsangabe.",
    question:"Beginne mit dem Einleitungssatz und bearbeite danach die Handlung in vier Abschnitten. Nutze die Satzhilfe nur, wenn du nicht weiterkommst.",
    bullets:["Der Steuermann fährt das Schiff über den Eriesee.","Es bricht ein Feuer auf dem Schiff aus.","Die Menschen auf dem Boot bekommen Angst.","John Maynard hält trotz des Feuers durch.","Der Strand ist die Rettung für das Boot und John Maynard hält darauf zu.","Alle werden gerettet. John Maynard gibt sein Leben für die Fahrgäste.","Die Menschen ehren John Maynard mit Blumen und beerdigen ihn.","Die Menschen trauern um John Maynard und danken ihm."],
    guidedParts:[
      {heading:"1. Einleitungssatz",prompt:"Nenne Titel, Autor, Textsorte und das Thema der Ballade in einem Satz.",bullets:["Titel: John Maynard","Autor: Theodor Fontane","Textsorte: Ballade","Thema: Ein Steuermann rettet die Fahrgäste eines brennenden Schiffes und stirbt dabei."],starter:"Die Ballade „…“ von … handelt von …",example:"Die Ballade „John Maynard“ von Theodor Fontane handelt von einem Steuermann, der die Fahrgäste eines brennenden Schiffes rettet und dabei stirbt."},
      {heading:"2. Fahrt und Feuer",prompt:"Schreibe ein oder zwei Sätze: Wo fährt das Schiff und was geschieht während der Fahrt?",bullets:["Der Steuermann fährt das Schiff über den Eriesee.","Auf dem Schiff bricht ein Feuer aus."],starter:"Das Schiff fährt … Während der Fahrt …",example:"Das Schiff fährt über den Eriesee. Während der Fahrt bricht auf dem Schiff ein Feuer aus."},
      {heading:"3. Angst und Durchhalten",prompt:"Wie reagieren die Menschen? Was tut John Maynard trotzdem?",bullets:["Die Fahrgäste bekommen Angst.","John Maynard bleibt trotz des Feuers am Steuer.","Er hält auf das rettende Ufer zu."],starter:"Die Fahrgäste … Trotzdem bleibt John Maynard …",example:"Die Fahrgäste bekommen Angst. Trotzdem bleibt John Maynard am Steuer und hält auf das rettende Ufer zu."},
      {heading:"4. Rettung und Tod",prompt:"Was geschieht am Ufer? Was passiert mit John Maynard?",bullets:["Alle Fahrgäste werden gerettet.","John Maynard gibt sein Leben für die Menschen."],starter:"Am Ufer werden … John Maynard jedoch …",example:"Am Ufer werden alle Fahrgäste gerettet. John Maynard jedoch stirbt, weil er sein Leben für die Menschen gibt."},
      {heading:"5. Ehrung und Trauer",prompt:"Wie reagieren die Menschen nach seinem Tod?",bullets:["Die Menschen ehren und beerdigen John Maynard.","Sie trauern um ihn und danken ihm."],starter:"Anschließend … Die Menschen …",example:"Anschließend ehren und beerdigen die Menschen John Maynard. Sie trauern um ihn und danken ihm für die Rettung."}
    ],
    finalText:"Die Ballade „John Maynard“ von Theodor Fontane handelt von einem Steuermann, der die Fahrgäste eines brennenden Schiffes rettet und dabei stirbt. Das Schiff fährt über den Eriesee. Während der Fahrt bricht auf dem Schiff ein Feuer aus. Die Fahrgäste bekommen Angst. Trotzdem bleibt John Maynard am Steuer und hält auf das rettende Ufer zu. Am Ufer werden alle Fahrgäste gerettet. John Maynard jedoch stirbt, weil er sein Leben für die Menschen gibt. Anschließend ehren und beerdigen die Menschen John Maynard. Sie trauern um ihn und danken ihm für die Rettung."
  },

  {id:"n-optik-lesson-symbols",subject:"natur",topic:"Licht und Optik",kind:"lesson",type:"lesson",title:"Schattenwurf: G, g, B und b",summary:"Die vier Zeichen sicher unterscheiden.",diagram:"shadow-symbols",sections:[
    {heading:"G – Gegenstandsgröße",text:"G ist die Größe bzw. Höhe des Gegenstands. Sie wird senkrecht am Gegenstand gemessen."},
    {heading:"g – Gegenstandsweite",text:"g ist der Abstand von der Lichtquelle bis zum Gegenstand. Sie wird waagerecht entlang der optischen Achse gemessen."},
    {heading:"B – Bildgröße",text:"B ist die Größe bzw. Höhe des Schattenbildes auf dem Schirm. Sie wird senkrecht am Schirm gemessen."},
    {heading:"b – Bildweite",text:"b ist der Abstand von der Lichtquelle bis zum Schirm bzw. Bild. Sie wird waagerecht entlang der optischen Achse gemessen."}
  ],memory:"Großbuchstaben G und B = Größen/Höhen. Kleinbuchstaben g und b = Weiten/Abstände von der Lichtquelle."},
  {id:"n-optik-practice-symbol-g",subject:"natur",topic:"Licht und Optik",kind:"practice",type:"flashcard",title:"G",question:"Wofür steht G?",answer:"G = Gegenstandsgröße: die Höhe des Gegenstands."},
  {id:"n-optik-practice-symbol-gsmall",subject:"natur",topic:"Licht und Optik",kind:"practice",type:"flashcard",title:"g",question:"Wofür steht g?",answer:"g = Gegenstandsweite: Abstand von der Lichtquelle zum Gegenstand."},
  {id:"n-optik-practice-symbol-B",subject:"natur",topic:"Licht und Optik",kind:"practice",type:"flashcard",title:"B",question:"Wofür steht B?",answer:"B = Bildgröße: Höhe des Schattenbildes auf dem Schirm."},
  {id:"n-optik-practice-symbol-bsmall",subject:"natur",topic:"Licht und Optik",kind:"practice",type:"flashcard",title:"b",question:"Wofür steht b?",answer:"b = Bildweite: Abstand von der Lichtquelle bis zum Schirm/Bild."},
  {id:"n-optik-practice-where",subject:"natur",topic:"Licht und Optik",kind:"practice",type:"mcq",title:"Was wird waagerecht eingetragen?",question:"Welche beiden Größen sind Abstände von der Lichtquelle und werden entlang der Achse eingetragen?",options:["g und b","G und B","G und g","B und b"],correct:0},
  {id:"n-optik-lesson-shadow",subject:"natur",topic:"Licht und Optik",kind:"lesson",type:"lesson",title:"Schattenwurf konstruieren",summary:"Randstrahlen Schritt für Schritt zeichnen.",diagram:"shadow-construction",sections:[
    {heading:"1. Lichtquelle markieren",text:"Die punktförmige Lichtquelle ist der gemeinsame Startpunkt der Randstrahlen."},
    {heading:"2. Randstrahlen zeichnen",text:"Ziehe mit dem Lineal einen Strahl von der Lichtquelle über die obere Kante des Gegenstands bis zum Schirm. Wiederhole das über die untere Kante."},
    {heading:"3. Schatten ablesen",text:"Zwischen den beiden Treffpunkten auf dem Schirm liegt das Schattenbild. Dort wird B gemessen."},
    {heading:"4. Größen eintragen",text:"G am Gegenstand, B am Schirm, g von Lichtquelle bis Gegenstand und b von Lichtquelle bis Schirm."}
  ],memory:"Randstrahlen gehen immer von der Lichtquelle über die Kanten des Gegenstands bis zum Schirm."},
  {id:"n-optik-lesson-reflection",subject:"natur",topic:"Licht und Optik",kind:"lesson",type:"lesson",title:"Spiegelung mit dem Geodreieck",summary:"Lot, Winkel und reflektierten Strahl richtig einzeichnen.",diagram:"reflection",sections:[
    {heading:"1. Auftreffpunkt finden",text:"Markiere den Punkt, an dem der einfallende Lichtstrahl den Spiegel trifft."},
    {heading:"2. Lot zeichnen",text:"Lege das Geodreieck so an, dass du durch den Auftreffpunkt eine Linie im rechten Winkel (90°) zum Spiegel zeichnen kannst. Diese Hilfslinie heißt Lot."},
    {heading:"3. Einfallswinkel messen",text:"Miss den Winkel zwischen einfallendem Strahl und Lot – nicht zwischen Strahl und Spiegel."},
    {heading:"4. Gleichen Winkel abtragen",text:"Trage auf der anderen Seite des Lots genau denselben Winkel ab und zeichne dort den reflektierten Strahl."}
  ],memory:"Reflexionsgesetz: Einfallswinkel = Reflexionswinkel. Beide Winkel werden zum Lot gemessen."},
  {id:"n-optik-practice-reflection",subject:"natur",topic:"Licht und Optik",kind:"practice",type:"mcq",title:"Wo wird der Winkel gemessen?",question:"Zwischen welchen Linien misst man Einfalls- und Reflexionswinkel?",options:["Zwischen Lichtstrahl und Lot","Zwischen Lichtstrahl und Spiegel","Zwischen Spiegel und Tischkante","Zwischen zwei beliebigen Strahlen"],correct:0},
  {id:"n-optik-lesson-corner",subject:"natur",topic:"Licht und Optik",kind:"lesson",type:"lesson",title:"Winkelspiegel",summary:"Zwei Spiegelungen nacheinander verstehen.",sections:[
    {heading:"Zweimal spiegeln",text:"Bei einem rechtwinkligen Winkelspiegel wird der Lichtstrahl zuerst an einem Spiegel und danach am zweiten Spiegel reflektiert. An jedem Spiegel gilt erneut: Einfallswinkel = Reflexionswinkel."},
    {heading:"Beim Zeichnen",text:"Arbeite immer nur an einem Auftreffpunkt: Lot einzeichnen, gleichen Winkel auf die andere Seite übertragen, Strahl bis zum nächsten Spiegel verlängern und dort wiederholen."}
  ],memory:"Beim Winkelspiegel dieselben vier Schritte zweimal nacheinander anwenden."},
  {id:"n-optik-quiz-1",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 1",question:"Welche der folgenden Lichtquellen ist eine beleuchtete Lichtquelle?",options:["Sonne","Glühwürmchen","Mond","Taschenlampe"],correct:2,
   explanations:["Die Sonne erzeugt ihr Licht selbst und ist daher eine selbstleuchtende Lichtquelle.","Das Glühwürmchen erzeugt eigenes Licht und zählt zu den selbstleuchtenden Lichtquellen.","Der Mond leuchtet nicht von selbst, sondern wird von der Sonne beleuchtet.","Eine Taschenlampe erzeugt selbst Licht und ist somit eine selbstleuchtende Lichtquelle."]},
  {id:"n-optik-quiz-2",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 2",question:"Wie breitet sich Licht bei den Versuchen in gleichartiger Luft aus?",options:["In Wellenlinien","Geradlinig","In Bogenform um Hindernisse herum","Von einer Lichtquelle aus nur in eine Richtung"],correct:1,
   explanations:["Laut Arbeitsblatt breitet sich Licht nicht in Wellenlinien aus.","Die Versuche mit Blenden zeigen, dass sich Licht geradlinig ausbreitet.","Licht breitet sich geradlinig aus und macht keine Bögen um Hindernisse.","Eine Lichtquelle kann Licht in verschiedene Richtungen aussenden; die einzelnen Lichtwege verlaufen geradlinig."]},
  {id:"n-optik-quiz-3",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 3",question:"Wie wird ein sehr schmales Lichtbündel bezeichnet?",options:["Lichtstrahl","Optische Achse","Einfallslot","Lichtquelle"],correct:0,
   explanations:["Ein sehr schmales Lichtbündel nennt man Lichtstrahl.","Die optische Achse ist die gestrichelte Hilfslinie bei Schattenkonstruktionen.","Das Einfallslot ist eine Senkrechte auf einer Spiegelfläche.","Eine Lichtquelle sendet Licht aus, ist aber kein Lichtbündel."]},
  {id:"n-optik-quiz-4",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 4",question:"Wie gelangt Licht beim Lesen eines Buches in das Auge?",options:["Das Auge sendet Strahlen aus, die auf das Buch treffen.","Das Buch erzeugt eigenes Licht, das ins Auge fällt.","Licht einer Quelle trifft auf das Buch und fällt von dort ins Auge.","Licht wandert vom Auge zur Lampe und wird auf das Buch geworfen."],correct:2,
   explanations:["Das Auge sendet keine Strahlen aus; das Licht kommt von einer Lichtquelle.","Das Buch leuchtet nicht von selbst, sondern muss beleuchtet werden.","Man kann ein Buch nur lesen, wenn Licht einer Quelle darauf trifft und vom Buch ins Auge gelangt.","Der Lichtweg verläuft von der Lichtquelle über das Objekt zum Auge."]},
  {id:"n-optik-quiz-5",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 5",question:"Wie lautet das Reflexionsgesetz an einem ebenen Spiegel?",options:["Der Einfallswinkel ist doppelt so groß wie der Reflexionswinkel.","Der Einfallswinkel ist genauso groß wie der Reflexionswinkel.","Der Reflexionswinkel ist stets kleiner als der Einfallswinkel.","Der Einfallswinkel ist unabhängig vom Reflexionswinkel."],correct:1,
   explanations:["Einfallswinkel und Reflexionswinkel sind gleich groß.","Das Reflexionsgesetz besagt: Einfallswinkel = Reflexionswinkel.","Der Reflexionswinkel ist nicht kleiner, sondern gleich groß wie der Einfallswinkel.","Beide Winkel sind miteinander gekoppelt und stets gleich groß."]},
  {id:"n-optik-quiz-6",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 6",question:"Was versteht man unter dem Lot (Einfallslot) bei der Reflexion am Spiegel?",options:["Eine Waagerechte parallel zur Spiegelfläche","Den reflektierten Lichtstrahl","Eine Linie, die senkrecht auf der Spiegeloberfläche steht","Den Winkel zwischen Einfall und Reflexion"],correct:2,
   explanations:["Das Lot steht senkrecht auf dem Spiegel, nicht parallel dazu.","Der reflektierte Lichtstrahl ist nicht das Lot.","Das Lot wird im 90-Grad-Winkel senkrecht zur Spiegeloberfläche gezeichnet.","Das Lot ist eine Hilfslinie zur Messung von Einfalls- und Reflexionswinkel."]},
  {id:"n-optik-quiz-7",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 7",question:"Was bewirkt ein rechtwinkliger Winkelspiegel mit einem einfallenden Lichtstrahl?",options:["Er absorbiert das Licht vollständig.","Er wirft das Licht in die Richtung zurück, aus der es kam.","Er lenkt das Licht immer senkrecht nach oben ab.","Er lässt das Licht ohne Richtungsänderung durch."],correct:1,
   explanations:["Der Winkelspiegel reflektiert das Licht und absorbiert es nicht vollständig.","Durch die zweimalige Reflexion am rechtwinkligen Spiegel wird das Licht in die Herkunftsrichtung zurückgeworfen.","Die Richtung hängt vom einfallenden Strahl ab; sie ist nicht immer senkrecht nach oben.","Ein Spiegel reflektiert Licht und lässt es nicht ohne Richtungsänderung hindurch."]},
  {id:"n-optik-quiz-8",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 8",question:"Wofür steht der Kleinbuchstabe g bei der Schattenkonstruktion?",options:["Gegenstandsgröße","Gegenstandsweite","Bildgröße","Bildweite"],correct:1,
   explanations:["Für die Gegenstandsgröße steht der Großbuchstabe G.","Der Kleinbuchstabe g bezeichnet den Abstand zwischen Lichtquelle und Gegenstand.","Für die Bildgröße oder Schattengröße steht der Großbuchstabe B.","Für die Bildweite steht der Kleinbuchstabe b."]},
  {id:"n-optik-quiz-9",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 9",question:"Wie heißt die gestrichelte Mittellinie bei der Schattenkonstruktion?",options:["Einfallslot","Lichtstrahl","Optische Achse","Schattenlinie"],correct:2,
   explanations:["Das Einfallslot wird bei Spiegelreflexionen verwendet.","Lichtstrahlen werden als durchgezogene Linien von der Lichtquelle gezeichnet.","Die gestrichelte Orientierungslinie in der Mitte heißt optische Achse.","Der Begriff Schattenlinie wird nicht für diese Achse verwendet."]},
  {id:"n-optik-quiz-10",subject:"natur",topic:"Licht und Optik",kind:"quiz",type:"mcq",title:"Quizfrage 10",question:"Was passiert mit dem Bild auf dem Schirm, wenn die Öffnung einer Lochblende vergrößert wird?",options:["Das Bild wird schärfer und kleiner.","Die Lichtflecken werden größer und überschneiden sich.","Das Bild verschwindet vollständig.","Die Anordnung der Lichtpunkte kehrt sich um."],correct:1,
   explanations:["Durch eine größere Öffnung wird das Bild unschärfer, nicht schärfer.","Bei einer größeren Öffnung wachsen die Lichtflecken und überschneiden sich; das Bild wird heller, aber unschärfer.","Es fällt weiterhin Licht hindurch; das Bild wird lediglich unschärfer.","Die Reihenfolge der Lichtflecken bleibt auch bei größerer Öffnung unverändert."]},

  {id:"n-arbeit-lesson-1",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"lesson",type:"lesson",title:"Das muss für die Arbeit sitzen",summary:"Schattenwurf, Lochblende und Spiegelung in kleinen Schritten wiederholen.",resourceUrl:"Natur_Optik_Probe-Arbeit_Lerninsel.pdf",resourceLabel:"Vierseitige Probe-Arbeit als PDF",sections:[
    {heading:"1. Schattenwurf",text:"Merke zuerst die vier Zeichen: G = Gegenstandsgröße, g = Gegenstandsweite, B = Bildgröße, b = Bildweite. G und B sind Höhen. g und b sind Abstände von der Lichtquelle."},
    {heading:"2. Schatten konstruieren",text:"Zeichne Randstrahlen von der punktförmigen Lichtquelle über die obere und untere Kante des Gegenstands bis zum Schirm. Die beiden Treffpunkte begrenzen den Schatten."},
    {heading:"3. Lochblende",text:"Von jedem betrachteten Punkt gelangt nur ein schmaler Lichtstrahl durch das Loch. Die Strahlen kreuzen sich an der Öffnung. Deshalb erscheint das Bild auf dem Schirm auf dem Kopf und seitenverkehrt."},
    {heading:"4. Ebene Spiegel",text:"Am Auftreffpunkt zuerst das Lot im rechten Winkel zum Spiegel zeichnen. Einfallswinkel und Reflexionswinkel werden immer zum Lot gemessen und sind gleich groß."},
    {heading:"5. Winkelspiegel",text:"Bei zwei senkrecht zueinander stehenden Spiegeln wird zweimal reflektiert. An jedem Auftreffpunkt gilt wieder: erst Lot, dann gleichen Winkel auf der anderen Seite einzeichnen."}
  ],memory:"Reihenfolge beim Spiegel: Auftreffpunkt → Lot → Winkel zum Lot → gleichen Winkel abtragen → reflektierten Strahl zeichnen."},
  {id:"n-arbeit-practice-1",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"G oder g?",question:"Gesucht ist der Abstand von der Lichtquelle bis zum Gegenstand. Welches Zeichen gehört dazu?",options:["g","G","b","B"],correct:0},
  {id:"n-arbeit-practice-2",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"B oder b?",question:"Gesucht ist die Höhe des Schattenbildes auf dem Schirm. Welches Zeichen gehört dazu?",options:["B","b","G","g"],correct:0},
  {id:"n-arbeit-practice-3",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Randstrahl",question:"Wie wird beim Schattenwurf ein Randstrahl gezeichnet?",options:["Von der Lichtquelle über eine Kante des Gegenstands bis zum Schirm","Vom Gegenstand parallel zum Schirm","Nur vom Gegenstand bis zur Lichtquelle","Waagerecht durch die Bildmitte"],correct:0},
  {id:"n-arbeit-practice-4",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Lochblende",question:"Warum steht das Bild einer Kerzenflamme bei einer Lochblende auf dem Kopf?",options:["Die Lichtstrahlen kreuzen sich an der kleinen Öffnung","Der Schirm dreht das Bild um","Die Flamme spiegelt sich am Loch","Das Licht läuft immer nach unten"],correct:0},
  {id:"n-arbeit-practice-5",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Größere Lochblende",question:"Was passiert laut dem Unterrichtsmaterial, wenn die Öffnung der Lochblende größer wird?",options:["Das Bild wird heller, aber unschärfer","Das Bild wird kleiner und dunkler","Das Bild dreht sich um","Die Bildmitte verschwindet"],correct:0},
  {id:"n-arbeit-practice-6",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Lot richtig zeichnen",question:"Wie liegt das Lot zum Spiegel?",options:["Senkrecht, also im 90°-Winkel","Parallel zum Spiegel","Immer waagerecht","Immer im 45°-Winkel"],correct:0},
  {id:"n-arbeit-practice-7",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Winkel richtig messen",question:"Ein Lichtstrahl trifft einen Spiegel. Zwischen welchen Linien wird der Einfallswinkel gemessen?",options:["Zwischen einfallendem Strahl und Lot","Zwischen einfallendem Strahl und Spiegel","Zwischen Lot und Spiegel","Zwischen Spiegel und Blattrand"],correct:0},
  {id:"n-arbeit-practice-8",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Reflexionsgesetz anwenden",question:"Der Einfallswinkel zum Lot beträgt 32°. Wie groß ist der Reflexionswinkel?",options:["32°","58°","64°","90°"],correct:0},
  {id:"n-arbeit-practice-9",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"flashcard",title:"Zeichen-Blitzcheck",question:"Nenne G, g, B und b in dieser Reihenfolge.",answer:"G = Gegenstandsgröße · g = Gegenstandsweite · B = Bildgröße · b = Bildweite"},
  {id:"n-arbeit-practice-shadow-terms",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Begriffe am Schattenbild",question:"Welche vier Begriffe sollen auf der ersten Zeichnung des Arbeitsblatts zugeordnet werden?",options:["Gegenstand, Beobachtungsschirm, punktförmige Lichtquelle und Schattenbild","Spiegel, Lot, Einfallswinkel und Reflexionswinkel","Linse, Brennpunkt, Prisma und Spektrum","Lampe, Auge, Buch und Mond"],correct:0},
  {id:"n-arbeit-practice-shadow-axis",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Optische Achse",question:"Was ist die optische Achse oA in der Schattenkonstruktion?",options:["Eine gedachte Mittellinie, auf der Lichtquelle, Gegenstand und Schirm mittig und senkrecht angeordnet werden","Der obere Randstrahl","Die Höhe des Schattens","Die Oberfläche des Schirms"],correct:0},
  {id:"n-arbeit-practice-shadow-point",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Punktförmige Lichtquelle",question:"Warum eignet sich für die genaue Konstruktion eine punktförmige Lichtquelle?",options:["Weil genau festgelegt ist, von welchem Punkt die Randstrahlen beginnen und wo der Schatten begrenzt ist","Weil sie keinen Schatten erzeugt","Weil ihre Strahlen gekrümmt verlaufen","Weil der Schirm dadurch überflüssig wird"],correct:0},
  {id:"n-arbeit-practice-shadow-position",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Mittig und senkrecht",question:"Warum stehen Gegenstand und Schirm mittig und senkrecht auf der optischen Achse?",options:["Damit Größe und Lage des Schattenbildes eindeutig bestimmt werden können","Damit das Licht um den Gegenstand herumläuft","Damit G und g gleich groß sind","Damit kein Randstrahl gezeichnet werden muss"],correct:0},
  {id:"n-arbeit-practice-shadow-calc",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Konstruktionsaufgabe mit Zahlen",question:"Auf dem Arbeitsblatt gilt G = 2 cm, g = 6 cm und b = 9 cm. Wie groß wird das Schattenbild B?",options:["3 cm","2 cm","6 cm","9 cm"],correct:0},
  {id:"n-arbeit-practice-shadow-nearer",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"practice",type:"mcq",title:"Gegenstand näher an der Lichtquelle",question:"Was geschieht mit dem Schattenbild, wenn derselbe Gegenstand näher an die punktförmige Lichtquelle rückt und der Schirm stehen bleibt?",options:["Das Schattenbild wird größer","Das Schattenbild wird kleiner","Das Schattenbild bleibt immer gleich groß","Es entsteht grundsätzlich kein Schatten mehr"],correct:0},
  {id:"n-arbeit-quiz-1",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"quiz",type:"mcq",title:"Probe 1",question:"Welche beiden Größen sind Höhen?",options:["G und B","g und b","G und g","B und b"],correct:0},
  {id:"n-arbeit-quiz-2",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"quiz",type:"mcq",title:"Probe 2",question:"Welche beiden Größen werden von der Lichtquelle aus als Abstand gemessen?",options:["g und b","G und B","G und b","g und B"],correct:0},
  {id:"n-arbeit-quiz-3",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"quiz",type:"mcq",title:"Probe 3",question:"Was zeichnest du beim ebenen Spiegel als Erstes am Auftreffpunkt?",options:["Das Lot","Den Reflexionswinkel","Den Schirm","Die Bildweite"],correct:0},
  {id:"n-arbeit-quiz-4",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"quiz",type:"mcq",title:"Probe 4",question:"Ein Einfallswinkel beträgt 47°. Welcher Reflexionswinkel gehört dazu?",options:["47°","43°","94°","90°"],correct:0},
  {id:"n-arbeit-quiz-5",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"quiz",type:"mcq",title:"Probe 5",question:"Was bleibt bei einer größeren Lochblendenöffnung nach dem Arbeitsblatt grundsätzlich erhalten?",options:["Die Bildanordnung bzw. Bildmitte","Die gleiche Schärfe","Die gleiche Helligkeit","Die gleiche Lochgröße"],correct:0},
  {id:"n-arbeit-quiz-6",subject:"natur",topic:"Vorbereitung auf die Arbeit",kind:"quiz",type:"mcq",title:"Probe 6",question:"Was machst du am zweiten Spiegel eines Winkelspiegels?",options:["Das Reflexionsverfahren mit neuem Lot wiederholen","Den Strahl gerade durch den Spiegel zeichnen","Nur den ersten Winkel kopieren, ohne Lot","Den Strahl stoppen"],correct:0}

,
  {id:"n-light-basics-lesson-1",subject:"natur",topic:"Licht und Sehen",kind:"lesson",type:"lesson",title:"Lichtquellen und Sehen",summary:"Die Grundlagen aus den Arbeitsblättern.",sections:[
    {heading:"Warum brauchen wir Licht?",text:"Ohne Licht können wir nicht sehen. Unsere wichtigste natürliche Lichtquelle ist die Sonne."},
    {heading:"Natürliche und künstliche Lichtquellen",text:"Auf dem Arbeitsblatt stehen als Beispiele Sonne, Mond, Glühwürmchen, Taschenlampe und Fahrradlicht. Sonne und Glühwürmchen sind natürliche Lichtquellen; Taschenlampe und Fahrradlicht sind künstlich."},
    {heading:"Selbstleuchtend oder beleuchtet?",text:"Nicht alles, was hell erscheint, leuchtet selbst. Der Mond wird von der Sonne beleuchtet. Sonne, Taschenlampe, Fahrradlicht und Glühwürmchen senden selbst Licht aus."},
    {heading:"Wie sehen wir ein Buch?",text:"Licht von einer Lichtquelle fällt auf das Buch. Vom Buch gelangt Licht weiter in unser Auge. Erst dann können wir das Buch sehen."}
  ],memory:"Sehen: Lichtquelle → Gegenstand → Auge. Der Mond wird beleuchtet und leuchtet nicht selbst."},
  {id:"n-light-basics-practice-1",subject:"natur",topic:"Licht und Sehen",kind:"practice",type:"mcq",title:"Der Mond",question:"Welche Aussage passt zum Arbeitsblatt?",options:["Der Mond wird von der Sonne beleuchtet.","Der Mond erzeugt sein Licht selbst.","Der Mond ist eine künstliche Lichtquelle.","Der Mond reflektiert nur bei Vollmond Licht."],correct:0},
  {id:"n-light-basics-practice-2",subject:"natur",topic:"Licht und Sehen",kind:"practice",type:"mcq",title:"So können wir lesen",question:"Welcher Lichtweg ist richtig, wenn du ein beleuchtetes Buch liest?",options:["Lichtquelle → Buch → Auge","Auge → Buch → Lichtquelle","Buch → Lichtquelle → Auge","Auge → Lichtquelle → Buch"],correct:0},
  {id:"n-light-spread-lesson",subject:"natur",topic:"Ausbreitung des Lichts",kind:"lesson",type:"lesson",title:"Licht breitet sich geradlinig aus",summary:"Lichtstrahl, Lichtbündel und Blenden verstehen.",sections:[
    {heading:"Geradlinig",text:"Die Aufgaben mit den Blenden zeigen: Licht breitet sich in gleichartiger Luft geradlinig aus. Damit Licht durch mehrere Öffnungen gelangt, müssen sie auf dem geraden Lichtweg liegen. Beim Übergang von Luft zu Wasser kann Licht seine Richtung ändern. Das nennt man Brechung."},
    {heading:"Lichtstrahl",text:"Einen sehr schmal gedachten Lichtweg nennt man Lichtstrahl."},
    {heading:"Lichtbündel",text:"Viele Lichtstrahlen zusammen bilden ein Lichtbündel."}
  ],memory:"In einem gleichartigen Stoff (zum Beispiel Luft) breitet sich Licht geradlinig aus. Viele Lichtstrahlen zusammen = Lichtbündel."},
  {id:"n-light-spread-practice",subject:"natur",topic:"Ausbreitung des Lichts",kind:"practice",type:"mcq",title:"Blenden",question:"Warum kann Licht durch mehrere Blenden bis zum Auge gelangen?",options:["Weil die passenden Öffnungen auf einem geraden Lichtweg liegen.","Weil Licht um jede Ecke läuft.","Weil jede Blende neues Licht erzeugt.","Weil das Auge Licht aussendet."],correct:0},

  {id:"e-vocab-lesson-1",subject:"englisch",topic:"Vokabeln & Sätze",kind:"lesson",type:"lesson",title:"Sich vorstellen",summary:"Fragen und Antworten aus dem Englischheft.",sections:[
    {heading:"Name",text:"What's your name? – My name is Omar. / I'm Omar."},
    {heading:"Wohnort",text:"Where do you live? – I live in Manchester. That's in England."},
    {heading:"Sport",text:"What sports do you like? – I like running and football."},
    {heading:"Weitere Wörter",text:"I was = ich war · nice to meet you = schön, dich kennenzulernen · to buy = kaufen"}
  ],memory:"What's your name? · Where do you live? · What sports do you like?"},
  {id:"e-vocab-city",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"city",question:"city",answer:"die Stadt / die Großstadt"},
  {id:"e-vocab-town",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"town",question:"town",answer:"die Stadt"},
  {id:"e-vocab-street",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"street",question:"street",answer:"die Straße"},
  {id:"e-vocab-walk",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"walk",question:"walk",answer:"(zu Fuß) gehen / wandern"},
  {id:"e-vocab-bus",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"bus",question:"bus",answer:"der Bus"},
  {id:"e-vocab-underground",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"underground",question:"underground",answer:"die U-Bahn"},
  {id:"e-vocab-train",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"train",question:"train",answer:"der Zug"},
  {id:"e-vocab-car",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"car",question:"car",answer:"das Auto"},
  {id:"e-vocab-ticket",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"flashcard",title:"ticket",question:"ticket",answer:"die Eintrittskarte / die Fahrkarte"},
  {id:"e-sentence-name",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"mcq",title:"What's your name?",question:"Welche Antwort passt zu „What's your name?“",options:["My name is Omar.","I live in Manchester.","I like football.","That's in England."],correct:0},
  {id:"e-sentence-live",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"mcq",title:"Where do you live?",question:"Welche Antwort passt zu „Where do you live?“",options:["I live in Manchester.","My name is Omar.","I was.","Nice to meet you."],correct:0},
  {id:"e-sentence-sports",subject:"englisch",topic:"Vokabeln & Sätze",kind:"practice",type:"mcq",title:"Sports",question:"Welche Antwort passt zu „What sports do you like?“",options:["I like running and football.","I live in Manchester.","My name is Omar.","To buy."],correct:0}

,
  /* Natur · neue Lerninhalte zu den Arbeitsblättern vom 06.10.2026 */
  {id:"n-material-lesson-basics",subject:"natur",topic:"Licht auf Materialien",kind:"lesson",type:"lesson",title:"Was kann mit Licht passieren?",summary:"Vier Wörter reichen zuerst: durchlassen, aufnehmen, zurückwerfen, streuen.",sections:[
    {heading:"Durchlassen",text:"Licht geht durch das Material hindurch. Beispiel: klares Glas."},
    {heading:"Aufnehmen = absorbieren",text:"Das Material nimmt Licht auf. Schwarze Dinge nehmen besonders viel Licht auf."},
    {heading:"Zurückwerfen = reflektieren",text:"Licht kommt vom Material zurück. Ein Spiegel wirft Licht sehr geordnet zurück."},
    {heading:"Streuen",text:"Licht wird in viele Richtungen zurückgeworfen. Das passiert zum Beispiel bei weißer Pappe."}
  ],memory:"Merke: Glas lässt Licht durch · Schwarz nimmt viel Licht auf · Weiß streut Licht · Spiegel reflektiert."},
  {id:"n-material-lesson-examples",subject:"natur",topic:"Licht auf Materialien",kind:"lesson",type:"lesson",title:"Die Materialien ganz einfach",summary:"Was passiert bei Glas, Pappe, Spiegel und Milchglas?",sections:[
    {heading:"Klares Glas",text:"Fast alles Licht geht hindurch. Deshalb ist klares Glas lichtdurchlässig."},
    {heading:"Schwarze Pappe",text:"Sie nimmt sehr viel Licht auf. Das nennt man absorbieren."},
    {heading:"Weiße Pappe",text:"Sie wirft Licht in viele Richtungen zurück. Das nennt man streuen."},
    {heading:"Spiegel",text:"Er wirft Licht gezielt zurück. Einfallswinkel und Reflexionswinkel sind gleich groß."},
    {heading:"Milchglas",text:"Ein Teil des Lichts geht hindurch, aber es wird gestreut. Deshalb kann man nicht klar hindurchsehen."}
  ],memory:"Klares Glas = durchlässig · Milchglas = nur teilweise klar · schwarze Pappe = absorbiert · weiße Pappe = streut · Spiegel = reflektiert."},

  {id:"n-lens-lesson-basics",subject:"natur",topic:"Sammellinsen",kind:"lesson",type:"lesson",title:"Sammellinse – ganz einfach",summary:"Die fünf Zeichen G, g, B, b und f.",diagram:"lens-focal",sections:[
    {heading:"Sammellinse",text:"Eine Sammellinse bündelt Licht. Kameras benutzen solche Linsen, damit ein scharfes Bild entsteht."},
    {heading:"G = Gegenstandsgröße",text:"G ist die Höhe des Gegenstands. Auf dem Blatt ist das der Pfeil links."},
    {heading:"g = Gegenstandsweite",text:"g ist der Abstand vom Gegenstand bis zur Mitte der Linse."},
    {heading:"B = Bildgröße",text:"B ist die Höhe des Bildes. Das Bild liegt rechts von der Linse und steht bei diesen Aufgaben auf dem Kopf."},
    {heading:"b = Bildweite",text:"b ist der Abstand von der Mitte der Linse bis zum Bild."},
    {heading:"f = Brennweite",text:"f ist der Abstand von der Mitte der Linse bis zum Brennpunkt F. Links und rechts ist f gleich groß."}
  ],memory:"G und B = Höhen · g, b und f = Abstände."},
  {id:"n-lens-lesson-layout",subject:"natur",topic:"Sammellinsen",kind:"lesson",type:"lesson",title:"So liest du die Zeichnung",summary:"Links Gegenstand, in der Mitte Linse, rechts Bild.",sections:[
    {heading:"Licht läuft von links nach rechts",text:"Die Pfeile auf den Lichtstrahlen zeigen vom Gegenstand zur Linse und danach zum Bild."},
    {heading:"Optische Achse",text:"Die gestrichelte waagerechte Linie durch die Mitte der Linse heißt optische Achse."},
    {heading:"Brennpunkte F",text:"Auf jeder Seite der Linse liegt ein F. Beide Brennpunkte sind gleich weit von der Linse entfernt."},
    {heading:"Bild",text:"Wo sich die gezeichneten Strahlen rechts von der Linse treffen, liegt die Spitze des Bildpfeils."}
  ],memory:"Links: Gegenstand → Mitte: Linse → rechts: Bild."},
  {id:"n-lens-lesson-rays",subject:"natur",topic:"Sammellinsen",kind:"lesson",type:"lesson",title:"Die drei wichtigen Strahlen",summary:"Drei Regeln – mehr musst du für die Zeichnung zuerst nicht können.",sections:[
    {heading:"1. Parallelstrahl",text:"Vor der Linse: parallel zur Mittellinie. Nach der Linse: durch den rechten Brennpunkt F."},
    {heading:"2. Mittelpunktstrahl",text:"Durch die Mitte der Linse. Er geht einfach gerade weiter."},
    {heading:"3. Brennpunktstrahl",text:"Vor der Linse: durch den linken Brennpunkt F. Nach der Linse: parallel zur Mittellinie."},
    {heading:"Bildspitze finden",text:"Treffen sich die Strahlen rechts, ist dort die Spitze des Bildes. Dann zeichnest du den Bildpfeil bis zur Mittellinie."}
  ],memory:"Parallel → durch F · Mitte → gerade · durch F → parallel."},
  {id:"n-lens-lesson-size",subject:"natur",topic:"Sammellinsen",kind:"lesson",type:"lesson",title:"Vergrößerung oder Verkleinerung?",summary:"Vergleiche einfach B mit G.",sections:[
    {heading:"B kleiner als G",text:"Das Bild ist kleiner als der Gegenstand. Das heißt Verkleinerung."},
    {heading:"B größer als G",text:"Das Bild ist größer als der Gegenstand. Das heißt Vergrößerung."},
    {heading:"Bei den neuen Blättern",text:"Aufgabe A: B ist kleiner als G → Verkleinerung. Aufgabe B: B ist größer als G → Vergrößerung."}
  ],memory:"B < G → Verkleinerung · B > G → Vergrößerung."},

  /* Natur · neue Übungen aus den Arbeitsblättern vom 06.10.2026 */
  {id:"n-material-glass-cloze",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"cloze",title:"Klares Glas – lichtdurchlässig",question:"Ergänze den Text.",template:"Durch {0} geht Licht hindurch. Klares Glas ist {1}. Wir sehen es nur schlecht, wenn {2} Licht zu unserem Auge zurückkommt.",gaps:[
    {options:["klares Glas","schwarze Pappe","einen Spiegel","weiße Pappe"],correct:0},
    {options:["lichtdurchlässig","undurchsichtig","selbstleuchtend","schwarz"],correct:0},
    {options:["nur wenig","sehr viel eigenes","nur rotes","gar kein"],correct:0}
  ]},
  {id:"n-material-black-cloze",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"cloze",title:"Schwarze Pappe – absorbieren",question:"Ergänze den Text.",template:"Schwarze Körper {0} viel Licht. Absorbieren heißt: Licht wird {1}. Deshalb kommt nur {2} Licht zu unserem Auge zurück.",gaps:[
    {options:["absorbieren","erzeugen","durchlassen","bündeln"],correct:0},
    {options:["aufgenommen / verschluckt","verstärkt","in eine Linse verwandelt","immer vollständig durchgelassen"],correct:0},
    {options:["wenig","sehr viel","blaues","neues"],correct:0}
  ]},
  {id:"n-material-white-scatter",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"mcq",title:"Weiße Pappe – streuen",question:"Was macht weiße Pappe mit Licht?",options:["Sie streut Licht in viele Richtungen.","Sie lässt alles Licht durch.","Sie nimmt alles Licht auf.","Sie erzeugt neues Licht."],correct:0},
  {id:"n-material-see-white",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"mcq",title:"Warum sehen wir matte Körper?",question:"Warum können wir weiße Pappe sehen?",options:["Weil gestreutes Licht in unser Auge fällt.","Weil unser Auge Licht aussendet.","Weil Pappe selbst leuchtet.","Weil alles Licht durch die Pappe geht."],correct:0},
  {id:"n-material-mirror-law",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"mcq",title:"Spiegel – gerichtete Reflexion",question:"Was macht ein Spiegel mit Licht?",options:["Er wirft Licht zurück. Einfallswinkel und Reflexionswinkel sind gleich groß.","Er nimmt alles Licht auf.","Er lässt alles Licht durch.","Er erzeugt neues Licht."],correct:0},
  {id:"n-material-mirror-see",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"flashcard",title:"Kann man einen Spiegel selbst sehen?",question:"Auf dem Blatt steht: „Können wir diesen Körper eigentlich sehen?“ Was ist die genaue Antwort?",answer:"Wir sehen vor allem das Spiegelbild. Den Spiegel selbst erkennen wir auch an Kanten, Rahmen, Staub oder kleinen Lichtreflexen."},
  {id:"n-material-milkglass-cloze",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"cloze",title:"Milchglas – teillichtdurchlässig",question:"Ergänze den Text.",template:"Milchglas ist {0}. Ein Teil des Lichts wird {1} und gestreut. Deshalb können wir das Milchglas {2}, aber nicht klar hindurchsehen.",gaps:[
    {options:["teillichtdurchlässig","vollständig undurchlässig","selbstleuchtend","ein perfekter Spiegel"],correct:0},
    {options:["durchgelassen","vollständig verschluckt","erzeugt","nur gebündelt"],correct:0},
    {options:["sehen","niemals sehen","nur im Dunkeln sehen","nur von hinten sehen"],correct:0}
  ]},
  {id:"n-material-absorb-def",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"mcq",title:"Fachbegriff: absorbieren",question:"Was bedeutet absorbieren?",options:["Licht aufnehmen.","Licht in viele Richtungen streuen.","Licht durchlassen.","Neues Licht erzeugen."],correct:0},
  {id:"n-material-scatter-def",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"mcq",title:"Fachbegriff: streuen",question:"Was bedeutet streuen?",options:["Licht in viele Richtungen zurückwerfen.","Licht vollständig aufnehmen.","Licht nur gerade durchlassen.","Licht ausschalten."],correct:0},
  {id:"n-material-window",subject:"natur",topic:"Licht auf Materialien",kind:"practice",type:"mcq",title:"Warum sehen wir Fensterscheiben?",question:"Warum sehen wir eine Fensterscheibe, obwohl Licht hindurchgeht?",options:["Ein wenig Licht wird zurückgeworfen. Auch Staub und Kratzer machen die Scheibe sichtbar.","Das Glas leuchtet selbst.","Kein Licht geht durch Glas.","Das Auge schickt Licht auf die Scheibe."],correct:0},

  {id:"n-lens-symbols",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"flashcard",title:"Sammellinse: G, g, B, b und f",question:"Wofür stehen G, g, B, b und f?",answer:"G = Höhe des Gegenstands · g = Gegenstand bis Linse · B = Höhe des Bildes · b = Linse bis Bild · f = Linse bis Brennpunkt F."},
  {id:"n-lens-symbols-cloze",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"cloze",title:"Linsen-Größen zuordnen",question:"Setze die richtigen Fachbegriffe ein.",template:"G ist die {0}. g ist der Abstand {1}. B ist die {2}. b ist der Abstand {3}. f ist die {4}.",gaps:[
    {options:["Gegenstandsgröße","Bildweite","Brennweite","Bildgröße"],correct:0},
    {options:["Gegenstand → Linse","Lichtquelle → Gegenstand","Bild → Brennpunkt","Spiegel → Lot"],correct:0},
    {options:["Bildgröße","Gegenstandsweite","Brennweite","Lichtstärke"],correct:0},
    {options:["Linse → Bild","Lichtquelle → Schirm","Gegenstand → Lichtquelle","F → Gegenstand"],correct:0},
    {options:["Brennweite Linse → F","Gegenstandsgröße","Bildgröße","Spiegellänge"],correct:0}
  ]},
  {id:"n-lens-missing-f",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Fehlender Brennpunkt F",question:"Wo liegt der zweite Brennpunkt F?",options:["Auf der anderen Seite der Linse im gleichen Abstand.","Direkt auf der Linse.","Immer beim Gegenstand.","Doppelt so weit weg."],correct:0,diagram:"lens-focal"},
  {id:"n-lens-parallel-ray",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Parallelstrahl",question:"Ein Strahl läuft parallel zur Mittellinie. Wie geht er hinter der Linse weiter?",options:["Durch den Brennpunkt F.","Weiter parallel.","Zurück zum Gegenstand.","Er endet in der Linse."],correct:0},
  {id:"n-lens-focal-ray",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Brennpunktstrahl",question:"Ein Strahl läuft vor der Linse durch F. Wie geht er hinter der Linse weiter?",options:["Parallel zur Mittellinie.","Durch den anderen Brennpunkt.","Senkrecht nach unten.","Zurück zum Gegenstand."],correct:0},
  {id:"n-lens-center-ray",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Mittelpunktstrahl",question:"Wie läuft der Mittelpunktstrahl?",options:["Gerade durch die Mitte der Linse.","Er knickt um 90° ab.","Er läuft danach immer parallel.","Er wird zurückgeworfen."],correct:0},
  {id:"n-lens-ray-arrows",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Pfeile für die Lichtausbreitung",question:"In welche Richtung zeigen die Pfeile auf den Konstruktionsstrahlen bei der Aufgabe?",options:["Vom Gegenstand zur Linse und danach weiter zum Bild.","Immer vom Bild zurück zum Gegenstand.","Nur senkrecht nach oben.","Die Richtung ist beliebig."],correct:0},
  {id:"n-lens-image-a",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Arbeitsblatt – Aufgabe A",question:"Bei A ist G = 4,7 cm und B = 2,8 cm. Ist das eine Vergrößerung oder Verkleinerung?",options:["Verkleinerung","Vergrößerung","Beides","Kann man nicht erkennen"],correct:0,diagram:"lens-a"},
  {id:"n-lens-image-b",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Arbeitsblatt – Aufgabe B",question:"Bei B ist G = 4,7 cm und B = 5,7 cm. Ist das eine Vergrößerung oder Verkleinerung?",options:["Vergrößerung","Verkleinerung","Beides","Kann man nicht erkennen"],correct:0,diagram:"lens-b"},
  {id:"n-lens-values-first",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Messwerte – erstes Blatt",question:"Welche Werte gehören zum ersten fertigen Beispiel?",options:["G 4,7 cm · g 5,7 cm · B 4,1 cm · b 5,0 cm · f 2,7 cm","G 4,7 cm · g 7,2 cm · B 2,8 cm · b 4,2 cm · f 2,7 cm","G 4,7 cm · g 4,8 cm · B 5,7 cm · b 5,8 cm · f 2,7 cm","G 2,7 cm · g 4,7 cm · B 5,7 cm · b 4,8 cm · f 5,8 cm"],correct:0},
  {id:"n-lens-values-a",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Messwerte – Aufgabe A",question:"Welche Werte wurden bei Aufgabe A gemessen?",options:["G 4,7 cm · g 7,2 cm · B 2,8 cm · b 4,2 cm · f 2,7 cm","G 4,7 cm · g 5,7 cm · B 4,1 cm · b 5,0 cm · f 2,7 cm","G 4,7 cm · g 4,8 cm · B 5,7 cm · b 5,8 cm · f 2,7 cm","G 7,2 cm · g 4,7 cm · B 4,2 cm · b 2,8 cm · f 2,7 cm"],correct:0},
  {id:"n-lens-values-b",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Messwerte – Aufgabe B",question:"Welche Werte wurden bei Aufgabe B gemessen?",options:["G 4,7 cm · g 4,8 cm · B 5,7 cm · b 5,8 cm · f 2,7 cm","G 4,7 cm · g 7,2 cm · B 2,8 cm · b 4,2 cm · f 2,7 cm","G 4,7 cm · g 5,7 cm · B 4,1 cm · b 5,0 cm · f 2,7 cm","G 5,8 cm · g 5,7 cm · B 4,8 cm · b 4,7 cm · f 2,7 cm"],correct:0},
  {id:"n-lens-compare-first",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Kleiner oder größer?",question:"Im ersten Beispiel ist G = 4,7 cm und B = 4,1 cm. Was ist richtig?",options:["B ist kleiner als G → Verkleinerung.","B ist größer als G → Vergrößerung.","B und G sind gleich groß.","Man vergleicht dafür g und b."],correct:0},
  {id:"n-lens-f-both-sides",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"mcq",title:"Brennweite f",question:"Die Brennweite f beträgt auf der linken Seite 2,7 cm. Wie groß ist sie rechts?",options:["2,7 cm","5,4 cm","1,35 cm","Das kann man nicht wissen."],correct:0},
  {id:"n-lens-construction-order",subject:"natur",topic:"Sammellinsen",kind:"practice",type:"builder",title:"Sammellinse konstruieren",question:"Bringe die Schritte in die richtige Reihenfolge.",parts:["Von der Pfeilspitze einen Parallelstrahl bis zur Linse zeichnen.","Hinter der Linse durch den rechten Brennpunkt F weiterzeichnen.","Einen zweiten Strahl gerade durch die Linsenmitte zeichnen.","Wo sich die Strahlen rechts treffen, liegt die Bildspitze.","Dort den Bildpfeil bis zur Mittellinie zeichnen."],correctOrder:[0,1,2,3,4]}
];


// GSEL 2 – gezielte Vorbereitung auf die Klassenarbeit: Tafelübersicht,
// komplettes Glossar, leichte Übungen und Arbeitsprobe. Als lokale
// Ergänzung sichtbar, auch wenn eine bestehende Klasse noch nicht neu
// in Supabase angelegt wurde.
const GSEL2_EXAM_ROWS = [{"name":"Klaus Störtebeker und die Vitalienbrüder","time":"um 1400 · Ende 14./Anfang 15. Jahrhundert","special":"Zunächst Kaperfahrer, später Überfälle auf Handelsschiffe. „Likedeeler“ heißt Gleichteiler; ob die Beute tatsächlich gleich geteilt wurde, ist nicht sicher.","place":"Nordsee und Ostsee; auch Ostfriesland","enemy":"Vor allem die Hanse und ihre Kaufleute","terms":["Hanse","Hansestadt","Vitalienbrüder","Likedeeler","Seeräuberbrief"]},{"name":"Piraten in der Karibik · Beispiel: Blackbeard","time":"17. und frühes 18. Jahrhundert · Blackbeard ca. 1716–1718","special":"Piraten erbeuteten Schiffe und Waren. Freibeuter hatten eine staatliche Erlaubnis. Ab 1717/18 wurden viele Piraten begnadigt; manche wurden anschließend Piratenjäger. Blackbeard starb 1718. Port Royal und Tortuga waren wichtige Piratenorte.","place":"Karibik: Jamaika, Port Royal, Tortuga; auch Atlantikküste Nordamerikas","enemy":"Handelsschiffe verschiedener Länder; Marine und Piratenjäger","terms":["Bukanier","Freibeuter","Freibeuterbrief","Jamaika","Port Royal","Tortuga","Jolly Roger","Piratenflagge"]},{"name":"Anne Bonny und Mary Read","time":"um 1720 · 18. Jahrhundert","special":"Anne kam mit ihrem Mann James Bonny nach Nassau. Sie verliebte sich in Calico Jack Rackham und ging mit ihm auf ein Piratenschiff. Mary gehörte ebenfalls zu Rackhams Besatzung; laut früher Erzählung wuchs sie als Junge auf und wurde später Soldatin. Ob sie lange unerkannt als Frau lebte, ist unklar. Beide wurden 1720 auf Jamaika verurteilt. Weil beide schwanger waren, wurde die Strafe aufgeschoben. Mary starb 1721 im Gefängnis; Annes späteres Schicksal ist unklar.","place":"Nassau (Bahamas); Karibik; Jamaika (Prozess)","enemy":"Britische Behörden und Piratenjäger","terms":["Pirat","Kapern","Entern","Prise"]},{"name":"Sandokan · historische Überlieferung","time":"19. Jahrhundert · möglicher Bezug zu 1845 nicht sicher","special":"Manche Überlieferungen berichten von einem Sandokan auf Borneo. 1845 besiegte die britische Marine bei Marudu die Truppen Syarif Osmans. Ob ein historischer Sandokan beteiligt war, ist unklar. Roman und Film dürfen nicht mit gesicherter Geschichte verwechselt werden.","place":"Nordborneo, heute Sabah (Malaysia); Marudu","enemy":"1845: britische Marine gegen Syarif Osman; Gegner eines historischen Sandokan unklar","terms":["Sandakan"]},{"name":"Piraterie vor Somalia · heute","time":"seit den 1990er-Jahren; besonders ab 2005; Höhepunkt um 2011","special":"Piraten entführen Schiffe und verlangen häufig Lösegeld. Sie nutzen schnelle Skiffs, teilweise Dhaus als Mutterschiffe. Seit 2008 schützt die EU-Mission ATALANTA die Schifffahrt. Piraterie ist nicht vollständig verschwunden.","place":"Somalia (Ostafrika), Golf von Aden, Indischer Ozean","enemy":"Internationale Marine und Sicherheitskräfte","terms":["Somalia","Dhau","Skiffs","ATALANTA"]}];
const GSEL2_EXAM_TERMS = [{"group":"Störtebeker und die Hanse · um 1400","terms":[["Hanse","Zusammenschluss von Kaufleuten und Städten für den Handel."],["Hansestadt","Stadt, die zur Hanse gehörte."],["Vitalienbrüder","Kaperfahrer und später Seeräuber in Nord- und Ostsee."],["Likedeeler","Bedeutet „Gleichteiler“; eine wirklich gleiche Beuteteilung ist nicht sicher belegt."],["Seeräuberbrief","Kaiserlicher Erlass, der Hamburg erlaubte, Piraten zu verfolgen und zu bestrafen."]]},{"group":"Karibik · 17./18. Jahrhundert","terms":[["Bukanier","Piraten und Freibeuter der Karibik, besonders im 17. Jahrhundert."],["Freibeuter","Kaperfahrer, der mit staatlicher Erlaubnis feindliche Schiffe angreift."],["Freibeuterbrief","Auch Kaperbrief genannt: schriftliche Erlaubnis zum Angriff auf bestimmte feindliche Schiffe."],["Jamaika","Karibikinsel, auf der Port Royal liegt."],["Port Royal","Hafenstadt auf Jamaika; 1692 durch ein Erdbeben zum großen Teil zerstört."],["Tortuga","Insel nördlich von Haiti; im 17. Jahrhundert Piratenstützpunkt."],["Jolly Roger","Englische Bezeichnung für eine Piratenflagge."],["Piratenflagge","Flagge der Piraten; häufig mit einem Totenkopf."]]},{"group":"Anne Bonny und Mary Read · um 1720","terms":[["Pirat","Seeräuber ohne staatliche Erlaubnis."],["Kapern","Ein Schiff erobern oder übernehmen."],["Entern","Auf ein fremdes Schiff gelangen, um es zu übernehmen."],["Prise","Beute; vor allem ein erbeutetes Schiff oder dessen Ladung."]]},{"group":"Sandokan · 19. Jahrhundert","terms":[["Sandakan","Hafenstadt in Sabah auf Borneo, heute Malaysia. Der Zusammenhang mit dem Namen Sandokan ist unsicher."]]},{"group":"Somalia · Piraterie heute","terms":[["Somalia","Staat am Horn von Afrika."],["Dhau","Traditionelles Schiff, bei manchen Angriffen als Mutterschiff genutzt."],["Skiffs","Kleine, schnelle Motorboote."],["ATALANTA","EU-Marineeinsatz zum Schutz der Schifffahrt vor Somalia seit 2008."]]}];
const GSEL2_EXAM_CONTENT = [{"id":"g2-exam-lesson-table","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"lesson","type":"lesson","title":"1. Die vollständige Piraten-Tabelle","summary":"Die fünf Themen nach Zeit sortiert · mit allen sechs Spalten.","diagram":"pirate-exam-table","resourceUrl":"GSEL2_Piraten_Lernzettel_A4.pdf","resourceLabel":"Geprüften, ausgefüllten Lernzettel als PDF öffnen","sections":[{"heading":"So lernst du für die Arbeit","text":"Lies jede Tabellenzeile. Versuche dann ohne Hilfe zu sagen: Wer? Wann? Wo? Was war besonders? Wer waren die Gegner? Welche Fachbegriffe passen? Darunter kannst du die fünf Themen als verdeckte Lernkarten üben."},{"heading":"Die fünf Zeiten in der richtigen Reihenfolge","text":"Um 1400: Störtebeker. 17./frühes 18. Jahrhundert: Karibik und Blackbeard. Um 1720: Anne Bonny und Mary Read. 19. Jahrhundert: Sandokan (unsichere historische Überlieferung). Seit den 1990ern bis heute: Piraterie vor Somalia."}],"memory":"Erst die fünf Piratenthemen nach Jahrhunderten lernen. Dann die Besonderheiten und passenden Fachbegriffe."},{"id":"g2-exam-lesson-terms","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"lesson","type":"lesson","title":"2. Nur die passenden Fachbegriffe","summary":"Die Wörter aus dem Glossar passend zu jedem Thema.","diagram":"pirate-exam-glossary","sections":[{"heading":"Wie lerne ich sie?","text":"Sieh dir zuerst das Piratenthema an. Klappe dann die Fachbegriffe einzeln auf. Nur Begriffe, die zur Tabelle gehören, sind hier enthalten."},{"heading":"Zwei Briefe – zwei verschiedene Aufgaben","text":"Kaperbrief oder Freibeuterbrief: Erlaubnis, bestimmte feindliche Schiffe anzugreifen. Seeräuberbrief: Hamburg durfte Seeräuber verfolgen und bestrafen."}],"memory":"Fachbegriffe nicht nur aufsagen, sondern zum richtigen Piratenthema zuordnen."},{"id":"g2-exam-lesson-carib","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"lesson","type":"lesson","title":"3. Karibik: Blackbeard, Nassau und Begnadigungen","summary":"Warum ehemalige Piraten später Piratenjäger wurden.","sections":[{"heading":"Wann gab es viele Piraten?","text":"In der Karibik gab es besonders im 17. und frühen 18. Jahrhundert viele Piraten. Blackbeard (Edward Teach) war etwa 1716–1718 aktiv und starb 1718."},{"heading":"Was geschah ab 1717/18?","text":"Viele Piraten bekamen die Möglichkeit, begnadigt zu werden. Das bedeutet: Ihnen wurden frühere Taten unter Bedingungen verziehen. Einige ehemalige Piraten halfen danach, andere Piraten zu verfolgen. Sie wurden Piratenjäger."},{"heading":"Nassau und Port Royal","text":"Nassau liegt auf den Bahamas. Dort versuchte Gouverneur Woodes Rogers ab 1718, die Piraterie zu bekämpfen. Port Royal liegt auf Jamaika und war vor allem im 17. Jahrhundert ein bedeutender Piratenhafen."}],"memory":"1717/18: Begnadigungen · Manche ehemalige Piraten wurden Piratenjäger · Nassau = Bahamas · Port Royal = Jamaika."},{"id":"g2-exam-lesson-anne-mary","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"lesson","type":"lesson","title":"4. Anne Bonny und Mary Read – genau erklärt","summary":"Nassau · Calico Jack · Männerkleidung · Schwangerschaft · Urteil.","sections":[{"heading":"Anne Bonny","text":"Anne kam mit ihrem Ehemann James Bonny nach Nassau. Dort verliebte sie sich in den Piraten Calico Jack Rackham. Laut späterem Bericht wollte James einer Scheidung nicht zustimmen. Anne ging mit Rackham auf sein Piratenschiff."},{"heading":"Mary Read","text":"Mary segelte ebenfalls auf dem Schiff von Calico Jack. Nach einer alten Erzählung wuchs sie als Junge auf und arbeitete später als Soldatin. Ob alle diese Erlebnisse wirklich so stattgefunden haben, ist nicht sicher. Bei Angriffen trug Mary Männerkleidung; ob sie längere Zeit unerkannt blieb, ist unklar."},{"heading":"Was geschah 1720?","text":"Anne und Mary wurden 1720 gefangen und auf Jamaika wegen Piraterie zum Tode verurteilt. Beide erklärten, dass sie schwanger waren. Deshalb wurde die Strafe aufgeschoben."},{"heading":"Wie ging es weiter?","text":"Mary Read starb 1721 im Gefängnis. Was später mit Anne Bonny geschah, ist nicht sicher bekannt."}],"memory":"Anne + Calico Jack · Mary an Bord · 1720 Urteil · Schwangerschaft = Aufschub · Mary 1721 gestorben · Annes Ende unklar."},{"id":"g2-exam-lesson-method","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"lesson","type":"lesson","title":"5. Texte, Bilder und Karten auswerten","summary":"So löst du Aufgaben mit Quellen.","sections":[{"heading":"Text: vier Fragen","text":"Wer? Wann? Wo? Was geschah? Suche im Text danach und unterstreiche die passenden Wörter."},{"heading":"Bild und Karte","text":"Zuerst beschreiben, was tatsächlich zu sehen ist. Dann die Lage oder die Bedeutung erklären. Eine Vermutung als Vermutung kennzeichnen."},{"heading":"Wichtig bei Sandokan","text":"Film- und Romanabenteuer sind erfunden. Über einen möglichen historischen Sandokan auf Borneo gibt es Überlieferungen, aber seine Rolle bei den Ereignissen von 1845 ist nicht sicher belegt. Sandakan liegt in Malaysia (Sabah), nicht in Indonesien."},{"heading":"Wichtig bei Somalia","text":"Piraterie wurde von kriminellen Gruppen betrieben. Das bedeutet nicht, dass die Bevölkerung Somalias aus Piraten besteht."}],"memory":"Erst beschreiben, dann erklären. Historische Tatsachen und Erzählungen auseinanderhalten."},{"id":"g2-exam-practice-time-stoer","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Störtebeker: Zeit","question":"Wann waren Störtebeker und die Vitalienbrüder aktiv?","options":["Um 1720","Um 1845","Seit 2008","Um 1400"],"correct":3},{"id":"g2-exam-practice-place-stoer","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Störtebeker: Ort","question":"Wo fuhren die Vitalienbrüder?","options":["Im Pazifik","In Nordsee und Ostsee","In der Karibik","Vor Somalia"],"correct":1},{"id":"g2-exam-practice-enemy-stoer","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Störtebeker: Gegner","question":"Wen griffen die Vitalienbrüder später auch an?","options":["Handelsschiffe der Hanse","Schiffe der EU-Mission ATALANTA","Britische Schiffe bei Borneo im 19. Jahrhundert","Die Römer"],"correct":0},{"id":"g2-exam-practice-term-likedeeler","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Fachbegriff: Likedeeler","question":"Was bedeutet „Likedeeler“?","options":["Stadt auf Jamaika","Gleichteiler; ob sie die Beute wirklich gleich teilten, ist nicht sicher","Piratenjäger","Schnelles Motorboot"],"correct":1},{"id":"g2-exam-practice-carib-time","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Karibik: Zeit","question":"Wann waren besonders viele Piraten in der Karibik aktiv?","options":["Nur 1716–1718","Um 1400","Erst seit dem Jahr 2008","Im 17. und frühen 18. Jahrhundert"],"correct":3},{"id":"g2-exam-practice-carib-blackbeard","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Blackbeard","question":"Wer war Blackbeard?","options":["Ein Mitglied der Hanse","Ein EU-Soldat vor Somalia","Der Mann von Anne Bonny","Ein bekannter Karibikpirat, der 1718 starb"],"correct":3},{"id":"g2-exam-practice-carib-portroyal","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Port Royal","question":"Wo liegt Port Royal?","options":["Auf Borneo","In Somalia","Auf Jamaika","Auf den Bahamas"],"correct":2},{"id":"g2-exam-practice-carib-tortuga","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Tortuga","question":"Wofür war Tortuga im 17. Jahrhundert bekannt?","options":["Als Piratenstützpunkt in der Karibik","Als Stadt der Hanse","Als Hauptstadt von Somalia","Als EU-Marineeinsatz"],"correct":0},{"id":"g2-exam-practice-carib-pardons","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Begnadigung","question":"Was geschah ab 1717/18 mit vielen Piraten?","options":["Alle wurden automatisch Könige","Sie mussten nach Borneo reisen","Sie wurden Mitglied der Hanse","Sie konnten begnadigt werden"],"correct":3},{"id":"g2-exam-practice-carib-hunters","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Piratenjäger","question":"Was machten einige begnadigte Piraten später?","options":["Sie wurden alle 1720 hingerichtet","Sie jagten andere Piraten","Sie gründeten Somalia","Sie erfanden die Galeere"],"correct":1},{"id":"g2-exam-practice-letters","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Zwei Briefe","question":"Was ist ein Kaperbrief bzw. Freibeuterbrief?","options":["Eine Begnadigung ohne Bedingungen","Eine Erlaubnis, bestimmte feindliche Schiffe anzugreifen","Ein Schreiben zum Bau eines Hafens","Ein Abkommen zur Bekämpfung von Piraten in Asien"],"correct":1},{"id":"g2-exam-practice-seer-letter","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Seeräuberbrief","question":"Wozu diente der Seeräuberbrief im Glossar?","options":["Hamburg durfte Piraten verfolgen und bestrafen","Er erlaubte Piraten, jedes Schiff zu überfallen","Er regelte das Lösegeld vor Somalia","Er ernannte Blackbeard zum König"],"correct":0},{"id":"g2-exam-practice-anne-nassau","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Anne: Nassau","question":"Mit wem kam Anne Bonny nach Nassau?","options":["Mit Blackbeard","Mit Syarif Osman","Mit ihrem Ehemann James Bonny","Mit Klaus Störtebeker"],"correct":2},{"id":"g2-exam-practice-anne-place","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Nassau","question":"Auf welcher Inselgruppe liegt Nassau?","options":["Auf den Bahamas","Auf Jamaika","Auf Borneo","Auf Tortuga"],"correct":0},{"id":"g2-exam-practice-anne-calico","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Anne: Calico Jack","question":"In wen verliebte sich Anne Bonny?","options":["In Störtebeker","In einen Marineoffizier der EU","In den Piraten Calico Jack Rackham","In Blackbeard"],"correct":2},{"id":"g2-exam-practice-mary-crew","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Mary: an Bord","question":"Auf wessen Piratenschiff fuhren Anne und Mary zusammen?","options":["Auf dem Schiff von Störtebeker","Auf dem Schiff von Calico Jack Rackham","Auf der Galeone Cacafuego","Auf einem EU-Schiff"],"correct":1},{"id":"g2-exam-practice-mary-boy","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Mary: Kindheit","question":"Welche Aussage über Mary Reads Kindheit ist am sorgfältigsten?","options":["Eine frühe Erzählung berichtet, dass sie als Junge aufwuchs; sicher belegt ist das nicht","Sie war nachweislich als Kind Königin","Sie wurde 2008 geboren","Sie wuchs sicher auf Tortuga auf"],"correct":0},{"id":"g2-exam-practice-mary-disguise","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Mary: Männerkleidung","question":"Welche Aussage zu Marys Männerkleidung ist richtig?","options":["Sie lebte zur Zeit von Störtebeker","Sie trug bei Angriffen Männerkleidung; wie lange sie unerkannt blieb, ist unklar","Sie war nachweislich nie als Piratin unterwegs","Sie war immer als Mann anerkannt und das ist vollständig belegt"],"correct":1},{"id":"g2-exam-practice-both-year","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Anne und Mary: Zeit","question":"In welchem Jahr wurden Anne Bonny und Mary Read verurteilt?","options":["2008","1720","1400","1845"],"correct":1},{"id":"g2-exam-practice-both-pregnant","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Anne und Mary: Schwangerschaft","question":"Warum wurde ihre Strafe nach dem Urteil aufgeschoben?","options":["Weil Blackbeard sie freikaufte","Weil sie Hansestädte besuchten","Weil Sandokan ihnen half","Beide erklärten, dass sie schwanger waren"],"correct":3},{"id":"g2-exam-practice-mary-end","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Mary: Lebensende","question":"Was geschah 1721 mit Mary Read?","options":["Sie wurde Gouverneurin von Nassau","Sie kämpfte vor Somalia","Sie gründete die Hanse","Sie starb im Gefängnis"],"correct":3},{"id":"g2-exam-practice-anne-end","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Anne: danach","question":"Was wissen wir über Anne Bonny nach dem Prozess?","options":["Sie wurde Kapitänin der ATALANTA","Sie lebte 1845 auf Borneo","Ihr weiteres Schicksal ist nicht sicher bekannt","Sie starb nachweislich 1721 mit Mary"],"correct":2},{"id":"g2-exam-practice-sandokan-place","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Sandokan: Ort","question":"Wo liegt die Insel Borneo?","options":["In der Karibik","An der Nordsee","Vor Ostafrika","In Südostasien"],"correct":3},{"id":"g2-exam-practice-sandakan","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Fachbegriff: Sandakan","question":"Zu welchem heutigen Land gehört Sandakan?","options":["Indonesien","Somalia","Jamaika","Malaysia"],"correct":3},{"id":"g2-exam-practice-sandokan-uncertain","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Sandokan: Quelle","question":"Was ist zu einem historischen Sandokan sicher?","options":["Alle Filmabenteuer sind genau so geschehen","Er war nachweislich ein Vitalienbruder","Er wurde 1720 auf Jamaika verurteilt","Seine Rolle bei den Ereignissen von 1845 ist nicht eindeutig belegt"],"correct":3},{"id":"g2-exam-practice-somalia-place","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Somalia: Lage","question":"Wo liegt Somalia?","options":["Am Horn von Afrika","Auf den Bahamas","An der Ostsee","Auf Borneo"],"correct":0},{"id":"g2-exam-practice-somalia-ransom","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Somalia: Lösegeld","question":"Was verlangen Piratengruppen nach einer Entführung häufig?","options":["Eine Freifahrt nach Tortuga","Lösegeld","Einen Kaperbrief aus Hamburg","Eine neue Piratenflagge"],"correct":1},{"id":"g2-exam-practice-somalia-boats","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Somalia: Boote","question":"Was sind Skiffs?","options":["Kleine, schnelle Motorboote","Schwere Ritterrüstungen","Eine Hansestadt","Eine Piratenflagge"],"correct":0},{"id":"g2-exam-practice-somalia-atalanta","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Somalia: ATALANTA","question":"Wofür steht ATALANTA im Glossar?","options":["Für die Piratenflagge","Für eine Hafenstadt auf Borneo","Für einen Freibeuterbrief","Für einen EU-Marineeinsatz zum Schutz der Schifffahrt seit 2008"],"correct":3},{"id":"g2-exam-practice-all-order","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"mcq","title":"Alle Themen: Reihenfolge","question":"Welche Reihenfolge stimmt zeitlich?","options":["Anne/Mary → Somalia → Störtebeker → Karibik → Sandokan","Sandokan → Störtebeker → Somalia → Anne/Mary → Karibik","Störtebeker → Karibik → Anne/Mary → Sandokan → Somalia","Somalia → Störtebeker → Sandokan → Karibik → Anne/Mary"],"correct":2},{"id":"g2-exam-card-1","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 1: Zeit: Störtebeker","question":"Zeit: Störtebeker","answer":"Um 1400."},{"id":"g2-exam-card-2","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 2: Zeit: Karibik/Blackbeard","question":"Zeit: Karibik/Blackbeard","answer":"Karibik im 17./frühen 18. Jahrhundert; Blackbeard ca. 1716–1718."},{"id":"g2-exam-card-3","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 3: Begnadigung","question":"Begnadigung","answer":"Ab 1717/18 konnten viele Piraten begnadigt werden. Einige wurden später Piratenjäger."},{"id":"g2-exam-card-4","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 4: Nassau / Port Royal","question":"Nassau / Port Royal","answer":"Nassau = Bahamas. Port Royal = Jamaika."},{"id":"g2-exam-card-5","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 5: Anne Bonny","question":"Anne Bonny","answer":"Mit James Bonny nach Nassau; verliebte sich in Calico Jack; fuhr mit ihm auf einem Piratenschiff."},{"id":"g2-exam-card-6","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 6: Mary Read","question":"Mary Read","answer":"Fuhr mit Anne auf Calico Jacks Schiff. Ihre Kindheitsgeschichte ist nicht sicher belegt."},{"id":"g2-exam-card-7","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 7: 1720: Warum Aufschub?","question":"1720: Warum Aufschub?","answer":"Beide waren laut ihren Angaben schwanger. Die Strafe wurde aufgeschoben."},{"id":"g2-exam-card-8","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 8: 1721: Mary und Anne","question":"1721: Mary und Anne","answer":"Mary starb im Gefängnis. Was aus Anne wurde, ist unsicher."},{"id":"g2-exam-card-9","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 9: Sandakan","question":"Sandakan","answer":"Hafenstadt in Sabah auf Borneo, Malaysia."},{"id":"g2-exam-card-10","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 10: Sandokan","question":"Sandokan","answer":"Möglicher historischer Bezug um 1845 ist unklar; Roman und Film sind kein Beweis."},{"id":"g2-exam-card-11","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 11: Somalia – Technik","question":"Somalia – Technik","answer":"Skiffs = schnelle kleine Motorboote; Dhaus = mögliche Mutterschiffe."},{"id":"g2-exam-card-12","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"flashcard","title":"Merkkarte 12: ATALANTA","question":"ATALANTA","answer":"EU-Marineeinsatz seit 2008 vor Somalia zum Schutz der Schifffahrt."},{"id":"g2-exam-cloze-time","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"cloze","title":"Die fünf Zeiten","question":"Ordne die Zeitangaben zu.","template":"Störtebeker: {0}. Karibik: {1}. Anne/Mary: {2}. Sandokan: {3}. Somalia: {4}.","gaps":[{"options":["um 1400","um 1720","seit 2008"],"correct":0},{"options":["17./18. Jh.","14. Jh.","21. Jh."],"correct":0},{"options":["um 1720","um 1400","um 1845"],"correct":0},{"options":["19. Jh.","15. Jh.","21. Jh."],"correct":0},{"options":["seit den 1990er-Jahren","nur im 15. Jh.","nur im 17. Jh."],"correct":0}]},{"id":"g2-exam-cloze-anne","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"cloze","title":"Anne und Mary","question":"Ergänze die wichtigsten Personen und Gründe.","template":"Anne kam mit ihrem Mann nach {0}. Sie verliebte sich in {1}. Mary fuhr auf demselben {2}. Beide erhielten Aufschub, weil sie {3} waren.","gaps":[{"options":["Nassau","Port Royal","Hamburg"],"correct":0},{"options":["Calico Jack","Störtebeker","Sandokan"],"correct":0},{"options":["Piratenschiff","Dampflok","Handelskontor"],"correct":0},{"options":["schwanger","begnadigt","verschollen"],"correct":0}]},{"id":"g2-exam-cloze-glossary","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"cloze","title":"Fachbegriffe zuordnen","question":"Setze die passenden Fachbegriffe ein.","template":"{0} ist der Zusammenschluss von Kaufleuten. {1} ist die Piratenflagge. {2} sind schnelle Motorboote. {3} ist der EU-Einsatz vor Somalia.","gaps":[{"options":["Hanse","Dhau","Port Royal"],"correct":0},{"options":["Jolly Roger","Likedeeler","Prise"],"correct":0},{"options":["Skiffs","Hansestädte","Galeeren"],"correct":0},{"options":["ATALANTA","Nassau","Freibeuter"],"correct":0}]},{"id":"g2-exam-cloze-places","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"practice","type":"cloze","title":"Vier wichtige Orte","question":"Ergänze den richtigen Ort.","template":"Port Royal liegt auf {0}. Nassau liegt auf den {1}. Sandakan liegt in {2}. Der Golf von Aden liegt bei {3}.","gaps":[{"options":["Jamaika","Borneo","Ostfriesland"],"correct":0},{"options":["Bahamas","Kanarischen Inseln","Philippinen"],"correct":0},{"options":["Malaysia","Indonesien","Somalia"],"correct":0},{"options":["Somalia","Jamaika","Großbritannien"],"correct":0}]},{"id":"g2-exam-quiz-1","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 1","question":"Um 1400: Welche Gruppe gehört zu Störtebeker?","options":["Piraten vor Somalia","Vitalienbrüder","Bukanier","ATALANTA"],"correct":1},{"id":"g2-exam-quiz-2","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 2","question":"Welche Organisation wurde durch die Vitalienbrüder besonders geschädigt?","options":["Die Hanse","Die EU","Die WHO","Die britische Regierung 1845"],"correct":0},{"id":"g2-exam-quiz-3","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 3","question":"Was bedeutet Likedeeler?","options":["Piratenjäger","Mutterschiff","Königspalast","Gleichteiler"],"correct":3},{"id":"g2-exam-quiz-4","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 4","question":"Welche Zeit passt zur Karibikpiraterie?","options":["Nur das 15. Jahrhundert","Nur heute","17. und frühes 18. Jahrhundert","Nur 1716–1718"],"correct":2},{"id":"g2-exam-quiz-5","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 5","question":"Wer war Blackbeard?","options":["Ein Mitglied der Hanse","Ein Karibikpirat, der 1718 starb","Der Mann von Anne Bonny","Ein Admiral vor Somalia"],"correct":1},{"id":"g2-exam-quiz-6","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 6","question":"Was geschah ab 1717/18 mit vielen Karibikpiraten?","options":["Sie erhielten die Möglichkeit zur Begnadigung","Sie wurden alle zu Königen","Sie kamen alle nach Borneo","Sie erfanden den Kaperbrief"],"correct":0},{"id":"g2-exam-quiz-7","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 7","question":"Was taten einige ehemalige Piraten nach einer Begnadigung?","options":["Sie gründeten die Hanse","Sie wurden alle 1720 verurteilt","Sie schlossen den Golf von Aden","Sie jagten Piraten"],"correct":3},{"id":"g2-exam-quiz-8","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 8","question":"In welcher Stadt lernte Anne Bonny Calico Jack kennen?","options":["In Sandakan","In Port Royal","In Nassau","In Hamburg"],"correct":2},{"id":"g2-exam-quiz-9","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 9","question":"Wen verließ Anne Bonny, als sie mit Calico Jack aufs Piratenschiff ging?","options":["Syarif Osman","Ihren Ehemann James Bonny","Blackbeard","Klaus Störtebeker"],"correct":1},{"id":"g2-exam-quiz-10","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 10","question":"Mit wem segelte Mary Read auf einem Piratenschiff?","options":["Mit dem EU-Einsatz ATALANTA","Mit Anne Bonny und Calico Jack","Mit Störtebeker","Mit Syarif Osman"],"correct":1},{"id":"g2-exam-quiz-11","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 11","question":"Welche Aussage zu Mary Reads Kindheit ist richtig?","options":["Es gibt eine Erzählung, sie sei als Junge aufgewachsen; sicher ist das nicht","Sie war nachweislich eine Prinzessin","Sie lebte im 15. Jahrhundert","Sie wuchs auf einem EU-Schiff auf"],"correct":0},{"id":"g2-exam-quiz-12","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 12","question":"Warum wurde die Strafe für Anne und Mary 1720 aufgeschoben?","options":["Sie wurden Mitglieder der Hanse","Blackbeard war noch am Leben","Sie hatten einen Seeräuberbrief","Beide erklärten, schwanger zu sein"],"correct":3},{"id":"g2-exam-quiz-13","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 13","question":"Was geschah mit Mary Read 1721?","options":["Sie reiste nach Borneo","Sie gründete ATALANTA","Sie starb im Gefängnis","Sie wurde Gouverneurin"],"correct":2},{"id":"g2-exam-quiz-14","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 14","question":"Was wissen wir sicher über Annes Leben nach dem Prozess?","options":["Sie starb 1721 zusammen mit Mary","Ihr weiteres Schicksal ist ungeklärt","Sie wurde Piratenjägerin","Sie reiste nach Somalia"],"correct":1},{"id":"g2-exam-quiz-15","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 15","question":"Was ist ein Kaperbrief?","options":["Erlaubnis zum Angriff auf bestimmte feindliche Schiffe","Ein Piratenurteil","Eine Karte von Borneo","Ein Lösegeldvertrag"],"correct":0},{"id":"g2-exam-quiz-16","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 16","question":"Wo liegt Sandakan wirklich?","options":["In Indonesien","Auf Jamaika","In Ostfriesland","In Malaysia auf Borneo"],"correct":3},{"id":"g2-exam-quiz-17","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 17","question":"Welche Aussage zu Sandokan ist wissenschaftlich vorsichtig?","options":["Er war auf Calico Jacks Schiff","Er lebte sicher um 1400","Überlieferung und Roman sind kein sicherer Beweis für seine Taten","Die Filmhandlung ist vollständig belegt"],"correct":2},{"id":"g2-exam-quiz-18","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 18","question":"Wo befinden sich der Golf von Aden und die heutige Piraterie?","options":["Vor Nassau","Vor Somalia in Ostafrika","Vor Jamaika","Vor Hamburg"],"correct":1},{"id":"g2-exam-quiz-19","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 19","question":"Was sind Skiffs?","options":["Kleine schnelle Motorboote","Piratenflaggen","Kaperbriefe","Hansestädte"],"correct":0},{"id":"g2-exam-quiz-20","subject":"gsel2","topic":"Piraten – Vorbereitung auf die Arbeit","kind":"quiz","type":"mcq","title":"Probetest · Frage 20","question":"Seit wann schützt die EU-Mission ATALANTA die Schifffahrt?","options":["Seit 2008","Seit 1400","Seit 1718","Seit 1845"],"correct":0}];
DEFAULT_CONTENT.push(...GSEL2_EXAM_CONTENT);


// Japan: getrennte Lernseiten, Plakattexte und Vortragsentwürfe.
const JAPAN_CONTENT = [
  {
    "id": "g2-japan-start",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Japan kennenlernen",
    "summary": "Überblick und Hilfe für alle Präsentationen.",
    "sections": [
      {
        "heading": "Lage",
        "text": "Japan ist ein Inselstaat in Ostasien. Die Hauptstadt heißt Tokio. Die vier größten Inseln heißen Honshu, Hokkaido, Kyushu und Shikoku."
      },
      {
        "heading": "Alltag",
        "text": "Die meisten Menschen sprechen Japanisch. Viele wohnen in Städten, andere auf dem Land. Kinder gehen zur Schule. Handys, Computer und Züge gehören zum Alltag."
      },
      {
        "heading": "So benutzt du die Lernseiten",
        "text": "HINTERGRUNDWISSEN: Lies die Informationen. PLAKAT: Übernimm die kurzen Texte und suche passende Bilder. VORTRAG: Übe den gesprochenen Text. Erkläre immer, was früher anders war und was bis heute geblieben ist."
      }
    ],
    "memory": "Japan liegt in Ostasien. Hauptstadt: Tokio."
  },
  {
    "id": "g2-japan-essen-musik-wissen",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Essen und Musik – Hintergrundwissen",
    "summary": "Hier findest du Informationen für deine Präsentation.",
    "sections": [
      {
        "heading": "Essen früher",
        "text": "Reis, Fisch und Gemüse waren schon früher wichtig. Auch Suppen und Nudeln gehörten zur Küche."
      },
      {
        "heading": "Sushi und Ramen",
        "text": "Sushi besteht aus Reis, der mit Essig gewürzt wird. Dazu gibt es zum Beispiel Fisch oder Gemüse. Sushi enthält nicht immer rohen Fisch. Ramen ist eine Nudelsuppe."
      },
      {
        "heading": "Essen heute",
        "text": "Heute essen Menschen auch Pizza, Brot und Fast Food. Alte Gerichte sind weiterhin beliebt."
      },
      {
        "heading": "Traditionelle Musik",
        "text": "Taiko sind japanische Trommeln. Man schlägt sie mit Stöcken. Die Shamisen ist ein Instrument mit drei Saiten. Die Koto ist ein langes Saiteninstrument."
      },
      {
        "heading": "Musik heute",
        "text": "Viele Menschen hören J-Pop, Rock und Musik aus Anime. J-Pop bedeutet japanische Popmusik. Alte Instrumente werden weiterhin gespielt."
      },
      {
        "heading": "Quellen",
        "text": "https://web-japan.org/kidsweb/explore/housing/index.html | https://web-japan.org/kidsweb/virtual/"
      }
    ],
    "memory": "Reis – Sushi – Ramen – Taiko – Shamisen – J-Pop."
  },
  {
    "id": "g2-japan-essen-musik-plakat",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Essen und Musik – PLAKAT",
    "summary": "Diese kurzen Texte kannst du auf dein Plakat schreiben.",
    "sections": [
      {
        "heading": "Essen früher",
        "text": "Reis, Fisch, Gemüse und Suppen."
      },
      {
        "heading": "Bekannte Gerichte",
        "text": "Sushi: Reis mit weiteren Zutaten. Ramen: Nudelsuppe."
      },
      {
        "heading": "Essen heute",
        "text": "Alte Gerichte, Pizza und Fast Food."
      },
      {
        "heading": "Musik früher",
        "text": "Taiko: Trommeln. Shamisen: Instrument mit drei Saiten."
      },
      {
        "heading": "Musik heute",
        "text": "J-Pop und Anime-Musik. Alte Instrumente gibt es noch."
      },
      {
        "heading": "Bilder für dein Plakat",
        "text": "Sushi, Ramen, Taiko, Shamisen. Schreibe die Namen unter die Bilder."
      }
    ],
    "memory": "Nutze große Überschriften, kurze Texte und passende Bilder."
  },
  {
    "id": "g2-japan-essen-musik-vortrag",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Essen und Musik – VORTRAG",
    "summary": "Diesen Text kannst du laut üben und beim Vortrag erzählen.",
    "sections": [
      {
        "heading": "1. Begrüßung",
        "text": "Ich erzähle euch etwas über Essen und Musik in Japan."
      },
      {
        "heading": "2. Essen",
        "text": "In Japan essen viele Menschen Reis, Fisch und Gemüse."
      },
      {
        "heading": "3. Gerichte",
        "text": "Sushi besteht aus Reis und zum Beispiel Fisch. Ramen ist eine Nudelsuppe."
      },
      {
        "heading": "4. Musik",
        "text": "Eine Taiko ist eine Trommel. Eine Shamisen hat drei Saiten."
      },
      {
        "heading": "5. Heute",
        "text": "Heute gibt es auch Pizza und Fast Food. Viele hören J-Pop. Das ist japanische Popmusik."
      },
      {
        "heading": "6. Schluss",
        "text": "Alte Gerichte und alte Instrumente gibt es heute noch."
      },
      {
        "heading": "Übetipp",
        "text": "Zeige auf die Bilder. Mache nach jedem Abschnitt eine Pause."
      }
    ],
    "memory": "Sprich langsam, schaue zur Klasse und zeige auf passende Bilder."
  },
  {
    "id": "g2-japan-kleidung-geschichte-wissen",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Kleidung und Geschichte – Hintergrundwissen",
    "summary": "Hier findest du Informationen für deine Präsentation.",
    "sections": [
      {
        "heading": "Kimono",
        "text": "Der Kimono ist ein traditionelles japanisches Gewand mit weiten Ärmeln. Er wird um den Körper gelegt und mit einem Gürtel, dem Obi, gebunden. Festliche Kimonos können aus Seide bestehen. Farben und Muster hängen oft vom Anlass und von der Jahreszeit ab."
      },
      {
        "heading": "Yukata und Geta",
        "text": "Ein Yukata ist ein leichter, ungefütterter Kimono, oft aus Baumwolle. Man trägt ihn beispielsweise bei Sommerfesten. Geta sind traditionelle Holzsandalen. Heute tragen die meisten Menschen im Alltag moderne Kleidung. Kimonos werden vor allem bei besonderen Anlässen getragen, zum Beispiel bei Hochzeiten und Abschlussfeiern."
      },
      {
        "heading": "Kaiser, Shogune und Samurai",
        "text": "Japan hat eine lange Geschichte mit Kaisern. Über viele Jahrhunderte lag die politische Macht jedoch häufig bei Militärregierungen. An ihrer Spitze stand ein Shogun. Samurai gehörten zum Kriegerstand und dienten unter anderem regionalen Fürsten, den Daimyo. Sie kämpften, übernahmen aber teilweise auch Verwaltungsaufgaben."
      },
      {
        "heading": "Edo-Zeit (1603–1868)",
        "text": "In dieser Zeit regierten die Tokugawa-Shogune. Das Land erlebte eine lange Phase vergleichsweiser innerer Stabilität. Städte wie Edo, das heutige Tokio, wuchsen. Handel, Handwerk und Theater entwickelten sich. Der Kontakt zum Ausland war stark eingeschränkt, aber nicht vollständig unterbrochen."
      },
      {
        "heading": "Meiji-Restauration ab 1868",
        "text": "Die Regierung der Shogune endete. Japan wurde unter dem Meiji-Kaiser stark modernisiert. Industrie, Eisenbahnen und Schulen wurden ausgebaut. Westliche Kleidung verbreitete sich. Die besonderen Vorrechte der Samurai wurden in den folgenden Jahren abgeschafft."
      },
      {
        "heading": "Krieg und Wiederaufbau",
        "text": "Japan führte im 20. Jahrhundert Eroberungskriege in Asien und nahm am Zweiten Weltkrieg teil. 1945 kapitulierte Japan. Hiroshima und Nagasaki wurden durch Atombomben schwer zerstört. Nach dem Krieg wurde das Land wieder aufgebaut. 1947 trat eine neue Verfassung in Kraft. Der Kaiser hat heute eine symbolische Rolle."
      },
      {
        "heading": "Japan heute",
        "text": "Japan wurde nach dem Krieg eine bedeutende Industrienation. Autos, Elektronik und der Hochgeschwindigkeitszug Shinkansen, der seit 1964 fährt, sind Beispiele für die Entwicklung. Traditionelle Kleidung wird weiterhin getragen, besonders bei Festen. Moderne Mode ist vielfältig."
      },
      {
        "heading": "Quellen",
        "text": "https://web-japan.org/kidsweb/virtual/kimono/index.html | https://web-japan.org/kidsweb/explore/history/index.html | https://www.japan.travel/de/de/guide/kimono/"
      }
    ],
    "memory": "Seit 1868 starke Modernisierung; Traditionen bleiben."
  },
  {
    "id": "g2-japan-kleidung-geschichte-plakat",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Kleidung und Geschichte – PLAKAT",
    "summary": "Diese kurzen Texte kannst du auf dein Plakat schreiben.",
    "sections": [
      {
        "heading": "Traditionelle Kleidung",
        "text": "Kimono: Gewand mit Gürtel (Obi). Yukata: leichter Sommerkimono. Geta: Holzsandalen."
      },
      {
        "heading": "1603–1868: Edo-Zeit",
        "text": "Shogune regieren. Samurai sind ein wichtiger Kriegerstand. Städte und Handel wachsen."
      },
      {
        "heading": "Ab 1868: Modernisierung",
        "text": "Neue Industrie, Eisenbahnen und Schulen. Die Vorrechte der Samurai enden."
      },
      {
        "heading": "1945–1947",
        "text": "Ende des Zweiten Weltkriegs, Wiederaufbau und neue Verfassung."
      },
      {
        "heading": "Japan heute",
        "text": "Moderne Kleidung, Autos, Elektronik und schnelle Züge. Kimono und Yukata bleiben Teil der Kultur."
      },
      {
        "heading": "Bilder und Gestaltung",
        "text": "Zeichne einen Zeitstrahl. Bilder: Kimono, Yukata, Samurai, Eisenbahn oder Shinkansen. Beschrifte jedes Bild."
      }
    ],
    "memory": "Nutze große Überschriften, kurze Texte und passende Bilder."
  },
  {
    "id": "g2-japan-kleidung-geschichte-vortrag",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Kleidung und Geschichte – VORTRAG",
    "summary": "Diesen Text kannst du laut üben und beim Vortrag erzählen.",
    "sections": [
      {
        "heading": "Einleitung",
        "text": "Ich stelle euch die traditionelle Kleidung und die geschichtliche Entwicklung Japans vor. Dabei zeige ich, wie sich das Land verändert hat und was bis heute erhalten geblieben ist."
      },
      {
        "heading": "Kleidung",
        "text": "Ein bekanntes Gewand ist der Kimono. Er hat weite Ärmel und wird mit dem Obi, einem Stoffgürtel, gebunden. Der Yukata ist eine leichtere Variante für den Sommer. Früher war traditionelle Kleidung im Alltag verbreiteter. Heute wird sie oft zu besonderen Anlässen getragen."
      },
      {
        "heading": "Samurai und Edo-Zeit",
        "text": "Japan hatte zwar Kaiser, aber lange Zeit regierten häufig Shogune. Samurai gehörten zum Kriegerstand. In der Edo-Zeit von 1603 bis 1868 wuchsen die Städte und der Handel. Der Kontakt zu anderen Ländern war eingeschränkt."
      },
      {
        "heading": "Modernisierung",
        "text": "1868 begann die Meiji-Zeit. Die Herrschaft der Shogune endete. Japan baute Fabriken, Eisenbahnen und Schulen aus. Westliche Kleidung verbreitete sich und die Samurai verloren ihre besonderen Vorrechte."
      },
      {
        "heading": "Wiederaufbau",
        "text": "Japan nahm am Zweiten Weltkrieg teil und kapitulierte 1945. Viele Städte waren zerstört. Das Land wurde wieder aufgebaut und erhielt 1947 eine neue Verfassung."
      },
      {
        "heading": "Heute und Schluss",
        "text": "Heute ist Japan für seine Industrie, Technik und schnellen Züge bekannt. Die meisten Menschen tragen moderne Kleidung, aber Kimono und Yukata sieht man weiterhin bei Festen. Japan hat sich also stark verändert und gleichzeitig Traditionen bewahrt."
      }
    ],
    "memory": "Sprich langsam, schaue zur Klasse und zeige auf passende Bilder."
  },
  {
    "id": "g2-japan-religion-wissen",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Religion – Hintergrundwissen",
    "summary": "Hier findest du Informationen für deine Präsentation.",
    "sections": [
      {
        "heading": "Überblick",
        "text": "Shintoismus und Buddhismus prägen Japan seit vielen Jahrhunderten. Sie sind unterschiedliche religiöse Traditionen, haben sich aber beeinflusst. Viele Menschen nehmen an Bräuchen beider teil. Andere haben eine andere Religion oder sind nicht religiös."
      },
      {
        "heading": "Shintoismus",
        "text": "Shinto entstand aus religiösen Traditionen Japans. Kami sind heilige Wesen oder Kräfte, die zum Beispiel mit Bergen, Bäumen, Wasserfällen oder besonderen Personen verbunden sein können. Reinheit, Dankbarkeit und Respekt spielen in vielen Bräuchen eine wichtige Rolle."
      },
      {
        "heading": "Schreine",
        "text": "Shinto-Schreine sind religiöse Orte. Ein Torii markiert oft den Eingang zum heiligen Bereich. Besucher reinigen an manchen Schreinen symbolisch ihre Hände und ihren Mund. Manche beten oder hängen kleine Holztafeln mit Wünschen auf. Diese heißen Ema."
      },
      {
        "heading": "Buddhismus",
        "text": "Der Buddhismus entstand in Indien und gelangte über andere Teile Asiens etwa im 6. Jahrhundert nach Japan. Er geht auf die Lehren Buddhas zurück. Wichtige Themen sind der Umgang mit Leid, Mitgefühl und geistige Entwicklung. In Japan gibt es verschiedene buddhistische Schulen, darunter Zen."
      },
      {
        "heading": "Tempel",
        "text": "Buddhistische Tempel sind Orte für religiöse Handlungen, Gebete und teilweise Meditation. Dort findet man häufig Buddha-Statuen und Weihrauch. Buddhistische Traditionen spielen auch bei vielen Beerdigungen und Gedenkfeiern eine Rolle. Ein bekannter großer Buddha steht in Kamakura."
      },
      {
        "heading": "Früher und heute",
        "text": "Shinto und Buddhismus waren lange eng verbunden. Ab 1868 trennte die Regierung beide stärker und förderte staatliche Shinto-Rituale. Nach dem Zweiten Weltkrieg wurden Staat und Religion getrennt. Die Verfassung schützt die Religionsfreiheit. Heute besuchen manche Menschen zum Neujahr einen Schrein oder Tempel, ohne im Alltag besonders religiös zu sein."
      },
      {
        "heading": "Quellen",
        "text": "https://web-japan.org/kidsweb/explore/culture/q6.html | https://www.japan.travel/de/de/japan-reise-blog/japanischer-tempel-oder-schrein-unterschied/"
      }
    ],
    "memory": "Shinto: Kami und Schreine. Buddhismus: Buddha und Tempel."
  },
  {
    "id": "g2-japan-religion-plakat",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Religion – PLAKAT",
    "summary": "Diese kurzen Texte kannst du auf dein Plakat schreiben.",
    "sections": [
      {
        "heading": "Shintoismus",
        "text": "Entstand in Japan. Kami: heilige Wesen oder Kräfte. Religiöser Ort: Schrein mit Torii."
      },
      {
        "heading": "Buddhismus",
        "text": "Kam etwa im 6. Jahrhundert nach Japan. Lehren Buddhas: Mitgefühl und Umgang mit Leid. Religiöser Ort: Tempel."
      },
      {
        "heading": "Religiöse Bräuche",
        "text": "Schreinbesuche, Wünsche auf Ema-Holztafeln, Gebete, Meditation und Gedenkfeiern."
      },
      {
        "heading": "Früher und heute",
        "text": "Beide Religionen haben eine lange Geschichte. Heute gilt Religionsfreiheit. Menschen glauben unterschiedlich."
      },
      {
        "heading": "Bilder",
        "text": "Torii, Shinto-Schrein, buddhistischer Tempel, Buddha-Statue und Ema-Holztafeln. Stelle beide Religionen nebeneinander dar."
      }
    ],
    "memory": "Nutze große Überschriften, kurze Texte und passende Bilder."
  },
  {
    "id": "g2-japan-religion-vortrag",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Religion – VORTRAG",
    "summary": "Diesen Text kannst du laut üben und beim Vortrag erzählen.",
    "sections": [
      {
        "heading": "Einleitung",
        "text": "Ich erkläre euch zwei religiöse Traditionen, die Japan besonders geprägt haben: Shintoismus und Buddhismus."
      },
      {
        "heading": "Shinto",
        "text": "Shinto entstand in Japan. Im Mittelpunkt stehen Kami. Das sind heilige Wesen oder Kräfte, die zum Beispiel mit der Natur verbunden sein können. Viele Schreine erkennt man an einem Torii, einem traditionellen Tor."
      },
      {
        "heading": "Brauch am Schrein",
        "text": "An manchen Schreinen reinigen Menschen zuerst symbolisch ihre Hände und ihren Mund. Danach beten sie oder schreiben Wünsche auf kleine Holztafeln, die Ema heißen."
      },
      {
        "heading": "Buddhismus",
        "text": "Der Buddhismus entstand in Indien und kam etwa im 6. Jahrhundert nach Japan. Er beschäftigt sich unter anderem mit Mitgefühl und dem Umgang mit Leid. Buddhistische Tempel erkennt man häufig an Buddha-Statuen. Manche Menschen meditieren dort."
      },
      {
        "heading": "Verbindung und Geschichte",
        "text": "Beide religiösen Traditionen beeinflussten sich lange gegenseitig. Ab 1868 wurden sie durch die Regierung stärker getrennt. Heute sind Staat und Religion getrennt und jeder darf selbst entscheiden, woran er glaubt."
      },
      {
        "heading": "Schluss",
        "text": "Viele Menschen nehmen an Bräuchen beider Traditionen teil, zum Beispiel beim Neujahrsbesuch oder beim Gedenken an Verstorbene. Aber nicht alle Japaner sind religiös oder glauben dasselbe."
      }
    ],
    "memory": "Sprich langsam, schaue zur Klasse und zeige auf passende Bilder."
  },
  {
    "id": "g2-japan-traditionen-wissen",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Traditionen und Bräuche – Hintergrundwissen",
    "summary": "Hier findest du Informationen für deine Präsentation.",
    "sections": [
      {
        "heading": "Hanami",
        "text": "Hanami bedeutet Blütenbetrachtung. Besonders bekannt ist das Betrachten der Kirschblüten, Sakura. Die Blütezeit ist je nach Region unterschiedlich. Viele Menschen treffen sich in Parks, machen ein Picknick oder fotografieren die Bäume. Kirschblüten können an die Vergänglichkeit erinnern, weil sie nur kurze Zeit blühen."
      },
      {
        "heading": "Neujahr",
        "text": "Neujahr ist eines der wichtigsten Feste. Viele Familien reinigen vorher das Haus, verbringen Zeit miteinander und essen besondere Gerichte, die Osechi genannt werden. Manche besuchen beim ersten Schrein- oder Tempelbesuch des Jahres (Hatsumode) einen religiösen Ort und wünschen sich Glück. Kinder bekommen in manchen Familien Geldgeschenke."
      },
      {
        "heading": "Obon",
        "text": "Obon hat buddhistische Wurzeln. Familien erinnern sich an verstorbene Angehörige und Vorfahren. Manche besuchen Gräber, andere nehmen an Bon-Odori-Tänzen teil. Je nach Region findet Obon im Juli oder August statt."
      },
      {
        "heading": "Matsuri und Kindertag",
        "text": "Matsuri sind Feste, die häufig mit Schreinen, Tempeln oder Jahreszeiten verbunden sind. Je nach Ort gibt es Umzüge, tragbare Schreine, Musik und Essensstände. Feuerwerksfeste sind im Sommer beliebt. Am Kindertag am 5. Mai werden unter anderem Karpfenfahnen (Koinobori) aufgehängt."
      },
      {
        "heading": "Teezeremonie",
        "text": "Bei einer traditionellen Teezeremonie wird Matcha, fein gemahlener grüner Tee, mit heißem Wasser und einem Bambusbesen zubereitet. Bewegungen und Umgang mit den Gästen folgen bestimmten Regeln. Die Zeremonie betont Aufmerksamkeit, Respekt und Gastfreundschaft."
      },
      {
        "heading": "Früher und heute",
        "text": "Viele Bräuche werden seit langer Zeit weitergegeben. Heute verändern sie sich auch: Bei manchen Festen gibt es moderne Musik, Fotos werden mit dem Handy gemacht und Veranstaltungen werden im Internet angekündigt. Nicht alle Menschen feiern jeden Brauch."
      },
      {
        "heading": "Quellen",
        "text": "https://www.japan.travel/de/de/japanische-kultur/ | https://www.japan.travel/de/de/guide/teezeremonie/ | https://web-japan.org/kidsweb/manga/0708/index.html"
      }
    ],
    "memory": "Hanami, Neujahr, Obon, Matsuri, Teezeremonie."
  },
  {
    "id": "g2-japan-traditionen-plakat",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Traditionen und Bräuche – PLAKAT",
    "summary": "Diese kurzen Texte kannst du auf dein Plakat schreiben.",
    "sections": [
      {
        "heading": "Frühling: Hanami",
        "text": "Kirschblüten anschauen, gemeinsam Zeit verbringen."
      },
      {
        "heading": "Neujahr",
        "text": "Familienfest, besondere Gerichte und erster Schrein- oder Tempelbesuch."
      },
      {
        "heading": "Sommer: Obon und Matsuri",
        "text": "An Verstorbene erinnern, traditionelle Tänze, Umzüge und Feststände."
      },
      {
        "heading": "Kindertag: 5. Mai",
        "text": "Karpfenfahnen stehen unter anderem für Kraft und gesundes Aufwachsen."
      },
      {
        "heading": "Teezeremonie",
        "text": "Matcha nach bestimmten Regeln zubereiten. Respekt und Gastfreundschaft."
      },
      {
        "heading": "Früher und heute",
        "text": "Alte Bräuche bleiben erhalten. Moderne Musik und Technik kommen hinzu."
      },
      {
        "heading": "Bilder",
        "text": "Kirschblüten, Neujahrsessen, Bon-Tanz, Karpfenfahnen und Matcha. Ordne die Feste nach Jahreszeiten."
      }
    ],
    "memory": "Nutze große Überschriften, kurze Texte und passende Bilder."
  },
  {
    "id": "g2-japan-traditionen-vortrag",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "lesson",
    "type": "lesson",
    "title": "Traditionen und Bräuche – VORTRAG",
    "summary": "Diesen Text kannst du laut üben und beim Vortrag erzählen.",
    "sections": [
      {
        "heading": "Einleitung",
        "text": "Ich stelle euch einige Traditionen und Bräuche aus Japan vor. Viele werden bis heute gepflegt, haben sich aber auch verändert."
      },
      {
        "heading": "Hanami",
        "text": "Im Frühling blühen die Kirschbäume. Viele Menschen treffen sich in Parks und betrachten die Blüten. Sie machen Picknicks oder Fotos. Weil die Blüten nur kurz zu sehen sind, erinnern sie auch daran, dass schöne Dinge vergänglich sind."
      },
      {
        "heading": "Neujahr",
        "text": "Neujahr ist ein wichtiges Familienfest. Viele Menschen bereiten besondere Speisen vor und wünschen sich ein glückliches neues Jahr. Manche besuchen einen Schrein oder Tempel."
      },
      {
        "heading": "Obon und Matsuri",
        "text": "Bei Obon erinnern sich Familien an verstorbene Angehörige. Je nach Region findet das Fest im Juli oder August statt. Bei manchen Festen gibt es traditionelle Tänze, Umzüge, Musik und Essensstände."
      },
      {
        "heading": "Kindertag und Teezeremonie",
        "text": "Am 5. Mai ist Kindertag. Man sieht Karpfenfahnen, die unter anderem für Kraft stehen. Eine weitere Tradition ist die Teezeremonie. Matcha wird dabei nach bestimmten Regeln zubereitet und den Gästen gereicht."
      },
      {
        "heading": "Heute und Schluss",
        "text": "Viele dieser Bräuche gibt es noch heute. Gleichzeitig nutzen Menschen Handys, hören moderne Musik und teilen Fotos im Internet. Japanische Traditionen sind also nicht verschwunden, sondern werden auf unterschiedliche Weise weitergelebt."
      }
    ],
    "memory": "Sprich langsam, schaue zur Klasse und zeige auf passende Bilder."
  },
  {
    "id": "g2-japan-karte-0",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Lage",
    "question": "Wo liegt Japan?",
    "answer": "Ostasien"
  },
  {
    "id": "g2-japan-uebung-0",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Lage",
    "question": "Wo liegt Japan?",
    "options": [
      "Ostasien",
      "Südamerika",
      "Nordeuropa",
      "Afrika"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-test-0",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Lage",
    "question": "Wo liegt Japan?",
    "options": [
      "Südamerika",
      "Nordeuropa",
      "Ostasien",
      "Afrika"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-karte-1",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Hauptstadt",
    "question": "Wie heißt die Hauptstadt?",
    "answer": "Tokio"
  },
  {
    "id": "g2-japan-uebung-1",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Hauptstadt",
    "question": "Wie heißt die Hauptstadt?",
    "options": [
      "Peking",
      "Tokio",
      "Seoul",
      "Berlin"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-test-1",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Hauptstadt",
    "question": "Wie heißt die Hauptstadt?",
    "options": [
      "Peking",
      "Seoul",
      "Berlin",
      "Tokio"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-karte-2",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Sushi",
    "question": "Was gehört zu Sushi?",
    "answer": "Mit Essig gewürzter Reis"
  },
  {
    "id": "g2-japan-uebung-2",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Sushi",
    "question": "Was gehört zu Sushi?",
    "options": [
      "Immer roher Fisch",
      "Nur Nudeln",
      "Mit Essig gewürzter Reis",
      "Nur Brot"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-test-2",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Sushi",
    "question": "Was gehört zu Sushi?",
    "options": [
      "Mit Essig gewürzter Reis",
      "Immer roher Fisch",
      "Nur Nudeln",
      "Nur Brot"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-karte-3",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Ramen",
    "question": "Was ist Ramen?",
    "answer": "Nudelsuppe"
  },
  {
    "id": "g2-japan-uebung-3",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Ramen",
    "question": "Was ist Ramen?",
    "options": [
      "Gürtel",
      "Trommel",
      "Tanz",
      "Nudelsuppe"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-test-3",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Ramen",
    "question": "Was ist Ramen?",
    "options": [
      "Gürtel",
      "Nudelsuppe",
      "Trommel",
      "Tanz"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-karte-4",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Taiko",
    "question": "Was sind Taiko?",
    "answer": "Trommeln"
  },
  {
    "id": "g2-japan-uebung-4",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Taiko",
    "question": "Was sind Taiko?",
    "options": [
      "Trommeln",
      "Schuhe",
      "Züge",
      "Tempel"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-test-4",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Taiko",
    "question": "Was sind Taiko?",
    "options": [
      "Schuhe",
      "Züge",
      "Trommeln",
      "Tempel"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-karte-5",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Shamisen",
    "question": "Wie viele Saiten hat die Shamisen?",
    "answer": "Drei"
  },
  {
    "id": "g2-japan-uebung-5",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Shamisen",
    "question": "Wie viele Saiten hat die Shamisen?",
    "options": [
      "Zwei",
      "Drei",
      "Sieben",
      "Keine"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-test-5",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Shamisen",
    "question": "Wie viele Saiten hat die Shamisen?",
    "options": [
      "Zwei",
      "Sieben",
      "Keine",
      "Drei"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-karte-6",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: J-Pop",
    "question": "Was bedeutet J-Pop?",
    "answer": "Japanische Popmusik"
  },
  {
    "id": "g2-japan-uebung-6",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: J-Pop",
    "question": "Was bedeutet J-Pop?",
    "options": [
      "Ein Tempel",
      "Ein Fest",
      "Japanische Popmusik",
      "Eine Suppe"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-test-6",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: J-Pop",
    "question": "Was bedeutet J-Pop?",
    "options": [
      "Japanische Popmusik",
      "Ein Tempel",
      "Ein Fest",
      "Eine Suppe"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-karte-7",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Kimono",
    "question": "Was ist ein Kimono?",
    "answer": "Ein traditionelles Gewand"
  },
  {
    "id": "g2-japan-uebung-7",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Kimono",
    "question": "Was ist ein Kimono?",
    "options": [
      "Ein Instrument",
      "Ein Krieger",
      "Ein Gericht",
      "Ein traditionelles Gewand"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-test-7",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Kimono",
    "question": "Was ist ein Kimono?",
    "options": [
      "Ein Instrument",
      "Ein traditionelles Gewand",
      "Ein Krieger",
      "Ein Gericht"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-karte-8",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Yukata",
    "question": "Was ist ein Yukata?",
    "answer": "Ein leichter Kimono"
  },
  {
    "id": "g2-japan-uebung-8",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Yukata",
    "question": "Was ist ein Yukata?",
    "options": [
      "Ein leichter Kimono",
      "Eine Trommel",
      "Ein Baum",
      "Eine Stadt"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-test-8",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Yukata",
    "question": "Was ist ein Yukata?",
    "options": [
      "Eine Trommel",
      "Ein Baum",
      "Ein leichter Kimono",
      "Eine Stadt"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-karte-9",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Samurai",
    "question": "Wer waren Samurai?",
    "answer": "Angehörige des Kriegerstandes"
  },
  {
    "id": "g2-japan-uebung-9",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Samurai",
    "question": "Wer waren Samurai?",
    "options": [
      "Zugführer",
      "Angehörige des Kriegerstandes",
      "Eine Musikgruppe",
      "Eine Nudelsorte"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-test-9",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Samurai",
    "question": "Wer waren Samurai?",
    "options": [
      "Zugführer",
      "Eine Musikgruppe",
      "Eine Nudelsorte",
      "Angehörige des Kriegerstandes"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-karte-10",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Meiji",
    "question": "Was begann ab 1868?",
    "answer": "Eine starke Modernisierung"
  },
  {
    "id": "g2-japan-uebung-10",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Meiji",
    "question": "Was begann ab 1868?",
    "options": [
      "Das Ende aller Feste",
      "Die Erfindung von Reis",
      "Eine starke Modernisierung",
      "Der Bau aller Tempel"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-test-10",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Meiji",
    "question": "Was begann ab 1868?",
    "options": [
      "Eine starke Modernisierung",
      "Das Ende aller Feste",
      "Die Erfindung von Reis",
      "Der Bau aller Tempel"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-karte-11",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Wiederaufbau",
    "question": "Wann endete der Zweite Weltkrieg für Japan?",
    "answer": "1945"
  },
  {
    "id": "g2-japan-uebung-11",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Wiederaufbau",
    "question": "Wann endete der Zweite Weltkrieg für Japan?",
    "options": [
      "1603",
      "1868",
      "1964",
      "1945"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-test-11",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Wiederaufbau",
    "question": "Wann endete der Zweite Weltkrieg für Japan?",
    "options": [
      "1603",
      "1945",
      "1868",
      "1964"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-karte-12",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Religion",
    "question": "Welche Religionen prägen Japan besonders?",
    "answer": "Shintoismus und Buddhismus"
  },
  {
    "id": "g2-japan-uebung-12",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Religion",
    "question": "Welche Religionen prägen Japan besonders?",
    "options": [
      "Shintoismus und Buddhismus",
      "Nur Christentum",
      "Nur Islam",
      "Keine"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-test-12",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Religion",
    "question": "Welche Religionen prägen Japan besonders?",
    "options": [
      "Nur Christentum",
      "Nur Islam",
      "Shintoismus und Buddhismus",
      "Keine"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-karte-13",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Torii",
    "question": "Was ist ein Torii?",
    "answer": "Ein Tor an vielen Shinto-Schreinen"
  },
  {
    "id": "g2-japan-uebung-13",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Torii",
    "question": "Was ist ein Torii?",
    "options": [
      "Eine Suppe",
      "Ein Tor an vielen Shinto-Schreinen",
      "Eine Trommel",
      "Ein Gewand"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-test-13",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Torii",
    "question": "Was ist ein Torii?",
    "options": [
      "Eine Suppe",
      "Eine Trommel",
      "Ein Gewand",
      "Ein Tor an vielen Shinto-Schreinen"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-karte-14",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Buddhismus",
    "question": "Woher kam der Buddhismus ursprünglich?",
    "answer": "Indien"
  },
  {
    "id": "g2-japan-uebung-14",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Buddhismus",
    "question": "Woher kam der Buddhismus ursprünglich?",
    "options": [
      "Japan",
      "Deutschland",
      "Indien",
      "Australien"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-test-14",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Buddhismus",
    "question": "Woher kam der Buddhismus ursprünglich?",
    "options": [
      "Indien",
      "Japan",
      "Deutschland",
      "Australien"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-karte-15",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Hanami",
    "question": "Was betrachten Menschen bei Hanami?",
    "answer": "Kirschblüten"
  },
  {
    "id": "g2-japan-uebung-15",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Hanami",
    "question": "Was betrachten Menschen bei Hanami?",
    "options": [
      "Schneemänner",
      "Autos",
      "Schuhe",
      "Kirschblüten"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-test-15",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Hanami",
    "question": "Was betrachten Menschen bei Hanami?",
    "options": [
      "Schneemänner",
      "Kirschblüten",
      "Autos",
      "Schuhe"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-karte-16",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Obon",
    "question": "An wen wird bei Obon erinnert?",
    "answer": "Verstorbene und Vorfahren"
  },
  {
    "id": "g2-japan-uebung-16",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Obon",
    "question": "An wen wird bei Obon erinnert?",
    "options": [
      "Verstorbene und Vorfahren",
      "Nur Sänger",
      "Nur Sportler",
      "Nur Samurai"
    ],
    "correct": 0
  },
  {
    "id": "g2-japan-test-16",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Obon",
    "question": "An wen wird bei Obon erinnert?",
    "options": [
      "Nur Sänger",
      "Nur Sportler",
      "Verstorbene und Vorfahren",
      "Nur Samurai"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-karte-17",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Tee",
    "question": "Welcher Tee gehört zur Teezeremonie?",
    "answer": "Matcha"
  },
  {
    "id": "g2-japan-uebung-17",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Tee",
    "question": "Welcher Tee gehört zur Teezeremonie?",
    "options": [
      "Kamillentee",
      "Matcha",
      "Früchtetee",
      "Kakao"
    ],
    "correct": 1
  },
  {
    "id": "g2-japan-test-17",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Tee",
    "question": "Welcher Tee gehört zur Teezeremonie?",
    "options": [
      "Kamillentee",
      "Früchtetee",
      "Kakao",
      "Matcha"
    ],
    "correct": 3
  },
  {
    "id": "g2-japan-karte-18",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernkarte: Heute",
    "question": "Welche Aussage stimmt?",
    "answer": "Tradition und modernes Leben bestehen nebeneinander"
  },
  {
    "id": "g2-japan-uebung-18",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Heute",
    "question": "Welche Aussage stimmt?",
    "options": [
      "Alle tragen täglich Kimono",
      "Niemand hört moderne Musik",
      "Tradition und modernes Leben bestehen nebeneinander",
      "Alle glauben genau dasselbe"
    ],
    "correct": 2
  },
  {
    "id": "g2-japan-test-18",
    "subject": "gsel2",
    "topic": "Japan",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Heute",
    "question": "Welche Aussage stimmt?",
    "options": [
      "Tradition und modernes Leben bestehen nebeneinander",
      "Alle tragen täglich Kimono",
      "Niemand hört moderne Musik",
      "Alle glauben genau dasselbe"
    ],
    "correct": 0
  }
];
DEFAULT_CONTENT.push(...JAPAN_CONTENT);

// Natur: Bio – Ökosysteme, Ökosystem Wald und Arbeitsblatt 12 zu Frühblühern.
const BIO_OEKOSYSTEM_CONTENT = [
  {
    "id": "n-eco-lesson-basics",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "lesson",
    "type": "lesson",
    "title": "Ökosysteme – die Grundlagen",
    "summary": "Wie Lebewesen und ihre Umwelt zusammenhängen.",
    "sections": [
      {
        "heading": "Was ist ein Ökosystem?",
        "text": "Ein Ökosystem besteht aus einem Lebensraum (Biotop) und allen Lebewesen darin (Biozönose). Beide beeinflussen sich gegenseitig. Ein Wald ist ein Beispiel."
      },
      {
        "heading": "Lebendige und unbelebte Umwelt",
        "text": "Biotische Faktoren gehen von Lebewesen aus, etwa Konkurrenz um Nahrung oder Schatten durch Bäume. Abiotische Faktoren sind zum Beispiel Licht, Temperatur, Wasser und Boden."
      },
      {
        "heading": "Wer hat welche Aufgabe?",
        "text": "Produzenten sind vor allem grüne Pflanzen: Sie erzeugen mithilfe von Licht Zucker. Konsumenten sind Tiere, die Pflanzen oder andere Tiere fressen. Destruenten (Zersetzer) bauen abgestorbene Reste ab und führen Nährstoffe zurück."
      },
      {
        "heading": "Nahrungskette und Nahrungsnetz",
        "text": "Eine Nahrungskette zeigt, wer wen frisst: zum Beispiel Blatt → Raupe → Meise → Sperber. Viele Nahrungsketten sind miteinander zu einem Nahrungsnetz verbunden."
      }
    ],
    "memory": "Biotop + Biozönose = Ökosystem. Licht, Wasser, Boden und Temperatur sind abiotische Faktoren."
  },
  {
    "id": "n-eco-lesson-forest",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "lesson",
    "type": "lesson",
    "title": "Ökosystem Wald – Stockwerke und Fachwörter",
    "summary": "Die fünf Stockwerke des Waldes und ihre Bedeutung.",
    "sections": [
      {
        "heading": "1. Baumschicht",
        "text": "Die Kronen hoher Bäume bilden die oberste Schicht. Sie fangen viel Sonnenlicht auf und beeinflussen, wie viel Licht unten ankommt."
      },
      {
        "heading": "2. Strauchschicht",
        "text": "Hier wachsen Sträucher und junge Bäume. Vögel finden hier Nahrung, Schutz und Nistplätze."
      },
      {
        "heading": "3. Krautschicht",
        "text": "Hier wachsen unter anderem Gräser, Farne, Blumen und Frühblüher. Für sie ist die Lichtmenge am Waldboden besonders wichtig."
      },
      {
        "heading": "4. Moosschicht",
        "text": "Moose, Pilze und kleine Pflanzen bedecken Teile des Bodens. Die Schicht hält Feuchtigkeit zurück und ist Lebensraum für kleine Tiere."
      },
      {
        "heading": "5. Wurzelschicht",
        "text": "Unter der Erde liegen Wurzeln sowie viele Bodenlebewesen. Wurzeln nehmen Wasser und Mineralstoffe auf und verankern Pflanzen im Boden."
      },
      {
        "heading": "Mischwald, Forst und Monokultur",
        "text": "Im Mischwald wachsen verschiedene Baumarten. Ein Forst ist ein bewirtschafteter Wald. Eine Monokultur besteht überwiegend aus einer Baumart und kann anfälliger gegenüber bestimmten Schäden sein."
      }
    ],
    "memory": "Von oben nach unten: Baum – Strauch – Kraut – Moos – Wurzel."
  },
  {
    "id": "n-eco-lesson-bloom",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "lesson",
    "type": "lesson",
    "title": "Frühblüher – Licht und Temperatur im Wald",
    "summary": "Arbeitsblatt 12: Kurven lesen, Blühzeit und Lebenszyklus verstehen.",
    "sections": [
      {
        "heading": "Die Aufgabe auf dem Arbeitsblatt",
        "text": "Zeichne für die zwölf Monate zwei Linien: die relative Lichtstärke unter dem Laubdach (linke Achse: 0–100 %) und die Temperatur (rechte Achse: 0–25 °C). Im Schaubild darunter sind die Messwerte bereits als Kurven dargestellt."
      },
      {
        "heading": "Was bedeutet „relative Lichtstärke“?",
        "text": "Die Prozentwerte vergleichen das Licht unter den Baumkronen mit dem Licht außerhalb des Waldes. 49 % im März bedeutet: Unter den Kronen kommt ungefähr halb so viel Licht an wie außerhalb des Waldes."
      },
      {
        "heading": "März bis Mai: der wichtige Vergleich",
        "text": "Im März beträgt die relative Lichtstärke 49 % bei 3,6 °C. Im April sind es 33 % bei 5,2 °C. Im Mai nur noch 11 % bei 8,7 °C. Obwohl es wärmer wird, kommt am Waldboden immer weniger Licht an."
      },
      {
        "heading": "Warum blühen Frühblüher so früh?",
        "text": "Im zeitigen Frühjahr tragen viele Laubbäume noch wenig oder kein Laub. Frühblüher nutzen das Licht am Boden und die steigenden Temperaturen, um Blätter zu bilden, zu blühen und Reservestoffe aufzubauen."
      },
      {
        "heading": "Was geschieht danach?",
        "text": "Wenn sich das Blätterdach schließt, fällt weniger Licht auf den Waldboden. Viele Frühblüher ziehen ihre oberirdischen Pflanzenteile im späten Frühjahr ein. Unterirdische Speicherorgane, zum Beispiel Zwiebeln oder Knollen, bleiben erhalten. Im nächsten Frühjahr treiben die Pflanzen wieder aus."
      },
      {
        "heading": "Die Pflanzen aus der Abbildung",
        "text": "Gezeigt werden Märzenbecher, Buschwindröschen, Scharbockskraut, Lerchensporn und Aronstab. Ihre Blühzeiten liegen im Frühjahr, teils schon ab Februar, überwiegend zwischen März und Mai."
      },
      {
        "heading": "Wichtig für Aufgabe 2",
        "text": "Nicht die gesamte Pflanze stirbt im Mai: Bei vielen Frühblühern endet nur die oberirdische Wachstumsphase. Sie überdauern im Boden und können im nächsten Jahr erneut austreiben."
      }
    ],
    "memory": "Vor dem Laubaustrieb: viel Licht am Boden. Ab Mai: dichteres Blätterdach, wenig Licht. Frühblüher nutzen deshalb das frühe Frühjahr.",
    "diagram": "forest-early-bloom"
  },
  {
    "id": "n-eco-practice-card-1",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Biotop",
    "question": "Was ist ein Biotop?",
    "answer": "Der unbelebte Lebensraum eines Ökosystems, zum Beispiel der Waldboden mit seinen Bedingungen."
  },
  {
    "id": "n-eco-practice-1",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Zwei Teile",
    "question": "Woraus besteht ein Ökosystem?",
    "options": [
      "Biotop und Biozönose",
      "Nur aus Tieren",
      "Nur aus Sonnenlicht",
      "Nur aus Pflanzen"
    ],
    "correct": 0
  },
  {
    "id": "n-eco-practice-2",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Abiotischer Faktor",
    "question": "Was ist ein abiotischer Umweltfaktor?",
    "options": [
      "Eine Meise",
      "Ein Pilz",
      "Die Temperatur",
      "Eine Raupe"
    ],
    "correct": 2
  },
  {
    "id": "n-eco-practice-3",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Stockwerke",
    "question": "In welcher Waldschicht blühen viele Frühblüher?",
    "options": [
      "Baumschicht",
      "Krautschicht",
      "Wurzelschicht",
      "Strauchschicht"
    ],
    "correct": 1
  },
  {
    "id": "n-eco-practice-4",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Unter der Erde",
    "question": "Welche Waldschicht liegt überwiegend unter der Erde?",
    "options": [
      "Moosschicht",
      "Baumschicht",
      "Wurzelschicht",
      "Strauchschicht"
    ],
    "correct": 2
  },
  {
    "id": "n-eco-practice-5",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Licht im März",
    "question": "Wie groß ist die relative Lichtstärke im März laut Tabelle?",
    "options": [
      "11 %",
      "49 %",
      "6 %",
      "80 %"
    ],
    "correct": 1
  },
  {
    "id": "n-eco-practice-6",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Licht im Mai",
    "question": "Wie viel Licht erreicht unter dem Kronendach im Mai den Waldboden (relativ)?",
    "options": [
      "49 %",
      "33 %",
      "51 %",
      "11 %"
    ],
    "correct": 3
  },
  {
    "id": "n-eco-practice-7",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Temperatur",
    "question": "Wie ändert sich die mittlere Tagestemperatur von März bis Mai?",
    "options": [
      "Sie steigt von 3,6 °C auf 8,7 °C.",
      "Sie fällt von 8,7 °C auf 3,6 °C.",
      "Sie bleibt immer gleich.",
      "Sie sinkt auf unter 0 °C."
    ],
    "correct": 0
  },
  {
    "id": "n-eco-practice-8",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Dichtes Blätterdach",
    "question": "Warum erreicht im Mai deutlich weniger Licht den Waldboden?",
    "options": [
      "Weil die Bäume mehr Blätter tragen.",
      "Weil die Sonne nicht mehr scheint.",
      "Weil die Temperatur sinkt.",
      "Weil es nachts nie dunkel wird."
    ],
    "correct": 0
  },
  {
    "id": "n-eco-practice-card-2",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Überdauern",
    "question": "Wie überleben viele Frühblüher nach dem Einziehen ihrer Blätter?",
    "answer": "Sie überdauern zum Beispiel mit Zwiebeln, Knollen oder unterirdischen Sprossen, in denen Reservestoffe gespeichert sind."
  },
  {
    "id": "n-eco-practice-9",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Sommerwerte",
    "question": "In welchen Monaten zeigt die Tabelle den kleinsten Lichtwert von 6 %?",
    "options": [
      "Mai und Juni",
      "Juni und Juli",
      "August und September",
      "Januar und Februar"
    ],
    "correct": 1
  },
  {
    "id": "n-eco-practice-10",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Pflanzen erkennen",
    "question": "Welche Pflanze steht auf dem Arbeitsblatt?",
    "options": [
      "Sonnenblume",
      "Mais",
      "Märzenbecher",
      "Kaktus"
    ],
    "correct": 2
  },
  {
    "id": "n-eco-practice-11",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Was ist richtig?",
    "question": "Was bedeutet es, wenn viele Frühblüher im Mai ihren Lebenszyklus „abschließen“?",
    "options": [
      "Alle Pflanzen sind endgültig tot.",
      "Sie wachsen ab sofort nur im Winter.",
      "Die oberirdische Wachstumsphase endet; sie überdauern unter der Erde.",
      "Sie brauchen nie wieder Licht."
    ],
    "correct": 2
  },
  {
    "id": "n-eco-practice-12",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "mcq",
    "title": "Kurven einzeichnen",
    "question": "Welche Achsen gehören zu den beiden Kurven?",
    "options": [
      "Links 0–100 % Licht, rechts 0–25 °C Temperatur.",
      "Links 0–25 % Licht, rechts 0–100 °C Temperatur.",
      "Beide Kurven zeigen nur Prozent.",
      "Beide Kurven zeigen nur Temperaturen."
    ],
    "correct": 0
  },
  {
    "id": "n-eco-quiz-1",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 1 – Ökosystem",
    "question": "Was beschreibt ein Ökosystem?",
    "options": [
      "Nur ein Tier",
      "Lebewesen und ihr Lebensraum mit ihren Wechselwirkungen",
      "Nur einen Fluss",
      "Eine einzelne Pflanze"
    ],
    "correct": 1
  },
  {
    "id": "n-eco-quiz-2",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 2 – Wald",
    "question": "Wo wachsen viele Waldblumen und Frühblüher?",
    "options": [
      "In der Baumschicht",
      "In der Strauchschicht",
      "In der Krautschicht",
      "Oberhalb aller Baumkronen"
    ],
    "correct": 2
  },
  {
    "id": "n-eco-quiz-3",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 3 – Faktoren",
    "question": "Welcher dieser Faktoren ist abiotisch?",
    "options": [
      "Konkurrenz zwischen Pflanzen",
      "Licht",
      "Räuber-Beute-Beziehung",
      "Ein Insekt"
    ],
    "correct": 1
  },
  {
    "id": "n-eco-quiz-4",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 4 – März",
    "question": "Welche Werte gehören zum März?",
    "options": [
      "49 % Licht und 3,6 °C",
      "11 % Licht und 8,7 °C",
      "6 % Licht und 16,2 °C",
      "51 % Licht und 1,9 °C"
    ],
    "correct": 0
  },
  {
    "id": "n-eco-quiz-5",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 5 – Mai",
    "question": "Welche Werte gehören zum Mai?",
    "options": [
      "33 % und 5,2 °C",
      "49 % und 3,6 °C",
      "11 % und 8,7 °C",
      "34 % und 10,3 °C"
    ],
    "correct": 2
  },
  {
    "id": "n-eco-quiz-6",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 6 – Zusammenhang",
    "question": "Warum wird es unter Laubbäumen von März bis Mai trotz steigender Temperatur dunkler?",
    "options": [
      "Weil es im Mai schneit.",
      "Weil die Bäume neue Blätter tragen und Licht abfangen.",
      "Weil Frühblüher das Licht verbrauchen.",
      "Weil die Tage kürzer werden."
    ],
    "correct": 1
  },
  {
    "id": "n-eco-quiz-7",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 7 – Frühblüher",
    "question": "Warum treiben Frühblüher schon im zeitigen Frühjahr aus?",
    "options": [
      "Dann ist der Waldboden unter noch kahlen Bäumen vergleichsweise hell.",
      "Dann wachsen keine Bäume mehr.",
      "Dann ist der Boden am heißesten.",
      "Dann gibt es überhaupt keinen Schatten."
    ],
    "correct": 0
  },
  {
    "id": "n-eco-quiz-8",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 8 – Pflanzen",
    "question": "Welche Pflanzengruppe passt zum Arbeitsblatt?",
    "options": [
      "Mais, Kürbis, Tomate",
      "Märzenbecher, Scharbockskraut, Buschwindröschen",
      "Kaktus, Palme, Agave",
      "Weizen, Roggen, Hafer"
    ],
    "correct": 1
  },
  {
    "id": "n-eco-quiz-9",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 9 – Sommer",
    "question": "Welchen Lichtwert zeigt die Tabelle für Juli?",
    "options": [
      "51 %",
      "34 %",
      "6 %",
      "47 %"
    ],
    "correct": 2
  },
  {
    "id": "n-eco-quiz-10",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 10 – Lebenszyklus",
    "question": "Was geschieht nach der frühen Wachstumsphase mit vielen Frühblühern?",
    "options": [
      "Sie überdauern mit unterirdischen Speicherorganen.",
      "Sie werden zu Bäumen.",
      "Sie sterben aus.",
      "Sie blühen das ganze Jahr ohne Pause."
    ],
    "correct": 0
  },
  {
    "id": "n-eco-quiz-11",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test 11 – Kurven",
    "question": "Welche Aussage über die beiden Kurven ist richtig?",
    "options": [
      "Beide Kurven haben die gleiche Einheit.",
      "Die Lichtstärke sinkt stark im Frühjahr, während die Temperatur steigt.",
      "Im Juli ist die Lichtstärke am größten.",
      "Die Temperatur bleibt von Januar bis Dezember gleich."
    ],
    "correct": 1
  }
];

// Arbeitsblatt 31 – Borkenkäfer (Natur, Bio – Ökosysteme)
BIO_OEKOSYSTEM_CONTENT.push(...[
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Borkenkäfer können den Wald schädigen",
    "summary": "Arbeitsblatt 31: Waldformen A, B und C vergleichen und den Wald schützen.",
    "sections": [
      {
        "heading": "Was sind Borkenkäfer?",
        "text": "Borkenkäfer sind kleine Käfer. Viele Arten leben unter der Baumrinde. Sie können Bäume so stark schädigen, dass sie absterben."
      },
      {
        "heading": "Warum können sich gesunde Bäume besser wehren?",
        "text": "Zusatzwissen: Eine gesunde Fichte kann eindringende Käfer mit klebrigem Harz abwehren. Bei Wassermangel oder Schäden gelingt ihr das schlechter."
      },
      {
        "heading": "Aufgabe 1A – Fichtenreinbestand",
        "text": "Reiner Fichtenwald. Kühl, viel Regen. 2 kranke Bäume (Borkenkäfer), 61 gesunde Bäume. Der Wald ist gesund. Warum? Die Fichten bekommen genug Wasser und können sich besser wehren. Bei kühlem Wetter vermehren sich die Käfer langsamer."
      },
      {
        "heading": "Aufgabe 1B – Wald nach Sturmwurf oder Schneebruch",
        "text": "Reiner Fichtenwald, nach einem Sturm beschädigt. Warm, wenig Regen. 34 kranke Bäume (Borkenkäfer), 29 gesunde Bäume. Der Wald ist krank. Warum? Beschädigte und trockene Fichten können sich schlechter wehren. Bei Wärme vermehren sich die Käfer schnell. Sie finden leicht weitere Fichten."
      },
      {
        "heading": "Aufgabe 1C – Naturnaher Mischwald",
        "text": "Naturnaher Mischwald. Warm, wenig Regen. 1 kranker Baum (Borkenkäfer), 24 gesunde Laubbäume und 38 gesunde Nadelbäume. Der Wald ist gesund. Warum? Zwischen den Fichten stehen andere Baumarten. Die Fichtenborkenkäfer finden dadurch schwerer eine weitere passende Fichte."
      },
      {
        "heading": "Aufgabe 2 – Was hilft gegen eine Massenvermehrung?",
        "text": "Lösung von der Tafel: Kranke und abgebrochene Bäume entfernen. Laubbäume dazupflanzen. Borkenkäferfallen aufstellen. Fachlicher Hinweis: Lockstofffallen zeigen, wie viele Käfer unterwegs sind. Sie dienen vor allem der Überwachung und können eine Massenvermehrung nicht allein verhindern. Befallene Bäume sollten rechtzeitig erkannt und das befallene Holz entfernt werden. (Quelle: Bayerische Landesanstalt für Wald und Forstwirtschaft.)"
      }
    ],
    "memory": "Kühl und feucht: wenige Käfer. Warm, trocken und viele geschädigte Fichten: viele Käfer. Mischwald: weniger passende Bäume für die Käfer."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-card-1",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Fichtenreinbestand",
    "question": "Was ist ein Fichtenreinbestand?",
    "answer": "Ein Wald, in dem nur Fichten wachsen."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-card-2",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wald A",
    "question": "Warum sind in Wald A nur wenige Fichten befallen?",
    "answer": "Die Fichten haben genug Wasser und können sich besser wehren. Bei kühlem Wetter vermehren sich die Käfer langsamer."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-card-3",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wald B",
    "question": "Warum sind nach Sturmwurf oder Schneebruch viele Fichten befallen?",
    "answer": "Beschädigte und trockene Fichten können sich schlecht wehren. Bei Wärme vermehren sich die Käfer schnell. Viele Fichten stehen dicht zusammen, deshalb finden die Käfer leicht weitere Bäume."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-card-4",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wald C",
    "question": "Warum sind im Mischwald weniger Bäume befallen?",
    "answer": "Zwischen den Fichten stehen andere Baumarten. Die Fichtenborkenkäfer können nicht jede Baumart nutzen und finden schwerer eine passende Fichte."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-card-5",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wald schützen",
    "question": "Welche Maßnahmen stehen an der Tafel und wozu dienen die Fallen?",
    "answer": "Tafel: Kranke und abgebrochene Bäume entfernen, Laubbäume dazupflanzen und Borkenkäferfallen aufstellen. Fallen dienen vor allem der Überwachung. Allein können sie eine Massenvermehrung nicht stoppen."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Wald A",
    "question": "Warum gibt es in Wald A nur wenige befallene Fichten?",
    "options": [
      "Die Fichten haben genug Wasser. Bei kühlem Wetter vermehren sich die Käfer langsamer.",
      "Es ist heiß und trocken.",
      "Alle Bäume sind umgestürzt."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Wald B",
    "question": "Welche Bedingungen fördern in Wald B die Massenvermehrung?",
    "options": [
      "Kälte und viel Regen.",
      "Wärme, wenig Regen und beschädigte Bäume.",
      "Viele verschiedene Baumarten."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Gesunde Bäume",
    "question": "Welche Bäume können bei einer Massenvermehrung in Wald B befallen werden?",
    "options": [
      "Nur Laubbäume.",
      "Nur bereits kranke Fichten.",
      "Auch gesunde Fichten."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Wald C",
    "question": "Warum breiten sich die Käfer im Mischwald schlechter aus?",
    "options": [
      "Die Käfer finden zwischen den anderen Baumarten schwerer eine passende Fichte.",
      "Dort regnet es laut Bild ständig.",
      "Dort wachsen nur Fichten."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Übung: Wald schützen",
    "question": "Welche drei Maßnahmen stehen an der Tafel?",
    "options": [
      "Nur Fichten pflanzen und kranke Bäume stehen lassen.",
      "Kranke und abgebrochene Bäume entfernen, Laubbäume dazupflanzen, Borkenkäferfallen aufstellen.",
      "Gesunde Laubbäume entfernen und mehr Fichten pflanzen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Wald A",
    "question": "Warum gibt es in Wald A nur wenige befallene Fichten?",
    "options": [
      "Die Fichten haben genug Wasser. Bei kühlem Wetter vermehren sich die Käfer langsamer.",
      "Es ist heiß und trocken.",
      "Alle Bäume sind umgestürzt."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Wald B",
    "question": "Welche Bedingungen fördern in Wald B die Massenvermehrung?",
    "options": [
      "Kälte und viel Regen.",
      "Wärme, wenig Regen und beschädigte Bäume.",
      "Viele verschiedene Baumarten."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Gesunde Bäume",
    "question": "Welche Bäume können bei einer Massenvermehrung in Wald B befallen werden?",
    "options": [
      "Nur Laubbäume.",
      "Nur bereits kranke Fichten.",
      "Auch gesunde Fichten."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Wald C",
    "question": "Warum breiten sich die Käfer im Mischwald schlechter aus?",
    "options": [
      "Die Käfer finden zwischen den anderen Baumarten schwerer eine passende Fichte.",
      "Dort regnet es laut Bild ständig.",
      "Dort wachsen nur Fichten."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Test: Wald schützen",
    "question": "Welche drei Maßnahmen stehen an der Tafel?",
    "options": [
      "Nur Fichten pflanzen und kranke Bäume stehen lassen.",
      "Kranke und abgebrochene Bäume entfernen, Laubbäume dazupflanzen, Borkenkäferfallen aufstellen.",
      "Gesunde Laubbäume entfernen und mehr Fichten pflanzen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "type": "mcq",
    "kind": "practice",
    "id": "n-eco-borkenkaefer-practice-6",
    "title": "Warum sind trockene Fichten gefährdet?",
    "question": "Warum können Borkenkäfer trockene oder beschädigte Fichten leichter befallen?",
    "options": [
      "Weil die Fichten sich schlechter gegen die Käfer wehren können.",
      "Weil trockene Fichten zu Laubbäumen werden.",
      "Weil sich die Käfer nur bei Frost vermehren."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "type": "mcq",
    "kind": "quiz",
    "id": "n-eco-borkenkaefer-quiz-6",
    "title": "Warum sind trockene Fichten gefährdet?",
    "question": "Warum können Borkenkäfer trockene oder beschädigte Fichten leichter befallen?",
    "options": [
      "Weil die Fichten sich schlechter gegen die Käfer wehren können.",
      "Weil trockene Fichten zu Laubbäumen werden.",
      "Weil sich die Käfer nur bei Frost vermehren."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-card-tafel-0",
    "kind": "practice",
    "type": "flashcard",
    "title": "A – Tafelantwort",
    "question": "Beschreibe Wald A wie an der Tafel.",
    "answer": "Reiner Fichtenwald; kühl, viel Regen; 2 kranke, 61 gesunde Bäume. Der Wald ist gesund."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-card-tafel-1",
    "kind": "practice",
    "type": "flashcard",
    "title": "B – Tafelantwort",
    "question": "Beschreibe Wald B wie an der Tafel.",
    "answer": "Reiner Fichtenwald nach Sturm; warm, wenig Regen; 34 kranke, 29 gesunde Bäume. Der Wald ist krank."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-card-tafel-2",
    "kind": "practice",
    "type": "flashcard",
    "title": "C – Tafelantwort",
    "question": "Beschreibe Wald C wie an der Tafel.",
    "answer": "Naturnaher Mischwald; warm, wenig Regen; 1 kranker Baum, 24 gesunde Laubbäume, 38 gesunde Nadelbäume. Der Wald ist gesund."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-tafel-0",
    "kind": "practice",
    "type": "mcq",
    "title": "Wald A: Wie viele Bäume sind krank und gesund?",
    "question": "Wald A: Wie viele Bäume sind krank und gesund?",
    "options": [
      "2 krank, 61 gesund",
      "34 krank, 29 gesund",
      "1 krank, 62 gesund"
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-tafel-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Wald B: Wie viele Bäume sind krank und gesund?",
    "question": "Wald B: Wie viele Bäume sind krank und gesund?",
    "options": [
      "2 krank, 61 gesund",
      "34 krank, 29 gesund",
      "1 krank, 62 gesund"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-tafel-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Wald C: Wie viele Bäume sind gesund?",
    "question": "Wald C: Wie viele Bäume sind gesund?",
    "options": [
      "24 Nadelbäume, 38 Laubbäume",
      "29 Fichten",
      "24 Laubbäume, 38 Nadelbäume"
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-practice-tafel-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Welcher Wald ist laut Tafel krank?",
    "question": "Welcher Wald ist laut Tafel krank?",
    "options": [
      "Wald A",
      "Wald B",
      "Wald C"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-tafel-0",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wald A: Wie viele Bäume sind krank und gesund?",
    "question": "Wald A: Wie viele Bäume sind krank und gesund?",
    "options": [
      "2 krank, 61 gesund",
      "34 krank, 29 gesund",
      "1 krank, 62 gesund"
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-tafel-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wald B: Wie viele Bäume sind krank und gesund?",
    "question": "Wald B: Wie viele Bäume sind krank und gesund?",
    "options": [
      "2 krank, 61 gesund",
      "34 krank, 29 gesund",
      "1 krank, 62 gesund"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-tafel-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wald C: Wie viele Bäume sind gesund?",
    "question": "Wald C: Wie viele Bäume sind gesund?",
    "options": [
      "24 Nadelbäume, 38 Laubbäume",
      "29 Fichten",
      "24 Laubbäume, 38 Nadelbäume"
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-borkenkaefer-quiz-tafel-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welcher Wald ist laut Tafel krank?",
    "question": "Welcher Wald ist laut Tafel krank?",
    "options": [
      "Wald A",
      "Wald B",
      "Wald C"
    ],
    "correct": 1
  }
]);
// Arbeitsblatt S. 57 – Der Wald hat viele Funktionen
BIO_OEKOSYSTEM_CONTENT.push(...[
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Der Wald hat viele Funktionen",
    "summary": "Arbeitsblatt Seite 57: Schutzfunktion, Nutzfunktion, Kleinklima und Luftgüte.",
    "sections": [
      {
        "heading": "Aufgabe 1 – Was bedeuten die Funktionen?",
        "text": "Schutzfunktion: Der Wald schützt Menschen, Tiere und Umwelt. Nutzfunktion: Der Wald liefert uns wichtige Dinge und bietet Platz zum Leben und Erholen. Manche Funktionen passen in mehrere Bereiche. Die folgende Einteilung ist ein Lösungsvorschlag zum Arbeitsblatt."
      },
      {
        "heading": "Schutzfunktion – Wind, Lawinen und Hochwasser",
        "text": "Wind: Bäume bremsen den Wind. Lawinen: Bergwälder können die Gefahr von Schneelawinen verringern. Hochwasser: Waldboden nimmt Wasser auf und verzögert den Abfluss."
      },
      {
        "heading": "Schutzfunktion – Klima und Boden, Lärm, Luftreinhaltung",
        "text": "Klima und Boden: Der Wald gleicht Temperaturen aus. Wurzeln halten den Boden fest. Lärm: Ein Wald kann Geräusche dämpfen. Luftreinhaltung (Filter): Blätter und Nadeln halten Staub fest."
      },
      {
        "heading": "Nutzfunktion – Sauerstoff, Wasser und Holz",
        "text": "Sauerstoff: Bäume geben bei der Fotosynthese Sauerstoff ab. Wasser: Der Waldboden speichert und filtert Regenwasser. Holz: Menschen nutzen Holz zum Bauen, für Möbel, Papier und zum Heizen."
      },
      {
        "heading": "Nutzfunktion – Natur, Lebensraum und Erholung",
        "text": "Natur: Wir können die Natur erleben. Lebensraum: Tiere und Pflanzen finden Nahrung und Schutz. Erholung: Menschen können im Wald spazieren gehen und sich erholen. Natur und Lebensraum sind zugleich Schutzfunktionen."
      },
      {
        "heading": "Aufgabe 2 – Kleinklima im Sommer",
        "text": "Kleinklima ist das Klima an einem kleinen Ort, zum Beispiel im Wald. An heißen Sommertagen ist es im Wald mehrere Grad kühler. Kühle Luft strömt aus dem Wald in die Umgebung. Stadtwälder und Parks helfen dadurch besonders an heißen Tagen."
      },
      {
        "heading": "Aufgabe 2 – Luftgüte",
        "text": "Luftgüte bedeutet, wie sauber die Luft ist. Der Wald filtert Staub. Laut Arbeitsblatt ist Stadtluft etwa 100-mal stärker mit Staub belastet als die Luft in der freien Landschaft. Das Arbeitsblatt nennt außerdem bis zu 70 Tonnen Staub pro Hektar Wald und Jahr. Das sind Beispielwerte aus dem Arbeitsblatt, keine allgemein gültigen Zahlen. Die tatsächliche Menge hängt unter anderem von Ort, Luftbelastung und Baumarten ab. Blätter können auch Schadstoffe wie Schwefeldioxid aufnehmen."
      },
      {
        "heading": "Aufgabe 2 – Kleinklima im Winter",
        "text": "Der Wald gleicht tiefe Temperaturen aus. Schon ein kleines Waldstück kann verhindern, dass sich auf benachbarten Feldern besonders kalte Stellen bilden (Kaltluftinseln)."
      }
    ],
    "memory": "Der Wald schützt, liefert wichtige Dinge, bietet Lebensraum und Erholung. Er kühlt im Sommer, gleicht Kälte im Winter aus und reinigt die Luft."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-1",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Schutzfunktion",
    "question": "Was bedeutet Schutzfunktion?",
    "answer": "Der Wald schützt Menschen, Tiere und Umwelt."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-2",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Nutzfunktion",
    "question": "Was bedeutet Nutzfunktion?",
    "answer": "Der Wald liefert wichtige Dinge und bietet Platz zum Leben und Erholen."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-3",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wind und Lawinen",
    "question": "Wie schützt der Wald vor Wind und Lawinen?",
    "answer": "Bäume bremsen den Wind. Bergwälder können die Lawinengefahr verringern."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-4",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Hochwasser",
    "question": "Wie kann der Wald vor Hochwasser schützen?",
    "answer": "Der Waldboden nimmt Wasser auf. Es fließt langsamer ab."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-5",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Klima und Boden",
    "question": "Wie schützt der Wald Klima und Boden?",
    "answer": "Er gleicht Temperaturen aus. Wurzeln halten den Boden fest."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-6",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Lärm und Luft",
    "question": "Was bewirkt der Wald bei Lärm und Staub?",
    "answer": "Er kann Geräusche dämpfen und Staub aus der Luft filtern."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-7",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Sauerstoff, Wasser, Holz",
    "question": "Was liefert uns der Wald?",
    "answer": "Sauerstoff, Wasser (Speicherung und Filterung) und Holz."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-8",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Natur, Lebensraum, Erholung",
    "question": "Wofür brauchen Menschen, Tiere und Pflanzen den Wald?",
    "answer": "Menschen erleben die Natur und erholen sich. Tiere und Pflanzen finden dort Lebensraum."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-9",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Sommer",
    "question": "Wie beeinflusst der Wald die Temperatur im Sommer?",
    "answer": "Im Wald ist es mehrere Grad kühler. Kühle Luft strömt in die Umgebung."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-10",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Winter",
    "question": "Wie hilft der Wald im Winter?",
    "answer": "Er gleicht tiefe Temperaturen aus und kann Kaltluftinseln auf Feldern verhindern."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-11",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Luftgüte",
    "question": "Wie verbessert der Wald die Luftgüte?",
    "answer": "Er filtert Staub und bindet Schadstoffe wie Schwefeldioxid."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-card-12",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Zahlen",
    "question": "Welche Zahlen nennt das Arbeitsblatt zum Staub?",
    "answer": "Laut Arbeitsblatt: Stadtluft etwa 100-mal stärker staubbelastet; ein Hektar Wald bis zu 70 Tonnen Staub pro Jahr. Die tatsächlichen Werte sind je nach Ort und Bedingungen unterschiedlich."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Schutzfunktion?",
    "question": "Was bedeutet Schutzfunktion?",
    "options": [
      "Der Wald schützt Menschen, Tiere und Umwelt.",
      "Der Wald liefert nur Holz.",
      "Der Wald ist ein Spielzeug."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Funktion hat der Wald beim Wind?",
    "question": "Welche Funktion hat der Wald beim Wind?",
    "options": [
      "Er macht den Wind stärker.",
      "Er bremst den Wind.",
      "Er erzeugt Stürme."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie hilft der Wald gegen Hochwasser?",
    "question": "Wie hilft der Wald gegen Hochwasser?",
    "options": [
      "Er lässt alles Wasser sofort abfließen.",
      "Er erzeugt Regen.",
      "Sein Boden nimmt Wasser auf und verzögert den Abfluss."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Was halten Baumwurzeln fest?",
    "question": "Was halten Baumwurzeln fest?",
    "options": [
      "Den Boden.",
      "Den Wind.",
      "Die Wolken."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie hilft der Wald bei Lawinen?",
    "question": "Wie hilft der Wald bei Lawinen?",
    "options": [
      "Er macht Schnee wärmer.",
      "Bergwälder können die Lawinengefahr verringern.",
      "Er verursacht Lawinen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-6",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie wirkt der Wald auf Lärm?",
    "question": "Wie wirkt der Wald auf Lärm?",
    "options": [
      "Er kann Geräusche dämpfen.",
      "Er macht jedes Geräusch lauter.",
      "Er hat immer völlige Stille."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-7",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Dinge liefert oder speichert der Wald?",
    "question": "Welche Dinge liefert oder speichert der Wald?",
    "options": [
      "Plastik und Metall.",
      "Nur Sand.",
      "Sauerstoff, Wasser und Holz."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-8",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bietet der Wald Tieren und Pflanzen?",
    "question": "Was bietet der Wald Tieren und Pflanzen?",
    "options": [
      "Lebensraum.",
      "Nur Straßen.",
      "Keinen Schutz."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-9",
    "kind": "practice",
    "type": "mcq",
    "title": "Warum gehen Menschen zur Erholung in den Wald?",
    "question": "Warum gehen Menschen zur Erholung in den Wald?",
    "options": [
      "Um mehr Staub einzuatmen.",
      "Um Natur zu erleben und sich zu erholen.",
      "Um den Wald zu zerstören."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-10",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie ist die Luft im Wald an heißen Sommertagen?",
    "question": "Wie ist die Luft im Wald an heißen Sommertagen?",
    "options": [
      "Mehrere Grad wärmer.",
      "Immer gleich warm.",
      "Mehrere Grad kühler."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-11",
    "kind": "practice",
    "type": "mcq",
    "title": "Warum sind Stadtwälder und Parks im Sommer hilfreich?",
    "question": "Warum sind Stadtwälder und Parks im Sommer hilfreich?",
    "options": [
      "Kühle Luft strömt in die Umgebung.",
      "Sie heizen die Stadt auf.",
      "Sie verhindern jeden Regen."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-12",
    "kind": "practice",
    "type": "mcq",
    "title": "Was macht der Wald im Winter?",
    "question": "Was macht der Wald im Winter?",
    "options": [
      "Er verstärkt jede Kälte.",
      "Er gleicht tiefe Temperaturen aus.",
      "Er hat keinen Einfluss auf Temperaturen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-13",
    "kind": "practice",
    "type": "mcq",
    "title": "Was filtern oder binden Blätter?",
    "question": "Was filtern oder binden Blätter?",
    "options": [
      "Nur Wasser.",
      "Nur Licht.",
      "Staub und Schadstoffe wie Schwefeldioxid."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-14",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie viel Staub kann ein Hektar Wald laut Arbeitsblatt pro Jahr aufnehmen? (Beispielwert)",
    "question": "Wie viel Staub kann ein Hektar Wald laut Arbeitsblatt pro Jahr aufnehmen? (Beispielwert)",
    "options": [
      "Bis zu 70 Tonnen.",
      "Bis zu 7 Kilogramm.",
      "Bis zu 100 Tonnen."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-15",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie stark ist Stadtluft laut Arbeitsblatt mit Staub belastet? (Beispielwert)",
    "question": "Wie stark ist Stadtluft laut Arbeitsblatt mit Staub belastet? (Beispielwert)",
    "options": [
      "Etwa halb so stark wie in freier Landschaft.",
      "Etwa 100-mal stärker als in freier Landschaft.",
      "Genau gleich stark."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-16",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Kleinklima?",
    "question": "Was bedeutet Kleinklima?",
    "options": [
      "Das Klima auf der ganzen Erde.",
      "Das Wetter im Weltall.",
      "Das Klima an einem kleinen Ort, zum Beispiel im Wald."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-17",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Luftgüte?",
    "question": "Was bedeutet Luftgüte?",
    "options": [
      "Wie sauber die Luft ist.",
      "Wie schwer die Bäume sind.",
      "Wie viele Tage der Monat hat."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-practice-18",
    "kind": "practice",
    "type": "mcq",
    "title": "Was kann der Wald im Winter auf benachbarten Feldern verhindern?",
    "question": "Was kann der Wald im Winter auf benachbarten Feldern verhindern?",
    "options": [
      "Jeden Schneefall.",
      "Die Bildung besonders kalter Stellen (Kaltluftinseln).",
      "Das Wachstum aller Pflanzen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Schutzfunktion?",
    "question": "Was bedeutet Schutzfunktion?",
    "options": [
      "Der Wald schützt Menschen, Tiere und Umwelt.",
      "Der Wald liefert nur Holz.",
      "Der Wald ist ein Spielzeug."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Funktion hat der Wald beim Wind?",
    "question": "Welche Funktion hat der Wald beim Wind?",
    "options": [
      "Er macht den Wind stärker.",
      "Er bremst den Wind.",
      "Er erzeugt Stürme."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie hilft der Wald gegen Hochwasser?",
    "question": "Wie hilft der Wald gegen Hochwasser?",
    "options": [
      "Er lässt alles Wasser sofort abfließen.",
      "Er erzeugt Regen.",
      "Sein Boden nimmt Wasser auf und verzögert den Abfluss."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was halten Baumwurzeln fest?",
    "question": "Was halten Baumwurzeln fest?",
    "options": [
      "Den Boden.",
      "Den Wind.",
      "Die Wolken."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie hilft der Wald bei Lawinen?",
    "question": "Wie hilft der Wald bei Lawinen?",
    "options": [
      "Er macht Schnee wärmer.",
      "Bergwälder können die Lawinengefahr verringern.",
      "Er verursacht Lawinen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-6",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie wirkt der Wald auf Lärm?",
    "question": "Wie wirkt der Wald auf Lärm?",
    "options": [
      "Er kann Geräusche dämpfen.",
      "Er macht jedes Geräusch lauter.",
      "Er hat immer völlige Stille."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-7",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Dinge liefert oder speichert der Wald?",
    "question": "Welche Dinge liefert oder speichert der Wald?",
    "options": [
      "Plastik und Metall.",
      "Nur Sand.",
      "Sauerstoff, Wasser und Holz."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-8",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bietet der Wald Tieren und Pflanzen?",
    "question": "Was bietet der Wald Tieren und Pflanzen?",
    "options": [
      "Lebensraum.",
      "Nur Straßen.",
      "Keinen Schutz."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-9",
    "kind": "quiz",
    "type": "mcq",
    "title": "Warum gehen Menschen zur Erholung in den Wald?",
    "question": "Warum gehen Menschen zur Erholung in den Wald?",
    "options": [
      "Um mehr Staub einzuatmen.",
      "Um Natur zu erleben und sich zu erholen.",
      "Um den Wald zu zerstören."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-10",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie ist die Luft im Wald an heißen Sommertagen?",
    "question": "Wie ist die Luft im Wald an heißen Sommertagen?",
    "options": [
      "Mehrere Grad wärmer.",
      "Immer gleich warm.",
      "Mehrere Grad kühler."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-11",
    "kind": "quiz",
    "type": "mcq",
    "title": "Warum sind Stadtwälder und Parks im Sommer hilfreich?",
    "question": "Warum sind Stadtwälder und Parks im Sommer hilfreich?",
    "options": [
      "Kühle Luft strömt in die Umgebung.",
      "Sie heizen die Stadt auf.",
      "Sie verhindern jeden Regen."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-12",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was macht der Wald im Winter?",
    "question": "Was macht der Wald im Winter?",
    "options": [
      "Er verstärkt jede Kälte.",
      "Er gleicht tiefe Temperaturen aus.",
      "Er hat keinen Einfluss auf Temperaturen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-13",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was filtern oder binden Blätter?",
    "question": "Was filtern oder binden Blätter?",
    "options": [
      "Nur Wasser.",
      "Nur Licht.",
      "Staub und Schadstoffe wie Schwefeldioxid."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-14",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie viel Staub kann ein Hektar Wald laut Arbeitsblatt pro Jahr aufnehmen? (Beispielwert)",
    "question": "Wie viel Staub kann ein Hektar Wald laut Arbeitsblatt pro Jahr aufnehmen? (Beispielwert)",
    "options": [
      "Bis zu 70 Tonnen.",
      "Bis zu 7 Kilogramm.",
      "Bis zu 100 Tonnen."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-15",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie stark ist Stadtluft laut Arbeitsblatt mit Staub belastet? (Beispielwert)",
    "question": "Wie stark ist Stadtluft laut Arbeitsblatt mit Staub belastet? (Beispielwert)",
    "options": [
      "Etwa halb so stark wie in freier Landschaft.",
      "Etwa 100-mal stärker als in freier Landschaft.",
      "Genau gleich stark."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-16",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Kleinklima?",
    "question": "Was bedeutet Kleinklima?",
    "options": [
      "Das Klima auf der ganzen Erde.",
      "Das Wetter im Weltall.",
      "Das Klima an einem kleinen Ort, zum Beispiel im Wald."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-17",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Luftgüte?",
    "question": "Was bedeutet Luftgüte?",
    "options": [
      "Wie sauber die Luft ist.",
      "Wie schwer die Bäume sind.",
      "Wie viele Tage der Monat hat."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldfunktionen-quiz-18",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was kann der Wald im Winter auf benachbarten Feldern verhindern?",
    "question": "Was kann der Wald im Winter auf benachbarten Feldern verhindern?",
    "options": [
      "Jeden Schneefall.",
      "Die Bildung besonders kalter Stellen (Kaltluftinseln).",
      "Das Wachstum aller Pflanzen."
    ],
    "correct": 1
  }
]);
// Arbeitsblätter Stadtgrün und Stoffkreisläufe – 10.12.2026
BIO_OEKOSYSTEM_CONTENT.push(...[
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Parks – grüne Lungen der Stadt",
    "summary": "Arbeitsblatt: Stadt und Park vergleichen, Luftaustausch erklären und die Bedeutung der Parks begründen.",
    "sections": [
      {
        "heading": "Aufgabe A1 – Vergleich im Sommer",
        "text": "h = höher, n = niedriger. Reihenfolge: Innenstadt (City) / Park. Abgase und Staub: h / n. Sauerstoff: n / h. CO₂: h / n. Temperatur: h / n. Luftfeuchtigkeit: n / h. Für das Arbeitsblatt merken: Im Park ist die Sauerstoffmenge höher und die CO₂-Menge niedriger."
      },
      {
        "heading": "A1 – Was sagt die Tabelle aus?",
        "text": "Parks machen das Leben in der Stadt angenehmer. Dort ist es im Sommer oft kühler, die Luft ist feuchter und Pflanzen können Staub aus der Luft abfangen."
      },
      {
        "heading": "Warum ist es im Park kühler?",
        "text": "Bäume geben Schatten. Über ihre Blätter verdunstet Wasser. Diese Verdunstung kühlt die Umgebung. Straßen und Häuser speichern dagegen viel Wärme."
      },
      {
        "heading": "Aufgabe A2 – Luftaustausch in der Nacht",
        "text": "Besonders in klaren, windschwachen Nächten kann sich der grüne Stadtrand stärker abkühlen als die Innenstadt. Im vereinfachten Bild steigt warme Luft über der Stadt auf und strömt oben nach außen. Kühlere Luft kann am Boden vom Stadtrand in die Stadt nachströmen. Das kann die Stadt abkühlen. Nicht jede Nacht verläuft der Luftaustausch so."
      },
      {
        "heading": "Aufgabe A3 – Warum grüne Lungen?",
        "text": "Bei der Fotosynthese nehmen Pflanzen mithilfe von Licht Kohlendioxid (CO₂) auf und geben Sauerstoff (O₂) ab. Blätter können außerdem Staub festhalten. Deshalb nennt man Parks bildlich die grünen Lungen der Stadt. Eine menschliche Lunge funktioniert anders: Über sie nimmt der Körper Sauerstoff auf und gibt CO₂ ab. Pflanzen betreiben auch Zellatmung, tagsüber und nachts. Dabei verbrauchen sie Sauerstoff und geben CO₂ ab."
      },
      {
        "heading": "Zusatzwissen (nicht für die Tabelle lernen)",
        "text": "Die Tabelle zeigt ein vereinfachtes Modell. In Wirklichkeit beträgt der Sauerstoffanteil der Außenluft fast überall rund 21 %. Die tatsächlichen CO₂- und Sauerstoffwerte hängen unter anderem von Ort und Tageszeit ab."
      }
    ],
    "memory": "Für das Arbeitsblatt: Im Park gibt es mehr Sauerstoff, weniger CO₂, weniger Staub und Abgase. Es ist kühler und die Luftfeuchtigkeit ist höher."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-card-1",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wie unterscheiden sich Park und Innenstadt im Sommer?",
    "question": "Wie unterscheiden sich Park und Innenstadt im Sommer?",
    "answer": "Laut Arbeitsblatt: Im Park gibt es mehr Sauerstoff, weniger CO₂, weniger Staub und Abgase. Die Temperatur ist niedriger und die Luftfeuchtigkeit höher."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-card-2",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wie funktioniert der Luftaustausch nachts?",
    "question": "Wie funktioniert der Luftaustausch nachts?",
    "answer": "Warme Luft kann über der Innenstadt aufsteigen. Kühle Luft kann vom grünen Stadtrand in die Stadt nachströmen."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-card-3",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Warum heißen Parks grüne Lungen?",
    "question": "Warum heißen Parks grüne Lungen?",
    "answer": "Pflanzen nehmen bei der Fotosynthese CO₂ auf und geben Sauerstoff ab. Sie können auch Staub festhalten."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-card-4",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Warum kühlen Bäume?",
    "question": "Warum kühlen Bäume?",
    "answer": "Sie spenden Schatten und verdunsten Wasser über ihre Blätter."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Wo ist die Temperatur an einem heißen Sommertag meistens niedriger?",
    "question": "Wo ist die Temperatur an einem heißen Sommertag meistens niedriger?",
    "options": [
      "Im Park.",
      "Auf einer stark aufgeheizten Straße.",
      "Überall gleich."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie ist die Luftfeuchtigkeit laut Arbeitsblatt im Park?",
    "question": "Wie ist die Luftfeuchtigkeit laut Arbeitsblatt im Park?",
    "options": [
      "Niedriger.",
      "Höher.",
      "Immer null."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Wo gibt es laut Tabelle mehr Staub und Abgase?",
    "question": "Wo gibt es laut Tabelle mehr Staub und Abgase?",
    "options": [
      "Im Park.",
      "Überall exakt gleich.",
      "In der Innenstadt."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Luft steigt im vereinfachten Bild über der Innenstadt auf?",
    "question": "Welche Luft steigt im vereinfachten Bild über der Innenstadt auf?",
    "options": [
      "Warme Luft.",
      "Kalte Luft.",
      "Nur Sauerstoff."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Wohin kann kühlere Luft vom Stadtrand strömen?",
    "question": "Wohin kann kühlere Luft vom Stadtrand strömen?",
    "options": [
      "Nur ins Weltall.",
      "In die Innenstadt.",
      "In die Sonne."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-6",
    "kind": "practice",
    "type": "mcq",
    "title": "Warum nennt man Parks grüne Lungen?",
    "question": "Warum nennt man Parks grüne Lungen?",
    "options": [
      "Bäume haben menschliche Lungen.",
      "Parks erzeugen Abgase.",
      "Pflanzen nehmen bei Licht CO₂ auf und geben Sauerstoff ab."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-7",
    "kind": "practice",
    "type": "mcq",
    "title": "Warum können Parks die Stadt kühlen?",
    "question": "Warum können Parks die Stadt kühlen?",
    "options": [
      "Durch Schatten und Verdunstung.",
      "Durch Streusalz.",
      "Durch mehr Asphalt."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wo ist die Temperatur an einem heißen Sommertag meistens niedriger?",
    "question": "Wo ist die Temperatur an einem heißen Sommertag meistens niedriger?",
    "options": [
      "Im Park.",
      "Auf einer stark aufgeheizten Straße.",
      "Überall gleich."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie ist die Luftfeuchtigkeit laut Arbeitsblatt im Park?",
    "question": "Wie ist die Luftfeuchtigkeit laut Arbeitsblatt im Park?",
    "options": [
      "Niedriger.",
      "Höher.",
      "Immer null."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wo gibt es laut Tabelle mehr Staub und Abgase?",
    "question": "Wo gibt es laut Tabelle mehr Staub und Abgase?",
    "options": [
      "Im Park.",
      "Überall exakt gleich.",
      "In der Innenstadt."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Luft steigt im vereinfachten Bild über der Innenstadt auf?",
    "question": "Welche Luft steigt im vereinfachten Bild über der Innenstadt auf?",
    "options": [
      "Warme Luft.",
      "Kalte Luft.",
      "Nur Sauerstoff."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wohin kann kühlere Luft vom Stadtrand strömen?",
    "question": "Wohin kann kühlere Luft vom Stadtrand strömen?",
    "options": [
      "Nur ins Weltall.",
      "In die Innenstadt.",
      "In die Sonne."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-6",
    "kind": "quiz",
    "type": "mcq",
    "title": "Warum nennt man Parks grüne Lungen?",
    "question": "Warum nennt man Parks grüne Lungen?",
    "options": [
      "Bäume haben menschliche Lungen.",
      "Parks erzeugen Abgase.",
      "Pflanzen nehmen bei Licht CO₂ auf und geben Sauerstoff ab."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-7",
    "kind": "quiz",
    "type": "mcq",
    "title": "Warum können Parks die Stadt kühlen?",
    "question": "Warum können Parks die Stadt kühlen?",
    "options": [
      "Durch Schatten und Verdunstung.",
      "Durch Streusalz.",
      "Durch mehr Asphalt."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Straßenbäume leisten viel – aber sie haben es nicht leicht",
    "summary": "Arbeitsblatt: 14 Fachbegriffe am Baum zuordnen und Belastungen erklären.",
    "sections": [
      {
        "heading": "Aufgabe A1 – Wasser und Wetter (1–5)",
        "text": "1 Luftfeuchtigkeit/Wolkenbildung: Luftfeuchtigkeit bedeutet, dass Wasser als Wasserdampf in der Luft ist. Wenn feuchte Luft abkühlt, können sich Wolken aus kleinen Wassertröpfchen oder Eiskristallen bilden. 2 Niederschlag: z. B. Regen. 3 Grundwasser: Wasser, das Hohlräume im Boden oder Gestein vollständig füllt. 4 Wasseraufnahme: Wurzeln nehmen Wasser auf. 5 Transpiration: Wasser wird vor allem über die Spaltöffnungen der Blätter als Wasserdampf abgegeben. Das kühlt die Umgebung."
      },
      {
        "heading": "A1 – Wachstum und Laub (6–11)",
        "text": "6 Mineralstoffaufnahme: Wurzeln nehmen gelöste Mineralstoffe auf. 7 Aufbau von Biomasse: Der Baum bildet neue Blätter, Holz und Wurzeln. 8 Laubfall: Blätter fallen ab. 9 Abbau der Laubstreu: Bodentiere, Pilze und Bakterien zersetzen die Blätter. 10 Humusbildung: Aus einem Teil der Reste entsteht Humus. 11 Mineralstoffe: Beim weiteren Abbau werden Mineralstoffe freigesetzt, die Pflanzen wieder aufnehmen können."
      },
      {
        "heading": "A1 – Luft (12–14)",
        "text": "12 Staubfilter: Blätter halten Staub fest. 13 Sauerstoffabgabe: Bei der Fotosynthese gibt der Baum Sauerstoff ab. 14 Kohlendioxidaufnahme: Bei der Fotosynthese nimmt der Baum CO₂ auf."
      },
      {
        "heading": "Aufgabe A2 – Pflaster und Schadstoffe",
        "text": "Bodenversiegelung durch Pflaster oder Asphalt: Weniger Regenwasser gelangt zu den Wurzeln. Der Baum kann zu wenig Wasser bekommen. Luftschadstoffe und Streusalz können den Baum schädigen. Er wird schwächer, kann krank werden und im schlimmsten Fall absterben. Verdichteter Boden und wenig Platz für die Wurzeln belasten Straßenbäume zusätzlich."
      },
      {
        "heading": "A2 – Rinde, Laub und Boden",
        "text": "Verletzte Rinde (z. B. durch Nägel): Pilze können eindringen; bei starken Schäden kann der Stofftransport gestört werden. Entferntes Laub: Es bleibt weniger Material für die Humusbildung. Öl oder andere Schadstoffe im Boden können Wurzeln schädigen und den Baum schwächen."
      },
      {
        "heading": "Wie helfen Straßenbäume der Stadt?",
        "text": "Sie spenden Schatten, kühlen durch Verdunstung, fangen Staub ab und betreiben Fotosynthese."
      }
    ],
    "memory": "Straßenbäume brauchen Wasser, Mineralstoffe, Platz für ihre Wurzeln und eine gesunde Rinde."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-card-1",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was ist Transpiration?",
    "question": "Was ist Transpiration?",
    "answer": "Wasser verdunstet über die Blätter."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-card-2",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was bedeutet Biomasse?",
    "question": "Was bedeutet Biomasse?",
    "answer": "Hier ist damit die Masse des Baumgewebes gemeint, zum Beispiel Holz, Blätter und Wurzeln. Der Baum baut diese Biomasse beim Wachsen auf."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-card-3",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was ist Bodenversiegelung?",
    "question": "Was ist Bodenversiegelung?",
    "answer": "Der Boden ist z. B. mit Asphalt oder Pflaster bedeckt. Wasser kann schlechter versickern."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-card-4",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Warum sind Nägel in der Rinde schädlich?",
    "question": "Warum sind Nägel in der Rinde schädlich?",
    "answer": "Durch Verletzungen können Pilze eindringen. Bei starken Schäden kann der Stofftransport gestört werden."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-card-5",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Warum ist Laub für den Boden wichtig?",
    "question": "Warum ist Laub für den Boden wichtig?",
    "answer": "Es liefert Material für Humus und für die Rückführung von Mineralstoffen."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-card-6",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was nehmen Wurzeln auf?",
    "question": "Was nehmen Wurzeln auf?",
    "answer": "Wasser und darin gelöste Mineralstoffe."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Nummer steht auf dem Blatt für Transpiration?",
    "question": "Welche Nummer steht auf dem Blatt für Transpiration?",
    "options": [
      "4",
      "5",
      "12"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Transpiration?",
    "question": "Was bedeutet Transpiration?",
    "options": [
      "Wasser verdunstet über die Blätter.",
      "Der Baum nimmt Staub über die Wurzeln auf.",
      "Blätter fallen im Herbst."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Was ist Nummer 7 auf dem Arbeitsblatt?",
    "question": "Was ist Nummer 7 auf dem Arbeitsblatt?",
    "options": [
      "Grundwasser.",
      "Niederschlag.",
      "Aufbau von Biomasse."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Was ist Nummer 12?",
    "question": "Was ist Nummer 12?",
    "options": [
      "Staubfilter.",
      "Laubfall.",
      "Humusbildung."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeuten Nummer 13 und 14?",
    "question": "Was bedeuten Nummer 13 und 14?",
    "options": [
      "Laubfall und Humusbildung.",
      "Sauerstoffabgabe und Kohlendioxidaufnahme.",
      "Wasseraufnahme und Niederschlag."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-6",
    "kind": "practice",
    "type": "mcq",
    "title": "Warum schadet Bodenversiegelung?",
    "question": "Warum schadet Bodenversiegelung?",
    "options": [
      "Der Baum bekommt zu viel Sonnenlicht.",
      "Der Baum wächst schneller.",
      "Weniger Regenwasser erreicht die Wurzeln."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-7",
    "kind": "practice",
    "type": "mcq",
    "title": "Was kann bei beschädigter Rinde passieren?",
    "question": "Was kann bei beschädigter Rinde passieren?",
    "options": [
      "Pilze können eindringen.",
      "Die Rinde wird zu Pflaster.",
      "Der Baum bekommt mehr Wasser."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-8",
    "kind": "practice",
    "type": "mcq",
    "title": "Warum kann das Entfernen von Laub schaden?",
    "question": "Warum kann das Entfernen von Laub schaden?",
    "options": [
      "Es entsteht mehr Humus.",
      "Es bleibt weniger Material zur Humusbildung.",
      "Der Baum erhält dadurch mehr Mineralstoffe."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-practice-9",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Stoffe können Straßenbäume schädigen?",
    "question": "Welche Stoffe können Straßenbäume schädigen?",
    "options": [
      "Sonnenlicht und Regen.",
      "Sauerstoff und Schatten.",
      "Streusalz und Öl im Boden."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Nummer steht auf dem Blatt für Transpiration?",
    "question": "Welche Nummer steht auf dem Blatt für Transpiration?",
    "options": [
      "4",
      "5",
      "12"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Transpiration?",
    "question": "Was bedeutet Transpiration?",
    "options": [
      "Wasser verdunstet über die Blätter.",
      "Der Baum nimmt Staub über die Wurzeln auf.",
      "Blätter fallen im Herbst."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was ist Nummer 7 auf dem Arbeitsblatt?",
    "question": "Was ist Nummer 7 auf dem Arbeitsblatt?",
    "options": [
      "Grundwasser.",
      "Niederschlag.",
      "Aufbau von Biomasse."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was ist Nummer 12?",
    "question": "Was ist Nummer 12?",
    "options": [
      "Staubfilter.",
      "Laubfall.",
      "Humusbildung."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeuten Nummer 13 und 14?",
    "question": "Was bedeuten Nummer 13 und 14?",
    "options": [
      "Laubfall und Humusbildung.",
      "Sauerstoffabgabe und Kohlendioxidaufnahme.",
      "Wasseraufnahme und Niederschlag."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-6",
    "kind": "quiz",
    "type": "mcq",
    "title": "Warum schadet Bodenversiegelung?",
    "question": "Warum schadet Bodenversiegelung?",
    "options": [
      "Der Baum bekommt zu viel Sonnenlicht.",
      "Der Baum wächst schneller.",
      "Weniger Regenwasser erreicht die Wurzeln."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-7",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was kann bei beschädigter Rinde passieren?",
    "question": "Was kann bei beschädigter Rinde passieren?",
    "options": [
      "Pilze können eindringen.",
      "Die Rinde wird zu Pflaster.",
      "Der Baum bekommt mehr Wasser."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-8",
    "kind": "quiz",
    "type": "mcq",
    "title": "Warum kann das Entfernen von Laub schaden?",
    "question": "Warum kann das Entfernen von Laub schaden?",
    "options": [
      "Es entsteht mehr Humus.",
      "Es bleibt weniger Material zur Humusbildung.",
      "Der Baum erhält dadurch mehr Mineralstoffe."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-strassenbaeume-quiz-9",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Stoffe können Straßenbäume schädigen?",
    "question": "Welche Stoffe können Straßenbäume schädigen?",
    "options": [
      "Sonnenlicht und Regen.",
      "Sauerstoff und Schatten.",
      "Streusalz und Öl im Boden."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Recycling im Wald – Zersetzung und Humus",
    "summary": "Arbeitsblatt 35: Wie aus Laub wieder Nährstoffe für Pflanzen werden.",
    "sections": [
      {
        "heading": "Laubstreu",
        "text": "Abgefallene Blätter und andere abgestorbene Pflanzenreste auf dem Boden heißen Laubstreu."
      },
      {
        "heading": "1 – Bodentiere zerkleinern Laub",
        "text": "Tausendfüßer und Kellerasseln fressen abgestorbene Blätter. Sie zerkleinern sie und scheiden Reste als Kot aus."
      },
      {
        "heading": "2 – Regenwürmer",
        "text": "Regenwürmer fressen abgestorbene Pflanzenreste und Erde. Sie mischen organische Reste mit dem Boden und scheiden Kot aus."
      },
      {
        "heading": "3 – Humusbildung",
        "text": "Kot, Pflanzenreste und Erde werden im Boden vermischt. Aus einem Teil der zersetzten organischen Reste entsteht Humus. Humus besteht aus abgestorbenen organischen Stoffen und ihren Umwandlungsprodukten. Er hilft dem Boden, Wasser und Nährstoffe zu speichern."
      },
      {
        "heading": "4 – Weitere Zersetzung",
        "text": "Bakterien und Pilze bauen organische Reste und Humus weiter ab. Man nennt sie Zersetzer (Destruenten). Beim Abbau mit Sauerstoff werden unter anderem CO₂ und Wasser frei. Außerdem werden gebundene Mineralstoffe wieder für Pflanzen verfügbar (Mineralisierung)."
      },
      {
        "heading": "5–7 – Was wird beim Abbau frei?",
        "text": "5 Mineralstoffe (mineralische Nährstoffe); 6 Wasser (H₂O); 7 Kohlendioxid (CO₂). Die Wurzeln nehmen Wasser und darin gelöste Mineralstoffe auf. CO₂ gelangt in die Luft und kann von Blättern bei der Fotosynthese aufgenommen werden. Achtung: O₂ ist Sauerstoff, nicht Wasser; H₂O ist Wasser, nicht Kohlendioxid."
      },
      {
        "heading": "Warum Recycling?",
        "text": "Der Baum verliert Blätter. Bodentiere und Mikroorganismen bauen sie ab. Mineralstoffe werden wieder verfügbar und der Baum kann weiter wachsen. Die Nummern sind ein fachlich begründeter Lösungsvorschlag zum Arbeitsblatt; ein offizieller Lösungsschlüssel liegt nicht vor."
      }
    ],
    "memory": "Laub → Bodentiere und Mikroorganismen → Humus und Mineralstoffe → Pflanzenwachstum."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-card-1",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was ist Laubstreu?",
    "question": "Was ist Laubstreu?",
    "answer": "Abgefallene Blätter und andere abgestorbene Pflanzenreste auf dem Boden."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-card-2",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Welche Tiere zerkleinern Laub?",
    "question": "Welche Tiere zerkleinern Laub?",
    "answer": "Zum Beispiel Tausendfüßer und Kellerasseln."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-card-3",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was machen Regenwürmer?",
    "question": "Was machen Regenwürmer?",
    "answer": "Sie fressen organische Reste und mischen sie mit dem Boden."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-card-4",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was sind Zersetzer?",
    "question": "Was sind Zersetzer?",
    "answer": "Lebewesen, die abgestorbene Reste abbauen, z. B. Pilze und Bakterien."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-card-5",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was entsteht beim weiteren Abbau?",
    "question": "Was entsteht beim weiteren Abbau?",
    "answer": "Mineralstoffe, Wasser (H₂O) und Kohlendioxid (CO₂)."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-practice-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Was ist Laubstreu?",
    "question": "Was ist Laubstreu?",
    "options": [
      "Abgefallene Blätter und Pflanzenreste.",
      "Frische Blätter in der Krone.",
      "Grundwasser."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-practice-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Tiere zerkleinern Laub?",
    "question": "Welche Tiere zerkleinern Laub?",
    "options": [
      "Rehe und Füchse.",
      "Kellerasseln und Tausendfüßer.",
      "Adler und Meisen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-practice-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Was mischen Regenwürmer mit Erde?",
    "question": "Was mischen Regenwürmer mit Erde?",
    "options": [
      "Steine aus Beton.",
      "Streusalz.",
      "Abgestorbene Pflanzenreste."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-practice-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Lebewesen bauen Humus weiter ab?",
    "question": "Welche Lebewesen bauen Humus weiter ab?",
    "options": [
      "Bakterien und Pilze.",
      "Nur Rehe.",
      "Nur Bäume."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-practice-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Formel steht für Wasser?",
    "question": "Welche Formel steht für Wasser?",
    "options": [
      "O₂",
      "H₂O",
      "CO₂"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-practice-6",
    "kind": "practice",
    "type": "mcq",
    "title": "Was nehmen die Wurzeln wieder auf?",
    "question": "Was nehmen die Wurzeln wieder auf?",
    "options": [
      "Nur Sonnenlicht.",
      "Blätter aus der Luft.",
      "Wasser und gelöste Mineralstoffe."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-quiz-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was ist Laubstreu?",
    "question": "Was ist Laubstreu?",
    "options": [
      "Abgefallene Blätter und Pflanzenreste.",
      "Frische Blätter in der Krone.",
      "Grundwasser."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-quiz-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Tiere zerkleinern Laub?",
    "question": "Welche Tiere zerkleinern Laub?",
    "options": [
      "Rehe und Füchse.",
      "Kellerasseln und Tausendfüßer.",
      "Adler und Meisen."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-quiz-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was mischen Regenwürmer mit Erde?",
    "question": "Was mischen Regenwürmer mit Erde?",
    "options": [
      "Steine aus Beton.",
      "Streusalz.",
      "Abgestorbene Pflanzenreste."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-quiz-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Lebewesen bauen Humus weiter ab?",
    "question": "Welche Lebewesen bauen Humus weiter ab?",
    "options": [
      "Bakterien und Pilze.",
      "Nur Rehe.",
      "Nur Bäume."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-quiz-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Formel steht für Wasser?",
    "question": "Welche Formel steht für Wasser?",
    "options": [
      "O₂",
      "H₂O",
      "CO₂"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-waldrecycling-quiz-6",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was nehmen die Wurzeln wieder auf?",
    "question": "Was nehmen die Wurzeln wieder auf?",
    "options": [
      "Nur Sonnenlicht.",
      "Blätter aus der Luft.",
      "Wasser und gelöste Mineralstoffe."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Der Kreislauf des Sauerstoffs und des Kohlenstoffs",
    "summary": "Arbeitsblatt 39: Fotosynthese, Atmung, Zersetzung und der Weg des Kohlenstoffs.",
    "sections": [
      {
        "heading": "Aufgabe 1 – Fotosynthese",
        "text": "Pflanzen brauchen Licht, Wasser (H₂O) und Kohlendioxid (CO₂). Bei der Fotosynthese bilden sie Zucker (Glucose) und geben Sauerstoff (O₂) ab. Zucker speichert chemische Energie und dient als Ausgangsstoff für das Wachstum."
      },
      {
        "heading": "Sauerstoffkreislauf",
        "text": "Pflanze → Sauerstoff in der Luft → Menschen, Tiere, Pflanzen und viele Bodenlebewesen nutzen Sauerstoff bei der Zellatmung. Dabei werden Zucker und Sauerstoff verbraucht; CO₂ und Wasser entstehen, und nutzbare Energie wird frei. Pflanzen können dieses CO₂ bei Licht wieder für die Fotosynthese nutzen."
      },
      {
        "heading": "Kohlenstoffkreislauf – Nahrung",
        "text": "Kohlenstoff ist im CO₂ enthalten. Pflanzen bauen ihn bei der Fotosynthese in Zucker und andere organische Stoffe ein. Pflanzenfresser nehmen Kohlenstoff über ihre Nahrung auf. Fleischfresser können ihn über andere Tiere aufnehmen."
      },
      {
        "heading": "Kohlenstoffkreislauf – Boden",
        "text": "Laub, Kot und tote Lebewesen gelangen auf den Boden. Bodentiere, Pilze und Bakterien zersetzen diese Reste. Bei der Atmung vieler Zersetzer werden Sauerstoff verbraucht sowie CO₂ und Wasser abgegeben. Ein Teil des Kohlenstoffs bleibt im Humus gespeichert."
      },
      {
        "heading": "Aufgabe 1 – Die wichtigsten Pfeile",
        "text": "Licht → Baum; Grundwasser bzw. Bodenwasser → Wurzeln → Blätter; CO₂ aus der Luft → Blätter; Sauerstoff aus der Fotosynthese → Luft → Atmung von Tieren und Bodenlebewesen; CO₂ aus der Atmung von Tieren, Pflanzen und Bodenlebewesen → Luft → Pflanzen; Laub und tote Reste → Bodentiere und andere Zersetzer; bei der Zersetzung mit Sauerstoff entstehen unter anderem CO₂ und Wasser, das auch in den Boden gelangen kann."
      },
      {
        "heading": "Aufgabe 2 – Die Reise des Kohlenstoffs",
        "text": "CO₂ aus der Luft → Pflanze → Pflanzenfresser → eventuell Fleischfresser. Pflanzen sind Produzenten, Tiere sind Konsumenten. Kot, Laub und tote Lebewesen werden von Zersetzern (Destruenten) abgebaut. Durch die Zellatmung von Pflanzen, Tieren und vielen Zersetzern gelangt ein Teil des Kohlenstoffs als CO₂ zurück in die Luft. Pflanzen können ihn wieder aufnehmen."
      },
      {
        "heading": "Wichtig: Die Formeln",
        "text": "O₂ = Sauerstoff. CO₂ = Kohlendioxid. H₂O = Wasser. C = Kohlenstoff (ein Bestandteil von CO₂, Zucker und anderen organischen Stoffen). Auch Pflanzen betreiben Tag und Nacht Zellatmung. Fotosynthese findet nur bei ausreichendem Licht statt."
      }
    ],
    "memory": "Fotosynthese: Wasser + CO₂ + Lichtenergie → Zucker + Sauerstoff. Zellatmung: Zucker + Sauerstoff → CO₂ + Wasser + nutzbare Energie."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-card-1",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was brauchen Pflanzen zur Fotosynthese?",
    "question": "Was brauchen Pflanzen zur Fotosynthese?",
    "answer": "Licht, Wasser und Kohlendioxid."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-card-2",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was entsteht bei der Fotosynthese?",
    "question": "Was entsteht bei der Fotosynthese?",
    "answer": "Zucker und Sauerstoff."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-card-3",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wie gelangt Kohlenstoff in Tiere?",
    "question": "Wie gelangt Kohlenstoff in Tiere?",
    "answer": "Über ihre Nahrung, z. B. Pflanzen oder andere Tiere."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-card-4",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Wie gelangt Kohlenstoff zurück in die Luft?",
    "question": "Wie gelangt Kohlenstoff zurück in die Luft?",
    "answer": "Unter anderem durch Atmung und Zersetzung als CO₂."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-card-5",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Was bedeuten O₂, CO₂ und H₂O?",
    "question": "Was bedeuten O₂, CO₂ und H₂O?",
    "answer": "Sauerstoff, Kohlendioxid und Wasser."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-card-6",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Atmen Pflanzen auch?",
    "question": "Atmen Pflanzen auch?",
    "answer": "Ja, Pflanzen atmen Tag und Nacht. Bei ausreichendem Licht betreiben sie zusätzlich Fotosynthese."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-practice-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Was ist CO₂?",
    "question": "Was ist CO₂?",
    "options": [
      "Kohlendioxid.",
      "Wasser.",
      "Sauerstoff."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-practice-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Welches Gas entsteht bei der Fotosynthese?",
    "question": "Welches Gas entsteht bei der Fotosynthese?",
    "options": [
      "Stickstoff.",
      "Sauerstoff (O₂).",
      "Kein Gas."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-practice-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Was benötigen Pflanzen für die Fotosynthese?",
    "question": "Was benötigen Pflanzen für die Fotosynthese?",
    "options": [
      "Nur Sauerstoff.",
      "Nur Erde.",
      "Licht, Wasser und Kohlendioxid."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-practice-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie gelangt Kohlenstoff vom Baum in ein Reh?",
    "question": "Wie gelangt Kohlenstoff vom Baum in ein Reh?",
    "options": [
      "Über gefressene Pflanzenteile.",
      "Durch Regen.",
      "Nur durch Einatmen."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-practice-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Wie gelangt Kohlenstoff wieder in die Luft?",
    "question": "Wie gelangt Kohlenstoff wieder in die Luft?",
    "options": [
      "Nur über Wasseraufnahme.",
      "Durch Atmung und Zersetzung als CO₂.",
      "Er verschwindet vollständig."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-practice-6",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Aussage stimmt?",
    "question": "Welche Aussage stimmt?",
    "options": [
      "Pflanzen atmen nie.",
      "Pflanzen betreiben ohne Licht Fotosynthese.",
      "Pflanzen atmen Tag und Nacht."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-practice-7",
    "kind": "practice",
    "type": "mcq",
    "title": "Was passiert mit einem Teil des Kohlenstoffs im Waldboden?",
    "question": "Was passiert mit einem Teil des Kohlenstoffs im Waldboden?",
    "options": [
      "Er kann im Humus gespeichert bleiben.",
      "Er wird immer zu Sauerstoff.",
      "Er verschwindet sofort."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-quiz-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was ist CO₂?",
    "question": "Was ist CO₂?",
    "options": [
      "Kohlendioxid.",
      "Wasser.",
      "Sauerstoff."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-quiz-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welches Gas entsteht bei der Fotosynthese?",
    "question": "Welches Gas entsteht bei der Fotosynthese?",
    "options": [
      "Stickstoff.",
      "Sauerstoff (O₂).",
      "Kein Gas."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-quiz-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was benötigen Pflanzen für die Fotosynthese?",
    "question": "Was benötigen Pflanzen für die Fotosynthese?",
    "options": [
      "Nur Sauerstoff.",
      "Nur Erde.",
      "Licht, Wasser und Kohlendioxid."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-quiz-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie gelangt Kohlenstoff vom Baum in ein Reh?",
    "question": "Wie gelangt Kohlenstoff vom Baum in ein Reh?",
    "options": [
      "Über gefressene Pflanzenteile.",
      "Durch Regen.",
      "Nur durch Einatmen."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-quiz-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wie gelangt Kohlenstoff wieder in die Luft?",
    "question": "Wie gelangt Kohlenstoff wieder in die Luft?",
    "options": [
      "Nur über Wasseraufnahme.",
      "Durch Atmung und Zersetzung als CO₂.",
      "Er verschwindet vollständig."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-quiz-6",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Aussage stimmt?",
    "question": "Welche Aussage stimmt?",
    "options": [
      "Pflanzen atmen nie.",
      "Pflanzen betreiben ohne Licht Fotosynthese.",
      "Pflanzen atmen Tag und Nacht."
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-sauerstoff-kohlenstoff-quiz-7",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was passiert mit einem Teil des Kohlenstoffs im Waldboden?",
    "question": "Was passiert mit einem Teil des Kohlenstoffs im Waldboden?",
    "options": [
      "Er kann im Humus gespeichert bleiben.",
      "Er wird immer zu Sauerstoff.",
      "Er verschwindet sofort."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-card-5",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Sauerstoff und CO₂",
    "question": "Wie unterscheiden sich Sauerstoff und CO₂ im Park und in der Innenstadt laut Arbeitsblatt?",
    "answer": "Im Park ist die Sauerstoffmenge höher und die CO₂-Menge niedriger."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-8",
    "kind": "practice",
    "type": "mcq",
    "title": "Wo ist die Sauerstoffmenge laut Arbeitsblatt höher?",
    "question": "Wo ist die Sauerstoffmenge laut Arbeitsblatt höher?",
    "options": [
      "In der Innenstadt.",
      "Im Park.",
      "Laut Tabelle überall gleich."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-practice-9",
    "kind": "practice",
    "type": "mcq",
    "title": "Wo ist die CO₂-Menge laut Arbeitsblatt niedriger?",
    "question": "Wo ist die CO₂-Menge laut Arbeitsblatt niedriger?",
    "options": [
      "Im Park.",
      "In der Innenstadt.",
      "Laut Tabelle überall gleich."
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-8",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wo ist die Sauerstoffmenge laut Arbeitsblatt höher?",
    "question": "Wo ist die Sauerstoffmenge laut Arbeitsblatt höher?",
    "options": [
      "In der Innenstadt.",
      "Im Park.",
      "Laut Tabelle überall gleich."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-stadtparks-quiz-9",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wo ist die CO₂-Menge laut Arbeitsblatt niedriger?",
    "question": "Wo ist die CO₂-Menge laut Arbeitsblatt niedriger?",
    "options": [
      "Im Park.",
      "In der Innenstadt.",
      "Laut Tabelle überall gleich."
    ],
    "correct": 0
  }
]);
DEFAULT_CONTENT.push(...BIO_OEKOSYSTEM_CONTENT);

// Fotosynthese: Lückentexte mit je drei Auswahlwörtern (Arbeitsblätter 15.12.).
DEFAULT_CONTENT.push(...[
  {
    "id": "n-eco-fotosynthese-kartoffel",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "cloze",
    "title": "Fotosynthese – Wie kommt die Stärke in die Kartoffel?",
    "question": "Wähle für jede Lücke das passende Wort aus.",
    "template": "Mit ihren {0} nehmen Pflanzen {1} und {2} aus dem Boden auf. Über die Spaltöffnungen in ihren Blättern nehmen sie {3} aus der Luft auf. In den Chloroplasten wird aus dem {4} und dem Wasser mithilfe des Sonnenlichts {5} aufgebaut. Der dabei entstehende {6} wird durch die Spaltöffnungen an die Luft abgegeben. Dieser Vorgang heißt {7}. Aus dem {8} bildet die Pflanze dann {9}. Kartoffelpflanzen speichern die {10} in ihren Knollen.",
    "gaps": [
      {
        "options": [
          "Wurzeln",
          "Blüten",
          "Blättern"
        ],
        "correct": 0
      },
      {
        "options": [
          "Wasser",
          "Sonnenlicht",
          "Sauerstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Mineralstoffe",
          "Traubenzucker",
          "Stärke"
        ],
        "correct": 0
      },
      {
        "options": [
          "Kohlenstoffdioxid",
          "Wasser",
          "Mineralstoffe"
        ],
        "correct": 0
      },
      {
        "options": [
          "Kohlenstoffdioxid",
          "Sauerstoff",
          "Traubenzucker"
        ],
        "correct": 0
      },
      {
        "options": [
          "Traubenzucker",
          "Mineralstoffe",
          "Sauerstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Sauerstoff",
          "Traubenzucker",
          "Kohlenstoffdioxid"
        ],
        "correct": 0
      },
      {
        "options": [
          "Fotosynthese",
          "Zellatmung",
          "Verdunstung"
        ],
        "correct": 0
      },
      {
        "options": [
          "Traubenzucker",
          "Sauerstoff",
          "Mineralstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Stärke",
          "Wasser",
          "Sauerstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Stärke",
          "Mineralstoffe",
          "Blätter"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "n-eco-fotosynthese-merksatz",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "cloze",
    "title": "Fotosynthese – Merksatz und Reaktionsschema",
    "question": "Wähle für jede Lücke das passende Wort aus.",
    "template": "Bei der Fotosynthese werden mithilfe des {0} aus {1} und {2} {3} und {4} hergestellt. Aus Zucker kann die Pflanze Stärke bilden.\n\nReaktionsschema: {5} + {6} → {7} + {8} (mithilfe von Licht).",
    "gaps": [
      {
        "options": [
          "Lichts",
          "Wassers",
          "Sauerstoffs"
        ],
        "correct": 0
      },
      {
        "options": [
          "Kohlenstoffdioxid",
          "Stärke",
          "Sauerstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Wasser",
          "Zucker",
          "Mineralstoffen"
        ],
        "correct": 0
      },
      {
        "options": [
          "Zucker",
          "Wasser",
          "Mineralstoffe"
        ],
        "correct": 0
      },
      {
        "options": [
          "Sauerstoff",
          "Kohlenstoffdioxid",
          "Licht"
        ],
        "correct": 0
      },
      {
        "options": [
          "Kohlenstoffdioxid",
          "Sauerstoff",
          "Stärke"
        ],
        "correct": 0
      },
      {
        "options": [
          "Wasser",
          "Zucker",
          "Mineralstoffe"
        ],
        "correct": 0
      },
      {
        "options": [
          "Zucker",
          "Wasser",
          "Kohlenstoffdioxid"
        ],
        "correct": 0
      },
      {
        "options": [
          "Sauerstoff",
          "Licht",
          "Wasser"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "n-eco-fotosynthese-spaltoeffnungen",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "cloze",
    "title": "Fotosynthese – Spaltöffnungen",
    "question": "Wähle für jede Lücke das passende Wort aus.",
    "template": "Die {0} befinden sich meist auf der {1}. Durch sie gelangen die beiden Gase {2} und {3} in das Blatt hinein oder heraus. Zwei {4} sorgen dafür, dass sich die {5} bei trockenem Wetter stärker {6} als bei feuchtem Wetter.",
    "gaps": [
      {
        "options": [
          "Spaltöffnungen",
          "Wurzeln",
          "Knollen"
        ],
        "correct": 0
      },
      {
        "options": [
          "Unterseite der Blätter",
          "Wurzel",
          "Blüte"
        ],
        "correct": 0
      },
      {
        "options": [
          "Kohlenstoffdioxid (CO₂)",
          "Wasser (H₂O)",
          "Zucker"
        ],
        "correct": 0
      },
      {
        "options": [
          "Sauerstoff (O₂)",
          "Stärke",
          "Mineralstoffe"
        ],
        "correct": 0
      },
      {
        "options": [
          "Schließzellen",
          "Chloroplasten",
          "Wurzeln"
        ],
        "correct": 0
      },
      {
        "options": [
          "Spaltöffnungen",
          "Knollen",
          "Blüten"
        ],
        "correct": 0
      },
      {
        "options": [
          "schließen",
          "öffnen",
          "färben"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "n-eco-fotosynthese-blattgruen",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "cloze",
    "title": "Fotosynthese – Chloroplasten und Blattgrün",
    "question": "Wähle für jede Lücke das passende Wort aus.",
    "template": "Im {0} der Blätter befinden sich zahllose grüne Organellen. Es sind {1}, die den Farbstoff {2} enthalten. Dieser Farbstoff nimmt das {3} auf.",
    "gaps": [
      {
        "options": [
          "Inneren",
          "Stiel",
          "Boden"
        ],
        "correct": 0
      },
      {
        "options": [
          "Chloroplasten",
          "Spaltöffnungen",
          "Schließzellen"
        ],
        "correct": 0
      },
      {
        "options": [
          "Chlorophyll (Blattgrün)",
          "Stärke",
          "Traubenzucker"
        ],
        "correct": 0
      },
      {
        "options": [
          "Licht",
          "Wasser",
          "Sauerstoff"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "n-eco-fotosynthese-blattbild",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "cloze",
    "title": "Fotosynthese – Beschrifte das Blatt",
    "question": "Wähle die passenden Begriffe für die Pfeile und das Blatt aus.",
    "template": "Von oben ins Blatt: {0}. Vom Blatt nach oben: {1}. Von den Wurzeln ins Blatt: {2}. Im Blatt entsteht: {3}. Aus der Luft ins Blatt: {4}.",
    "gaps": [
      {
        "options": [
          "Licht",
          "Wasser",
          "Sauerstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "O₂",
          "CO₂",
          "H₂O"
        ],
        "correct": 0
      },
      {
        "options": [
          "H₂O + Mineralstoffe",
          "O₂ + Zucker",
          "CO₂ + Stärke"
        ],
        "correct": 0
      },
      {
        "options": [
          "Traubenzucker",
          "Mineralstoffe",
          "Wasser"
        ],
        "correct": 0
      },
      {
        "options": [
          "CO₂",
          "O₂",
          "H₂O"
        ],
        "correct": 0
      }
    ]
  }
]);

// Mathe: Malaufgaben passend zu Zeiteinheiten.
const TIME_MATH_CONTENT = [
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Mit 60, 24 und 7 rechnen",
    "summary": "Malaufgaben helfen beim Umrechnen von Zeiten.",
    "sections": [
      {
        "heading": "Die wichtigsten Zahlen",
        "text": "1 Minute = 60 Sekunden. 1 Stunde = 60 Minuten. 1 Tag = 24 Stunden. 1 Woche = 7 Tage."
      },
      {
        "heading": "Von einer großen zu einer kleineren Einheit",
        "text": "Du rechnest mal. Beispiel von der Tafel: 5 h = 5 · 60 min = 300 min. 2 d = 2 · 24 h = 48 h."
      },
      {
        "heading": "Rechentipp",
        "text": "Bei 60: erst mal 6, dann eine Null anhängen. Bei 24: erst mal 20, dann mal 4 und beide Ergebnisse zusammenzählen."
      }
    ],
    "memory": "Stunde → Minute → Sekunde: jeweils mal 60. Tag → Stunde: mal 24. Woche → Tag: mal 7."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-60-2",
    "kind": "practice",
    "type": "mcq",
    "title": "2 · 60 = ?",
    "question": "2 · 60 = ?",
    "options": [
      "120",
      "180",
      "60",
      "240"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-60-3",
    "kind": "practice",
    "type": "mcq",
    "title": "3 · 60 = ?",
    "question": "3 · 60 = ?",
    "options": [
      "180",
      "240",
      "120",
      "300"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-60-4",
    "kind": "practice",
    "type": "mcq",
    "title": "4 · 60 = ?",
    "question": "4 · 60 = ?",
    "options": [
      "240",
      "300",
      "180",
      "360"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-60-5",
    "kind": "practice",
    "type": "mcq",
    "title": "5 · 60 = ?",
    "question": "5 · 60 = ?",
    "options": [
      "300",
      "360",
      "240",
      "420"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-60-6",
    "kind": "practice",
    "type": "mcq",
    "title": "6 · 60 = ?",
    "question": "6 · 60 = ?",
    "options": [
      "360",
      "420",
      "300",
      "480"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-60-7",
    "kind": "practice",
    "type": "mcq",
    "title": "7 · 60 = ?",
    "question": "7 · 60 = ?",
    "options": [
      "420",
      "480",
      "360",
      "540"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-60-8",
    "kind": "practice",
    "type": "mcq",
    "title": "8 · 60 = ?",
    "question": "8 · 60 = ?",
    "options": [
      "480",
      "540",
      "420",
      "600"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-60-9",
    "kind": "practice",
    "type": "mcq",
    "title": "9 · 60 = ?",
    "question": "9 · 60 = ?",
    "options": [
      "540",
      "600",
      "480",
      "660"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-24-2",
    "kind": "practice",
    "type": "mcq",
    "title": "2 · 24 = ?",
    "question": "2 · 24 = ?",
    "options": [
      "48",
      "52",
      "44",
      "56"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-24-3",
    "kind": "practice",
    "type": "mcq",
    "title": "3 · 24 = ?",
    "question": "3 · 24 = ?",
    "options": [
      "72",
      "76",
      "68",
      "80"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-24-4",
    "kind": "practice",
    "type": "mcq",
    "title": "4 · 24 = ?",
    "question": "4 · 24 = ?",
    "options": [
      "96",
      "100",
      "92",
      "104"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-24-5",
    "kind": "practice",
    "type": "mcq",
    "title": "5 · 24 = ?",
    "question": "5 · 24 = ?",
    "options": [
      "120",
      "124",
      "116",
      "128"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-24-6",
    "kind": "practice",
    "type": "mcq",
    "title": "6 · 24 = ?",
    "question": "6 · 24 = ?",
    "options": [
      "144",
      "148",
      "140",
      "152"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-24-7",
    "kind": "practice",
    "type": "mcq",
    "title": "7 · 24 = ?",
    "question": "7 · 24 = ?",
    "options": [
      "168",
      "172",
      "164",
      "176"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-24-8",
    "kind": "practice",
    "type": "mcq",
    "title": "8 · 24 = ?",
    "question": "8 · 24 = ?",
    "options": [
      "192",
      "196",
      "188",
      "200"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-24-9",
    "kind": "practice",
    "type": "mcq",
    "title": "9 · 24 = ?",
    "question": "9 · 24 = ?",
    "options": [
      "216",
      "220",
      "212",
      "224"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-7-2",
    "kind": "practice",
    "type": "mcq",
    "title": "2 · 7 = ?",
    "question": "2 · 7 = ?",
    "options": [
      "14",
      "21",
      "7",
      "28"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-7-3",
    "kind": "practice",
    "type": "mcq",
    "title": "3 · 7 = ?",
    "question": "3 · 7 = ?",
    "options": [
      "21",
      "28",
      "14",
      "35"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-7-4",
    "kind": "practice",
    "type": "mcq",
    "title": "4 · 7 = ?",
    "question": "4 · 7 = ?",
    "options": [
      "28",
      "35",
      "21",
      "42"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-7-5",
    "kind": "practice",
    "type": "mcq",
    "title": "5 · 7 = ?",
    "question": "5 · 7 = ?",
    "options": [
      "35",
      "42",
      "28",
      "49"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-7-6",
    "kind": "practice",
    "type": "mcq",
    "title": "6 · 7 = ?",
    "question": "6 · 7 = ?",
    "options": [
      "42",
      "49",
      "35",
      "56"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-7-7",
    "kind": "practice",
    "type": "mcq",
    "title": "7 · 7 = ?",
    "question": "7 · 7 = ?",
    "options": [
      "49",
      "56",
      "42",
      "63"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-7-8",
    "kind": "practice",
    "type": "mcq",
    "title": "8 · 7 = ?",
    "question": "8 · 7 = ?",
    "options": [
      "56",
      "63",
      "49",
      "70"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-7-9",
    "kind": "practice",
    "type": "mcq",
    "title": "9 · 7 = ?",
    "question": "9 · 7 = ?",
    "options": [
      "63",
      "70",
      "56",
      "77"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-um-0",
    "kind": "practice",
    "type": "mcq",
    "title": "5 h = ? min",
    "question": "5 h = ? min",
    "options": [
      "300",
      "360",
      "240",
      "420"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-um-1",
    "kind": "practice",
    "type": "mcq",
    "title": "5 min = ? s",
    "question": "5 min = ? s",
    "options": [
      "300",
      "360",
      "240",
      "420"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-um-2",
    "kind": "practice",
    "type": "mcq",
    "title": "2 d = ? h",
    "question": "2 d = ? h",
    "options": [
      "48",
      "72",
      "24",
      "96"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-um-3",
    "kind": "practice",
    "type": "mcq",
    "title": "3 Wochen = ? Tage",
    "question": "3 Wochen = ? Tage",
    "options": [
      "21",
      "28",
      "14",
      "35"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-um-4",
    "kind": "practice",
    "type": "mcq",
    "title": "4 h = ? min",
    "question": "4 h = ? min",
    "options": [
      "240",
      "300",
      "180",
      "360"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-practice-um-5",
    "kind": "practice",
    "type": "mcq",
    "title": "6 d = ? h",
    "question": "6 d = ? h",
    "options": [
      "144",
      "168",
      "120",
      "192"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-mal-0",
    "kind": "quiz",
    "type": "mcq",
    "title": "4 · 60 = ?",
    "question": "4 · 60 = ?",
    "options": [
      "240",
      "300",
      "180",
      "360"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-mal-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "8 · 24 = ?",
    "question": "8 · 24 = ?",
    "options": [
      "192",
      "216",
      "168",
      "240"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-mal-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "9 · 7 = ?",
    "question": "9 · 7 = ?",
    "options": [
      "63",
      "70",
      "56",
      "77"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-mal-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "7 · 60 = ?",
    "question": "7 · 60 = ?",
    "options": [
      "420",
      "480",
      "360",
      "540"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-mal-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "3 · 24 = ?",
    "question": "3 · 24 = ?",
    "options": [
      "72",
      "96",
      "48",
      "120"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-mal-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "6 · 7 = ?",
    "question": "6 · 7 = ?",
    "options": [
      "42",
      "49",
      "35",
      "56"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-um-0",
    "kind": "quiz",
    "type": "mcq",
    "title": "6 h = ? min",
    "question": "6 h = ? min",
    "options": [
      "360",
      "420",
      "300",
      "480"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-um-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "4 d = ? h",
    "question": "4 d = ? h",
    "options": [
      "96",
      "120",
      "72",
      "144"
    ],
    "correct": 0
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Malaufgaben",
    "id": "m-zeit-mal-quiz-um-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "5 Wochen = ? Tage",
    "question": "5 Wochen = ? Tage",
    "options": [
      "35",
      "42",
      "28",
      "49"
    ],
    "correct": 0
  }
];
TIME_MATH_CONTENT.push(...[
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-text-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Textaufgaben mit Zeiten",
    "summary": "Stunden, Minuten, Tage, Wochen und Monate einfach berechnen.",
    "sections": [
      {
        "heading": "Das musst du wissen",
        "text": "1 Minute = 60 Sekunden. 1 Stunde = 60 Minuten. 1 Tag = 24 Stunden. 1 Woche = 7 Tage. 1 Jahr = 12 Monate."
      },
      {
        "heading": "Wie viele Tage hat ein Monat?",
        "text": "April, Juni, September und November haben 30 Tage. Januar, März, Mai, Juli, August, Oktober und Dezember haben 31 Tage. Februar hat 28 Tage, im Schaltjahr 29 Tage."
      },
      {
        "heading": "So löst du eine Textaufgabe",
        "text": "Lies die Frage. Suche die wichtigen Zahlen. Überlege, welche Einheit gesucht ist. Rechne und schreibe das Ergebnis auf. Beispiel: Ein Urlaub dauert 2 Wochen. Wie viele Tage sind das? 2 · 7 = 14 Tage."
      },
      {
        "heading": "Wann rechne ich geteilt?",
        "text": "Von einer kleineren zu einer größeren Einheit rechnest du geteilt. Beispiel: Ein Film dauert 120 Minuten. 120 : 60 = 2 Stunden."
      }
    ],
    "memory": "Große Einheit in kleine Einheit: mal. Kleine Einheit in große Einheit: geteilt. Monate haben unterschiedlich viele Tage."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 1",
    "question": "Ein Film dauert 2 Stunden. Wie viele Minuten sind das?",
    "options": [
      "120",
      "60",
      "90",
      "180"
    ],
    "correct": 0,
    "explanation": "2 · 60 = 120 Minuten."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 2",
    "question": "Lina putzt 3 Minuten lang ihre Zähne. Wie viele Sekunden sind das?",
    "options": [
      "180",
      "120",
      "150",
      "240"
    ],
    "correct": 0,
    "explanation": "3 · 60 = 180 Sekunden."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 3",
    "question": "Ein Ausflug dauert 5 Stunden. Wie viele Minuten sind das?",
    "options": [
      "300",
      "250",
      "360",
      "600"
    ],
    "correct": 0,
    "explanation": "5 · 60 = 300 Minuten."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 4",
    "question": "Ein Kind bleibt 2 Tage bei Oma. Wie viele Stunden sind das?",
    "options": [
      "48",
      "24",
      "36",
      "72"
    ],
    "correct": 0,
    "explanation": "2 · 24 = 48 Stunden."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 5",
    "question": "Ein Campingausflug dauert 4 Tage. Wie viele Stunden sind das?",
    "options": [
      "96",
      "72",
      "84",
      "120"
    ],
    "correct": 0,
    "explanation": "4 · 24 = 96 Stunden."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-6",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 6",
    "question": "Die Ferien dauern 3 Wochen. Wie viele Tage sind das?",
    "options": [
      "21",
      "14",
      "24",
      "28"
    ],
    "correct": 0,
    "explanation": "3 · 7 = 21 Tage."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-7",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 7",
    "question": "Ein Kurs dauert 6 Wochen. Wie viele Tage sind das?",
    "options": [
      "42",
      "36",
      "48",
      "49"
    ],
    "correct": 0,
    "explanation": "6 · 7 = 42 Tage."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-8",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 8",
    "question": "Ein Film dauert 120 Minuten. Wie viele Stunden sind das?",
    "options": [
      "2",
      "3",
      "4",
      "6"
    ],
    "correct": 0,
    "explanation": "120 : 60 = 2 Stunden."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-9",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 9",
    "question": "Ein Urlaub dauert 28 Tage. Wie viele Wochen sind das?",
    "options": [
      "4",
      "3",
      "5",
      "7"
    ],
    "correct": 0,
    "explanation": "28 : 7 = 4 Wochen."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-10",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 10",
    "question": "Ein Hund ist 2 Jahre alt. Wie viele Monate sind das?",
    "options": [
      "24",
      "12",
      "20",
      "36"
    ],
    "correct": 0,
    "explanation": "2 · 12 = 24 Monate."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-11",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 11",
    "question": "Mia spart 3 Jahre lang. Wie viele Monate sind das?",
    "options": [
      "36",
      "24",
      "30",
      "48"
    ],
    "correct": 0,
    "explanation": "3 · 12 = 36 Monate."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-12",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 12",
    "question": "Im April gibt es jeden Tag eine Aufgabe. Wie viele Aufgaben sind das im ganzen April?",
    "options": [
      "30",
      "28",
      "29",
      "31"
    ],
    "correct": 0,
    "explanation": "Der April hat 30 Tage."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-13",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 13",
    "question": "Tom liest im Januar und Februar jeden Tag eine Seite. Es ist kein Schaltjahr. Wie viele Seiten liest er in beiden Monaten?",
    "options": [
      "59",
      "56",
      "60",
      "62"
    ],
    "correct": 0,
    "explanation": "31 + 28 = 59 Seiten."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-14",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 14",
    "question": "Der Unterricht beginnt um 8 Uhr und endet um 12 Uhr. Wie viele Stunden dauert er?",
    "options": [
      "4",
      "3",
      "5",
      "6"
    ],
    "correct": 0,
    "explanation": "12 − 8 = 4 Stunden."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-practice-text-15",
    "kind": "practice",
    "type": "mcq",
    "title": "Textaufgabe 15",
    "question": "Ein Film beginnt um 15 Uhr und dauert 2 Stunden. Um wie viel Uhr endet er? Gib die Stunde an.",
    "options": [
      "17",
      "13",
      "16",
      "18"
    ],
    "correct": 0,
    "explanation": "15 + 2 = 17 Uhr."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-quiz-text-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Textaufgabe 1",
    "question": "Ein Spiel dauert 4 Minuten. Wie viele Sekunden sind das?",
    "options": [
      "240",
      "180",
      "200",
      "300"
    ],
    "correct": 0,
    "explanation": "4 · 60 = 240 Sekunden."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-quiz-text-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Textaufgabe 2",
    "question": "Ein Besuch dauert 3 Tage. Wie viele Stunden sind das?",
    "options": [
      "72",
      "48",
      "60",
      "96"
    ],
    "correct": 0,
    "explanation": "3 · 24 = 72 Stunden."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-quiz-text-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Textaufgabe 3",
    "question": "Ein Ferienlager dauert 5 Wochen. Wie viele Tage sind das?",
    "options": [
      "35",
      "30",
      "42",
      "49"
    ],
    "correct": 0,
    "explanation": "5 · 7 = 35 Tage."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-quiz-text-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Textaufgabe 4",
    "question": "Ein Training dauert 180 Minuten. Wie viele Stunden sind das?",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "correct": 0,
    "explanation": "180 : 60 = 3 Stunden."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-quiz-text-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Textaufgabe 5",
    "question": "Ein Vertrag läuft 4 Jahre. Wie viele Monate sind das?",
    "options": [
      "48",
      "36",
      "40",
      "52"
    ],
    "correct": 0,
    "explanation": "4 · 12 = 48 Monate."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-quiz-text-6",
    "kind": "quiz",
    "type": "mcq",
    "title": "Textaufgabe 6",
    "question": "Im September wird jeden Tag eine Seite gelesen. Wie viele Seiten sind das im ganzen Monat?",
    "options": [
      "30",
      "28",
      "29",
      "31"
    ],
    "correct": 0,
    "explanation": "September hat 30 Tage."
  },
  {
    "subject": "mathe",
    "topic": "Zeiteinheiten – Textaufgaben",
    "id": "m-zeit-mal-quiz-text-7",
    "kind": "quiz",
    "type": "mcq",
    "title": "Textaufgabe 7",
    "question": "Eine Fahrt beginnt um 9 Uhr und endet um 14 Uhr. Wie viele Stunden dauert sie?",
    "options": [
      "5",
      "4",
      "6",
      "7"
    ],
    "correct": 0,
    "explanation": "14 − 9 = 5 Stunden."
  }
]);
DEFAULT_CONTENT.push(...TIME_MATH_CONTENT);

// GSEL 1 – Schulbuch S. 20–21, Jüdisches Leben (01.12.2026)
const JEWISH_LIFE_CONTENT = [
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-lernen-1",
    "kind": "lesson",
    "type": "lesson",
    "title": "Jüdisches Leben – einfach erklärt",
    "summary": "Leben, Rechte und Verfolgung (Buch S. 20–21)",
    "sections": [
      {
        "heading": "Leben im 14. Jahrhundert",
        "text": "In vielen Städten lebten Juden und Christen nebeneinander. Viele Juden wohnten in Judengassen. Sie hatten eigene Synagogen (Gebetshäuser), Schulen, Krankenhäuser und Geschäfte. Schon damals gab es aber auch Benachteiligung und Verfolgung."
      },
      {
        "heading": "Leben im 16. Jahrhundert",
        "text": "Viele Juden mussten in abgegrenzten Vierteln wohnen. Diese hießen Ghettos. Abends und an christlichen Feiertagen wurden die Tore geschlossen. Viele mussten einen gelben Ring oder Fleck an der Kleidung tragen."
      },
      {
        "heading": "Schutz und Rechte",
        "text": "Manche Kaiser und Bischöfe schützten jüdische Gemeinden und gaben ihnen bestimmte Rechte. Sie durften zum Beispiel ihre Religion ausüben, Eigentum besitzen und Handel treiben. Es gab jüdische Händler, Handwerker, Ärzte und Gelehrte. Rechte und Schutz waren je nach Ort und Zeit unterschiedlich."
      },
      {
        "heading": "Streit um Geld",
        "text": "Einige Juden verliehen Geld gegen Zinsen. Zinsen sind zusätzliches Geld, das man beim Zurückzahlen bezahlt. Die Kirche hielt Zinsgewinne für falsch. Manche christliche Händler sahen jüdische Händler als Konkurrenz."
      },
      {
        "heading": "Ausgrenzung und Verfolgung",
        "text": "Schon vor der Pest wurden Juden verfolgt, zum Beispiel während des Ersten Kreuzzugs 1096. Juden wurden zu Unrecht für den Tod Jesu verantwortlich gemacht. Während der großen Pest (im Schulbuch: 1347–1351) wurden sie auch fälschlich beschuldigt, Brunnen vergiftet zu haben. Viele wurden getötet oder mussten fliehen."
      },
      {
        "heading": "Was verursachte die Pest? (Zusatzwissen zu Aufgabe 6)",
        "text": "Ein Bakterium verursachte die Pest. Es konnte durch Flöhe, zum Beispiel von Ratten, übertragen werden. Bei Lungenpest ist auch eine Ansteckung von Mensch zu Mensch möglich. Quelle: Robert Koch-Institut (RKI)."
      }
    ],
    "memory": "Juden und Christen lebten oft nebeneinander. Es gab Zeiten des Schutzes, aber auch schon früh Ausgrenzung und Verfolgung. Die Vorwürfe gegen Juden waren falsch."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-lernen-aufgaben",
    "kind": "lesson",
    "type": "lesson",
    "title": "Buchaufgaben S. 21 – Fragen und Antworten",
    "summary": "Alle Aufgaben 1–6, einschließlich A/B und EXTRA, in einfachen Worten.",
    "sections": [
      {
        "heading": "Wie lebten Juden im 14. Jahrhundert? (Aufgabe 1)",
        "text": "Juden lebten oft in eigenen Straßen, den Judengassen. In vielen Städten wohnten sie direkt neben Christen, ohne abgeschlossene Ghettos. Trotzdem gab es schon damals Verfolgungen. Sie hatten eigene Synagogen (Gebetshäuser), Schulen und Krankenhäuser. In eigenen Bäckereien und Metzgereien konnten sie Lebensmittel kaufen, die zu ihren religiösen Regeln passten."
      },
      {
        "heading": "Wie lebten Juden im 16. Jahrhundert? (Aufgabe 1)",
        "text": "Seit dem 15. Jahrhundert entstanden abgegrenzte Wohnviertel. Im 16. Jahrhundert nannte man sie Ghettos. Abends und an christlichen Feiertagen wurden die Tore geschlossen. Viele Juden mussten einen gelben Ring oder Fleck an ihrer Kleidung tragen, damit man sie als Juden erkennen konnte. Das zeigt auch das Bild M1 aus Worms."
      },
      {
        "heading": "Aufgabe 2a – Rechte und Schutzvorschriften (M2, 1157)",
        "text": "Kaiser Friedrich I. bestätigte die Rechte der Wormser Juden. Lies die Tabelle und schreibe sie ab.",
        "table": {
          "headers": [
            "Rechte",
            "Schutzvorschriften"
          ],
          "rows": [
            [
              "Besitz haben: Grundstücke, Gärten, Weinberge und Felder.",
              "Niemand darf ihnen ihren Besitz wegnehmen."
            ],
            [
              "Den eigenen Freiraum an der Stadtmauer nutzen.",
              "Niemand darf sie dort behindern."
            ],
            [
              "Frei reisen und Handel treiben (kaufen und verkaufen).",
              "Niemand darf Zoll verlangen."
            ],
            [
              "Den eigenen Glauben behalten.",
              "Niemand darf ihre Kinder gegen ihren Willen taufen."
            ],
            [
              "Streit untereinander vor eigenen Richtern klären.",
              "Andere Richter sollen darüber nicht entscheiden."
            ]
          ]
        }
      },
      {
        "heading": "Aufgabe 2a – Weitere Rechte und spätere Einschränkungen (T1, T2, T3)",
        "text": "Die Rechte und der Schutz galten nicht überall und nicht für alle Zeiten. Es gab schon früh Verfolgungen, zum Beispiel 1096. Später nahmen die Einschränkungen vielerorts zu.",
        "table": {
          "headers": [
            "Rechte und Schutz",
            "Spätere Einschränkungen"
          ],
          "rows": [
            [
              "Frei wohnen und reisen",
              "Viele mussten in abgegrenzten Vierteln wohnen. Die Tore wurden zeitweise geschlossen."
            ],
            [
              "Handel und Geschäfte",
              "Die Kirche lehnte Zinsgewinne ab. Jüdische Händler wurden als Konkurrenz angesehen."
            ],
            [
              "Schutz durch den Kaiser",
              "Während der Pest gab der Kaiser den Schutz auf. Juden wurden verfolgt und getötet."
            ],
            [
              "Den eigenen Glauben leben",
              "Viele mussten sich durch ein Zeichen an ihrer Kleidung zu erkennen geben. Manche Städte vertrieben Juden."
            ],
            [
              "Geld gegen Zinsen verleihen (T2)",
              "Die Kirche hielt Zinsgewinne für falsch. Manche Christen warfen jüdischen Geldverleihern zu hohe Zinsen vor."
            ]
          ]
        }
      },
      {
        "heading": "Aufgabe 2b – Wurden Juden bevorzugt oder benachteiligt?",
        "text": "Manche Kaiser und Bischöfe schützten Juden und gaben ihnen Rechte. In manchen Städten konnten Juden gegen Geld das Bürgerrecht erhalten. Einige wurden reich und angesehen. Trotzdem gab es schon früh Benachteiligungen und Verfolgungen, etwa 1096. Später verloren viele ihren Schutz und wurden ausgegrenzt. Sie wurden also nicht gleich behandelt."
      },
      {
        "heading": "Aufgabe 3 – Zwei Berater sprechen über einen jüdischen Arzt (M4)",
        "text": "Berater 1: Manche Christen haben Vorurteile gegen Juden. Sollten wir wirklich einen jüdischen Arzt holen?\nBerater 2: Ja. Er ist ein guter Arzt und kann dem kranken Bischof helfen.\nBerater 1: Du hast recht. Es ist nicht wichtig, welche Religion der Arzt hat.\nBerater 2: Dann holen wir ihn."
      },
      {
        "heading": "Aufgabe 4a – Warum gab es gerade beim Geldhandel Streit? (T2, T3, M3)",
        "text": "Einige jüdische Händler verliehen Geld. Wer Geld lieh, musste später mehr zurückzahlen. Dieses zusätzliche Geld heißt Zinsen. Die Kirche hielt Zinsgewinne für falsch. Auch christliche Kaufleute verliehen Geld, verheimlichten aber ihre Zinsgewinne. Manche Christen warfen jüdischen Geldverleihern vor, zu hohe Zinsen zu verlangen. Das nennt man Wucher. Jüdische Händler wurden außerdem als Konkurrenz angesehen. So entstanden Streit und Feindseligkeit. Die Stadt Köln begründete 1431 ihre Ausweisung von Juden unter anderem mit dem Geldverleih."
      },
      {
        "heading": "Aufgabe 4b – Warum wurden Juden der Brunnenvergiftung beschuldigt? (T3, M3)",
        "text": "Während der großen Pest von 1347 bis 1351 starben viele Menschen. Damals kannte man die Ursache der Krankheit nicht. Die Menschen suchten Schuldige. Es verbreitete sich das falsche Gerücht, Juden hätten Brunnen und Wasserstellen vergiftet. Auch die Stadt Köln nannte dieses Gerücht als Grund für die Ausweisung von Juden. Sie behauptete außerdem, Juden sollten ihre heilige christliche Stadt nicht betreten. Viele Juden wurden verfolgt oder getötet. Andere flohen aufs Land oder nach Polen.\nEigene Meinung: Die Vorwürfe waren falsch und ungerecht. Juden waren nicht schuld an der Pest. Niemand darf wegen seiner Religion verfolgt werden."
      },
      {
        "heading": "Aufgabe 5 – Wie können verschiedene Religionen friedlich zusammenleben?",
        "text": "Alle Menschen sollten die gleichen Rechte haben und ihren Glauben frei ausüben dürfen. Sie sollten andere Religionen respektieren, miteinander sprechen und sich gegenseitig helfen. Niemand darf wegen seines Glaubens ausgegrenzt werden. Bei Streit sollten sie gemeinsam eine friedliche Lösung suchen."
      },
      {
        "heading": "Aufgabe 6 EXTRA – Kurzer Vortrag über die Pest",
        "text": "Die Pest war eine schwere Krankheit. Im Mittelalter starben viele Menschen daran. Die große Pest dauerte von 1347 bis 1351. Heute wissen wir: Ein Bakterium namens Yersinia pestis verursacht die Pest. Flöhe, die auf infizierten Ratten oder anderen Nagetieren leben, können das Bakterium auf Menschen übertragen. Bei Lungenpest können sich auch Menschen gegenseitig anstecken. Damals wusste man das nicht. Die Behauptung, Juden hätten die Brunnen vergiftet, war falsch.\nZusatzwissen aus dem Internet: Robert Koch-Institut (RKI), Fragen und Antworten zur Pest."
      }
    ],
    "memory": "Alle Menschen haben das Recht, ihren Glauben frei auszuüben und fair behandelt zu werden."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-lernen-tafel",
    "kind": "lesson",
    "type": "lesson",
    "title": "Tafelbild – Vorwürfe gegen die Juden",
    "summary": "Die vier Vorwürfe aus dem Unterricht und die Hausaufgabe zu M3.",
    "sections": [
      {
        "heading": "Die vier Vorwürfe von der Tafel",
        "text": "Das sind damalige Vorwürfe und Vorurteile, keine erwiesenen Tatsachen. Sie wurden benutzt, um Ausgrenzung und Verfolgung zu rechtfertigen.",
        "table": {
          "headers": [
            "Damaliger Vorwurf",
            "Einfache Erklärung"
          ],
          "rows": [
            [
              "Brunnenvergiftung – Auslöser der Pest",
              "Juden wurden fälschlich beschuldigt, Brunnen vergiftet und dadurch die Pest ausgelöst zu haben."
            ],
            [
              "Nachfahren der „Jesusmörder“",
              "Juden wurden zu Unrecht für den Tod Jesu verantwortlich gemacht. Auch Nachfahren kann man dafür nicht verantwortlich machen."
            ],
            [
              "„Ungläubige“",
              "Manche Christen beschimpften Juden so, weil Juden Jesus nicht als Sohn Gottes ansehen. Juden haben einen eigenen Glauben."
            ],
            [
              "Überhöhte Zinsen",
              "Jüdischen Geldverleihern wurde vorgeworfen, zu viel zusätzliches Geld beim Zurückzahlen zu verlangen. Das ist keine Aussage über alle Juden."
            ]
          ]
        }
      },
      {
        "heading": "Hausaufgabe: M3, Seite 21 – weitere Vorwürfe notieren",
        "text": "1431 begründete die Stadt Köln ihre Ausweisung von Juden. M3 nennt diese drei Vorwürfe. Der erste und dritte stehen ähnlich schon an der Tafel.",
        "table": {
          "headers": [
            "Vorwurf in M3",
            "Was die Stadt damit meinte"
          ],
          "rows": [
            [
              "Geld gegen Zinsen verleihen",
              "Die Stadt Köln behauptete, das verstoße gegen Gottes Gebote, die Regeln der Kirche und das Recht."
            ],
            [
              "Die heilige Stadt betreten",
              "Köln bezeichnete sich als heilige christliche Stadt. Die Stadt wollte nicht, dass Juden diese betreten."
            ],
            [
              "Brunnen und Wasserstellen vergiften",
              "Köln berief sich auf ein falsches Gerücht über vergiftetes Wasser."
            ]
          ]
        }
      },
      {
        "heading": "Was ist wirklich richtig?",
        "text": "Juden waren nicht schuld an der Pest. Sie haben eine eigene Religion. Über die Schuld einzelner Menschen darf man nicht auf eine ganze Religionsgemeinschaft schließen."
      }
    ],
    "memory": "Vier Vorwürfe merken: Brunnenvergiftung, „Jesusmörder“, „Ungläubige“, überhöhte Zinsen. Es waren Vorwürfe, keine bewiesenen Tatsachen."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-1",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 1",
    "question": "Wie lebten Juden im 14. Jahrhundert? (Aufgabe 1)",
    "answer": "Juden lebten oft in eigenen Straßen, den Judengassen. In vielen Städten wohnten sie direkt neben Christen, ohne abgeschlossene Ghettos. Trotzdem gab es schon damals Verfolgungen. Sie hatten eigene Synagogen (Gebetshäuser), Schulen und Krankenhäuser. In eigenen Bäckereien und Metzgereien konnten sie Lebensmittel kaufen, die zu ihren religiösen Regeln passten."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-2",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 2",
    "question": "Wie lebten Juden im 16. Jahrhundert? (Aufgabe 1)",
    "answer": "Seit dem 15. Jahrhundert entstanden abgegrenzte Wohnviertel. Im 16. Jahrhundert nannte man sie Ghettos. Abends und an christlichen Feiertagen wurden die Tore geschlossen. Viele Juden mussten einen gelben Ring oder Fleck an ihrer Kleidung tragen, damit man sie als Juden erkennen konnte. Das zeigt auch das Bild M1 aus Worms."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-3",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 3",
    "question": "Welche Rechte und Schutzvorschriften gab es für Juden? (Aufgabe 2a, M2)",
    "answer": "Besitz schützen, Freiraum an der Stadtmauer nutzen, frei reisen und Handel treiben, keinen Zoll zahlen, keine erzwungene Taufe der Kinder, eigene Richter bei Streit untereinander. Laut T2 durften sie auch Geld gegen Zinsen verleihen."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-4",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 4",
    "question": "Aufgabe 2b – Wurden Juden bevorzugt oder benachteiligt?",
    "answer": "Manche Kaiser und Bischöfe schützten Juden und gaben ihnen Rechte. In manchen Städten konnten Juden gegen Geld das Bürgerrecht erhalten. Einige wurden reich und angesehen. Trotzdem gab es schon früh Benachteiligungen und Verfolgungen, etwa 1096. Später verloren viele ihren Schutz und wurden ausgegrenzt. Sie wurden also nicht gleich behandelt."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-5",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 5",
    "question": "Aufgabe 3 – Zwei Berater sprechen über einen jüdischen Arzt (M4)",
    "answer": "Berater 1: Manche Christen haben Vorurteile gegen Juden. Sollten wir wirklich einen jüdischen Arzt holen?\nBerater 2: Ja. Er ist ein guter Arzt und kann dem kranken Bischof helfen.\nBerater 1: Du hast recht. Es ist nicht wichtig, welche Religion der Arzt hat.\nBerater 2: Dann holen wir ihn."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-6",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 6",
    "question": "Aufgabe 4a – Warum gab es gerade beim Geldhandel Streit? (T2, T3, M3)",
    "answer": "Einige jüdische Händler verliehen Geld. Wer Geld lieh, musste später mehr zurückzahlen. Dieses zusätzliche Geld heißt Zinsen. Die Kirche hielt Zinsgewinne für falsch. Auch christliche Kaufleute verliehen Geld, verheimlichten aber ihre Zinsgewinne. Manche Christen warfen jüdischen Geldverleihern vor, zu hohe Zinsen zu verlangen. Das nennt man Wucher. Jüdische Händler wurden außerdem als Konkurrenz angesehen. So entstanden Streit und Feindseligkeit. Die Stadt Köln begründete 1431 ihre Ausweisung von Juden unter anderem mit dem Geldverleih."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-7",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 7",
    "question": "Aufgabe 4b – Warum wurden Juden der Brunnenvergiftung beschuldigt? (T3, M3)",
    "answer": "Während der großen Pest von 1347 bis 1351 starben viele Menschen. Damals kannte man die Ursache der Krankheit nicht. Die Menschen suchten Schuldige. Es verbreitete sich das falsche Gerücht, Juden hätten Brunnen und Wasserstellen vergiftet. Auch die Stadt Köln nannte dieses Gerücht als Grund für die Ausweisung von Juden. Sie behauptete außerdem, Juden sollten ihre heilige christliche Stadt nicht betreten. Viele Juden wurden verfolgt oder getötet. Andere flohen aufs Land oder nach Polen.\nEigene Meinung: Die Vorwürfe waren falsch und ungerecht. Juden waren nicht schuld an der Pest. Niemand darf wegen seiner Religion verfolgt werden."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-8",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 8",
    "question": "Aufgabe 5 – Wie können verschiedene Religionen friedlich zusammenleben?",
    "answer": "Alle Menschen sollten die gleichen Rechte haben und ihren Glauben frei ausüben dürfen. Sie sollten andere Religionen respektieren, miteinander sprechen und sich gegenseitig helfen. Niemand darf wegen seines Glaubens ausgegrenzt werden. Bei Streit sollten sie gemeinsam eine friedliche Lösung suchen."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-9",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 9",
    "question": "Aufgabe 6 EXTRA – Kurzer Vortrag über die Pest",
    "answer": "Die Pest war eine schwere Krankheit. Im Mittelalter starben viele Menschen daran. Die große Pest dauerte von 1347 bis 1351. Heute wissen wir: Ein Bakterium namens Yersinia pestis verursacht die Pest. Flöhe, die auf infizierten Ratten oder anderen Nagetieren leben, können das Bakterium auf Menschen übertragen. Bei Lungenpest können sich auch Menschen gegenseitig anstecken. Damals wusste man das nicht. Die Behauptung, Juden hätten die Brunnen vergiftet, war falsch.\nZusatzwissen aus dem Internet: Robert Koch-Institut (RKI), Fragen und Antworten zur Pest."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-10",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 10",
    "question": "Was ist eine Synagoge?",
    "answer": "Ein jüdisches Gebetshaus."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-11",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 11",
    "question": "Was ist ein Ghetto?",
    "answer": "Ein abgegrenztes Stadtviertel, in dem Juden leben mussten."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-12",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage 12",
    "question": "Was sind Zinsen?",
    "answer": "Zusätzliches Geld, das man beim Zurückzahlen von geliehenem Geld bezahlen muss."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 1",
    "question": "Was ist eine Synagoge?",
    "options": [
      "Ein jüdisches Gebetshaus",
      "Ein Marktplatz",
      "Eine Burg"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 2",
    "question": "Wie lebten Juden im 14. Jahrhundert?",
    "options": [
      "Nur außerhalb der Stadt",
      "Oft in Judengassen neben Christen",
      "Alle in abgeschlossenen Ghettos"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 3",
    "question": "Was ist ein Ghetto?",
    "options": [
      "Ein abgegrenztes Wohnviertel",
      "Ein Beruf",
      "Ein christlicher Feiertag"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 4",
    "question": "Was mussten viele Juden im 16. Jahrhundert tragen?",
    "options": [
      "Einen Helm",
      "Einen roten Mantel",
      "Einen gelben Ring oder Fleck an der Kleidung"
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 5",
    "question": "Welches Recht hatten Juden laut M2?",
    "options": [
      "Sie durften kein Eigentum haben",
      "Sie durften Handel treiben",
      "Sie durften niemanden behandeln"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-6",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 6",
    "question": "Was sind Zinsen?",
    "options": [
      "Zusätzliches Geld beim Zurückzahlen",
      "Ein Gebet",
      "Eine Stadtmauer"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-7",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 7",
    "question": "Warum gab es Streit über Zinsen?",
    "options": [
      "Weil niemand Geld brauchte",
      "Weil die Kirche Zinsgewinne ablehnte",
      "Weil Geld aus Holz war"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-8",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 8",
    "question": "Sollte ein guter jüdischer Arzt dem Bischof helfen dürfen?",
    "options": [
      "Nein, nur Christen dürfen helfen",
      "Nur wenn er seine Religion ändert",
      "Ja, die Religion spielt dabei keine Rolle"
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-9",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 9",
    "question": "Waren Juden schuld an der Pest?",
    "options": [
      "Nein, die Vorwürfe waren falsch",
      "Ja",
      "Nur jüdische Händler"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-10",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 10",
    "question": "Was verursachte die Pest?",
    "options": [
      "Ein Zeichen auf der Kleidung",
      "Ein Bakterium",
      "Ein Feiertag"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-11",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage 11",
    "question": "Was hilft beim friedlichen Zusammenleben?",
    "options": [
      "Gleiche Rechte und Respekt",
      "Andere Religionen verbieten",
      "Menschen ausgrenzen"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 1",
    "question": "Was ist eine Synagoge?",
    "options": [
      "Ein jüdisches Gebetshaus",
      "Ein Marktplatz",
      "Eine Burg"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 2",
    "question": "Wie lebten Juden im 14. Jahrhundert?",
    "options": [
      "Nur außerhalb der Stadt",
      "Oft in Judengassen neben Christen",
      "Alle in abgeschlossenen Ghettos"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 3",
    "question": "Was ist ein Ghetto?",
    "options": [
      "Ein abgegrenztes Wohnviertel",
      "Ein Beruf",
      "Ein christlicher Feiertag"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 4",
    "question": "Was mussten viele Juden im 16. Jahrhundert tragen?",
    "options": [
      "Einen Helm",
      "Einen roten Mantel",
      "Einen gelben Ring oder Fleck an der Kleidung"
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 5",
    "question": "Welches Recht hatten Juden laut M2?",
    "options": [
      "Sie durften kein Eigentum haben",
      "Sie durften Handel treiben",
      "Sie durften niemanden behandeln"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-6",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 6",
    "question": "Was sind Zinsen?",
    "options": [
      "Zusätzliches Geld beim Zurückzahlen",
      "Ein Gebet",
      "Eine Stadtmauer"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-7",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 7",
    "question": "Warum gab es Streit über Zinsen?",
    "options": [
      "Weil niemand Geld brauchte",
      "Weil die Kirche Zinsgewinne ablehnte",
      "Weil Geld aus Holz war"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-8",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 8",
    "question": "Sollte ein guter jüdischer Arzt dem Bischof helfen dürfen?",
    "options": [
      "Nein, nur Christen dürfen helfen",
      "Nur wenn er seine Religion ändert",
      "Ja, die Religion spielt dabei keine Rolle"
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-9",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 9",
    "question": "Waren Juden schuld an der Pest?",
    "options": [
      "Nein, die Vorwürfe waren falsch",
      "Ja",
      "Nur jüdische Händler"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-10",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 10",
    "question": "Was verursachte die Pest?",
    "options": [
      "Ein Zeichen auf der Kleidung",
      "Ein Bakterium",
      "Ein Feiertag"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-11",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage 11",
    "question": "Was hilft beim friedlichen Zusammenleben?",
    "options": [
      "Gleiche Rechte und Respekt",
      "Andere Religionen verbieten",
      "Menschen ausgrenzen"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-homework-m3",
    "kind": "homework",
    "type": "writing",
    "title": "Hausaufgabe: M3 – weitere Vorwürfe",
    "summary": "Buchseite 21 · Tafelauftrag",
    "question": "Lies M3. Schreibe auf, welche Vorwürfe die Stadt Köln gegen Juden erhob. Welche sind zusätzlich zum Tafelbild genannt?",
    "helps": [
      "Was steht über Zinsen und die Regeln der Kirche?",
      "Warum wollte die Stadt Köln keine Juden in der Stadt haben?",
      "Welche falsche Behauptung über das Wasser wird genannt?"
    ],
    "finalText": "Die Stadt Köln warf Juden vor, mit Zinsen gegen Gottes Gebote, die Kirchenregeln und das Recht zu verstoßen. Sie behauptete außerdem, Juden sollten die heilige christliche Stadt nicht betreten. Die Stadt wiederholte auch das falsche Gerücht über vergiftete Brunnen und Wasserstellen. Das waren damalige Vorwürfe, keine erwiesenen Tatsachen."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-tafel",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage – vier Vorwürfe",
    "question": "Welche vier Vorwürfe gegen Juden stehen an der Tafel?",
    "answer": "Brunnenvergiftung (angeblich Ursache der Pest), Nachfahren der „Jesusmörder“, „Ungläubige“, überhöhte Zinsen. Es waren Vorwürfe und Vorurteile, keine bewiesenen Tatsachen."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-karte-m3",
    "kind": "practice",
    "type": "flashcard",
    "title": "Lernfrage – M3",
    "question": "Welche weiteren Vorwürfe stehen in M3?",
    "answer": "Geld gegen Zinsen zu verleihen verstoße angeblich gegen Gottes Gebote, die Regeln der Kirche und das Recht. Juden sollten angeblich die heilige Stadt Köln nicht betreten. Auch das falsche Gerücht über vergiftete Brunnen wird wiederholt."
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-tafel-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage – Tafelbild 1",
    "question": "Welche vier Vorwürfe wurden damals gegen Juden erhoben?",
    "options": [
      "Brunnenvergiftung, angebliche Schuld am Tod Jesu, „Ungläubige“, überhöhte Zinsen",
      "Zu viele Schulen, zu viele Bäckereien, zu viele Ärzte, zu viele Bücher",
      "Alle vier Vorwürfe sind bewiesene Tatsachen"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-tafel-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage – Tafelbild 2",
    "question": "Was behauptete die Stadt Köln in M3 zusätzlich zum Vorwurf der Brunnenvergiftung?",
    "options": [
      "Juden sollten die heilige christliche Stadt nicht betreten.",
      "Juden verursachten Überschwemmungen.",
      "Juden sollten mehr Schulen bauen."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-tafel-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage – Tafelbild 3",
    "question": "Warum wurden Juden damals als „Ungläubige“ beschimpft?",
    "options": [
      "Weil sie Jesus nicht als Sohn Gottes ansehen.",
      "Weil sie keine Religion haben.",
      "Weil sie nicht lesen konnten."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-tafel-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage – Tafelbild 4",
    "question": "Was bedeutet der Vorwurf „überhöhte Zinsen“?",
    "options": [
      "Dass beim Geldverleih angeblich zu viel zusätzliches Geld verlangt wurde.",
      "Dass jemand kein Geld zurückzahlen musste.",
      "Dass jemand zu viel Brot kaufte."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-practice-tafel-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Übungsfrage – Tafelbild 5",
    "question": "Wie sollen wir die damaligen Vorwürfe beurteilen?",
    "options": [
      "Als Vorurteile oder ungerechtfertigte Verallgemeinerungen, nicht als erwiesene Tatsachen.",
      "Als Beweis für eine Schuld aller Juden.",
      "Als Erklärung dafür, dass die Pest von Juden verursacht wurde."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-tafel-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage – Tafelbild 1",
    "question": "Welche vier Vorwürfe wurden damals gegen Juden erhoben?",
    "options": [
      "Brunnenvergiftung, angebliche Schuld am Tod Jesu, „Ungläubige“, überhöhte Zinsen",
      "Zu viele Schulen, zu viele Bäckereien, zu viele Ärzte, zu viele Bücher",
      "Alle vier Vorwürfe sind bewiesene Tatsachen"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-tafel-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage – Tafelbild 2",
    "question": "Was behauptete die Stadt Köln in M3 zusätzlich zum Vorwurf der Brunnenvergiftung?",
    "options": [
      "Juden sollten die heilige christliche Stadt nicht betreten.",
      "Juden verursachten Überschwemmungen.",
      "Juden sollten mehr Schulen bauen."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-tafel-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage – Tafelbild 3",
    "question": "Warum wurden Juden damals als „Ungläubige“ beschimpft?",
    "options": [
      "Weil sie Jesus nicht als Sohn Gottes ansehen.",
      "Weil sie keine Religion haben.",
      "Weil sie nicht lesen konnten."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-tafel-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage – Tafelbild 4",
    "question": "Was bedeutet der Vorwurf „überhöhte Zinsen“?",
    "options": [
      "Dass beim Geldverleih angeblich zu viel zusätzliches Geld verlangt wurde.",
      "Dass jemand kein Geld zurückzahlen musste.",
      "Dass jemand zu viel Brot kaufte."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Jüdisches Leben im Mittelalter und in der Frühen Neuzeit",
    "id": "g1-juedisch-quiz-tafel-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Testfrage – Tafelbild 5",
    "question": "Wie sollen wir die damaligen Vorwürfe beurteilen?",
    "options": [
      "Als Vorurteile oder ungerechtfertigte Verallgemeinerungen, nicht als erwiesene Tatsachen.",
      "Als Beweis für eine Schuld aller Juden.",
      "Als Erklärung dafür, dass die Pest von Juden verursacht wurde."
    ],
    "correct": 0
  }
];
DEFAULT_CONTENT.push(...JEWISH_LIFE_CONTENT);

// GSEL 1 – Buch S. 26–27, Migration und Flucht (08.12.2026).
const MIGRATION_CONTENT = [
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-grundlagen",
    "kind": "lesson",
    "type": "lesson",
    "title": "Migration und Flucht",
    "summary": "Buch S. 26–27 · Warum Menschen ihre Heimat verlassen.",
    "sections": [
      {
        "heading": "Migration – was bedeutet das?",
        "text": "Migration bedeutet Wanderung. Menschen ziehen für längere Zeit oder dauerhaft an einen anderen Ort. Wer umzieht, um dort zu leben, ist ein Migrant oder eine Migrantin."
      },
      {
        "heading": "Freiwillig oder gezwungen?",
        "text": "Manche Menschen ziehen freiwillig um, zum Beispiel für eine Arbeitsstelle, eine Ausbildung oder ihre Familie. Andere müssen ihre Heimat verlassen, weil dort Krieg, Gewalt, Verfolgung oder eine Naturkatastrophe drohen. Das nennt man Flucht. Flucht ist eine Form der Migration."
      },
      {
        "heading": "Flüchtling",
        "text": "Im Alltag meint man damit einen Menschen, der vor einer Gefahr fliehen muss. Nach der Genfer Flüchtlingskonvention von 1951 ist ein Flüchtling ein Mensch, der außerhalb seines Herkunftslandes lebt, weil er begründete Angst vor Verfolgung hat, zum Beispiel wegen seiner ethnischen Herkunft, Religion, Nationalität, politischen Meinung oder Zugehörigkeit zu einer bestimmten sozialen Gruppe. Er kann oder will wegen dieser Gefahr den Schutz seines Landes nicht in Anspruch nehmen. Auch Staatenlose können Flüchtlinge sein. Wer nur wegen einer Naturkatastrophe flieht, gilt deshalb nicht automatisch als Flüchtling im rechtlichen Sinn."
      },
      {
        "heading": "Asyl",
        "text": "Asyl bedeutet Schutz vor Verfolgung. Menschen können in einem anderen Land Asyl beantragen. Dort wird geprüft, ob sie Schutz erhalten. Auch Menschen aus einem als sicher eingestuften Herkunftsland können im Einzelfall Schutz bekommen, wenn sie begründen können, dass ihnen persönlich Verfolgung oder eine entsprechende schwere Gefahr droht. Die Aussage im Buch ist hier zu allgemein. Schutz kann enden, wenn die rechtlichen Voraussetzungen nicht mehr vorliegen. Das wird geprüft."
      },
      {
        "heading": "Ausländer und Migrationshintergrund",
        "text": "Ein Ausländer ist aus Sicht Deutschlands ein Mensch ohne deutsche Staatsangehörigkeit. Nach der Definition des Statistischen Bundesamts hat ein Mensch einen Migrationshintergrund, wenn er selbst oder mindestens ein Elternteil ohne deutsche Staatsangehörigkeit geboren wurde. Er kann in Deutschland geboren sein und heute die deutsche Staatsangehörigkeit besitzen. Die Zahl von 21,2 Millionen im Buch stimmt für das Jahr 2019, nicht für heute."
      },
      {
        "heading": "Arbeitsmigranten und Wanderungsstrom",
        "text": "Arbeitsmigranten ziehen um, weil sie Arbeit suchen oder eine bessere Arbeitsstelle haben möchten. Das Buch nennt sie auch Wirtschaftsmigranten. Wenn viele Menschen in dieselbe Richtung oder zum selben Ziel ziehen, spricht man von einem Wanderungsstrom."
      },
      {
        "heading": "Binnenmigration und internationale Migration",
        "text": "Binnenmigration: Ein Mensch zieht innerhalb eines Landes um (z. B. von Leer nach Hamburg). Internationale Migration: Ein Mensch zieht in ein anderes Land (z. B. von Deutschland nach Frankreich). Flucht kann ebenfalls innerhalb eines Landes stattfinden."
      },
      {
        "heading": "Quellen zu den Fachbegriffen",
        "text": "UNHCR – Genfer Flüchtlingskonvention: https://www.unhcr.org/about-unhcr/overview/1951-refugee-convention\nAsylgesetz § 29a: https://www.gesetze-im-internet.de/asylvfg_1992/__29a.html\nStatistisches Bundesamt – Migrationshintergrund: https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Bevoelkerung/Migration-Integration/Methoden/Erlauterungen/migrationshintergrund.html"
      }
    ],
    "memory": "Migration = längerfristiger Umzug. Flucht = erzwungenes Verlassen der Heimat wegen Gefahr."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte",
    "kind": "lesson",
    "type": "lesson",
    "title": "Die Weltkarte M1 verstehen",
    "summary": "Buch S. 26–27 · Farben, Pfeile und Wanderungsbewegungen.",
    "sections": [
      {
        "heading": "Orange und grün",
        "text": "Orange Flächen zeigen Herkunftsregionen von Flüchtlingen. Grüne Flächen zeigen Aufnahmeregionen von Flüchtlingen."
      },
      {
        "heading": "Rote Pfeile",
        "text": "Rote Pfeile zeigen internationale Fluchtbewegungen. Die Pfeilspitze zeigt, wohin die Menschen fliehen. Dickere Pfeile zeigen stärkere Bewegungen."
      },
      {
        "heading": "Schwarze Pfeile und Kreise",
        "text": "Schwarze Pfeile zeigen Wanderungsbewegungen von Arbeitsmigranten. Die grauen Kreise oder Ovale benennen Herkunftsregionen. Auch hier zeigt die Pfeilspitze die Richtung."
      },
      {
        "heading": "Beispiele für Herkunftsregionen",
        "text": "Auf der Karte sind zum Beispiel Teile der nördlichen Andenstaaten (Kolumbien), Zentralafrika, Sudan, Somalia, Afghanistan und Myanmar orange eingezeichnet."
      },
      {
        "heading": "Beispiele für Aufnahmegebiete",
        "text": "Grüne Flächen zeigen unter anderem die USA, West- und Südeuropa, Iran sowie Länder in Afrika und Asien. Rote Pfeile zeigen Fluchtrichtungen. Eine grüne Fläche allein sagt nicht, wie viele Menschen dort aufgenommen wurden."
      },
      {
        "heading": "Wichtig",
        "text": "Die Karte ist eine ältere Darstellung. Das genaue Bezugsjahr ist auf dem Foto nicht erkennbar. Sie enthält keine konkreten Zahlen zu den Pfeilen und erlaubt keine sichere Rangliste. Für die Buchaufgaben verwenden wir die Karte M1; heutige Fluchtgründe sind zusätzlich recherchiert. Halte die Buchseiten 26–27 zum Nachschauen bereit."
      }
    ],
    "memory": "Orange = Herkunft. Grün = Aufnahme. Rot = Flucht. Schwarz = Arbeitsmigration."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-recherche",
    "kind": "lesson",
    "type": "lesson",
    "title": "Warum fliehen Menschen?",
    "summary": "Zusatzwissen für Aufgabe 2b und 4 · recherchierte Beispiele (UNHCR).",
    "sections": [
      {
        "heading": "Buchkarte und Recherche unterscheiden",
        "text": "Die Karte M1 zeigt frühere Wanderungsbewegungen. Die folgenden Beispiele erklären sowohl ältere als auch neuere Gründe. Ereignisse von 2021 oder 2023 können nicht die früheren Pfeile auf der Karte erklären."
      },
      {
        "heading": "Sudan",
        "text": "Schon seit 2003 flohen viele Menschen vor Gewalt und Krieg in der Region Darfur. Im April 2023 begann ein weiterer schwerer bewaffneter Konflikt. Menschen fliehen vor Kämpfen und Gewalt; Hunger verschärft die Not. Viele suchen in Nachbarländern Schutz."
      },
      {
        "heading": "Somalia",
        "text": "Seit vielen Jahren zwingen bewaffnete Konflikte und Gewalt Menschen zur Flucht. Dürren und Überschwemmungen führen ebenfalls dazu, dass Menschen ihre Wohnorte verlassen müssen. Ein Teil bleibt innerhalb Somalias, andere fliehen in Nachbarländer."
      },
      {
        "heading": "Afghanistan",
        "text": "Jahrzehntelange Kriege und Verfolgung haben viele Menschen zur Flucht gezwungen. Seit der Machtübernahme der Taliban 2021 wurden die Rechte von Frauen und Mädchen besonders stark eingeschränkt. Auch Naturkatastrophen und Armut verschärfen die Not."
      },
      {
        "heading": "Afrika",
        "text": "Viele Menschen bleiben bei einer Flucht im eigenen Land oder suchen Schutz in einem Nachbarland. Andere ziehen für Arbeit in Länder wie Südafrika oder nach Nordafrika. Manche versuchen, Europa zu erreichen. Gründe können Krieg, Verfolgung, fehlende Arbeit oder Folgen von Dürren sein."
      },
      {
        "heading": "Quellen zur Recherche",
        "text": "UNHCR Sudan: https://www.unhcr.org/where-we-work/countries/sudan\nDarfur und Sudan: https://unrefugees.org.uk/where-help-is-needed/sudan-emergency/\nUNHCR Somalia: https://www.unhcr.org/somalia.html\nUNHCR Afghanistan: https://www.unhcr.org/where-we-work/countries/afghanistan\nUNHCR – weltweite Flucht: https://www.unhcr.org/global-trends\nAfrikanische Union – Arbeitsmigration: https://jlmp.au.int/en/migration-trends"
      }
    ],
    "memory": "Menschen fliehen aus unterschiedlichen Gründen. Viele suchen Schutz in der Nähe ihrer Heimat."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-aufgabe-1",
    "kind": "homework",
    "type": "guided",
    "title": "Aufgabe 1 – Flucht und Migration",
    "summary": "Buch S. 27 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Erkläre den Unterschied zwischen Flucht und Migration.",
    "steps": [
      {
        "prompt": "Was bedeutet Migration?",
        "options": [
          "Eine längere Reise in den Urlaub",
          "Ein längerfristiger Umzug an einen anderen Ort",
          "Ein täglicher Schulweg"
        ],
        "correct": 1
      },
      {
        "prompt": "Warum fliehen Menschen?",
        "options": [
          "Weil sie in Gefahr sind und ihre Heimat verlassen müssen",
          "Weil sie Ferien machen möchten",
          "Weil sie einkaufen möchten"
        ],
        "correct": 0
      },
      {
        "prompt": "Kann Flucht auch Migration sein?",
        "options": [
          "Nein",
          "Nur in Deutschland",
          "Ja, Flucht ist eine Form von Migration"
        ],
        "correct": 2
      }
    ],
    "finalText": "Migration bedeutet, dass Menschen ihren Wohnort für längere Zeit wechseln. Das kann freiwillig oder erzwungen sein. Bei einer Flucht verlassen Menschen ihre Heimat, weil sie dort in Gefahr sind, zum Beispiel durch Krieg oder Verfolgung."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-aufgabe-2a",
    "kind": "homework",
    "type": "guided",
    "title": "Aufgabe 2a – Herkunftsregionen",
    "summary": "Buch S. 27 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Nenne fünf Regionen, aus denen Flüchtlinge kommen. Benutze die Karte M1.",
    "steps": [
      {
        "prompt": "Welche Farbe zeigt die Herkunftsregionen von Flüchtlingen?",
        "options": [
          "Grün",
          "Orange",
          "Blau"
        ],
        "correct": 1
      },
      {
        "prompt": "Welche Regionen sind auf der Karte orange markiert?",
        "options": [
          "Australien und Kanada",
          "Japan und Deutschland",
          "Sudan, Somalia und Afghanistan"
        ],
        "correct": 2
      },
      {
        "prompt": "Welche zwei weiteren Beispiele passen zur Karte?",
        "options": [
          "Nördliche Andenstaaten (Kolumbien) und Myanmar",
          "Island und Norwegen",
          "Neuseeland und Australien"
        ],
        "correct": 0
      }
    ],
    "finalText": "Fünf Herkunftsregionen laut Karte sind: 1. Nördliche Andenstaaten (Kolumbien), 2. Sudan, 3. Somalia, 4. Afghanistan, 5. Myanmar. Andere passende orange markierte Regionen sind ebenfalls möglich."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-aufgabe-2b",
    "kind": "homework",
    "type": "guided",
    "title": "Aufgabe 2b – Fluchtgründe recherchieren",
    "summary": "Buch S. 27 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Recherchiere für drei dieser Regionen die Gründe für die Fluchtbewegungen.",
    "steps": [
      {
        "prompt": "Warum fliehen Menschen aus dem Sudan?",
        "options": [
          "Wegen Krieg, Gewalt und Hunger",
          "Wegen eines Sportfestes",
          "Wegen besserer Ferien"
        ],
        "correct": 0
      },
      {
        "prompt": "Welche Gründe gibt es in Somalia?",
        "options": [
          "Nur der Wunsch zu reisen",
          "Konflikte, Dürren und Überschwemmungen",
          "Nur ein Umzug in eine größere Wohnung"
        ],
        "correct": 1
      },
      {
        "prompt": "Welche Gründe gibt es in Afghanistan?",
        "options": [
          "Ein allgemeines Reiseverbot in Europa",
          "Ein Schulwechsel in Deutschland",
          "Frühere Kriege, Verfolgung und Einschränkungen von Rechten"
        ],
        "correct": 2
      }
    ],
    "finalText": "Sudan: Seit 2003 flohen Menschen vor Gewalt und Krieg in Darfur. Seit 2023 gibt es einen weiteren schweren Krieg. Somalia: Bewaffnete Konflikte, Gewalt, Dürren und Überschwemmungen. Afghanistan: Langjährige Kriege und Verfolgung; seit 2021 auch besonders starke Einschränkungen der Rechte von Frauen und Mädchen. Die neueren Ereignisse sind eine Ergänzung zur älteren Karte. Quellen: siehe Lernseite „Warum fliehen Menschen?“."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-aufgabe-2c",
    "kind": "homework",
    "type": "guided",
    "title": "Aufgabe 2c – Aufnahmeregionen",
    "summary": "Buch S. 27 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Nenne Regionen, die laut Karte besonders viele Flüchtlinge aufnehmen.",
    "steps": [
      {
        "prompt": "Welche Farbe zeigt Aufnahmeregionen?",
        "options": [
          "Orange",
          "Grün",
          "Rot"
        ],
        "correct": 1
      },
      {
        "prompt": "Welche Pfeile zeigen Fluchtbewegungen?",
        "options": [
          "Rote Pfeile",
          "Schwarze Pfeile",
          "Keine"
        ],
        "correct": 0
      },
      {
        "prompt": "Welche Zielregionen erkennt man auf der Karte?",
        "options": [
          "Nur Australien",
          "Nur die Antarktis",
          "West- und Südeuropa, Nordamerika sowie Nachbarregionen in Afrika und Asien"
        ],
        "correct": 2
      }
    ],
    "finalText": "Auf der Karte erkennt man als Aufnahmegebiete die USA, West- und Südeuropa sowie Teile Afrikas und Asiens, zum Beispiel Iran und Pakistan. Auch Nachbarländer von Krisengebieten nehmen Flüchtlinge auf, zum Beispiel Tschad und Kenia. Die Karte nennt keine exakten Zahlen für eine Rangliste."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-aufgabe-2d",
    "kind": "homework",
    "type": "guided",
    "title": "Aufgabe 2d – Ziele von Arbeitsmigranten",
    "summary": "Buch S. 27 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Nenne drei Regionen, in denen laut Karte M1 die meisten Migranten ankommen. Nenne Gründe.",
    "steps": [
      {
        "prompt": "Welche Pfeile zeigen Arbeitsmigration?",
        "options": [
          "Schwarze",
          "Rote",
          "Blaue"
        ],
        "correct": 0
      },
      {
        "prompt": "Welche drei Zielregionen zeigen starke schwarze Pfeile?",
        "options": [
          "Grönland, Antarktis, Island",
          "Nordamerika (USA), Westeuropa und Ostchina",
          "Nur Südamerika"
        ],
        "correct": 1
      },
      {
        "prompt": "Warum ziehen Arbeitsmigranten dorthin?",
        "options": [
          "Weil dort grundsätzlich niemand arbeitet",
          "Weil alle Menschen gleich viel verdienen",
          "Weil sie Arbeit, bessere Bezahlung oder bessere Lebensmöglichkeiten suchen"
        ],
        "correct": 2
      }
    ],
    "finalText": "Drei auffällige Ziele auf der Karte sind Nordamerika (besonders die USA), Westeuropa und Ostchina. Menschen suchen dort Arbeit, bessere Bezahlung und bessere Lebensmöglichkeiten. In Ostchina ziehen viele Menschen innerhalb Chinas um. Weitere Ziele sind Australien und die Golfregion. Eine genaue Reihenfolge der drei größten Ziele lässt sich ohne Zahlen nicht sicher bestimmen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-aufgabe-3a",
    "kind": "homework",
    "type": "guided",
    "title": "Aufgabe 3 (oben) – Europa und Nordamerika",
    "summary": "Buch S. 27 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Vergleiche Europa und Nordamerika bezüglich der Herkunftsländer der Migranten.",
    "steps": [
      {
        "prompt": "Woher kommen laut Karte viele Arbeitsmigranten nach Nordamerika?",
        "options": [
          "Mexiko, Mittelamerika/Karibik, Südamerika und Asien",
          "Nur aus Deutschland",
          "Nur aus Australien"
        ],
        "correct": 0
      },
      {
        "prompt": "Woher kommen laut Karte viele Arbeitsmigranten nach Europa?",
        "options": [
          "Nur aus Kanada",
          "Osteuropa, Russland, Türkei und Nord-/Westafrika sowie Teilen Asiens",
          "Nur aus Japan"
        ],
        "correct": 1
      },
      {
        "prompt": "Was ist der wichtigste Unterschied und was ist ähnlich?",
        "options": [
          "Die Herkunftsregionen sind überall genau gleich.",
          "Europa zieht viele Menschen aus benachbarten Regionen Europas und Afrikas an; Nordamerika viele aus Mittel- und Südamerika. Beide ziehen auch Menschen aus Asien an.",
          "Europa und Nordamerika liegen auf demselben Kontinent."
        ],
        "correct": 1
      }
    ],
    "finalText": "Europa: Viele Arbeitsmigranten kommen aus Osteuropa, Russland, der Türkei, Nord- und Westafrika sowie Teilen Asiens. Nordamerika: Viele kommen aus Mexiko, Mittelamerika, der Karibik, Südamerika sowie China, Südostasien und Russland. Gemeinsamkeit: Beide Zielregionen ziehen Menschen aus Asien und Russland an. Unterschied: Für Europa sind Osteuropa und Afrika besonders wichtige Herkunftsregionen; für Nordamerika sind es Mittel- und Südamerika."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-aufgabe-3b",
    "kind": "homework",
    "type": "guided",
    "title": "Aufgabe 3 (unten) – Zwei Arten von Migration",
    "summary": "Buch S. 27 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Vergleiche Binnenmigration und internationale Migration.",
    "steps": [
      {
        "prompt": "Jemand zieht von Leer nach Hamburg. Was ist das?",
        "options": [
          "Internationale Migration",
          "Binnenmigration",
          "Keine Wanderung, weil es Städte sind"
        ],
        "correct": 1
      },
      {
        "prompt": "Jemand zieht von Deutschland nach Frankreich. Was ist das?",
        "options": [
          "Internationale Migration",
          "Binnenmigration",
          "Ein Schulweg"
        ],
        "correct": 0
      },
      {
        "prompt": "Was ist der wichtigste Unterschied?",
        "options": [
          "Das Alter der Menschen",
          "Das Verkehrsmittel",
          "Ob eine Staatsgrenze überschritten wird"
        ],
        "correct": 2
      }
    ],
    "finalText": "Bei der Binnenmigration ziehen Menschen innerhalb eines Landes um. Bei der internationalen Migration ziehen sie über eine Staatsgrenze in ein anderes Land. Beide sind Formen von Migration."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-aufgabe-4",
    "kind": "homework",
    "type": "guided",
    "title": "Aufgabe 4 (Extra) – Wanderungsbewegungen in Afrika",
    "summary": "Buch S. 27 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Untersuche die Flucht- und Migrationsbewegungen in Afrika und recherchiere die Gründe.",
    "steps": [
      {
        "prompt": "Welche Arbeitsmigration zeigt die Karte innerhalb Afrikas?",
        "options": [
          "Von Südostafrika sowie Angola/Namibia nach Südafrika",
          "Von Australien nach Japan",
          "Von Kanada nach Mexiko"
        ],
        "correct": 0
      },
      {
        "prompt": "Wohin ziehen andere Menschen aus Nord- und Westafrika?",
        "options": [
          "Nur zum Südpol",
          "Unter anderem nach Europa oder in andere afrikanische Regionen",
          "Ausschließlich nach Japan"
        ],
        "correct": 1
      },
      {
        "prompt": "Warum verlassen manche Menschen ihre Heimat?",
        "options": [
          "Alle haben denselben Grund",
          "Nur wegen Urlaubsreisen",
          "Wegen Krieg, Verfolgung, Naturkatastrophen oder für Arbeit"
        ],
        "correct": 2
      },
      {
        "prompt": "Wo finden viele Flüchtlinge Schutz?",
        "options": [
          "In einem Nachbarland oder nahe der Heimat",
          "Immer in Europa",
          "Immer in den USA"
        ],
        "correct": 0
      }
    ],
    "finalText": "Arbeitsmigration (schwarze Pfeile): Menschen ziehen aus Südostafrika sowie Angola/Namibia nach Südafrika, aus den westlichen Sahelstaaten in weitere afrikanische Regionen und aus Nord- und Westafrika nach Europa. Flucht (rote Pfeile): Menschen fliehen innerhalb Afrikas über Staatsgrenzen, aber auch nach Europa oder auf die Arabische Halbinsel. Gründe: Krieg und Gewalt, zum Beispiel im Sudan und in Somalia. Auch Dürren und Überschwemmungen können Menschen zur Flucht zwingen. Arbeitsmigranten suchen Arbeit und bessere Lebensbedingungen. Viele Flüchtlinge suchen Schutz in Nachbarländern."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-migration",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was bedeutet Migration?",
    "question": "Was bedeutet Migration?",
    "answer": "Ein längerfristiger Umzug an einen anderen Ort."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-migration",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Migration?",
    "question": "Was bedeutet Migration?",
    "options": [
      "Ein kurzer Urlaub",
      "Ein längerfristiger Umzug an einen anderen Ort.",
      "Der tägliche Schulweg"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-migration",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Migration?",
    "question": "Was bedeutet Migration?",
    "options": [
      "Ein kurzer Urlaub",
      "Ein längerfristiger Umzug an einen anderen Ort.",
      "Der tägliche Schulweg"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-flucht",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was bedeutet Flucht?",
    "question": "Was bedeutet Flucht?",
    "answer": "Menschen müssen wegen einer Gefahr ihre Heimat verlassen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-flucht",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Flucht?",
    "question": "Was bedeutet Flucht?",
    "options": [
      "Menschen fahren freiwillig in den Urlaub.",
      "Menschen kaufen ein.",
      "Menschen müssen wegen einer Gefahr ihre Heimat verlassen."
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-flucht",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Flucht?",
    "question": "Was bedeutet Flucht?",
    "options": [
      "Menschen fahren freiwillig in den Urlaub.",
      "Menschen kaufen ein.",
      "Menschen müssen wegen einer Gefahr ihre Heimat verlassen."
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-asyl",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was bedeutet Asyl?",
    "question": "Was bedeutet Asyl?",
    "answer": "Schutz vor Verfolgung."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-asyl",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Asyl?",
    "question": "Was bedeutet Asyl?",
    "options": [
      "Schutz vor Verfolgung.",
      "Eine Arbeitsstelle",
      "Eine Staatsangehörigkeit"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-asyl",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Asyl?",
    "question": "Was bedeutet Asyl?",
    "options": [
      "Schutz vor Verfolgung.",
      "Eine Arbeitsstelle",
      "Eine Staatsangehörigkeit"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-binnen",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was bedeutet Binnenmigration?",
    "question": "Was bedeutet Binnenmigration?",
    "answer": "Umzug innerhalb eines Landes."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-binnen",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Binnenmigration?",
    "question": "Was bedeutet Binnenmigration?",
    "options": [
      "Umzug in ein anderes Land",
      "Umzug innerhalb eines Landes.",
      "Ein Besuch beim Nachbarn"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-binnen",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Binnenmigration?",
    "question": "Was bedeutet Binnenmigration?",
    "options": [
      "Umzug in ein anderes Land",
      "Umzug innerhalb eines Landes.",
      "Ein Besuch beim Nachbarn"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-international",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was bedeutet internationale Migration?",
    "question": "Was bedeutet internationale Migration?",
    "answer": "Umzug über eine Staatsgrenze in ein anderes Land."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-international",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet internationale Migration?",
    "question": "Was bedeutet internationale Migration?",
    "options": [
      "Umzug innerhalb einer Stadt",
      "Ein Tagesausflug",
      "Umzug über eine Staatsgrenze in ein anderes Land."
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-international",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet internationale Migration?",
    "question": "Was bedeutet internationale Migration?",
    "options": [
      "Umzug innerhalb einer Stadt",
      "Ein Tagesausflug",
      "Umzug über eine Staatsgrenze in ein anderes Land."
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-arbeit",
    "kind": "practice",
    "type": "flashcard",
    "title": "Warum ziehen Arbeitsmigranten um?",
    "question": "Warum ziehen Arbeitsmigranten um?",
    "answer": "Sie suchen Arbeit oder eine bessere Arbeitsstelle."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-arbeit",
    "kind": "practice",
    "type": "mcq",
    "title": "Warum ziehen Arbeitsmigranten um?",
    "question": "Warum ziehen Arbeitsmigranten um?",
    "options": [
      "Sie suchen Arbeit oder eine bessere Arbeitsstelle.",
      "Sie suchen immer Schutz vor Krieg.",
      "Sie machen nur Urlaub."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-arbeit",
    "kind": "quiz",
    "type": "mcq",
    "title": "Warum ziehen Arbeitsmigranten um?",
    "question": "Warum ziehen Arbeitsmigranten um?",
    "options": [
      "Sie suchen Arbeit oder eine bessere Arbeitsstelle.",
      "Sie suchen immer Schutz vor Krieg.",
      "Sie machen nur Urlaub."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-orange",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was bedeutet Orange auf der Karte M1?",
    "question": "Was bedeutet Orange auf der Karte M1?",
    "answer": "Herkunftsregionen von Flüchtlingen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-orange",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Orange auf der Karte M1?",
    "question": "Was bedeutet Orange auf der Karte M1?",
    "options": [
      "Aufnahmeregionen",
      "Herkunftsregionen von Flüchtlingen.",
      "Arbeitsplätze"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-orange",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Orange auf der Karte M1?",
    "question": "Was bedeutet Orange auf der Karte M1?",
    "options": [
      "Aufnahmeregionen",
      "Herkunftsregionen von Flüchtlingen.",
      "Arbeitsplätze"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-gruen",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was bedeutet Grün auf der Karte M1?",
    "question": "Was bedeutet Grün auf der Karte M1?",
    "answer": "Aufnahmeregionen von Flüchtlingen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-gruen",
    "kind": "practice",
    "type": "mcq",
    "title": "Was bedeutet Grün auf der Karte M1?",
    "question": "Was bedeutet Grün auf der Karte M1?",
    "options": [
      "Herkunftsregionen",
      "Länder ohne Menschen",
      "Aufnahmeregionen von Flüchtlingen."
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-gruen",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was bedeutet Grün auf der Karte M1?",
    "question": "Was bedeutet Grün auf der Karte M1?",
    "options": [
      "Herkunftsregionen",
      "Länder ohne Menschen",
      "Aufnahmeregionen von Flüchtlingen."
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-pfeile",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was zeigen schwarze Pfeile auf der Karte M1?",
    "question": "Was zeigen schwarze Pfeile auf der Karte M1?",
    "answer": "Wanderungsbewegungen von Arbeitsmigranten."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-pfeile",
    "kind": "practice",
    "type": "mcq",
    "title": "Was zeigen schwarze Pfeile auf der Karte M1?",
    "question": "Was zeigen schwarze Pfeile auf der Karte M1?",
    "options": [
      "Wanderungsbewegungen von Arbeitsmigranten.",
      "Ländergrenzen",
      "Fluchtbewegungen"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-pfeile",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was zeigen schwarze Pfeile auf der Karte M1?",
    "question": "Was zeigen schwarze Pfeile auf der Karte M1?",
    "options": [
      "Wanderungsbewegungen von Arbeitsmigranten.",
      "Ländergrenzen",
      "Fluchtbewegungen"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-strom",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was ist ein Wanderungsstrom?",
    "question": "Was ist ein Wanderungsstrom?",
    "answer": "Viele Menschen ziehen zum gleichen Ziel oder in dieselbe Richtung."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-strom",
    "kind": "practice",
    "type": "mcq",
    "title": "Was ist ein Wanderungsstrom?",
    "question": "Was ist ein Wanderungsstrom?",
    "options": [
      "Ein Fluss",
      "Viele Menschen ziehen zum gleichen Ziel oder in dieselbe Richtung.",
      "Ein Verkehrsschild"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-strom",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was ist ein Wanderungsstrom?",
    "question": "Was ist ein Wanderungsstrom?",
    "options": [
      "Ein Fluss",
      "Viele Menschen ziehen zum gleichen Ziel oder in dieselbe Richtung.",
      "Ein Verkehrsschild"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-fluechtling",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was kennzeichnet einen Flüchtling nach der Genfer Flüchtlingskonvention?",
    "question": "Was kennzeichnet einen Flüchtling nach der Genfer Flüchtlingskonvention?",
    "answer": "Er ist außerhalb seines Herkunftslandes, fürchtet Verfolgung und kann oder will dort keinen Schutz suchen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-fluechtling",
    "kind": "practice",
    "type": "mcq",
    "title": "Was kennzeichnet einen Flüchtling nach der Genfer Flüchtlingskonvention?",
    "question": "Was kennzeichnet einen Flüchtling nach der Genfer Flüchtlingskonvention?",
    "options": [
      "Er macht Urlaub im Ausland.",
      "Er ist außerhalb seines Herkunftslandes, fürchtet Verfolgung und kann oder will dort keinen Schutz suchen.",
      "Er zieht nur für eine bessere Arbeitsstelle um."
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-fluechtling",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was kennzeichnet einen Flüchtling nach der Genfer Flüchtlingskonvention?",
    "question": "Was kennzeichnet einen Flüchtling nach der Genfer Flüchtlingskonvention?",
    "options": [
      "Er macht Urlaub im Ausland.",
      "Er ist außerhalb seines Herkunftslandes, fürchtet Verfolgung und kann oder will dort keinen Schutz suchen.",
      "Er zieht nur für eine bessere Arbeitsstelle um."
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-auslaender",
    "kind": "practice",
    "type": "flashcard",
    "title": "Wer gilt in Deutschland als Ausländer?",
    "question": "Wer gilt in Deutschland als Ausländer?",
    "answer": "Ein Mensch ohne deutsche Staatsangehörigkeit."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-auslaender",
    "kind": "practice",
    "type": "mcq",
    "title": "Wer gilt in Deutschland als Ausländer?",
    "question": "Wer gilt in Deutschland als Ausländer?",
    "options": [
      "Jeder Mensch, der im Ausland geboren wurde.",
      "Jeder Mensch, dessen Eltern eingewandert sind.",
      "Ein Mensch ohne deutsche Staatsangehörigkeit."
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-auslaender",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wer gilt in Deutschland als Ausländer?",
    "question": "Wer gilt in Deutschland als Ausländer?",
    "options": [
      "Jeder Mensch, der im Ausland geboren wurde.",
      "Jeder Mensch, dessen Eltern eingewandert sind.",
      "Ein Mensch ohne deutsche Staatsangehörigkeit."
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-hintergrund",
    "kind": "practice",
    "type": "flashcard",
    "title": "Wann hat ein Mensch nach Destatis einen Migrationshintergrund?",
    "question": "Wann hat ein Mensch nach Destatis einen Migrationshintergrund?",
    "answer": "Er selbst oder mindestens ein Elternteil wurde ohne deutsche Staatsangehörigkeit geboren."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-hintergrund",
    "kind": "practice",
    "type": "mcq",
    "title": "Wann hat ein Mensch nach Destatis einen Migrationshintergrund?",
    "question": "Wann hat ein Mensch nach Destatis einen Migrationshintergrund?",
    "options": [
      "Er selbst oder mindestens ein Elternteil wurde ohne deutsche Staatsangehörigkeit geboren.",
      "Er war einmal im Urlaub im Ausland.",
      "Er spricht zwei Sprachen."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-hintergrund",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wann hat ein Mensch nach Destatis einen Migrationshintergrund?",
    "question": "Wann hat ein Mensch nach Destatis einen Migrationshintergrund?",
    "options": [
      "Er selbst oder mindestens ein Elternteil wurde ohne deutsche Staatsangehörigkeit geboren.",
      "Er war einmal im Urlaub im Ausland.",
      "Er spricht zwei Sprachen."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-karte-rot",
    "kind": "practice",
    "type": "flashcard",
    "title": "Was zeigen rote Pfeile auf der Karte M1?",
    "question": "Was zeigen rote Pfeile auf der Karte M1?",
    "answer": "Internationale Fluchtbewegungen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-practice-rot",
    "kind": "practice",
    "type": "mcq",
    "title": "Was zeigen rote Pfeile auf der Karte M1?",
    "question": "Was zeigen rote Pfeile auf der Karte M1?",
    "options": [
      "Arbeitsmigration",
      "Internationale Fluchtbewegungen.",
      "Staatsgrenzen"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-quiz-rot",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was zeigen rote Pfeile auf der Karte M1?",
    "question": "Was zeigen rote Pfeile auf der Karte M1?",
    "options": [
      "Arbeitsmigration",
      "Internationale Fluchtbewegungen.",
      "Staatsgrenzen"
    ],
    "correct": 1
  }
];
DEFAULT_CONTENT.push(...MIGRATION_CONTENT);

// GSEL 1 – Buch S. 28–29: Ursachen und Auswirkungen der Migration.
DEFAULT_CONTENT.push(...[
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s28-29-lernen",
    "kind": "lesson",
    "type": "lesson",
    "title": "Ursachen und Auswirkungen der Migration",
    "summary": "Buch S. 28–29 · einfache Erklärungen zu T1–T3 und M1–M5.",
    "sections": [
      {
        "heading": "T1 – Flucht und Asyl",
        "text": "Manche Menschen müssen ihre Heimat verlassen, weil sie dort nicht sicher leben können. Gründe sind zum Beispiel Krieg, Gewalt, politische oder religiöse Verfolgung, Hunger und große Not. Wenn es zu wenig Arbeit gibt, können Armut und Hunger entstehen. Asyl bedeutet Schutz vor Verfolgung. Menschen können in einem anderen Land Schutz beantragen. Ob sie ihn bekommen, wird geprüft."
      },
      {
        "heading": "Genfer Flüchtlingskonvention (1951)",
        "text": "Sie regelt, wer als Flüchtling geschützt werden soll. Ein Mensch befindet sich außerhalb seines Herkunftslandes und hat begründete Angst vor Verfolgung wegen seiner Herkunft, Religion, Nationalität, politischen Meinung oder Zugehörigkeit zu einer bestimmten sozialen Gruppe. Er kann oder will wegen dieser Gefahr den Schutz seines Landes nicht nutzen. Armut allein reicht dafür nicht aus. Auch Menschen aus sicheren Herkunftsländern können im Einzelfall Schutz erhalten. Hinweis: Flüchtlingsschutz nach der Konvention und Asyl im engeren deutschen Recht sind nicht genau dasselbe."
      },
      {
        "heading": "T2 – Arbeitsmigration",
        "text": "Menschen ziehen in ein anderes Land, um Arbeit zu finden, mehr zu verdienen oder besser leben zu können. Fehlende Arbeit und niedrige Löhne können sie zum Wegziehen bewegen. Gute Arbeitsplätze und höhere Löhne können sie anziehen."
      },
      {
        "heading": "M2 – Geld für die Familie",
        "text": "Im Bericht vom 22. Mai 2020 arbeitet ein Mann aus Mosambik in Sachsen. Er schickt seiner Familie Geld nach Hause. Solche Zahlungen heißen Rücküberweisungen. Wenn er seine Arbeit oder sein Einkommen verliert, kann auch seine Familie in Not geraten. Der Bericht erwartete wegen der Corona-Krise einen Rückgang dieser Zahlungen. Das war eine damalige Vorhersage."
      },
      {
        "heading": "M3 – Menschen auf der Flucht",
        "text": "Ende 2019 waren laut Buch weltweit mehr als 79,5 Millionen Menschen auf der Flucht bzw. vertrieben. 26 Millionen waren Flüchtlinge, 45,7 Millionen Binnenvertriebene und 4,2 Millionen Asylsuchende. 40 Prozent der Vertriebenen waren Kinder unter 18 Jahren. Binnenvertriebene fliehen innerhalb ihres eigenen Landes. Asylsuchende haben Schutz beantragt und warten auf eine Entscheidung. Die Zahlen sind historisch, nicht aktuell."
      },
      {
        "heading": "M4 – Herkunfts- und Aufnahmeländer (2019)",
        "text": "Ein Herkunftsland ist ein Land, aus dem Menschen fliehen. Ein Aufnahmeland ist ein Land, in dem sie Schutz suchen oder finden. Viele Menschen fliehen zuerst in nahe gelegene Länder. Die Grafik vergleicht absolute Zahlen, nicht den Anteil an der Bevölkerung. Gerundete Werte aus M4:",
        "table": {
          "headers": [
            "Rang",
            "Herkunftsland",
            "Aufnahmeland"
          ],
          "rows": [
            [
              "1",
              "Syrien: 6,62 Mio.",
              "Türkei: 3,58 Mio."
            ],
            [
              "2",
              "Venezuela: 3,68 Mio.",
              "Kolumbien: 1,77 Mio."
            ],
            [
              "3",
              "Afghanistan: 2,73 Mio.",
              "Pakistan: 1,42 Mio."
            ],
            [
              "4",
              "Südsudan: 2,23 Mio.",
              "Uganda: 1,36 Mio."
            ],
            [
              "5",
              "Myanmar: 1,08 Mio.",
              "Deutschland: 1,15 Mio."
            ]
          ]
        }
      },
      {
        "heading": "T3 – Auswirkungen der Migration",
        "text": "Geflüchtete müssen oft ihr Zuhause, ihre Arbeit und manchmal ihre Familie zurücklassen. Sie wissen nicht, wie ihr Leben weitergeht. Aufnahmeländer brauchen Wohnungen, Essen, medizinische Hilfe, Schulen und Geld. Besonders für ärmere Länder kann das schwierig sein. Manche Geflüchtete erleben auch Ablehnung. Nicht alle Aufnahmeländer haben die gleichen Möglichkeiten."
      },
      {
        "heading": "M5 – Gründe für Flucht und Migration",
        "text": "Politische Verfolgung: Menschen werden wegen ihrer Meinung, Religion oder Herkunft bedroht. Gewalt: Krieg und bewaffnete Konflikte. Naturereignisse: Erdbeben, Vulkanausbrüche, Überschwemmungen. Armut: Hunger, Missernten und fehlendes Einkommen. Weitere Gründe für Migration: fehlende Arbeit oder geringe Zukunftschancen. Oft kommen mehrere Gründe zusammen."
      },
      {
        "heading": "Zusatzwissen – Umweltveränderungen (Aufgabe 4)",
        "text": "Dürre kann Wasserknappheit und Missernten verursachen. Überschwemmungen und Stürme können Häuser und Felder zerstören. Steigende Meeresspiegel können Küstengebiete gefährden. Menschen müssen dann manchmal umziehen oder fliehen. Nicht jede Umweltflucht begründet automatisch Flüchtlingsschutz nach der Genfer Konvention."
      },
      {
        "heading": "Quellen für die Zusatzrecherche",
        "text": "UNHCR – Genfer Flüchtlingskonvention: https://www.unhcr.org/about-unhcr/overview/1951-refugee-convention\nUNHCR – Klimawandel und Vertreibung: https://www.unhcr.org/climate-change-and-disasters.html\nUNHCR – Klimawandel und Fluchtgründe: https://www.unhcr.org/news/stories/climate-change-and-displacement-myths-and-facts"
      }
    ],
    "memory": "Flucht = wegen Gefahr oder Not die Heimat verlassen. Asyl = Schutz vor Verfolgung. Arbeitsmigration = Umzug, um Arbeit zu finden oder besser zu verdienen. Rücküberweisungen = Geld an die Familie in der Heimat."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-1",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 1 – Foto M1",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Beschreibe das Foto M1.",
    "steps": [
      {
        "prompt": "Was ist auf dem Foto zu sehen?",
        "options": [
          "Viele Menschen auf einem Weg",
          "Ein leeres Stadion",
          "Ein Zug am Bahnhof"
        ],
        "correct": 0
      },
      {
        "prompt": "Was tragen manche Menschen?",
        "options": [
          "Schultafeln",
          "Gepäck und große Bündel",
          "Fahrräder"
        ],
        "correct": 1
      },
      {
        "prompt": "Was verrät die Bildunterschrift?",
        "options": [
          "Die Menschen machen Urlaub.",
          "Die Menschen ziehen zum Sportplatz.",
          "Die Menschen sind auf der Flucht."
        ],
        "correct": 2
      }
    ],
    "finalText": "Auf dem Foto sind viele Menschen zu sehen, die auf einem Weg unterwegs sind. Manche tragen Gepäck und große Bündel. Laut Bildunterschrift sind die Menschen auf der Flucht. Woher sie kommen und warum sie fliehen, erkennt man auf dem Foto nicht sicher."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-2",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 2 – Genfer Flüchtlingskonvention",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Informiere dich über die Genfer Flüchtlingskonvention. Welche Gründe können zum Flüchtlingsschutz führen?",
    "steps": [
      {
        "prompt": "Wann kann ein Mensch nach der Konvention Schutz bekommen?",
        "options": [
          "Bei begründeter Angst vor Verfolgung",
          "Bei dem Wunsch nach einem Urlaub",
          "Bei jedem Wunsch nach höherem Lohn"
        ],
        "correct": 0
      },
      {
        "prompt": "Welche Gründe passen zur Konvention?",
        "options": [
          "Nur schlechtes Wetter",
          "Religion, politische Meinung oder Herkunft",
          "Nur fehlende Arbeit"
        ],
        "correct": 1
      },
      {
        "prompt": "Welche beiden weiteren Gründe nennt die Konvention?",
        "options": [
          "Alter und Körpergröße",
          "Schulnoten und Beruf",
          "Nationalität und Zugehörigkeit zu einer bestimmten sozialen Gruppe"
        ],
        "correct": 2
      },
      {
        "prompt": "Was muss außerdem zutreffen?",
        "options": [
          "Der Mensch ist außerhalb seines Herkunftslandes und kann oder will wegen der Gefahr dort keinen Schutz bekommen.",
          "Der Mensch muss reich sein.",
          "Der Mensch muss eine neue Arbeit haben."
        ],
        "correct": 0
      }
    ],
    "finalText": "Ein Mensch kann nach der Genfer Flüchtlingskonvention Flüchtlingsschutz erhalten, wenn er außerhalb seines Herkunftslandes ist und begründete Angst vor Verfolgung hat, etwa wegen seiner Herkunft, Religion, Nationalität, politischen Meinung oder Zugehörigkeit zu einer bestimmten sozialen Gruppe. Er kann oder will wegen dieser Gefahr den Schutz seines Landes nicht nutzen. Ob die Voraussetzungen erfüllt sind, wird geprüft. Armut allein reicht nicht aus. Die Konvention regelt Flüchtlingsschutz; Asyl im engeren deutschen Recht ist eine eigene Schutzform."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-3a",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 3 – Flucht und Asyl (oberer Weg)",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Erkläre den Zusammenhang zwischen Flucht und Asyl (T1).",
    "steps": [
      {
        "prompt": "Warum fliehen Menschen?",
        "options": [
          "Weil sie Urlaub machen.",
          "Weil sie in Gefahr sind oder in großer Not leben.",
          "Weil sie einen Ausflug machen."
        ],
        "correct": 1
      },
      {
        "prompt": "Was bedeutet Asyl?",
        "options": [
          "Schutz vor Verfolgung",
          "Eine Reise",
          "Eine Arbeit"
        ],
        "correct": 0
      },
      {
        "prompt": "Bekommt jeder geflüchtete Mensch automatisch Asyl?",
        "options": [
          "Ja, immer.",
          "Nur im Sommer.",
          "Nein, die Gründe werden geprüft."
        ],
        "correct": 2
      }
    ],
    "finalText": "Menschen fliehen, wenn sie in ihrer Heimat in Gefahr sind oder dort nicht mehr sicher leben können. In einem anderen Land können sie Asyl beantragen, um Schutz vor Verfolgung zu erhalten. Es wird geprüft, ob sie die Voraussetzungen erfüllen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-3b",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 3 – Arbeitsmigration (unterer Weg)",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Nenne die Beweggründe für Arbeitsmigration (T2, M2).",
    "steps": [
      {
        "prompt": "Warum verlassen Arbeitsmigranten ihre Heimat?",
        "options": [
          "Sie suchen Arbeit oder möchten mehr verdienen.",
          "Sie möchten ein Fußballspiel besuchen.",
          "Sie wollen nur Ferien machen."
        ],
        "correct": 0
      },
      {
        "prompt": "Was zieht sie in ein anderes Land?",
        "options": [
          "Weniger Arbeit",
          "Bessere Arbeitsplätze und höhere Löhne",
          "Mehr Arbeitslosigkeit"
        ],
        "correct": 1
      },
      {
        "prompt": "Warum schicken manche Geld in die Heimat?",
        "options": [
          "Um einen Ausflug zu bezahlen.",
          "Weil es vorgeschrieben ist.",
          "Um ihre Familie zu unterstützen."
        ],
        "correct": 2
      }
    ],
    "finalText": "Menschen ziehen in ein anderes Land, weil sie in ihrer Heimat keine oder schlecht bezahlte Arbeit finden. Sie hoffen auf eine Arbeitsstelle, mehr Geld und bessere Lebensbedingungen. Manche schicken einen Teil ihres Geldes an ihre Familie in der Heimat. Das nennt man Rücküberweisungen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-4a",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 4 – Probleme der Aufnahmeländer (oberer Weg)",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Begründe die Probleme der Aufnahmeländer (T3).",
    "steps": [
      {
        "prompt": "Was benötigen geflüchtete Menschen?",
        "options": [
          "Nur Urlaubsangebote",
          "Wohnungen, Essen, medizinische Hilfe und Schulen",
          "Nur neue Straßen"
        ],
        "correct": 1
      },
      {
        "prompt": "Warum ist die Versorgung für manche Länder schwierig?",
        "options": [
          "Weil Geld, Wohnraum oder andere Mittel fehlen können.",
          "Weil die Menschen nichts brauchen.",
          "Weil jedes Land gleich reich ist."
        ],
        "correct": 0
      },
      {
        "prompt": "Was kann ein weiteres Problem sein?",
        "options": [
          "Alle Probleme verschwinden sofort.",
          "Es gibt immer genug Wohnungen.",
          "Geflüchtete erfahren manchmal Ablehnung."
        ],
        "correct": 2
      }
    ],
    "finalText": "Aufnahmeländer müssen geflüchtete Menschen unterbringen und versorgen. Dazu brauchen sie Wohnraum, Lebensmittel, medizinische Hilfe, Schulen und Geld. Besonders arme Länder können Schwierigkeiten haben, alle Menschen ausreichend zu versorgen. Auch Ablehnung und fehlende Unterstützung können Probleme verursachen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-4b",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 4 – Umweltveränderungen (unterer Weg)",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Recherchiere Fluchtanlässe, die mit Umweltveränderungen zu tun haben (M5).",
    "steps": [
      {
        "prompt": "Was kann durch lange Dürre passieren?",
        "options": [
          "Wasser wird knapp und Ernten fallen aus.",
          "Es regnet jeden Tag.",
          "Die Felder werden immer fruchtbarer."
        ],
        "correct": 0
      },
      {
        "prompt": "Was können Überschwemmungen und Stürme zerstören?",
        "options": [
          "Nur Wolken",
          "Häuser und Felder",
          "Nur Straßenkarten"
        ],
        "correct": 1
      },
      {
        "prompt": "Was passiert bei steigendem Meeresspiegel?",
        "options": [
          "Alle Küsten werden größer.",
          "Die Flüsse trocknen immer aus.",
          "Tiefliegende Küstengebiete können überflutet werden."
        ],
        "correct": 2
      }
    ],
    "finalText": "Menschen können wegen Dürren, Wassermangel, Missernten, Überschwemmungen, starken Stürmen oder steigendem Meeresspiegel ihre Heimat verlassen müssen. Häuser, Felder oder Lebensgrundlagen können zerstört werden. Auch Erdbeben und Vulkanausbrüche sind Naturereignisse, die zur Flucht führen können, aber keine Folgen des Klimawandels sind. Quelle: UNHCR – Klimawandel und Vertreibung (siehe Lerntext)."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-5",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 5 – Mindmap M5",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Vervollständige die Mindmap M5 zu Flucht und Migration.",
    "steps": [
      {
        "prompt": "Was gehört zu politischer Verfolgung?",
        "options": [
          "Urlaub",
          "Religiöse Verfolgung und Menschenrechtsverletzungen",
          "Gute Arbeitsplätze"
        ],
        "correct": 1
      },
      {
        "prompt": "Was gehört zu Gewalt?",
        "options": [
          "Krieg, Bürgerkrieg und internationale Konflikte",
          "Gute Schulen",
          "Sonnenaufgang"
        ],
        "correct": 0
      },
      {
        "prompt": "Was gehört zu Naturereignissen?",
        "options": [
          "Höhere Löhne",
          "Ein Arbeitsvertrag",
          "Erdbeben, Vulkanausbrüche, Überschwemmungen und Dürren"
        ],
        "correct": 2
      },
      {
        "prompt": "Was gehört zu Armut?",
        "options": [
          "Hunger, Missernten und fehlendes Einkommen",
          "Ein hoher Lohn",
          "Ein Ausflug"
        ],
        "correct": 0
      },
      {
        "prompt": "Was kann ein weiterer Zweig für Migration sein?",
        "options": [
          "Weniger Ferien",
          "Fehlende Arbeit und Zukunftschancen",
          "Ein Schulausflug"
        ],
        "correct": 1
      }
    ],
    "finalText": "Mindmap – Fluchtursachen und Migrationsanlässe:\n• Politische Verfolgung: religiöse Verfolgung, Menschenrechtsverletzungen, Verfolgung wegen politischer Meinung oder Herkunft.\n• Gewalt: Krieg, Bürgerkrieg, internationale Konflikte.\n• Naturereignisse: Erdbeben, Vulkanausbrüche, Überschwemmungen, Dürren, Stürme.\n• Armut: Missernten, Hunger, fehlendes Einkommen.\n• Weitere mögliche Kategorie (freier Zweig): fehlende Arbeit und Zukunftschancen. Das ist ein Vorschlag; die Mindmap lässt mehrere richtige Ergänzungen zu."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-6",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 6 – Grafik M4 (Extra)",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Werte die Grafik M4 aus. Achte auf die geografische Lage der Aufnahmeländer.",
    "steps": [
      {
        "prompt": "Aus welchem Land kamen 2019 laut Grafik die meisten Flüchtlinge?",
        "options": [
          "Syrien",
          "Deutschland",
          "Türkei"
        ],
        "correct": 0
      },
      {
        "prompt": "Welches Land nahm laut Grafik die meisten auf?",
        "options": [
          "Deutschland",
          "Türkei",
          "Uganda"
        ],
        "correct": 1
      },
      {
        "prompt": "Auf welchem Platz steht Deutschland in der Grafik der Aufnahmeländer?",
        "options": [
          "Platz 1",
          "Platz 3",
          "Platz 5"
        ],
        "correct": 2
      },
      {
        "prompt": "Was fällt bei der Lage vieler Aufnahmeländer auf?",
        "options": [
          "Sie liegen häufig in der Nähe von Herkunftsländern.",
          "Sie liegen alle in Europa.",
          "Sie sind immer weit von Herkunftsländern entfernt."
        ],
        "correct": 0
      }
    ],
    "finalText": "2019 kamen laut Grafik die meisten Flüchtlinge aus Syrien (rund 6,62 Millionen), danach folgen Venezuela und Afghanistan. Die Türkei war mit rund 3,58 Millionen das größte Aufnahmeland, gefolgt von Kolumbien, Pakistan und Uganda. Deutschland lag mit rund 1,15 Millionen auf Platz 5 der dargestellten Aufnahmeländer. Viele Aufnahmeländer liegen nahe an Herkunftsländern: Türkei neben Syrien, Kolumbien neben Venezuela, Pakistan neben Afghanistan, Uganda neben Südsudan. Viele Menschen fliehen also zunächst in Nachbarländer. Die Grafik zeigt absolute Zahlen für 2019, keine aktuellen Werte oder Bevölkerungsanteile."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-practice-rueckueberweisung",
    "kind": "practice",
    "type": "mcq",
    "title": "Was sind Rücküberweisungen?",
    "question": "Was sind Rücküberweisungen?",
    "options": [
      "Geld, das Migranten an ihre Familie in der Heimat schicken.",
      "Geld für einen Urlaub.",
      "Ein Antrag auf Asyl."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-practice-binnenvertrieben",
    "kind": "practice",
    "type": "mcq",
    "title": "Wer sind Binnenvertriebene?",
    "question": "Wer sind Binnenvertriebene?",
    "options": [
      "Menschen, die in ein anderes Land reisen.",
      "Menschen, die im eigenen Land auf der Flucht sind.",
      "Menschen, die im Ausland Urlaub machen."
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-practice-umwelt",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Umweltveränderung kann Flucht auslösen?",
    "question": "Welche Umweltveränderung kann Flucht auslösen?",
    "options": [
      "Ein normaler Sonnenaufgang",
      "Ein Schulausflug",
      "Eine lange Dürre"
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-practice-aufnahme",
    "kind": "practice",
    "type": "mcq",
    "title": "Was brauchen Aufnahmeländer zur Versorgung Geflüchteter?",
    "question": "Was brauchen Aufnahmeländer zur Versorgung Geflüchteter?",
    "options": [
      "Wohnraum, Essen, Schulen und medizinische Hilfe",
      "Nur Freizeitparks",
      "Nur neue Flughäfen"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-practice-grafik",
    "kind": "practice",
    "type": "mcq",
    "title": "Welches Land war laut M4 im Jahr 2019 das größte Aufnahmeland?",
    "question": "Welches Land war laut M4 im Jahr 2019 das größte Aufnahmeland?",
    "options": [
      "Deutschland",
      "Türkei",
      "Afghanistan"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-practice-asyl",
    "kind": "practice",
    "type": "mcq",
    "title": "Wofür steht Asyl?",
    "question": "Wofür steht Asyl?",
    "options": [
      "Urlaub",
      "Ein Arbeitsvertrag",
      "Schutz vor Verfolgung"
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-practice-arbeitsmigration",
    "kind": "practice",
    "type": "mcq",
    "title": "Warum ziehen Arbeitsmigranten in ein anderes Land?",
    "question": "Warum ziehen Arbeitsmigranten in ein anderes Land?",
    "options": [
      "Um Arbeit zu finden oder mehr zu verdienen.",
      "Um nur eine Sehenswürdigkeit anzuschauen.",
      "Um ein Fußballspiel zu sehen."
    ],
    "correct": 0
  }
]);

// Fachprüfung Natur/GSEL 1, 15.12.2026: bestehende IDs und Lernfortschritte bleiben erhalten.
const REVIEWED_CONTENT = [
  {
    "id": "n-eco-practice-card-1",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "flashcard",
    "title": "Karte: Biotop",
    "question": "Was ist ein Biotop?",
    "answer": "Der Lebensraum eines Ökosystems, zum Beispiel ein Teich oder ein Waldgebiet, mit seinen Umweltbedingungen. Die Gemeinschaft der Lebewesen darin heißt Biozönose."
  },
  {
    "id": "n-optik-quiz-1",
    "subject": "natur",
    "topic": "Licht und Optik",
    "kind": "quiz",
    "type": "mcq",
    "title": "Quizfrage 1",
    "question": "Welcher der folgenden Körper leuchtet nicht selbst, sondern wird beleuchtet?",
    "options": [
      "Sonne",
      "Glühwürmchen",
      "Mond",
      "Taschenlampe"
    ],
    "correct": 2,
    "explanations": [
      "Die Sonne erzeugt ihr Licht selbst und ist daher eine selbstleuchtende Lichtquelle.",
      "Das Glühwürmchen erzeugt eigenes Licht und zählt zu den selbstleuchtenden Lichtquellen.",
      "Der Mond leuchtet nicht von selbst, sondern wird von der Sonne beleuchtet.",
      "Eine Taschenlampe erzeugt selbst Licht und ist somit eine selbstleuchtende Lichtquelle."
    ]
  },
  {
    "id": "n-optik-quiz-7",
    "subject": "natur",
    "topic": "Licht und Optik",
    "kind": "quiz",
    "type": "mcq",
    "title": "Quizfrage 7",
    "question": "Was geschieht, wenn ein Lichtstrahl an beiden Spiegeln eines rechtwinkligen Winkelspiegels reflektiert wird?",
    "options": [
      "Er absorbiert das Licht vollständig.",
      "Er läuft parallel zum einfallenden Strahl in entgegengesetzter Richtung zurück.",
      "Er lenkt das Licht immer senkrecht nach oben ab.",
      "Er lässt das Licht ohne Richtungsänderung durch."
    ],
    "correct": 1,
    "explanations": [
      "Der Winkelspiegel reflektiert das Licht und absorbiert es nicht vollständig.",
      "Nach zwei Reflexionen an rechtwinklig angeordneten Spiegeln (in der Zeichnungsebene) läuft der Strahl parallel in entgegengesetzter Richtung zurück.",
      "Die Richtung hängt vom einfallenden Strahl ab; sie ist nicht immer senkrecht nach oben.",
      "Ein Spiegel reflektiert Licht und lässt es nicht ohne Richtungsänderung hindurch."
    ]
  },
  {
    "id": "n-lens-lesson-layout",
    "subject": "natur",
    "topic": "Sammellinsen",
    "kind": "lesson",
    "type": "lesson",
    "title": "So liest du die Zeichnung",
    "summary": "Links Gegenstand, in der Mitte Linse, rechts Bild.",
    "sections": [
      {
        "heading": "Licht läuft von links nach rechts",
        "text": "Die Pfeile auf den Lichtstrahlen zeigen vom Gegenstand zur Linse und danach zum Bild."
      },
      {
        "heading": "Optische Achse",
        "text": "Die gestrichelte waagerechte Linie durch die Mitte der Linse heißt optische Achse."
      },
      {
        "heading": "Brennpunkte F",
        "text": "Auf jeder Seite der Linse liegt ein F. Beide Brennpunkte sind gleich weit von der Linse entfernt."
      },
      {
        "heading": "Bild",
        "text": "Wo sich die gezeichneten Strahlen rechts von der Linse treffen, liegt die Spitze des Bildpfeils."
      },
      {
        "heading": "Wichtig: Abstand zur Linse",
        "text": "Diese Zeichnungen zeigen ein echtes Bild auf einem Schirm. Das klappt, wenn der Gegenstand weiter als die Brennweite von der Linse entfernt ist. Bei einer Lupe liegt der Gegenstand näher an der Linse; dann sieht man ein aufrechtes, virtuelles Bild."
      }
    ],
    "memory": "Links: Gegenstand → Mitte: Linse → rechts: Bild."
  },
  {
    "id": "n-eco-fotosynthese-spaltoeffnungen",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "cloze",
    "title": "Fotosynthese – Spaltöffnungen",
    "question": "Wähle für jede Lücke das passende Wort aus.",
    "template": "Die {0} befinden sich meist auf der {1}. Bei der Fotosynthese gelangt {2} hinein und {3} wird abgegeben. Durch die Spaltöffnungen kann auch Wasserdampf entweichen. Zwei {4} sorgen dafür, dass sich die {5} bei trockenem Wetter stärker {6} als bei feuchtem Wetter.",
    "gaps": [
      {
        "options": [
          "Spaltöffnungen",
          "Wurzeln",
          "Knollen"
        ],
        "correct": 0
      },
      {
        "options": [
          "Unterseite der Blätter",
          "Wurzel",
          "Blüte"
        ],
        "correct": 0
      },
      {
        "options": [
          "Kohlenstoffdioxid (CO₂)",
          "Sauerstoff (O₂)",
          "Stickstoff (N₂)"
        ],
        "correct": 0
      },
      {
        "options": [
          "Sauerstoff (O₂)",
          "Kohlenstoffdioxid (CO₂)",
          "Stickstoff (N₂)"
        ],
        "correct": 0
      },
      {
        "options": [
          "Schließzellen",
          "Chloroplasten",
          "Wurzeln"
        ],
        "correct": 0
      },
      {
        "options": [
          "Spaltöffnungen",
          "Knollen",
          "Blüten"
        ],
        "correct": 0
      },
      {
        "options": [
          "schließen",
          "öffnen",
          "färben"
        ],
        "correct": 0
      }
    ]
  },
  {
    "id": "n-eco-fotosynthese-kartoffel",
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "kind": "practice",
    "type": "cloze",
    "title": "Fotosynthese – Wie kommt die Stärke in die Kartoffel?",
    "question": "Wähle für jede Lücke das passende Wort aus.",
    "template": "Mit ihren {0} nehmen Pflanzen {1} und darin gelöste {2} aus dem Boden auf. Über die Spaltöffnungen in ihren Blättern nehmen sie {3} aus der Luft auf. In den Chloroplasten wird aus dem {4} und dem Wasser mithilfe des Sonnenlichts {5} aufgebaut. Der dabei entstehende {6} wird durch die Spaltöffnungen an die Luft abgegeben. Dieser Vorgang heißt {7}. Aus dem {8} bildet die Pflanze dann {9}. Kartoffelpflanzen speichern die {10} in ihren Knollen.",
    "gaps": [
      {
        "options": [
          "Wurzeln",
          "Blüten",
          "Blättern"
        ],
        "correct": 0
      },
      {
        "options": [
          "Wasser",
          "Sonnenlicht",
          "Sauerstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Mineralstoffe",
          "Traubenzucker",
          "Stärke"
        ],
        "correct": 0
      },
      {
        "options": [
          "Kohlenstoffdioxid",
          "Traubenzucker",
          "Mineralstoffe"
        ],
        "correct": 0
      },
      {
        "options": [
          "Kohlenstoffdioxid",
          "Sauerstoff",
          "Traubenzucker"
        ],
        "correct": 0
      },
      {
        "options": [
          "Traubenzucker",
          "Mineralstoffe",
          "Sauerstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Sauerstoff",
          "Traubenzucker",
          "Kohlenstoffdioxid"
        ],
        "correct": 0
      },
      {
        "options": [
          "Fotosynthese",
          "Zellatmung",
          "Verdunstung"
        ],
        "correct": 0
      },
      {
        "options": [
          "Traubenzucker",
          "Sauerstoff",
          "Mineralstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Stärke",
          "Wasser",
          "Sauerstoff"
        ],
        "correct": 0
      },
      {
        "options": [
          "Stärke",
          "Mineralstoffe",
          "Blätter"
        ],
        "correct": 0
      }
    ]
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s28-29-lernen",
    "kind": "lesson",
    "type": "lesson",
    "title": "Ursachen und Auswirkungen der Migration",
    "summary": "Buch S. 28–29 · einfache Erklärungen zu T1–T3 und M1–M5.",
    "sections": [
      {
        "heading": "T1 – Flucht und Asyl",
        "text": "Manche Menschen müssen ihre Heimat verlassen, weil sie dort nicht sicher leben können. Gründe sind zum Beispiel Krieg, Gewalt, politische oder religiöse Verfolgung, Hunger und große Not. Wenn es zu wenig Arbeit gibt, können Armut und Hunger entstehen. Asyl bedeutet Schutz vor Verfolgung. Menschen können in einem anderen Land Schutz beantragen. Ob sie ihn bekommen, wird geprüft."
      },
      {
        "heading": "Genfer Flüchtlingskonvention (1951)",
        "text": "Sie regelt, wer als Flüchtling geschützt werden soll. Ein Mensch befindet sich außerhalb seines Herkunftslandes und hat begründete Angst vor Verfolgung wegen seiner Herkunft, Religion, Nationalität, politischen Meinung oder Zugehörigkeit zu einer bestimmten sozialen Gruppe. Er kann oder will wegen dieser Gefahr den Schutz seines Landes nicht nutzen. Armut allein reicht dafür nicht aus. Auch Menschen aus sicheren Herkunftsländern können im Einzelfall Schutz erhalten. Hinweis: Flüchtlingsschutz nach der Konvention und Asyl im engeren deutschen Recht sind nicht genau dasselbe."
      },
      {
        "heading": "T2 – Arbeitsmigration",
        "text": "Menschen ziehen in ein anderes Land, um Arbeit zu finden, mehr zu verdienen oder besser leben zu können. Fehlende Arbeit und niedrige Löhne können sie zum Wegziehen bewegen. Gute Arbeitsplätze und höhere Löhne können sie anziehen."
      },
      {
        "heading": "M2 – Geld für die Familie",
        "text": "Im Bericht vom 22. Mai 2020 arbeitet ein Mann aus Mosambik in Sachsen. Er schickt seiner Familie Geld nach Hause. Solche Zahlungen heißen Rücküberweisungen. Wenn er seine Arbeit oder sein Einkommen verliert, kann auch seine Familie in Not geraten. Der Bericht erwartete wegen der Corona-Krise einen Rückgang dieser Zahlungen. Das war eine damalige Vorhersage."
      },
      {
        "heading": "M3 – Menschen auf der Flucht",
        "text": "Ende 2019 waren laut UNHCR weltweit rund 79,5 Millionen Menschen auf der Flucht oder vertrieben. Dazu gehörten 26 Millionen Flüchtlinge, 45,7 Millionen Binnenvertriebene, 4,2 Millionen Asylsuchende und 3,6 Millionen ins Ausland vertriebene Menschen aus Venezuela, die in dieser Statistik extra gezählt wurden. Diese letzte Gruppe fehlt im Buchtext M3. Ungefähr 40 Prozent waren Kinder unter 18 Jahren. Binnenvertriebene fliehen innerhalb ihres eigenen Landes. Asylsuchende haben Schutz beantragt und warten auf eine Entscheidung. Die Zahlen gelten für 2019, nicht für heute."
      },
      {
        "heading": "M4 – Herkunfts- und Aufnahmeländer (2019)",
        "text": "Ein Herkunftsland ist ein Land, aus dem Menschen fliehen. Ein Aufnahmeland ist ein Land, in dem sie Schutz suchen oder finden. Viele Menschen fliehen zuerst in nahe gelegene Länder. Die Grafik vergleicht absolute Zahlen, nicht den Anteil an der Bevölkerung. Gerundete Werte aus M4: Die Grafik zählt bei Venezuela und Kolumbien auch Menschen aus Venezuela mit, die im Ausland Schutz benötigen, ohne zwingend als Flüchtlinge anerkannt zu sein (siehe Fußnote).",
        "table": {
          "headers": [
            "Rang",
            "Herkunftsland",
            "Aufnahmeland"
          ],
          "rows": [
            [
              "1",
              "Syrien: 6,62 Mio.",
              "Türkei: 3,58 Mio."
            ],
            [
              "2",
              "Venezuela: 3,68 Mio.",
              "Kolumbien: 1,77 Mio."
            ],
            [
              "3",
              "Afghanistan: 2,73 Mio.",
              "Pakistan: 1,42 Mio."
            ],
            [
              "4",
              "Südsudan: 2,23 Mio.",
              "Uganda: 1,36 Mio."
            ],
            [
              "5",
              "Myanmar: 1,08 Mio.",
              "Deutschland: 1,15 Mio."
            ]
          ]
        }
      },
      {
        "heading": "T3 – Auswirkungen der Migration",
        "text": "Geflüchtete müssen oft ihr Zuhause, ihre Arbeit und manchmal ihre Familie zurücklassen. Sie wissen nicht, wie ihr Leben weitergeht. Aufnahmeländer brauchen Wohnungen, Essen, medizinische Hilfe, Schulen und Geld. Besonders für ärmere Länder kann das schwierig sein. Manche Geflüchtete erleben auch Ablehnung. Nicht alle Aufnahmeländer haben die gleichen Möglichkeiten."
      },
      {
        "heading": "M5 – Gründe für Flucht und Migration",
        "text": "Politische Verfolgung: Menschen werden wegen ihrer Meinung, Religion oder Herkunft bedroht. Gewalt: Krieg und bewaffnete Konflikte. Naturereignisse: Erdbeben, Vulkanausbrüche, Überschwemmungen. Armut: Hunger, Missernten und fehlendes Einkommen. Weitere Gründe für Migration: fehlende Arbeit oder geringe Zukunftschancen. Oft kommen mehrere Gründe zusammen."
      },
      {
        "heading": "Zusatzwissen – Umweltveränderungen (Aufgabe 4)",
        "text": "Dürre kann Wasserknappheit und Missernten verursachen. Überschwemmungen und Stürme können Häuser und Felder zerstören. Steigende Meeresspiegel können Küstengebiete gefährden. Menschen müssen dann manchmal umziehen oder fliehen. Nicht jede Umweltflucht begründet automatisch Flüchtlingsschutz nach der Genfer Konvention."
      },
      {
        "heading": "Quellen für die Zusatzrecherche",
        "text": "UNHCR – Genfer Flüchtlingskonvention: https://www.unhcr.org/about-unhcr/overview/1951-refugee-convention\nUNHCR – Klimawandel und Vertreibung: https://www.unhcr.org/climate-change-and-disasters.html\nUNHCR – Klimawandel und Fluchtgründe: https://www.unhcr.org/news/stories/climate-change-and-displacement-myths-and-facts\nUNHCR – Global Trends 2019: https://www.unhcr.org/news/stories/global-forced-displacement-vastly-more-widespread-2019"
      }
    ],
    "memory": "Flucht = wegen Gefahr oder Not die Heimat verlassen. Asyl = Schutz vor Verfolgung. Arbeitsmigration = Umzug, um Arbeit zu finden oder besser zu verdienen. Rücküberweisungen = Geld an die Familie in der Heimat."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-6",
    "kind": "homework",
    "type": "guided",
    "title": "S. 29 · Aufgabe 6 – Grafik M4 (Extra)",
    "summary": "Buch S. 28–29 · Schritt für Schritt zur eigenen Antwort.",
    "question": "Werte die Grafik M4 aus. Achte auf die geografische Lage der Aufnahmeländer.",
    "steps": [
      {
        "prompt": "Aus welchem Land kamen 2019 laut Grafik die meisten Flüchtlinge?",
        "options": [
          "Syrien",
          "Deutschland",
          "Türkei"
        ],
        "correct": 0
      },
      {
        "prompt": "Welches Land nahm laut Grafik die meisten auf?",
        "options": [
          "Deutschland",
          "Türkei",
          "Uganda"
        ],
        "correct": 1
      },
      {
        "prompt": "Auf welchem Platz steht Deutschland in der Grafik der Aufnahmeländer?",
        "options": [
          "Platz 1",
          "Platz 3",
          "Platz 5"
        ],
        "correct": 2
      },
      {
        "prompt": "Was fällt bei der Lage vieler Aufnahmeländer auf?",
        "options": [
          "Sie liegen häufig in der Nähe von Herkunftsländern.",
          "Sie liegen alle in Europa.",
          "Sie sind immer weit von Herkunftsländern entfernt."
        ],
        "correct": 0
      }
    ],
    "finalText": "2019 kamen laut Grafik die meisten Flüchtlinge und im Ausland vertriebenen Schutzbedürftigen aus Syrien (rund 6,62 Millionen), danach folgen Venezuela und Afghanistan. Die Türkei war mit rund 3,58 Millionen das größte Aufnahmeland, gefolgt von Kolumbien, Pakistan und Uganda. Deutschland lag mit rund 1,15 Millionen auf Platz 5 der dargestellten Aufnahmeländer. Viele Aufnahmeländer liegen nahe an Herkunftsländern: Türkei neben Syrien, Kolumbien neben Venezuela, Pakistan neben Afghanistan, Uganda neben Südsudan. Viele Menschen fliehen also zunächst in Nachbarländer. Bei Venezuela und Kolumbien zählt die Grafik auch schutzbedürftige Menschen aus Venezuela mit, die nicht unbedingt als Flüchtlinge anerkannt waren. Die Grafik zeigt absolute Zahlen für 2019, keine aktuellen Werte oder Bevölkerungsanteile."
  },
  {
    "id": "g1-staende-lernen-verteilung",
    "subject": "gsel1",
    "topic": "Die drei Stände im Mittelalter",
    "kind": "lesson",
    "type": "lesson",
    "title": "Unterrichtsbild: Die mittelalterliche Ständegesellschaft",
    "summary": "Das neue Tafelbild mit Gruppen, Aufgaben und Größenverhältnissen.",
    "diagram": "estate-pyramid",
    "sections": [
      {
        "heading": "Die Ordnung galt als gottgewollt",
        "text": "Das Schaubild zeigt die Gesellschaft als feste, von Gott gewollte Ordnung. Der Stand wurde meist durch die Geburt bestimmt und blieb gewöhnlich bis zum Tod bestehen. Die Ordnung war streng hierarchisch."
      },
      {
        "heading": "König, Geistliche und Adel",
        "text": "An der Spitze steht der König. Zum ersten Stand gehören Geistliche wie Bischöfe, Äbte, Pfarrer, Mönche und Nonnen. Zum zweiten Stand gehören Adlige wie Herzöge, Grafen und Ritter. Zusammen bilden diese oberen Gruppen im Schaubild nur ungefähr 1 Prozent der Bevölkerung."
      },
      {
        "heading": "Bauern",
        "text": "Die Bauern bilden mit ungefähr 90 Prozent den mit Abstand größten Teil der Bevölkerung. Viele von ihnen sind unfrei oder von einem Feudalherrn abhängig. Auch Knechte und Mägde gehören zu diesem Bereich."
      },
      {
        "heading": "Stadtbewohner und Randgruppen",
        "text": "Ungefähr 9 Prozent leben im städtischen Bereich. Genannt werden Kaufleute und Patrizier, Handwerksmeister, Händler, Gesellen und Lohnarbeiter. Außerdem zeigt das Bild Randgruppen und Bettler."
      },
      {
        "heading": "Die drei Aufgaben",
        "text": "Der erste Stand betet, der zweite Stand schützt und der dritte Stand arbeitet. Diese einfache Einteilung sollte erklären und rechtfertigen, warum die Gruppen unterschiedliche Rechte, Aufgaben und Lebensbedingungen hatten."
      }
    ],
    "memory": "Obere Stände ca. 1 % · Bauern ca. 90 % · Stadtbevölkerung und weitere Gruppen ca. 9 %. (Ungefähre Werte aus dem Schaubild, nicht für jedes Land und jede Zeit des Mittelalters gültig.)"
  }
];
for(const updated of REVIEWED_CONTENT){const idx=DEFAULT_CONTENT.findIndex(i=>i.id===updated.id);if(idx>=0)DEFAULT_CONTENT[idx]=updated;}
DEFAULT_CONTENT.push(...[
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-lesson",
    "kind": "lesson",
    "type": "lesson",
    "title": "Fotosynthese – einfach erklärt",
    "summary": "Arbeitsblätter: Blatt, Kartoffel, Spaltöffnungen und Blattgrün.",
    "sections": [
      {
        "heading": "Was braucht die Pflanze?",
        "text": "Die Wurzeln nehmen Wasser (H₂O) und darin gelöste Mineralstoffe aus dem Boden auf. Die Blätter nehmen Kohlenstoffdioxid (CO₂, auch Kohlendioxid genannt) aus der Luft auf. Die Pflanze braucht außerdem Licht."
      },
      {
        "heading": "Was passiert im Blatt?",
        "text": "In vielen Blattzellen gibt es kleine grüne Zellbestandteile, die Chloroplasten. Darin ist Chlorophyll (Blattgrün). Es nimmt Lichtenergie auf. Mithilfe des Lichts stellt die Pflanze aus Wasser und Kohlenstoffdioxid Zucker her. Dabei entsteht Sauerstoff (O₂), der an die Luft abgegeben werden kann."
      },
      {
        "heading": "Was ist mit der Kartoffel?",
        "text": "Aus dem Zucker, den die Pflanze bildet, kann sie Stärke herstellen. Kartoffelpflanzen speichern Stärke in ihren Knollen."
      },
      {
        "heading": "Spaltöffnungen und Schließzellen",
        "text": "Spaltöffnungen sind winzige Öffnungen, bei vielen Pflanzen vor allem an der Blattunterseite. Durch sie können Kohlenstoffdioxid, Sauerstoff und Wasserdampf gelangen. Zwei Schließzellen steuern jede Öffnung. Bei Wassermangel schließen sich viele Spaltöffnungen stärker. So verliert die Pflanze weniger Wasser."
      },
      {
        "heading": "So beschriftest du das Tafelbild (Aufgabe 1)",
        "text": "Oben links ins Blatt: Licht. Von oben rechts aus dem Blatt: Sauerstoff (O₂). Links ins Blatt: Wasser (H₂O) und Mineralstoffe aus den Wurzeln. Unten ins Blatt: Kohlenstoffdioxid (CO₂). In der Mitte: Traubenzucker. Mineralstoffe braucht die Pflanze zum Leben; sie sind aber kein Ausgangsstoff im einfachen Reaktionsschema."
      }
    ],
    "memory": "Wasser + Kohlenstoffdioxid → Traubenzucker + Sauerstoff (mithilfe von Licht und Blattgrün). Pflanzen betreiben auch Zellatmung."
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-practice-stoffe",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Stoffe braucht die Pflanze zur Fotosynthese?",
    "question": "Welche Stoffe braucht die Pflanze zur Fotosynthese?",
    "options": [
      "Wasser und Kohlenstoffdioxid",
      "Sauerstoff und Stärke",
      "Traubenzucker und Sauerstoff"
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-quiz-stoffe",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Stoffe braucht die Pflanze zur Fotosynthese?",
    "question": "Welche Stoffe braucht die Pflanze zur Fotosynthese?",
    "options": [
      "Wasser und Kohlenstoffdioxid",
      "Sauerstoff und Stärke",
      "Traubenzucker und Sauerstoff"
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-practice-licht",
    "kind": "practice",
    "type": "mcq",
    "title": "Welcher Farbstoff nimmt Lichtenergie auf?",
    "question": "Welcher Farbstoff nimmt Lichtenergie auf?",
    "options": [
      "Stärke",
      "Chlorophyll (Blattgrün)",
      "Mineralstoffe"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-quiz-licht",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welcher Farbstoff nimmt Lichtenergie auf?",
    "question": "Welcher Farbstoff nimmt Lichtenergie auf?",
    "options": [
      "Stärke",
      "Chlorophyll (Blattgrün)",
      "Mineralstoffe"
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-practice-chloroplasten",
    "kind": "practice",
    "type": "mcq",
    "title": "In welchen Zellbestandteilen findet die Fotosynthese statt?",
    "question": "In welchen Zellbestandteilen findet die Fotosynthese statt?",
    "options": [
      "In der Zellwand",
      "In der Vakuole",
      "In den Chloroplasten"
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-quiz-chloroplasten",
    "kind": "quiz",
    "type": "mcq",
    "title": "In welchen Zellbestandteilen findet die Fotosynthese statt?",
    "question": "In welchen Zellbestandteilen findet die Fotosynthese statt?",
    "options": [
      "In der Zellwand",
      "In der Vakuole",
      "In den Chloroplasten"
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-practice-staerke",
    "kind": "practice",
    "type": "mcq",
    "title": "Was speichern Kartoffelpflanzen in ihren Knollen?",
    "question": "Was speichern Kartoffelpflanzen in ihren Knollen?",
    "options": [
      "Stärke",
      "Sauerstoff",
      "Kohlenstoffdioxid"
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-quiz-staerke",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was speichern Kartoffelpflanzen in ihren Knollen?",
    "question": "Was speichern Kartoffelpflanzen in ihren Knollen?",
    "options": [
      "Stärke",
      "Sauerstoff",
      "Kohlenstoffdioxid"
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-practice-schliesszellen",
    "kind": "practice",
    "type": "mcq",
    "title": "Was passiert bei Wassermangel oft mit Spaltöffnungen?",
    "question": "Was passiert bei Wassermangel oft mit Spaltöffnungen?",
    "options": [
      "Sie öffnen sich weiter.",
      "Sie schließen sich stärker.",
      "Sie stellen Zucker ohne Licht her."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-quiz-schliesszellen",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was passiert bei Wassermangel oft mit Spaltöffnungen?",
    "question": "Was passiert bei Wassermangel oft mit Spaltöffnungen?",
    "options": [
      "Sie öffnen sich weiter.",
      "Sie schließen sich stärker.",
      "Sie stellen Zucker ohne Licht her."
    ],
    "correct": 1
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-practice-produkte",
    "kind": "practice",
    "type": "mcq",
    "title": "Was entsteht bei der Fotosynthese?",
    "question": "Was entsteht bei der Fotosynthese?",
    "options": [
      "Wasser und CO₂",
      "Wasser und Mineralstoffe",
      "Zucker und Sauerstoff"
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-quiz-produkte",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was entsteht bei der Fotosynthese?",
    "question": "Was entsteht bei der Fotosynthese?",
    "options": [
      "Wasser und CO₂",
      "Wasser und Mineralstoffe",
      "Zucker und Sauerstoff"
    ],
    "correct": 2
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-practice-formel",
    "kind": "practice",
    "type": "mcq",
    "title": "Welche Formel steht für Kohlenstoffdioxid?",
    "question": "Welche Formel steht für Kohlenstoffdioxid?",
    "options": [
      "CO₂",
      "H₂O",
      "O₂"
    ],
    "correct": 0
  },
  {
    "subject": "natur",
    "topic": "Bio – Ökosysteme",
    "id": "n-eco-fotosynthese-quiz-formel",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Formel steht für Kohlenstoffdioxid?",
    "question": "Welche Formel steht für Kohlenstoffdioxid?",
    "options": [
      "CO₂",
      "H₂O",
      "O₂"
    ],
    "correct": 0
  }
]);

DEFAULT_CONTENT.push(...[
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-quiz-rueckueberweisung",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was sind Rücküberweisungen?",
    "question": "Was sind Rücküberweisungen?",
    "options": [
      "Geld, das Migranten an ihre Familie in der Heimat schicken.",
      "Geld für einen Urlaub.",
      "Ein Antrag auf Asyl."
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-quiz-binnenvertrieben",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wer sind Binnenvertriebene?",
    "question": "Wer sind Binnenvertriebene?",
    "options": [
      "Menschen, die in ein anderes Land reisen.",
      "Menschen, die im eigenen Land auf der Flucht sind.",
      "Menschen, die im Ausland Urlaub machen."
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-quiz-umwelt",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welche Umweltveränderung kann Flucht auslösen?",
    "question": "Welche Umweltveränderung kann Flucht auslösen?",
    "options": [
      "Ein normaler Sonnenaufgang",
      "Ein Schulausflug",
      "Eine lange Dürre"
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-quiz-aufnahme",
    "kind": "quiz",
    "type": "mcq",
    "title": "Was brauchen Aufnahmeländer zur Versorgung Geflüchteter?",
    "question": "Was brauchen Aufnahmeländer zur Versorgung Geflüchteter?",
    "options": [
      "Wohnraum, Essen, Schulen und medizinische Hilfe",
      "Nur Freizeitparks",
      "Nur neue Flughäfen"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-quiz-grafik",
    "kind": "quiz",
    "type": "mcq",
    "title": "Welches Land war laut M4 im Jahr 2019 das größte Aufnahmeland?",
    "question": "Welches Land war laut M4 im Jahr 2019 das größte Aufnahmeland?",
    "options": [
      "Deutschland",
      "Türkei",
      "Afghanistan"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-quiz-asyl",
    "kind": "quiz",
    "type": "mcq",
    "title": "Wofür steht Asyl?",
    "question": "Wofür steht Asyl?",
    "options": [
      "Urlaub",
      "Ein Arbeitsvertrag",
      "Schutz vor Verfolgung"
    ],
    "correct": 2
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-s29-quiz-arbeitsmigration",
    "kind": "quiz",
    "type": "mcq",
    "title": "Warum ziehen Arbeitsmigranten in ein anderes Land?",
    "question": "Warum ziehen Arbeitsmigranten in ein anderes Land?",
    "options": [
      "Um Arbeit zu finden oder mehr zu verdienen.",
      "Um nur eine Sehenswürdigkeit anzuschauen.",
      "Um ein Fußballspiel zu sehen."
    ],
    "correct": 0
  }
]);

// GSEL 1 – Arbeitsblatt KV 42: Push- und Pull-Faktoren.
DEFAULT_CONTENT.push(...[
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-lernen",
    "kind": "lesson",
    "type": "lesson",
    "title": "Gründe für Migration – Push- und Pull-Faktoren",
    "summary": "Arbeitsblatt KV 42 · Nr. 11",
    "sections": [
      {
        "heading": "Push-Faktoren (push = stoßen, schieben)",
        "text": "Push-Faktoren sind Gründe, die Menschen dazu bewegen oder zwingen, ihre Heimat zu verlassen. Zum Beispiel: Krieg, Arbeitslosigkeit oder Hunger. Sie drücken die Menschen gewissermaßen weg."
      },
      {
        "heading": "Pull-Faktoren (pull = ziehen)",
        "text": "Pull-Faktoren sind Gründe, die Menschen an einen anderen Ort ziehen. Dort hoffen sie auf ein besseres Leben, zum Beispiel auf Frieden, Arbeit oder eine gute Ausbildung."
      },
      {
        "heading": "Aufgabe 1 – Lösung",
        "text": "Die Push-Faktoren treiben die Menschen aus ihrer Heimat. Die Pull-Faktoren ziehen sie in ein anderes Land, auf das sie große Hoffnungen setzen."
      },
      {
        "heading": "Aufgabe 2 – Ausgefüllte Tabelle",
        "text": "Alle Begriffe des Arbeitsblattes sind hier richtig zugeordnet, einschließlich der drei vorgegebenen Beispiele.",
        "table": {
          "headers": [
            "Push-Faktoren (weg)",
            "Pull-Faktoren (hin)"
          ],
          "rows": [
            [
              "Krieg",
              "freie Meinungsäußerung"
            ],
            [
              "Verfolgung wegen des Glaubens",
              "Arbeitsplätze vorhanden"
            ],
            [
              "Arbeitslosigkeit",
              "Frieden im Land"
            ],
            [
              "Armut",
              "genügend Nahrung"
            ],
            [
              "Ausbreitung von Wüsten",
              "genügend Wasser"
            ],
            [
              "Bürgerkrieg",
              "Glaubensfreiheit"
            ],
            [
              "Gewalt",
              "gute Ausbildung"
            ],
            [
              "Hoffnungslosigkeit",
              "gute Schulen"
            ],
            [
              "Naturkatastrophen",
              "gute Verdienstmöglichkeiten"
            ],
            [
              "Not",
              "Hoffnung auf eine gute Zukunft"
            ],
            [
              "Überbevölkerung",
              ""
            ],
            [
              "Unterdrückung",
              ""
            ],
            [
              "Verfolgung wegen der Herkunft",
              ""
            ],
            [
              "vertrocknete Felder",
              ""
            ],
            [
              "zu wenig Land",
              ""
            ]
          ]
        }
      },
      {
        "heading": "Ein Beispiel zum Verstehen",
        "text": "Ein Mensch hat in seiner Heimat keine Arbeit. Das ist ein Push-Faktor. In einem anderen Land gibt es freie Arbeitsplätze. Das ist ein Pull-Faktor. Beide Gründe können gleichzeitig eine Rolle spielen."
      },
      {
        "heading": "Wichtig",
        "text": "Push-Faktoren müssen nicht immer eine Flucht erzwingen. Arbeitslosigkeit kann zum Beispiel auch der Grund für einen freiwilligen Umzug sein. Mit Überbevölkerung ist hier gemeint, dass für viele Menschen vor Ort zu wenige Ressourcen oder Möglichkeiten zur Verfügung stehen."
      }
    ],
    "memory": "Push = wegdrücken. Pull = anziehen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-aufgabe-1",
    "kind": "homework",
    "type": "guided",
    "title": "KV 42 · Aufgabe 1 – Begriffe ergänzen",
    "summary": "Wähle die beiden passenden Begriffe.",
    "question": "Ergänze die Definitionen mit Push-Faktoren und Pull-Faktoren.",
    "steps": [
      {
        "prompt": "Die … treiben Menschen aus ihrer Heimat.",
        "options": [
          "Push-Faktoren",
          "Pull-Faktoren"
        ],
        "correct": 0
      },
      {
        "prompt": "Die … ziehen Menschen in ein anderes Land, auf das sie Hoffnungen setzen.",
        "options": [
          "Push-Faktoren",
          "Pull-Faktoren"
        ],
        "correct": 1
      }
    ],
    "finalText": "Die Push-Faktoren treiben die Menschen aus ihrer Heimat, zwingen sie auf die Wanderung.\nDie Pull-Faktoren ziehen sie in ein anderes Land, auf das sie große Hoffnungen setzen."
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-aufgabe-2",
    "kind": "homework",
    "type": "guided",
    "title": "KV 42 · Aufgabe 2 – Gründe zuordnen",
    "summary": "Alle 22 Begriffe aus dem Arbeitsblatt.",
    "question": "Ordne jeden Grund der passenden Spalte zu.",
    "steps": [
      {
        "prompt": "Arbeitsplätze vorhanden",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "Arbeitslosigkeit",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Armut",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Ausbreitung von Wüsten",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Bürgerkrieg",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Frieden im Land",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "genügend Nahrung",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "genügend Wasser",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "Gewalt",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Glaubensfreiheit",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "gute Ausbildung",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "gute Schulen",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "gute Verdienstmöglichkeiten",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "Hoffnung auf eine gute Zukunft",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 1
      },
      {
        "prompt": "Hoffnungslosigkeit",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Naturkatastrophen",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Not",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Überbevölkerung",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Unterdrückung",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "Verfolgung wegen der Herkunft",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "vertrocknete Felder",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      },
      {
        "prompt": "zu wenig Land",
        "options": [
          "Push-Faktor (weg von zu Hause)",
          "Pull-Faktor (hin zu einem neuen Ort)"
        ],
        "correct": 0
      }
    ],
    "finalText": "Push-Faktoren:\nKrieg\nVerfolgung wegen des Glaubens\nArbeitslosigkeit\nArmut\nAusbreitung von Wüsten\nBürgerkrieg\nGewalt\nHoffnungslosigkeit\nNaturkatastrophen\nNot\nÜberbevölkerung\nUnterdrückung\nVerfolgung wegen der Herkunft\nvertrocknete Felder\nzu wenig Land\n\nPull-Faktoren:\nfreie Meinungsäußerung\nArbeitsplätze vorhanden\nFrieden im Land\ngenügend Nahrung\ngenügend Wasser\nGlaubensfreiheit\ngute Ausbildung\ngute Schulen\ngute Verdienstmöglichkeiten\nHoffnung auf eine gute Zukunft"
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-1",
    "kind": "practice",
    "type": "mcq",
    "title": "Arbeitsplätze vorhanden – Push oder Pull?",
    "question": "Arbeitsplätze vorhanden – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-2",
    "kind": "practice",
    "type": "mcq",
    "title": "Arbeitslosigkeit – Push oder Pull?",
    "question": "Arbeitslosigkeit – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-3",
    "kind": "practice",
    "type": "mcq",
    "title": "Armut – Push oder Pull?",
    "question": "Armut – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-4",
    "kind": "practice",
    "type": "mcq",
    "title": "Ausbreitung von Wüsten – Push oder Pull?",
    "question": "Ausbreitung von Wüsten – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-5",
    "kind": "practice",
    "type": "mcq",
    "title": "Bürgerkrieg – Push oder Pull?",
    "question": "Bürgerkrieg – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-6",
    "kind": "practice",
    "type": "mcq",
    "title": "Frieden im Land – Push oder Pull?",
    "question": "Frieden im Land – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-7",
    "kind": "practice",
    "type": "mcq",
    "title": "genügend Nahrung – Push oder Pull?",
    "question": "genügend Nahrung – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-8",
    "kind": "practice",
    "type": "mcq",
    "title": "genügend Wasser – Push oder Pull?",
    "question": "genügend Wasser – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-9",
    "kind": "practice",
    "type": "mcq",
    "title": "Gewalt – Push oder Pull?",
    "question": "Gewalt – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-10",
    "kind": "practice",
    "type": "mcq",
    "title": "Glaubensfreiheit – Push oder Pull?",
    "question": "Glaubensfreiheit – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-11",
    "kind": "practice",
    "type": "mcq",
    "title": "gute Ausbildung – Push oder Pull?",
    "question": "gute Ausbildung – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-12",
    "kind": "practice",
    "type": "mcq",
    "title": "gute Schulen – Push oder Pull?",
    "question": "gute Schulen – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-13",
    "kind": "practice",
    "type": "mcq",
    "title": "gute Verdienstmöglichkeiten – Push oder Pull?",
    "question": "gute Verdienstmöglichkeiten – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-14",
    "kind": "practice",
    "type": "mcq",
    "title": "Hoffnung auf eine gute Zukunft – Push oder Pull?",
    "question": "Hoffnung auf eine gute Zukunft – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-15",
    "kind": "practice",
    "type": "mcq",
    "title": "Hoffnungslosigkeit – Push oder Pull?",
    "question": "Hoffnungslosigkeit – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-16",
    "kind": "practice",
    "type": "mcq",
    "title": "Naturkatastrophen – Push oder Pull?",
    "question": "Naturkatastrophen – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-17",
    "kind": "practice",
    "type": "mcq",
    "title": "Not – Push oder Pull?",
    "question": "Not – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-18",
    "kind": "practice",
    "type": "mcq",
    "title": "Überbevölkerung – Push oder Pull?",
    "question": "Überbevölkerung – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-19",
    "kind": "practice",
    "type": "mcq",
    "title": "Unterdrückung – Push oder Pull?",
    "question": "Unterdrückung – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-20",
    "kind": "practice",
    "type": "mcq",
    "title": "Verfolgung wegen der Herkunft – Push oder Pull?",
    "question": "Verfolgung wegen der Herkunft – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-21",
    "kind": "practice",
    "type": "mcq",
    "title": "vertrocknete Felder – Push oder Pull?",
    "question": "vertrocknete Felder – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-practice-22",
    "kind": "practice",
    "type": "mcq",
    "title": "zu wenig Land – Push oder Pull?",
    "question": "zu wenig Land – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-1",
    "kind": "quiz",
    "type": "mcq",
    "title": "Arbeitsplätze vorhanden – Push oder Pull?",
    "question": "Arbeitsplätze vorhanden – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-2",
    "kind": "quiz",
    "type": "mcq",
    "title": "Arbeitslosigkeit – Push oder Pull?",
    "question": "Arbeitslosigkeit – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-3",
    "kind": "quiz",
    "type": "mcq",
    "title": "Armut – Push oder Pull?",
    "question": "Armut – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-4",
    "kind": "quiz",
    "type": "mcq",
    "title": "Ausbreitung von Wüsten – Push oder Pull?",
    "question": "Ausbreitung von Wüsten – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-5",
    "kind": "quiz",
    "type": "mcq",
    "title": "Bürgerkrieg – Push oder Pull?",
    "question": "Bürgerkrieg – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-6",
    "kind": "quiz",
    "type": "mcq",
    "title": "Frieden im Land – Push oder Pull?",
    "question": "Frieden im Land – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-7",
    "kind": "quiz",
    "type": "mcq",
    "title": "genügend Nahrung – Push oder Pull?",
    "question": "genügend Nahrung – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-8",
    "kind": "quiz",
    "type": "mcq",
    "title": "genügend Wasser – Push oder Pull?",
    "question": "genügend Wasser – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-9",
    "kind": "quiz",
    "type": "mcq",
    "title": "Gewalt – Push oder Pull?",
    "question": "Gewalt – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-10",
    "kind": "quiz",
    "type": "mcq",
    "title": "Glaubensfreiheit – Push oder Pull?",
    "question": "Glaubensfreiheit – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-11",
    "kind": "quiz",
    "type": "mcq",
    "title": "gute Ausbildung – Push oder Pull?",
    "question": "gute Ausbildung – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-12",
    "kind": "quiz",
    "type": "mcq",
    "title": "gute Schulen – Push oder Pull?",
    "question": "gute Schulen – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-13",
    "kind": "quiz",
    "type": "mcq",
    "title": "gute Verdienstmöglichkeiten – Push oder Pull?",
    "question": "gute Verdienstmöglichkeiten – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-14",
    "kind": "quiz",
    "type": "mcq",
    "title": "Hoffnung auf eine gute Zukunft – Push oder Pull?",
    "question": "Hoffnung auf eine gute Zukunft – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 1
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-15",
    "kind": "quiz",
    "type": "mcq",
    "title": "Hoffnungslosigkeit – Push oder Pull?",
    "question": "Hoffnungslosigkeit – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-16",
    "kind": "quiz",
    "type": "mcq",
    "title": "Naturkatastrophen – Push oder Pull?",
    "question": "Naturkatastrophen – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-17",
    "kind": "quiz",
    "type": "mcq",
    "title": "Not – Push oder Pull?",
    "question": "Not – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-18",
    "kind": "quiz",
    "type": "mcq",
    "title": "Überbevölkerung – Push oder Pull?",
    "question": "Überbevölkerung – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-19",
    "kind": "quiz",
    "type": "mcq",
    "title": "Unterdrückung – Push oder Pull?",
    "question": "Unterdrückung – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-20",
    "kind": "quiz",
    "type": "mcq",
    "title": "Verfolgung wegen der Herkunft – Push oder Pull?",
    "question": "Verfolgung wegen der Herkunft – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-21",
    "kind": "quiz",
    "type": "mcq",
    "title": "vertrocknete Felder – Push oder Pull?",
    "question": "vertrocknete Felder – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  },
  {
    "subject": "gsel1",
    "topic": "Weltweite Wanderungsbewegungen",
    "id": "g1-migration-pushpull-quiz-22",
    "kind": "quiz",
    "type": "mcq",
    "title": "zu wenig Land – Push oder Pull?",
    "question": "zu wenig Land – Push oder Pull?",
    "options": [
      "Push-Faktor (weg von zu Hause)",
      "Pull-Faktor (hin zu einem neuen Ort)"
    ],
    "correct": 0
  }
]);

const NATUR_LIGHT_TOPICS = new Set(["Licht und Optik","Licht und Sehen","Ausbreitung des Lichts"]);
function normalizeBuiltInTopic(item){
  if(item?.subject==="natur"&&NATUR_LIGHT_TOPICS.has(item.topic))item.topic="Licht";
  if(item?.subject==="natur"&&item.id?.startsWith("n-material-"))item.topic="Licht auf Materialien";
  if(item?.subject==="natur"&&item.id?.startsWith("n-lens-"))item.topic="Sammellinsen";
  if(item?.subject==="natur"&&item.topic==="Vorbereitung auf die Arbeit")item.topic="Üben für die Arbeit";
  return item
}
DEFAULT_CONTENT.forEach(normalizeBuiltInTopic);

// The schoolbook Sandokan unit is part of this app version, not a manual library
// import. In already-created classes the server may still return only the old
// pirate homework. Overlay only this book unit for classes that already have
// the GSEL 2 / Piraten topic. Other subjects, custom content and progress remain.
const SANDOKAN_CONTENT = DEFAULT_CONTENT.filter(item=>item.id.startsWith("g2-sandokan-"));
// These two Nature topics belong to the app itself. Existing online classes may
// still contain only the older "Licht" items in Supabase. Therefore the app
// overlays the complete current units locally whenever Nature is already part
// of the student's class. This makes both topics appear immediately without a
// teacher having to import/seed them again.
const NATURE_0610_CONTENT = DEFAULT_CONTENT.filter(item=>item.id.startsWith("n-material-")||item.id.startsWith("n-lens-")||item.id.startsWith("n-eco-"));
function withCurrentNatureLessons(items){
  const arr=(items||[]).map(normalizeBuiltInTopic);
  // Refresh corrected built-in items in already-created classes; retain IDs and progress.
  const correctedIds=new Set(["g2-piraten-lernen-portroyal","g2-piraten-quiz-6","n-optik-quiz-2","n-light-spread-lesson","e-vocab-ticket","n-eco-borkenkaefer-lesson","n-eco-borkenkaefer-card-5","n-eco-waldfunktionen-lesson","n-eco-waldfunktionen-card-12","n-eco-waldfunktionen-practice-14","n-eco-waldfunktionen-practice-15","n-eco-waldfunktionen-quiz-14","n-eco-waldfunktionen-quiz-15","g1-juedisch-lernen-1","g1-juedisch-lernen-aufgaben","g1-juedisch-karte-1","g1-juedisch-karte-4"]);
  for(const item of REVIEWED_CONTENT)correctedIds.add(item.id);
  const correctedItems=new Map(DEFAULT_CONTENT.filter(i=>correctedIds.has(i.id)).map(i=>[i.id,i]));
  for(let n=0;n<arr.length;n++){if(correctedItems.has(arr[n].id))arr[n]=structuredClone(correctedItems.get(arr[n].id));}
  if(arr.some(i=>i.subject==="mathe")){
    TIME_MATH_CONTENT.forEach(item=>{if(!arr.some(i=>i.id===item.id))arr.push(structuredClone(item));});
  }
  const hasNature=arr.some(i=>i.subject==="natur");
  if(!hasNature)return arr;
  NATURE_0610_CONTENT.forEach(item=>{
    const at=arr.findIndex(i=>i.id===item.id);
    if(at<0)arr.push(structuredClone(item));
    else if(["n-eco-borkenkaefer-","n-eco-stadtparks-","n-eco-strassenbaeume-","n-eco-waldrecycling-","n-eco-sauerstoff-kohlenstoff-","n-eco-fotosynthese-"].some(prefix=>item.id.startsWith(prefix)))arr[at]=structuredClone(item);
  });
  return arr
}
// The new GSEL 1 schoolbook unit is also part of the app version. Existing
// online classes may still only contain the older Stände topic. Overlay the
// current Grundherrschaft unit locally whenever GSEL 1 is enabled.
const GRUNDHERRSCHAFT_CONTENT = DEFAULT_CONTENT.filter(item=>item.id.startsWith("g1-grundherrschaft-")||item.id.startsWith("g1-juedisch-")||item.id.startsWith("g1-migration-"));
function withCurrentGsel1Grundherrschaft(items){
  const arr=items||[];
  const hasGsel1=arr.some(i=>i.subject==="gsel1");
  if(!hasGsel1)return arr;
  GRUNDHERRSCHAFT_CONTENT.forEach(item=>{
    const at=arr.findIndex(i=>i.id===item.id);
    if(at<0)arr.push(structuredClone(item));
    else if(item.id.startsWith("g1-juedisch-")||item.id.startsWith("g1-migration-"))arr[at]=structuredClone(item);
  });
  return arr
}
// Current Somalia piracy unit. Show it automatically whenever GSEL 2 is enabled,
// including in classes created before this app version.
const SOMALIA_PIRACY_CONTENT = DEFAULT_CONTENT.filter(item=>item.id.startsWith("g2-somalia-piracy-")||item.id.startsWith("g2-exam-"));
function withCurrentGsel2SomaliaPiracy(items){
  const arr=items||[];
  const hasGsel2=arr.some(i=>i.subject==="gsel2");
  if(!hasGsel2)return arr;
  const currentExamIds=new Set(SOMALIA_PIRACY_CONTENT.filter(item=>item.id.startsWith("g2-exam-")).map(item=>item.id));
  for(let n=arr.length-1;n>=0;n--){
    if(arr[n].id?.startsWith("g2-exam-")&&!currentExamIds.has(arr[n].id))arr.splice(n,1);
  }
  SOMALIA_PIRACY_CONTENT.forEach(item=>{
    const at=arr.findIndex(i=>i.id===item.id);
    if(at<0)arr.push(structuredClone(item));
    else if(item.id.startsWith("g2-exam-"))arr[at]=structuredClone(item);
  });
  // Replace obsolete Ainu items in existing classrooms; new IDs keep progress separate.
  for(let n=arr.length-1;n>=0;n--){
    if(arr[n].id?.startsWith("g2-ainu-"))arr.splice(n,1);
  }
  JAPAN_CONTENT.forEach(item=>{
    const at=arr.findIndex(i=>i.id===item.id);
    if(at<0)arr.push(structuredClone(item));
    else arr[at]=structuredClone(item);
  });
  return arr
}
const RETIRED_PIRATE_HOMEWORK = new Set(["g2-piraten-homework-1","g2-piraten-homework-2"]);
function restoreSandokanProgress(){
  if(!studentSession||studentSession.demo)return;
  try{
    const k=`lerninsel_sandokan_${studentSession.roomCode}_${studentSession.studentCode}`;
    const saved=JSON.parse(localStorage.getItem(k)||"{}");
    // Only backfill locally overlaid items: server progress always wins.
    for(const item of SANDOKAN_CONTENT)if(!state.progress[item.id]&&saved[item.id])state.progress[item.id]=saved[item.id];
  }catch{}
}
function restoreCurrentNatureProgress(){
  if(!studentSession||studentSession.demo)return;
  try{
    const k=`lerninsel_nature_0610_${studentSession.roomCode}_${studentSession.studentCode}`;
    const saved=JSON.parse(localStorage.getItem(k)||"{}");
    // Server progress wins. The local copy is only a safety net for built-in
    // overlay items that are not yet present in an older class library.
    for(const item of [...NATURE_0610_CONTENT,...TIME_MATH_CONTENT])if(!state.progress[item.id]&&saved[item.id])state.progress[item.id]=saved[item.id];
  }catch{}
}
function restoreGrundherrschaftProgress(){
  if(!studentSession||studentSession.demo)return;
  try{
    const k=`lerninsel_gsel1_grundherrschaft_${studentSession.roomCode}_${studentSession.studentCode}`;
    const saved=JSON.parse(localStorage.getItem(k)||"{}");
    for(const item of GRUNDHERRSCHAFT_CONTENT)if(!state.progress[item.id]&&saved[item.id])state.progress[item.id]=saved[item.id];
  }catch{}
}
function restoreSomaliaPiracyProgress(){
  if(!studentSession||studentSession.demo)return;
  try{
    const k=`lerninsel_gsel2_somalia_piracy_${studentSession.roomCode}_${studentSession.studentCode}`;
    const saved=JSON.parse(localStorage.getItem(k)||"{}");
    for(const item of SOMALIA_PIRACY_CONTENT)if(!state.progress[item.id]&&saved[item.id])state.progress[item.id]=saved[item.id];
  }catch{}
  try{
    const k=`lerninsel_gsel2_japan_${studentSession.roomCode}_${studentSession.studentCode}`;
    const saved=JSON.parse(localStorage.getItem(k)||"{}");
    for(const item of JAPAN_CONTENT)if(!state.progress[item.id]&&saved[item.id])state.progress[item.id]=saved[item.id];
  }catch{}
}
function withCurrentSandokan(items){
  if(!Array.isArray(items) || !items.some(item=>item.subject==="gsel2" && item.topic==="Piraten"))return items;
  const freshIds=new Set(SANDOKAN_CONTENT.map(item=>item.id));
  const kept=items.filter(item=>!RETIRED_PIRATE_HOMEWORK.has(item.id) && !freshIds.has(item.id));
  // Keep the established pirate lessons and quiz, then add the current unit.
  return [...kept,...SANDOKAN_CONTENT.map(item=>structuredClone(item))];
}

const CUSTOM_VOCAB_KEY="lerninsel_v8_custom_vocab";
function getCustomVocab(){try{return JSON.parse(localStorage.getItem(CUSTOM_VOCAB_KEY)||"[]")||[]}catch{return[]}}
function vocabItem(v){return {id:v.id,subject:"englisch",topic:v.topic||"Vokabeln & Sätze",kind:"practice",type:"vocab",title:v.en,question:v.en,answer:v.de,en:v.en,de:v.de,customVocab:true}}
function mergeCustomVocab(){getCustomVocab().forEach(v=>{if(!DEFAULT_CONTENT.some(i=>i.id===v.id))DEFAULT_CONTENT.push(vocabItem(v))})}
mergeCustomVocab();

function isVocabItem(i){
  return i?.subject==="englisch"&&i?.kind==="practice"&&["vocab","flashcard"].includes(i?.type)&&!!i?.question&&!!i?.answer
}
function vocabParts(i){return {en:String(i.en||i.question||"").trim(),de:String(i.de||i.answer||"").trim()}}
function vocabRecord(i,direction){
  const p=progressFor(i.id);p.vocab??={};p.vocab[direction]??={streak:0,nextDue:0,lastSeen:0};
  return p.vocab[direction]
}
function vocabIntervalDays(streak){return [0,1,3,7,14,30,60][Math.min(Math.max(0,streak),6)]}
function vocabDueEntries(items,direction="de-en"){
  const now=Date.now(),due=[];
  items.filter(isVocabItem).forEach(i=>{
    const rec=vocabRecord(i,direction);
    if(!rec.nextDue||rec.nextDue<=now)due.push({...i,_vocabDirection:direction,_practiceKey:i.id+"::"+direction,_dueAt:rec.nextDue||0})
  });
  for(let n=due.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[due[n],due[j]]=[due[j],due[n]]}
  return due.sort((a,b)=>(a._dueAt||0)-(b._dueAt||0))
}
function preparePracticeItems(items){
  return items.filter(i=>!isVocabItem(i))
}
function shuffledItems(items){
  const out=[...items];
  for(let n=out.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[out[n],out[j]]=[out[j],out[n]]}
  return out
}
function normalizeVocabAnswer(value){
  return String(value||"").toLocaleLowerCase("de-DE").replace(/[’‘]/g,"'").replace(/[.,!?;:"]/g,"").replace(/\s+/g," ").trim()
}
function vocabAnswerVariants(raw,direction){
  const out=new Set();
  String(raw||"").split(/\s*[\/;]\s*/).filter(Boolean).forEach(part=>{
    const withParentheses=part.replace(/[()]/g," ");
    const withoutParentheses=part.replace(/\([^)]*\)/g," ");
    [withParentheses,withoutParentheses].forEach(v=>{
      const n=normalizeVocabAnswer(v);if(!n)return;out.add(n);
      if(direction==="en-de")out.add(n.replace(/^(der|die|das|ein|eine)\s+/,""))
    })
  });
  return [...out]
}
function recordVocabResult(i,direction,ok){
  const rec=vocabRecord(i,direction),p=progressFor(i.id),now=Date.now();
  rec.lastSeen=now;
  if(ok){rec.streak=(rec.streak||0)+1;rec.nextDue=now+vocabIntervalDays(rec.streak)*86400000}
  else{rec.streak=0;rec.nextDue=now}
  p.attempts=(p.attempts||0)+1;p.updatedAt=now;saveLocal();
  syncStudentProgress(i.id);studentEvent(i.id,"vocab_checked",{direction,ok,streak:rec.streak,nextDue:rec.nextDue})
}

let role = localStorage.getItem(KEYS.role);
let authSession = JSON.parse(localStorage.getItem(KEYS.teacherAuth) || "null");
let teacherRoom = JSON.parse(localStorage.getItem(KEYS.teacherRoom) || "null");
let studentSession = JSON.parse(localStorage.getItem(KEYS.studentSession) || "null");
let parentSession = JSON.parse(localStorage.getItem(KEYS.parentSession) || "null");
let teacherTestMode = false;
let teacherTestReturnSession = null;
let teacherActiveTab = "content";
let teacherContentFilter = "all";
let teacherContentSearch = "";

let state = {
  student:null,
  items:[],
  progress:{},
  profile:null,
  teacher:{rooms:[],students:[],items:[],progress:{},events:[],profiles:[],parents:[],library:[],roomSubjects:{},studentSubjects:{}},
  currentSubject:null,
  currentTopic:null,
  practice:null,
  quiz:null,
  live:null
};

function esc(s=""){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))}
function isoToday(){return new Date().toISOString().slice(0,10)}
function formatDate(v){if(!v)return "";const d=new Date(v+"T12:00:00");return Number.isNaN(d.getTime())?v:d.toLocaleDateString("de-DE")}
function homeworkDateText(i){const a=i.assignedDate?`aufgegeben ${formatDate(i.assignedDate)}`:"";const d=i.dueDate?`Abgabe ${formatDate(i.dueDate)}`:"";return [a,d].filter(Boolean).join(" · ")}
function itemCategory(i){if(i.category)return i.category;if(i.kind==="homework")return "homework";if(i.customVocab)return "vocab";return "learning"}
function originalPagesHtml(i){
  const pages=i.originalPages||[];if(!pages.length)return "";
  return `<details class="lessonSection"><summary style="cursor:pointer;font-weight:850">📷 Originalseiten bei Bedarf anzeigen${i.sourcePages?` · ${esc(i.sourcePages)}`:""}</summary><div class="pageGallery">${pages.map((p,n)=>p.type==="application/pdf"?`<a class="pagePdf" href="${p.dataUrl}" target="_blank" rel="noopener">📄 ${esc(p.name||`Seite ${n+1}`)}</a>`:`<a href="${p.dataUrl}" target="_blank" rel="noopener"><img src="${p.dataUrl}" alt="Originalseite ${n+1}"></a>`).join("")}</div><div class="small">Zum Vergrößern auf eine Seite tippen.</div></details>`
}
function uid(){return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2)+Date.now()}
function randomToken(len=8){const chars="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";const a=new Uint8Array(len);crypto.getRandomValues(a);return [...a].map(n=>chars[n%chars.length]).join("")}
function roomCode(){return randomToken(8).match(/.{1,4}/g).join("-")}
function parentCode(){return randomToken(10).match(/.{1,5}/g).join("-")}
function quizCode(){return String(Math.floor(100000+Math.random()*900000))}
function teacherCodeVault(){
  try{
    const v=JSON.parse(localStorage.getItem(KEYS.teacherCodes)||"{}");
    return {students:v?.students||{},parents:v?.parents||{}}
  }catch{return {students:{},parents:{}}}
}
function saveTeacherAccessCode(kind,id,data){
  const v=teacherCodeVault();v[kind]??={};v[kind][id]={...data,roomId:teacherRoom?.roomId,updatedAt:Date.now()};
  localStorage.setItem(KEYS.teacherCodes,JSON.stringify(v))
}
function deleteTeacherAccessCode(kind,id){
  const v=teacherCodeVault();if(v[kind])delete v[kind][id];localStorage.setItem(KEYS.teacherCodes,JSON.stringify(v))
}
function savedTeacherAccessCode(kind,id){
  const x=teacherCodeVault()?.[kind]?.[id];return x&&x.roomId===teacherRoom?.roomId?x:null
}
function teacherAccessText(kind,id){
  const x=savedTeacherAccessCode(kind,id);if(!x)return "";
  const isStudent=kind==="students";
  const person=isStudent?(state.teacher.students||[]).find(s=>s.id===id):(state.teacher.parents||[]).find(p=>p.id===id);
  const student=isStudent?person:(state.teacher.students||[]).find(s=>s.id===person?.studentId);
  return ["Lerninsel – "+(isStudent?"Schülerzugang":"Elternzugang"),"https://lerninsel.memyo.de","Klasse: "+(teacherRoom?.name||""),"Lernraum-Code: "+(teacherRoom?.publicCode||""),student?"Schüler: "+student.label:"",!isStudent&&person?"Elternzugang: "+person.label:"",(isStudent?"Schülercode: ":"Elterncode: ")+x.code].filter(Boolean).join("\n")
}
async function copyTeacherAccess(kind,id){
  const text=teacherAccessText(kind,id);if(!text){toast("Der bisherige Code kann nicht ausgelesen werden. Bitte einen neuen vergeben.");return}
  try{await navigator.clipboard.writeText(text);toast("✓ Zugangsdaten kopiert.")}catch{prompt("Zugangsdaten kopieren:",text)}
}
function shuffledOptions(options){
  const arr=(options||[]).map((text,originalIndex)=>({text,originalIndex}));
  for(let i=arr.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}
function abortWorkDialog(){
  if(state.quiz){
    if(!confirm("Quiz wirklich verlassen? Der aktuelle Durchlauf wird beendet."))return false;
    clearInterval(state.quiz.timer);
    state.quiz=null;
  }
  if(state.practice){
    if(!confirm("Übungsrunde wirklich verlassen? Du kannst sie später neu starten."))return false;
    state.practice=null;
  }
  closeDialog("#workDialog");
  if(state.currentSubject&&state.currentTopic)renderTopic(state.currentSubject,state.currentTopic);
  return true;
}
function leaveLiveDialog(){
  clearInterval(studentLiveTimer);
  if(state.live&&!state.live.teacher)state.live=null;
  closeDialog("#liveDialog");
}
function addDialogClose(dialogId,onClose){
  const dlg=$(dialogId),inside=dlg?.querySelector(".inside");
  if(!dlg||!inside)return;
  inside.style.position="relative";
  let b=inside.querySelector(".dialogClose");
  if(!b){
    b=document.createElement("button");
    b.type="button";b.className="dialogClose";b.setAttribute("aria-label","Schließen");b.textContent="×";
    Object.assign(b.style,{position:"absolute",right:"12px",top:"10px",width:"38px",height:"38px",border:"0",borderRadius:"50%",background:"#eef2f7",color:"#293347",fontSize:"26px",lineHeight:"34px",fontWeight:"700",zIndex:"3"});
    inside.prepend(b);
  }
  b.onclick=()=>{if(onClose)onClose();else closeDialog(dialogId)};
}
function toast(msg){const d=document.createElement("div");d.className="toast";d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),1900)}
function closeDialog(id){const d=$(id); if(d?.open)d.close()}
function subjectMeta(id){return SUBJECTS.find(s=>s.id===id)||{id,name:id,icon:"📚"}}
function roomSubjectEnabled(subjectId){return state.teacher.roomSubjects?.[subjectId]!==false}
function studentSubjectEnabled(studentId,subjectId){return state.teacher.studentSubjects?.[studentId]?.[subjectId]!==false}
function subjectEnabledForStudent(studentId,subjectId){return roomSubjectEnabled(subjectId)&&studentSubjectEnabled(studentId,subjectId)}
function teacherSubjectChecks(studentId=null){
  return `<div class="roomChecks">${SUBJECTS.map(s=>{
    const roomOn=roomSubjectEnabled(s.id),checked=studentId?studentSubjectEnabled(studentId,s.id):roomOn;
    return `<label class="roomCheck"><input type="checkbox" class="${studentId?"studentSubjectToggle":"roomSubjectToggle"}" data-subject-id="${s.id}" ${studentId?`data-student-id="${studentId}"`:""} ${checked?"checked":""} ${studentId&&!roomOn?"disabled":""}>${s.icon} ${esc(s.name)}${studentId&&!roomOn?" · Raum pausiert":""}</label>`
  }).join("")}</div>`
}
function kindName(k){return ({lesson:"Lernen",practice:"Üben",homework:"Hausaufgaben",quiz:"Quiz"})[k]||k}
function progressFor(id){
  state.progress[id] ??= {status:"not_started",attempts:0,helps:[],rewarded:false,answer:null,updatedAt:null};
  return state.progress[id];
}
function pointsTotal(){return Object.values(state.progress||{}).filter(p=>p?.rewarded===true).length}
function gameTokensAvailable(){
  if(teacherTestMode)return 1;
  const spent = Number(state.profile?.games_spent||0);
  return Math.max(0, Math.floor(pointsTotal()/4)-spent);
}
function saveLocal(){
  if(teacherTestMode)return;
  localStorage.setItem(KEYS.localProgress,JSON.stringify(state.progress));
  if(studentSession&&!studentSession.demo){
    const k=`lerninsel_sandokan_${studentSession.roomCode}_${studentSession.studentCode}`;
    const onlySandokan=Object.fromEntries(Object.entries(state.progress).filter(([id])=>id.startsWith("g2-sandokan-")));
    localStorage.setItem(k,JSON.stringify(onlySandokan));
    const natureKey=`lerninsel_nature_0610_${studentSession.roomCode}_${studentSession.studentCode}`;
    const onlyCurrentNature=Object.fromEntries(Object.entries(state.progress).filter(([id])=>id.startsWith("n-material-")||id.startsWith("n-lens-")||id.startsWith("n-eco-")||id.startsWith("m-zeit-mal-")));
    localStorage.setItem(natureKey,JSON.stringify(onlyCurrentNature));
    const grundherrschaftKey=`lerninsel_gsel1_grundherrschaft_${studentSession.roomCode}_${studentSession.studentCode}`;
    const onlyGrundherrschaft=Object.fromEntries(Object.entries(state.progress).filter(([id])=>id.startsWith("g1-grundherrschaft-")||id.startsWith("g1-juedisch-")||id.startsWith("g1-migration-")));
    localStorage.setItem(grundherrschaftKey,JSON.stringify(onlyGrundherrschaft));
    const somaliaKey=`lerninsel_gsel2_somalia_piracy_${studentSession.roomCode}_${studentSession.studentCode}`;
    const onlySomaliaPiracy=Object.fromEntries(Object.entries(state.progress).filter(([id])=>id.startsWith("g2-somalia-piracy-")||id.startsWith("g2-exam-")));
    localStorage.setItem(somaliaKey,JSON.stringify(onlySomaliaPiracy));
    const japanKey=`lerninsel_gsel2_japan_${studentSession.roomCode}_${studentSession.studentCode}`;
    const onlyJapan=Object.fromEntries(Object.entries(state.progress).filter(([id])=>id.startsWith("g2-japan-")));
    localStorage.setItem(japanKey,JSON.stringify(onlyJapan));
  }
  if(state.profile)localStorage.setItem(KEYS.localProfile,JSON.stringify(state.profile));
}
function setRole(r){
  role=r; localStorage.setItem(KEYS.role,r);
}
function resetDevice(){
  if(!confirm("Zugang auf diesem Gerät wirklich zurücksetzen?"))return;
  Object.values(KEYS).forEach(k=>localStorage.removeItem(k));
  location.reload();
}

function base64urlDecode(s){try{s=s.replace(/-/g,"+").replace(/_/g,"/");while(s.length%4)s+="=";return decodeURIComponent(escape(atob(s)))}catch{return""}}
function tokenExpired(token){try{const p=JSON.parse(base64urlDecode(token.split(".")[1]));return !p.exp||Date.now()/1000>p.exp-30}catch{return true}}
async function authFetch(path,opt={}){
  const headers={"Content-Type":"application/json","apikey":CFG.supabasePublishableKey,...(opt.headers||{})};
  const r=await fetch(CFG.supabaseUrl.replace(/\/$/,"")+path,{...opt,headers});
  const t=await r.text(); if(!r.ok){let e=t;try{const j=JSON.parse(t);e=j.message||j.error_description||t}catch{}throw new Error(e)}
  return t?JSON.parse(t):null
}
async function refreshAuth(){
  if(!authSession?.refresh_token)return false;
  try{
    authSession=await authFetch("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:JSON.stringify({refresh_token:authSession.refresh_token})});
    localStorage.setItem(KEYS.teacherAuth,JSON.stringify(authSession));return true
  }catch{return false}
}
async function ensureAuth(){
  if(!authSession?.access_token)return false;
  if(tokenExpired(authSession.access_token))return await refreshAuth();
  return true
}
async function signIn(email,password){
  authSession=await authFetch("/auth/v1/token?grant_type=password",{method:"POST",body:JSON.stringify({email,password})});
  localStorage.setItem(KEYS.teacherAuth,JSON.stringify(authSession));return authSession
}
function teacherLogout(){
  authSession=null;teacherRoom=null;
  localStorage.removeItem(KEYS.teacherAuth);localStorage.removeItem(KEYS.teacherRoom);
  $("#teacherLogoutBtn").classList.add("hidden");
  renderTeacherLogin();
}
async function rpc(name,payload={},needsAuth=false){
  if(!API_OK)throw new Error("Supabase ist nicht eingerichtet.");
  const headers={"Content-Type":"application/json","apikey":CFG.supabasePublishableKey};
  if(needsAuth){
    if(!await ensureAuth())throw new Error("Bitte erneut anmelden.");
    headers.Authorization="Bearer "+authSession.access_token;
  }
  const r=await fetch(CFG.supabaseUrl.replace(/\/$/,"")+"/rest/v1/rpc/"+name,{method:"POST",headers,body:JSON.stringify(payload||{})});
  const t=await r.text();
  if(!r.ok){let e=t;try{const j=JSON.parse(t);e=j.message||j.hint||t}catch{}throw new Error(e)}
  if(!t)return null;try{return JSON.parse(t)}catch{return t}
}

async function syncStudentProgress(itemId){
  if(!studentSession||studentSession.demo||!API_OK)return;
  try{
    await rpc("lerninsel_student_save_progress",{
      p_public_code:studentSession.roomCode,
      p_student_code:studentSession.studentCode,
      p_item_id:itemId,
      p_progress:progressFor(itemId)
    });
  }catch(e){console.warn("sync progress",e)}
}
async function studentEvent(itemId,type,detail={}){
  if(!studentSession||studentSession.demo||!API_OK)return;
  rpc("lerninsel_student_event",{
    p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode,
    p_item_id:itemId,p_event_type:type,p_detail:detail
  }).catch(()=>{})
}
async function completeItem(item,answer=null){
  const p=progressFor(item.id);
  p.status="completed";p.updatedAt=Date.now();if(answer!==null)p.answer=answer;
  if(!p.rewarded && item.kind!=="quiz"){p.rewarded=true;toast("⭐ 1 Inselpunkt verdient!")}
  saveLocal();await syncStudentProgress(item.id);await studentEvent(item.id,"completed",{});
  updateGameButton();
}
function markWorking(item){
  const p=progressFor(item.id);if(p.status==="not_started")p.status="working";p.updatedAt=Date.now();saveLocal();syncStudentProgress(item.id);studentEvent(item.id,"opened",{})
}

function renderSetup(){
  $("#teacherLogoutBtn").classList.add("hidden");$("#gameTopBtn").classList.add("hidden");
  MAIN.innerHTML=`
    <div class="card authCard">
      <span class="sectionTitle">Einmalige Einrichtung</span>
      <h2>Für wen ist dieses Gerät?</h2>
      <p class="small">Nach der Auswahl bleibt dieses Gerät in diesem Zugang. Die anderen Bereiche werden danach nicht mehr angezeigt.</p>
      <div class="grid setupGrid" style="margin-top:12px">
        <button class="card" data-role="student"><strong>🎒 Schüler</strong><div class="small">Lernraum + persönlicher Code</div></button>
        <button class="card" data-role="parent"><strong>👪 Eltern</strong><div class="small">Lernraum + Elterncode</div></button>
        <button class="card" data-role="teacher"><strong>👩‍🏫 Lehrer</strong><div class="small">E-Mail + Passwort</div></button>
      </div>
    </div>`;
  $$("[data-role]").forEach(b=>b.onclick=()=>{setRole(b.dataset.role);boot()})
}

async function boot(){
  const qp=new URLSearchParams(location.search);
  const forced=qp.get("rolle");
  if(forced&&["schueler","eltern","lehrer"].includes(forced)){
    const m={schueler:"student",eltern:"parent",lehrer:"teacher"};setRole(m[forced]);
  }
  if(!role){renderSetup();return}
  if(role==="student"){await bootStudent();return}
  if(role==="parent"){await bootParent();return}
  if(role==="teacher"){await bootTeacher();return}
  renderSetup()
}

/* ---------------- STUDENT ---------------- */
async function bootStudent(){
  $("#teacherLogoutBtn").classList.add("hidden");
  if(studentSession){
    if(studentSession.demo){
      loadDemoStudent();
      await openStudentHome();return
    }
    try{
      const r=await rpc("lerninsel_student_login",{p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode});
      if(r?.student){
        state.student=r.student;state.items=withCurrentGsel2SomaliaPiracy(withCurrentGsel1Grundherrschaft(withCurrentNatureLessons(withCurrentSandokan((r.items||[]).map(normalizeBuiltInTopic)))));state.progress=r.progress||{};restoreSandokanProgress();restoreCurrentNatureProgress();restoreGrundherrschaftProgress();restoreSomaliaPiracyProgress();
        await loadStudentProfile();
        await openStudentHome();return
      }
    }catch{}
  }
  renderStudentLogin()
}
function renderStudentLogin(){
  $("#gameTopBtn").classList.add("hidden");
  MAIN.innerHTML=`
    <div class="card authCard">
      <span class="sectionTitle">Schüler</span><h2>Deine Lerninsel öffnen</h2>
      <label>Lernraum-Code<input id="studentRoom" autocapitalize="characters" placeholder="ABCD-EFGH"></label>
      <label>Persönlicher Code<input id="studentCode" inputmode="numeric" placeholder="z. B. 4821"></label>
      <button id="studentLoginBtn" class="primary big" style="margin-top:12px">Lerninsel öffnen</button>
      <p id="studentLoginMsg" class="small"></p>
      <button id="demoBtn" class="ghost big">Nur Demo auf diesem Gerät</button>
    </div>`;
  $("#studentLoginBtn").onclick=async()=>{
    const m=$("#studentLoginMsg");m.textContent="Verbinde …";
    const room=$("#studentRoom").value.trim().toUpperCase(),code=$("#studentCode").value.trim();
    try{
      const r=await rpc("lerninsel_student_login",{p_public_code:room,p_student_code:code});
      if(!r?.student)throw new Error("Code nicht gefunden.");
      studentSession={roomCode:room,studentCode:code};localStorage.setItem(KEYS.studentSession,JSON.stringify(studentSession));
      state.student=r.student;state.items=withCurrentGsel2SomaliaPiracy(withCurrentGsel1Grundherrschaft(withCurrentNatureLessons(withCurrentSandokan((r.items||[]).map(normalizeBuiltInTopic)))));state.progress=r.progress||{};restoreSandokanProgress();restoreCurrentNatureProgress();restoreGrundherrschaftProgress();restoreSomaliaPiracyProgress();
      await loadStudentProfile();await openStudentHome()
    }catch(e){m.textContent="Anmeldung nicht möglich. Bitte Codes prüfen."}
  };
  $("#demoBtn").onclick=()=>{studentSession={demo:true,roomCode:"DEMO",studentCode:"4821"};localStorage.setItem(KEYS.studentSession,JSON.stringify(studentSession));loadDemoStudent();openStudentHome()}
}
function loadDemoStudent(){
  state.student={id:"demo",label:"Demo-Schüler"};
  state.items=withCurrentGsel2SomaliaPiracy(withCurrentGsel1Grundherrschaft(withCurrentNatureLessons(withCurrentSandokan(DEFAULT_CONTENT.map(x=>normalizeBuiltInTopic(structuredClone(x)))))));
  state.progress=JSON.parse(localStorage.getItem(KEYS.localProgress)||"{}");
  state.profile=JSON.parse(localStorage.getItem(KEYS.localProfile)||"null")||{nickname:"Fiete",avatar:"🦊",games_spent:0,game_best:0}
}
async function loadStudentProfile(){
  if(studentSession?.demo){loadDemoStudent();return}
  try{
    const p=await rpc("lerninsel_student_get_profile",{p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode});
    state.profile=p||{nickname:"",avatar:"🦊",games_spent:0,game_best:0}
  }catch{
    state.profile={nickname:"",avatar:"🦊",games_spent:0,game_best:0}
  }
}
async function openStudentHome(){
  if(!state.profile?.nickname){renderProfileSetup(true);return}
  state.currentSubject=null;state.currentTopic=null;
  renderStudentDashboard()
}
function updateGameButton(){
  const b=$("#gameTopBtn");
  if(role!=="student"||!state.student){b.classList.add("hidden");return}
  b.classList.remove("hidden");
  const n=gameTokensAvailable();b.textContent=teacherTestMode?"🎮 Spiel testen":n>0?`🎮 Spiel (${n})`:`🎮 Spiel 🔒`;
  b.onclick=openGame
}
function renderProfileBar(){
  return `<div class="card profileBar">
    <div class="profileLeft"><div class="avatar">${esc(state.profile?.avatar||"🦊")}</div>
      <div><strong>${esc(state.profile?.nickname||state.student?.label||"Schüler")}</strong>
      <div class="small">${teacherTestMode?"Testmodus · keine Speicherung":`${pointsTotal()} Inselpunkte · ${gameTokensAvailable()} Spielrunde(n)`}</div></div></div>
    <button id="editProfileBtn" class="ghost">Profil</button>
  </div>`
}
function renderStudentDashboard(){
  updateGameButton();
  const items=state.items||[];
  const pending=items.filter(i=>i.kind==="homework"&&i.assignedDate&&progressFor(i.id).status!=="completed").sort((a,b)=>(a.dueDate||"9999").localeCompare(b.dueDate||"9999"));
  const today=isoToday();
  MAIN.innerHTML=renderProfileBar()+`${pending.length?`<div class="card homeOverview"><span class="sectionTitle">Unerledigte Hausaufgaben</span><h3 style="margin:.35rem 0 .7rem">Noch zu erledigen</h3>
    ${pending.map(i=>`<button class="homeLink ${i.dueDate&&i.dueDate<today?"overdue":""}" data-home-id="${esc(i.id)}"><span><strong>${esc(subjectMeta(i.subject).name)} · ${esc(i.title)}</strong><span class="small" style="display:block">${esc(i.topic)}${homeworkDateText(i)?` · ${esc(homeworkDateText(i))}`:""}</span></span><span>Öffnen →</span></button>`).join("")}</div>`:""}
    <div class="subjectHead"><div><span class="sectionTitle">Fächer</span><h2 style="margin:.3rem 0">Was möchtest du machen?</h2></div>
    <button id="liveJoinBtn" class="ghost">⚡ Live-Quiz</button></div>
    <div class="grid" id="subjectGrid"></div>`;
  const grid=$("#subjectGrid");
  grid.innerHTML=SUBJECTS.map(s=>{
    const topicCount=new Set(items.filter(i=>i.subject===s.id).map(i=>i.topic)).size;
    const active=topicCount>0;
    return `<button class="card subjectCard" data-subject="${s.id}" ${active?"":"disabled"} style="text-align:left;opacity:${active?1:.55}">
      <div class="subjectIcon">${s.icon}</div><h3>${esc(s.name)}</h3><p>${active?`${topicCount} Thema${topicCount===1?"":"en"}`:"Noch keine Inhalte"}</p>
    </button>`
  }).join("");
  $$("[data-subject]").forEach(b=>b.onclick=()=>renderSubject(b.dataset.subject));
  $$("[data-home-id]").forEach(b=>b.onclick=()=>openItem(b.dataset.homeId));
  $("#editProfileBtn").onclick=()=>renderProfileSetup(false);
  $("#liveJoinBtn").onclick=renderLiveJoin;
}
function renderSubject(subjectId){
  state.currentSubject=subjectId;const s=subjectMeta(subjectId);
  const topics=[...new Set(state.items.filter(i=>i.subject===subjectId).map(i=>i.topic))];
  if(subjectId==="gsel2")topics.sort((a,b)=>Number(b==="Piraten – Vorbereitung auf die Arbeit")-Number(a==="Piraten – Vorbereitung auf die Arbeit"));
  if(subjectId==="natur")topics.sort((a,b)=>Number(a==="Üben für die Arbeit")-Number(b==="Üben für die Arbeit"));
  MAIN.innerHTML=renderProfileBar()+`
    <button id="backSubjects" class="ghost back">← Fächer</button>
    <div class="subjectHead"><div><span class="sectionTitle">${s.icon} ${esc(s.name)}</span><h2 style="margin:.3rem 0">Themen</h2></div></div>
    <div class="grid">${topics.map(t=>{
      const arr=state.items.filter(i=>i.subject===subjectId&&i.topic===t&&i.kind!=="quiz");
      const done=arr.filter(i=>progressFor(i.id).status==="completed").length;
      return `<button class="card topicCard" data-topic="${esc(t)}" style="text-align:left">
        <h3>${esc(t)}</h3><p>${done} von ${arr.length} Lernaufgaben erledigt</p>
        <span class="badge ${arr.length&&done===arr.length?"good":""}">${arr.length?Math.round(done/arr.length*100):0}%</span>
      </button>`}).join("")}</div>`;
  $("#backSubjects").onclick=renderStudentDashboard;
  $("#editProfileBtn").onclick=()=>renderProfileSetup(false);
  $$("[data-topic]").forEach(b=>b.onclick=()=>renderTopic(subjectId,b.dataset.topic))
}
function focusedStudyGroups(subjectId,topic,items){
  let defs=[];
  if(subjectId==="natur"&&topic==="Bio – Ökosysteme")defs=[
    ["Ökosystem, Waldschichten und Frühblüher",["n-eco-practice-","n-eco-quiz-"]],
    ["Borkenkäfer",["n-eco-borkenkaefer-"]],
    ["Waldfunktionen",["n-eco-waldfunktionen-"]],
    ["Stadtparks",["n-eco-stadtparks-"]],
    ["Straßenbäume",["n-eco-strassenbaeume-"]],
    ["Recycling im Wald",["n-eco-waldrecycling-"]],
    ["Sauerstoff- und Kohlenstoffkreislauf",["n-eco-sauerstoff-kohlenstoff-"]],
    ["Fotosynthese – Arbeitsblätter und Tafelbild",["n-eco-fotosynthese-"]]
  ];
  if(subjectId==="gsel1"&&topic==="Weltweite Wanderungsbewegungen")defs=[
    ["Grundbegriffe und Weltkarte (S. 26–27)",["g1-migration-karte-","g1-migration-practice-","g1-migration-quiz-"]],
    ["Ursachen und Auswirkungen (S. 28–29)",["g1-migration-s29-"]],
    ["Push- und Pull-Faktoren (KV 42)",["g1-migration-pushpull-"]]
  ];
  return defs.map(([label,prefixes])=>({label,items:items.filter(i=>prefixes.some(p=>i.id.startsWith(p)))})).filter(g=>g.items.length);
}
function renderTopic(subjectId,topic){
  state.currentSubject=subjectId;state.currentTopic=topic;
  const s=subjectMeta(subjectId), all=state.items.filter(i=>i.subject===subjectId&&i.topic===topic);
  const lessons=all.filter(i=>i.kind==="lesson"),practice=all.filter(i=>i.kind==="practice"),home=all.filter(i=>i.kind==="homework"),quiz=all.filter(i=>i.kind==="quiz");
  if(subjectId==="gsel2"&&topic==="Piraten")lessons.sort((a,b)=>Number(b.id==="g2-sandokan-lesson")-Number(a.id==="g2-sandokan-lesson"));
  // Page 14–15 book questions belong together, shown before other assignments.
  home.sort((a,b)=>Number(!a.id?.startsWith("g2-sandokan-q"))-Number(!b.id?.startsWith("g2-sandokan-q")));
  const vocab=practice.filter(isVocabItem),otherPractice=practice.filter(i=>!isVocabItem(i));
  const vocabDue=vocab.length?vocabDueEntries(vocab,"de-en").length:0;
  const practiceDone=practice.filter(i=>progressFor(i.id).status==="completed").length;
  const practiceGroups=focusedStudyGroups(subjectId,topic,otherPractice),quizGroups=focusedStudyGroups(subjectId,topic,quiz);
  MAIN.innerHTML=renderProfileBar()+`
    <button id="backTopics" class="ghost back">← ${esc(s.name)}</button>
    <div class="card" style="margin-bottom:14px"><span class="sectionTitle">${s.icon} ${esc(s.name)}</span><h2 style="margin:.3rem 0">${esc(topic)}</h2></div>
    <div class="topicSections">
      <section class="card topicSection"><h3>📖 Lernen</h3><p class="hint">Erst lesen und verstehen. Beim Tippen auf „Gelesen“ wird gespeichert und die Seite schließt automatisch.</p>
        <div class="lessonList">${lessons.map(itemRow).join("")||'<div class="small">Noch nichts hinterlegt.</div>'}</div>
      </section>
      <section class="card topicSection"><h3>🧠 Üben</h3>
        ${vocab.length?`<div class="lessonSection"><h4 style="margin-top:0">🃏 Flashkarten</h4><p class="hint">Vorderseite ansehen, überlegen und die Karte zum Prüfen umdrehen.</p>
          <label class="writeLabel">Richtung<select id="vocabCardDirection"><option value="de-en" selected>Deutsch → Englisch</option><option value="en-de">Englisch → Deutsch</option></select></label>
          <button id="startVocabCards" class="primary big">Flashkarten starten · ${vocab.length} Wörter</button></div>
          <div class="lessonSection"><h4 style="margin-top:0">⌨️ Schreiben</h4><p class="hint">Das deutsche Wort wird gezeigt, die englische Übersetzung muss selbst geschrieben werden. Richtige Wörter kommen mit größerem Abstand wieder.</p>
          <button id="startVocabWriting" class="primary big">Schreibtraining starten · ${vocabDue?vocabDue+" fällig":"heute alles wiederholen"}</button></div>`:""}
        ${practiceGroups.length?`<p class="hint">Wähle ein kleines Thema zum gezielten Üben.</p>${practiceGroups.map((g,n)=>`<button class="ghost big focusPractice" data-group="${n}" style="margin-bottom:6px;text-align:left">${esc(g.label)} · ${g.items.filter(i=>progressFor(i.id).status==="completed").length}/${g.items.length} erledigt</button>`).join("")}`:""}
        ${otherPractice.length?`<p class="hint">Weitere Aufgaben kommen bei Fehlern am Ende noch einmal.</p><button id="startPractice" class="${vocab.length?"ghost":"primary"} big">${vocab.length?"Weitere Englisch-Übungen":"Übungsrunde starten"} · ${practiceDone}/${practice.length} erledigt</button>`:(!vocab.length?'<div class="small">Noch keine Übungen.</div>':"")}
      </section>
      <section class="card topicSection"><h3>✏️ Hausaufgaben</h3><p class="hint">Die echte Aufgabe zuerst. Hilfen führen Schritt für Schritt weiter.</p>
        ${subjectId==="gsel2"&&topic==="Piraten"&&home.some(i=>i.id.startsWith("g2-sandokan-q"))?'<h4 class="sandokanHomeworkTitle">Sandokan · Buchseiten 14–15 · Aufgaben 1–5</h4>':""}
        <div class="homeworkList">${home.map(itemRow).join("")||'<div class="small">Noch keine Hausaufgaben.</div>'}</div>
      </section>
      <section class="card topicSection"><h3>🏆 Quiz</h3><p class="hint">Themengebundenes Zeitquiz. Richtige und schnelle Antworten bringen mehr Quizpunkte.</p>
        ${quizGroups.length?quizGroups.map((g,n)=>`<button class="ghost big focusQuiz" data-group="${n}" style="margin-bottom:6px;text-align:left">${esc(g.label)} · ${g.items.length} Fragen</button>`).join(""):""}
        ${quiz.length?`<button id="startSoloQuiz" class="primary big">Solo-Quiz starten · ${quiz.length} Fragen</button>`:'<div class="small">Noch kein Quiz.</div>'}
      </section>
    </div>`;
  $("#backTopics").onclick=()=>renderSubject(subjectId);
  $("#editProfileBtn").onclick=()=>renderProfileSetup(false);
  $$(".openItem").forEach(b=>b.onclick=()=>openItem(b.dataset.id));
  if($("#startVocabCards"))$("#startVocabCards").onclick=()=>startVocabFlashcards(vocab,$("#vocabCardDirection").value);
  if($("#startVocabWriting"))$("#startVocabWriting").onclick=()=>startVocabWriting(vocab);
  if($("#startPractice"))$("#startPractice").onclick=()=>startPractice(otherPractice);
  if($("#startSoloQuiz"))$("#startSoloQuiz").onclick=()=>startSoloQuiz(quiz);
  $$(".focusPractice").forEach(b=>b.onclick=()=>startPractice(practiceGroups[+b.dataset.group].items));
  $$(".focusQuiz").forEach(b=>b.onclick=()=>startSoloQuiz(quizGroups[+b.dataset.group].items));
}
function itemRow(i){
  const p=progressFor(i.id);
  return `<div class="itemRow"><div><h4>${esc(i.title)}</h4><p>${esc(i.summary||"")}</p>
    ${i.kind==="homework"&&homeworkDateText(i)?`<div class="small">📅 ${esc(homeworkDateText(i))}</div>`:""}
    ${p.status==="completed"?'<span class="badge good">✓ erledigt</span>':p.status==="working"?'<span class="badge warn">in Arbeit</span>':""}
    </div><button class="primary openItem" data-id="${i.id}">${p.status==="completed"?"Nochmal":"Öffnen"}</button></div>`
}
function openItem(id){
  const i=state.items.find(x=>x.id===id);if(!i)return;state.currentSubject=i.subject;state.currentTopic=i.topic;markWorking(i);
  if(i.kind==="lesson")renderLesson(i);
  else if(i.kind==="homework")renderHomework(i)
}

function lessonExtra(i){
  if(i.diagram==="forest-early-bloom"){
    const months=["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
    const light=[51,51,49,33,11,6,6,7,9,14,34,47];
    const temp=[1.9,1.8,3.6,5.2,8.7,13.2,16.2,17.8,17.4,14.2,10.3,5.6];
    const X=n=>56+47*n, YL=v=>270-2.1*v, YT=v=>270-8.4*v;
    const points=(values,y)=>values.map((v,n)=>X(n)+","+y(v)).join(" ");
    const grid=[0,20,40,60,80,100].map(v=>'<line x1="51" y1="'+YL(v)+'" x2="585" y2="'+YL(v)+'" stroke="#e4e9ed"/><text x="42" y="'+(YL(v)+4)+'" text-anchor="end" font-size="12" fill="#3c5874">'+v+'</text><text x="591" y="'+(YL(v)+4)+'" font-size="12" fill="#9a4e18">'+v/4+'</text>').join("");
    const labels=months.map((m,n)=>'<text x="'+X(n)+'" y="291" text-anchor="middle" font-size="12">'+m+'</text>').join("");
    const rows=months.map((m,n)=>'<tr><th>'+m+'</th><td>'+light[n]+' %</td><td>'+temp[n].toFixed(1).replace(".",",")+' °C</td></tr>').join("");
    return '<div class="lessonSection" style="overflow-x:auto"><h3>Die zwei Kurven aus Arbeitsblatt 12</h3><p class="small">Blau: relative Lichtstärke unter den Kronen (linke Achse). Orange: durchschnittliche Tagestemperatur (rechte Achse). Die beiden Kurven haben unterschiedliche Einheiten.</p>'+
      '<svg viewBox="0 0 660 320" style="min-width:480px;max-width:100%;height:auto" role="img" aria-label="Monatskurven: Das Licht nimmt von März bis Mai stark ab, die Temperatur steigt im Frühjahr">'+
      '<rect x="0" y="0" width="660" height="320" fill="#ffffff" rx="12"/><text x="48" y="23" font-size="13" fill="#3c5874">Licht (%)</text><text x="582" y="23" font-size="13" fill="#9a4e18">Temperatur (°C)</text>'+
      grid+'<line x1="51" y1="55" x2="51" y2="270" stroke="#7b8897"/><line x1="585" y1="55" x2="585" y2="270" stroke="#7b8897"/><line x1="51" y1="270" x2="585" y2="270" stroke="#7b8897"/>'+
      '<polyline fill="none" stroke="#33699c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" points="'+points(light,YL)+'"/>'+
      '<polyline fill="none" stroke="#d0782a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" points="'+points(temp,YT)+'"/>'+
      light.map((v,n)=>'<circle cx="'+X(n)+'" cy="'+YL(v)+'" r="3" fill="#33699c"/>').join("")+
      temp.map((v,n)=>'<circle cx="'+X(n)+'" cy="'+YT(v)+'" r="3" fill="#d0782a"/>').join("")+labels+
      '<text x="50" y="313" font-size="12" fill="#33699c">● Licht</text><text x="140" y="313" font-size="12" fill="#d0782a">● Temperatur</text></svg>'+
      '<p class="small">Die Kurven helfen beim Verstehen. Auf dem Schulblatt sollen die Werte selbst in die große Zeichnung eingetragen werden.</p>'+
      '<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:.9rem"><thead><tr><th style="text-align:left">Monat</th><th>Licht</th><th>Temperatur</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>';
  }
  if(i.diagram==="pirate-exam-table")return `
    <div class="lessonSection examSection">
      <h3>Die ausgefüllte Vergleichstabelle</h3>
      <p class="small">Sechs Spalten wie an der Tafel. Auf dem Handy kannst du die Tabelle seitlich verschieben.</p>
      <div class="examScroll"><table class="examCompare"><thead><tr><th>Piraten / Gruppe</th><th>Zeit</th><th>Besonderheiten / Vorgehen</th><th>Ort / Lage</th><th>Gegner</th><th>Fachbegriffe</th></tr></thead><tbody>
        ${GSEL2_EXAM_ROWS.map(r=>`<tr><th scope="row">${esc(r.name)}</th><td>${esc(r.time)}</td><td>${esc(r.special)}</td><td>${esc(r.place)}</td><td>${esc(r.enemy)}</td><td>${r.terms.map(t=>esc(t)).join(" · ")}</td></tr>`).join("")}
      </tbody></table></div>
      <h3>Jetzt selbst abfragen</h3>
      <p class="small">Lies zuerst nur den Namen. Sage Zeit, Ort, Besonderheiten, Gegner und passende Fachbegriffe. Dann tippe zum Kontrollieren auf die Zeile.</p>
      <div class="examRecall">${GSEL2_EXAM_ROWS.map(r=>`<details><summary>${esc(r.name)}</summary><div><strong>Zeit:</strong> ${esc(r.time)}</div><div><strong>Besonderheiten:</strong> ${esc(r.special)}</div><div><strong>Ort:</strong> ${esc(r.place)}</div><div><strong>Gegner:</strong> ${esc(r.enemy)}</div><div><strong>Fachbegriffe:</strong> ${r.terms.map(esc).join(', ')}</div></details>`).join("")}</div>
      <p class="small">Zum eigenen Ausfüllen: <a href="gsel2_piraten_arbeitsblatt.html" target="_blank" rel="noopener">Leere Tabelle mit einblendbaren Lösungen öffnen</a>.</p>
    </div>`;
  if(i.diagram==="pirate-exam-glossary")return `<div class="lessonSection examSection"><h3>Fachbegriffe passend zu den Piraten</h3><p class="small">Nur die Wörter, die zur Tabelle gehören. Versuche die Erklärung vor dem Aufklappen selbst zu sagen.</p><div class="glossaryList">${GSEL2_EXAM_TERMS.map(gr=>`<div class="glossaryGroup"><h4>${esc(gr.group)}</h4>${gr.terms.map(([term,meaning])=>`<details><summary>${esc(term)}</summary><p>${esc(meaning)}</p></details>`).join("")}</div>`).join("")}</div></div>`;

  if(i.diagram==="shadow-symbols")return `<div class="lessonSection softDiagram"><h3>So liegen die vier Größen</h3><svg viewBox="0 0 760 300" class="learnSvg" aria-label="Schattenwurf mit G g B b"><line x1="40" y1="150" x2="720" y2="150" stroke="#a9b8ca" stroke-dasharray="8 8"/><circle cx="90" cy="150" r="13" fill="#f2b84b"/><text x="55" y="125">Lichtquelle</text><line x1="330" y1="105" x2="330" y2="195" stroke="#536b88" stroke-width="10"/><line x1="690" y1="60" x2="690" y2="240" stroke="#536b88" stroke-width="10"/><line x1="90" y1="150" x2="690" y2="60" stroke="#e7a84a" stroke-width="3"/><line x1="90" y1="150" x2="690" y2="240" stroke="#e7a84a" stroke-width="3"/><text x="345" y="105" font-size="30" font-weight="800">G</text><text x="705" y="70" font-size="30" font-weight="800">B</text><path d="M90 225 H330" stroke="#7d6bc5" stroke-width="5"/><text x="195" y="260" font-size="28" font-weight="800">g</text><path d="M90 280 H690" stroke="#7d6bc5" stroke-width="5"/><text x="380" y="295" font-size="28" font-weight="800">b</text></svg><div class="memoryGrid"><b>G = Gegenstandsgröße</b><b>g = Gegenstandsweite</b><b>B = Bildgröße</b><b>b = Bildweite</b></div></div>`;
  if(i.diagram==="shadow-construction")return `<div class="lessonSection softDiagram"><h3>Die zwei Randstrahlen</h3><svg viewBox="0 0 760 260" class="learnSvg"><line x1="50" y1="135" x2="710" y2="135" stroke="#b5c1cf" stroke-dasharray="8 8"/><circle cx="90" cy="135" r="12" fill="#f2b84b"/><line x1="330" y1="95" x2="330" y2="175" stroke="#526b87" stroke-width="9"/><line x1="690" y1="45" x2="690" y2="225" stroke="#526b87" stroke-width="9"/><line x1="90" y1="135" x2="690" y2="45" stroke="#d87c69" stroke-width="4"/><line x1="90" y1="135" x2="690" y2="225" stroke="#d87c69" stroke-width="4"/><text x="160" y="70" font-size="22">Randstrahl</text><text x="350" y="90" font-size="22">Gegenstand</text><text x="610" y="30" font-size="22">Schirm</text></svg></div>`;
  if(i.diagram==="reflection")return `<div class="lessonSection softDiagram"><h3>Spiegelung: immer zuerst das Lot</h3><svg viewBox="0 0 760 330" class="learnSvg"><line x1="100" y1="250" x2="660" y2="250" stroke="#526b87" stroke-width="10"/><circle cx="380" cy="250" r="8" fill="#263a54"/><line x1="380" y1="250" x2="380" y2="45" stroke="#91a3b7" stroke-width="3" stroke-dasharray="8 7"/><line x1="150" y1="70" x2="380" y2="250" stroke="#d87c69" stroke-width="5"/><line x1="380" y1="250" x2="610" y2="70" stroke="#6b8fd4" stroke-width="5"/><path d="M380 170 A80 80 0 0 0 317 201" fill="none" stroke="#7d6bc5" stroke-width="4"/><path d="M380 170 A80 80 0 0 1 443 201" fill="none" stroke="#7d6bc5" stroke-width="4"/><text x="390" y="65" font-size="24" font-weight="800">Lot (90° zum Spiegel)</text><text x="270" y="175" font-size="24">α</text><text x="470" y="175" font-size="24">β</text><text x="275" y="300" font-size="24">Spiegel</text></svg><div class="merksatz">α = β · Die Winkel werden zum Lot gemessen.</div></div>`;
  if(i.diagram==="somalia-piracy")return `
    <div class="lessonSection softDiagram">
      <h3>So hängt das Thema zusammen</h3>
      <svg viewBox="0 0 760 455" class="learnSvg" role="img" aria-label="Vereinfachtes Schaubild zu Somalia, Schifffahrt und Piraterie">
        <defs><marker id="soArrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#74869a"/></marker></defs>
        <rect x="245" y="20" width="270" height="64" rx="16" fill="#e7efe2" stroke="#6f8667" stroke-width="3"/>
        <text x="380" y="48" text-anchor="middle" font-size="25" font-weight="800" fill="#314638">Somalia · Ostafrika</text>
        <text x="380" y="72" text-anchor="middle" font-size="16" fill="#52657c">Golf von Aden + Indischer Ozean</text>
        <path d="M380 84 V118" stroke="#74869a" stroke-width="4" marker-end="url(#soArrow)"/>
        <rect x="200" y="128" width="360" height="64" rx="16" fill="#edf3fa" stroke="#6a84a1" stroke-width="3"/>
        <text x="380" y="156" text-anchor="middle" font-size="23" font-weight="800" fill="#31445f">Wichtige Schifffahrtsroute</text>
        <text x="380" y="181" text-anchor="middle" font-size="16" fill="#52657c">viele Handelsschiffe zwischen Europa und Asien</text>
        <path d="M380 192 V224" stroke="#74869a" stroke-width="4" marker-end="url(#soArrow)"/>
        <g>
          <rect x="40" y="234" width="205" height="74" rx="15" fill="#f5eadf" stroke="#a37b55" stroke-width="3"/>
          <rect x="278" y="234" width="205" height="74" rx="15" fill="#f5eadf" stroke="#a37b55" stroke-width="3"/>
          <rect x="516" y="234" width="205" height="74" rx="15" fill="#f5eadf" stroke="#a37b55" stroke-width="3"/>
          <text x="142" y="264" text-anchor="middle" font-size="20" font-weight="800">Bürgerkrieg</text><text x="142" y="289" text-anchor="middle" font-size="16">schwacher Staat</text>
          <text x="380" y="264" text-anchor="middle" font-size="20" font-weight="800">Armut</text><text x="380" y="289" text-anchor="middle" font-size="16">wenige Jobs</text>
          <text x="618" y="264" text-anchor="middle" font-size="20" font-weight="800">Wenig Kontrolle</text><text x="618" y="289" text-anchor="middle" font-size="16">an der langen Küste</text>
        </g>
        <path d="M142 308 C180 345 255 342 320 360" stroke="#74869a" stroke-width="3" fill="none" marker-end="url(#soArrow)"/>
        <path d="M380 308 V350" stroke="#74869a" stroke-width="3" fill="none" marker-end="url(#soArrow)"/>
        <path d="M618 308 C580 345 505 342 440 360" stroke="#74869a" stroke-width="3" fill="none" marker-end="url(#soArrow)"/>
        <rect x="245" y="365" width="270" height="64" rx="16" fill="#f6e4e4" stroke="#a56e6e" stroke-width="3"/>
        <text x="380" y="394" text-anchor="middle" font-size="23" font-weight="800" fill="#5d3e3e">Kriminelle Piratengruppen</text>
        <text x="380" y="418" text-anchor="middle" font-size="16" fill="#6b5050">Schiffe entführen → Lösegeld fordern</text>
      </svg>
      <div class="merksatz">Mehrere Probleme kamen zusammen. Es gab nicht nur eine einzige Ursache.</div>
    </div>`;
  if(i.diagram==="grundherrschaft")return `
    <div class="lessonSection softDiagram">
      <h3>Grundherrschaft als einfaches Schaubild</h3>
      <svg viewBox="0 0 760 470" class="learnSvg" role="img" aria-label="Schaubild einer Grundherrschaft mit Grundherr, Fronhof, Meier und Bauernhöfen">
        <rect x="250" y="38" width="260" height="82" rx="18" fill="#dfe6ef" stroke="#526b87" stroke-width="3"/>
        <text x="380" y="72" text-anchor="middle" font-size="25" font-weight="800" fill="#263a54">Grundherr</text>
        <text x="380" y="101" text-anchor="middle" font-size="18" fill="#52657c">besitzt Land · bietet Schutz</text>
        <path d="M380 120 V166" stroke="#7d8da1" stroke-width="4" marker-end="url(#ghArrow)"/>
        <defs><marker id="ghArrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#7d8da1"/></marker></defs>
        <rect x="235" y="176" width="290" height="105" rx="18" fill="#f4ead2" stroke="#8e7950" stroke-width="3"/>
        <text x="380" y="211" text-anchor="middle" font-size="25" font-weight="800" fill="#54462e">Herrenhof / Fronhof</text>
        <text x="380" y="242" text-anchor="middle" font-size="20" fill="#6d5c3c">Meier verwaltet den Hof</text>
        <text x="380" y="268" text-anchor="middle" font-size="17" fill="#6d5c3c">kontrolliert Arbeit und Abgaben</text>
        <path d="M270 282 C235 318 180 322 145 343" stroke="#7d8da1" stroke-width="3" fill="none" marker-end="url(#ghArrow)"/>
        <path d="M380 282 V342" stroke="#7d8da1" stroke-width="3" fill="none" marker-end="url(#ghArrow)"/>
        <path d="M490 282 C525 318 580 322 615 343" stroke="#7d8da1" stroke-width="3" fill="none" marker-end="url(#ghArrow)"/>
        <g fill="#e8efe2" stroke="#6f8667" stroke-width="3">
          <rect x="55" y="350" width="180" height="82" rx="15"/><rect x="290" y="350" width="180" height="82" rx="15"/><rect x="525" y="350" width="180" height="82" rx="15"/>
        </g>
        <g text-anchor="middle" fill="#314638">
          <text x="145" y="382" font-size="22" font-weight="800">Bauernhof</text><text x="145" y="410" font-size="16">arbeitet · Abgaben</text>
          <text x="380" y="382" font-size="22" font-weight="800">Bauernhof</text><text x="380" y="410" font-size="16">arbeitet · Frondienst</text>
          <text x="615" y="382" font-size="22" font-weight="800">Bauernhof</text><text x="615" y="410" font-size="16">arbeitet · Abgaben</text>
        </g>
      </svg>
      <div class="merksatz">Grundherr besitzt Land → Meier verwaltet → Bauern arbeiten und leisten Abgaben.</div>
    </div>`;
  if(i.diagram==="estate-pyramid")return `
    <div class="lessonSection softDiagram">
      <h3>Die mittelalterliche Ständegesellschaft</h3>
      <div class="merksatz" style="margin-top:0">☀️ Die Ordnung wurde als <strong>gottgewollt</strong> dargestellt. Der Stand wurde meistens durch die Geburt bestimmt.</div>
      <svg viewBox="0 0 680 650" class="learnSvg" role="img" aria-label="Pyramide der mittelalterlichen Ständegesellschaft mit Geistlichen, Adel, Bauern und Stadtbewohnern">
        <g aria-label="König">
          <path d="M300 62 L320 34 L340 62 L365 34 L360 82 L280 82 L275 34 Z" fill="#d7ae45" stroke="#6b5a35" stroke-width="4" stroke-linejoin="round"/>
          <text x="390" y="70" font-size="28" font-weight="800" fill="#31445f">König</text>
        </g>
        <polygon points="320,100 250,230 390,230" fill="#b87370" stroke="#405269" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="250,230 390,230 455,350 185,350" fill="#71829b" stroke="#405269" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="185,350 395,350 505,610 45,610" fill="#738b69" stroke="#405269" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="395,350 455,350 595,610 505,610" fill="#a7ba76" stroke="#405269" stroke-width="4" stroke-linejoin="round"/>

        <g fill="#fff" text-anchor="middle">
          <text x="320" y="174" font-size="27" font-weight="900">Geistliche</text>
          <text x="320" y="204" font-size="20">1. Stand · betet</text>
          <text x="320" y="284" font-size="31" font-weight="900">Adlige</text>
          <text x="320" y="320" font-size="21">2. Stand · schützt</text>
          <text x="275" y="430" font-size="34" font-weight="900">„Volk“</text>
          <text x="275" y="472" font-size="29" font-weight="800">Bauern · ca. 90 %</text>
          <text x="275" y="510" font-size="22">3. Stand · arbeitet</text>
          <text x="275" y="548" font-size="20">oft unfrei und abhängig</text>
          <text x="275" y="580" font-size="20">Knechte und Mägde</text>
        </g>
        <g fill="#263a42" text-anchor="middle">
          <text x="492" y="445" font-size="23" font-weight="900" transform="rotate(68 492 445)">Stadtbewohner</text>
          <text x="520" y="532" font-size="22" font-weight="900" transform="rotate(68 520 532)">ca. 9 %</text>
        </g>
        <path d="M474 150 C560 150 560 330 474 330" fill="none" stroke="#7f8c9d" stroke-width="4"/>
        <text x="570" y="225" font-size="28" font-weight="900" fill="#31445f" text-anchor="middle">ca. 1 %</text>
        <text x="570" y="258" font-size="18" fill="#52657c" text-anchor="middle">Geistliche</text>
        <text x="570" y="282" font-size="18" fill="#52657c" text-anchor="middle">und Adel</text>
      </svg>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:9px">
        <div class="softPanel"><strong>🙏 Geistliche · beten</strong><div class="small">Bischöfe, Äbte, Pfarrer, Mönche und Nonnen</div></div>
        <div class="softPanel"><strong>🛡️ Adlige · schützen</strong><div class="small">Herzöge, Grafen und Ritter</div></div>
        <div class="softPanel"><strong>🌾 Bauern · arbeiten</strong><div class="small">Mit etwa 90 % die größte Gruppe; häufig unfrei oder feudalabhängig</div></div>
        <div class="softPanel"><strong>🏘️ Stadtbevölkerung · ca. 9 %</strong><div class="small">Kaufleute, Patrizier, Handwerksmeister, Händler, Gesellen, Lohnarbeiter, Randgruppen und Bettler</div></div>
      </div>
      <div class="small" style="margin-top:12px"><strong>Wichtig:</strong> Die Pyramide zeigt eine streng hierarchische Gesellschaft. Die Kleidung war ebenfalls durch feste Regeln bestimmt.</div>
    </div>`;
  if(i.diagram!=="three-estates")return "";
  return `
    <div class="lessonSection" style="background:#f4f7fb">
      <h3>M2 als einfaches Schaubild</h3>
      <div style="text-align:center;margin:8px 0 14px">
        <div style="display:inline-block;background:#fff;border:2px solid #8091a5;border-radius:14px;padding:10px 18px;font-weight:800">✝️ Christus<br><span class="small">steht über der Ordnung</span></div>
        <div style="font-size:1.6rem;line-height:1">↓</div>
        <div class="grid" style="grid-template-columns:repeat(3,1fr);gap:8px">
          <div style="background:#fff;border:1px solid #d8e0e8;border-radius:14px;padding:12px"><div style="font-size:1.5rem">🙏</div><strong>Geistliche</strong><div class="small">„beten“</div></div>
          <div style="background:#fff;border:1px solid #d8e0e8;border-radius:14px;padding:12px"><div style="font-size:1.5rem">🛡️</div><strong>Adel</strong><div class="small">„beschützen“</div></div>
          <div style="background:#fff;border:1px solid #d8e0e8;border-radius:14px;padding:12px"><div style="font-size:1.5rem">🌾</div><strong>Arbeitende</strong><div class="small">„arbeiten“</div></div>
        </div>
      </div>
      <div class="small"><strong>Wichtig:</strong> Dieses Schaubild erklärt die Aussage des Buchbildes vereinfacht. Es ist keine Kopie des historischen Bildes.</div>
    </div>`;
}

function renderLesson(i){
  const p=progressFor(i.id);
  $("#workInside").innerHTML=`
    <span class="badge">${esc(subjectMeta(i.subject).name)} · Lernen</span><h2>${esc(i.title)}</h2>
    ${lessonExtra(i)}
    ${originalPagesHtml(i)}
    ${(i.sections||[]).map(s=>`<div class="lessonSection"><h3>${esc(s.heading)}</h3><div style="white-space:pre-line">${esc(s.text)}</div>${s.table?`<div style="overflow-x:auto;margin-top:12px"><table style="width:100%;border-collapse:collapse;table-layout:fixed;font-size:inherit"><thead><tr>${s.table.headers.map(h=>`<th scope="col" style="border:1px solid currentColor;padding:8px;text-align:left;overflow-wrap:anywhere">${esc(h)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map(row=>`<tr>${row.map(cell=>`<td style="border:1px solid currentColor;padding:8px;vertical-align:top;overflow-wrap:anywhere">${esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:""}</div>`).join("")}
    ${i.memory?`<div class="merksatz">💡 ${esc(i.memory)}</div>`:""}
    ${i.videoUrl?`<div class="videoCard"><h3 style="margin-top:0">▶ Lernvideo</h3><p class="small">${esc(i.videoLabel||"Video öffnen")}</p><a class="primary big" style="display:block;text-align:center;text-decoration:none" href="${esc(i.videoUrl)}" target="_blank" rel="noopener">Video öffnen</a></div>`:""}
    ${i.resourceUrl?`<div class="videoCard"><h3 style="margin-top:0">📄 Arbeitsblatt</h3><p class="small">${esc(i.resourceLabel||"PDF öffnen")}</p><a class="primary big" style="display:block;text-align:center;text-decoration:none" href="${esc(i.resourceUrl)}" target="_blank" rel="noopener">PDF öffnen</a></div>`:""}
    <button id="readDone" class="primary big">${p.status==="completed"?"✓ Gelesen":"Gelesen"}</button>`;
  addDialogClose("#workDialog",()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)});
  $("#workDialog").showModal();
  $("#readDone").onclick=async()=>{
    const b=$("#readDone");b.textContent="✓ Gelesen – gespeichert";b.disabled=true;
    await completeItem(i);setTimeout(()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)},450)
  }
}

/* Practice session */
function startPractice(items){
  const prepared=preparePracticeItems(items);
  state.practice={queue:prepared.length?prepared:[...items.filter(i=>!isVocabItem(i))],retry:[],index:0,round:1,current:null,locked:false};
  if(!state.practice.queue.length){state.practice=null;toast("Noch keine weiteren Übungen vorhanden.");return}
  nextPractice()
}
function startVocabWriting(items){
  let queue=vocabDueEntries(items,"de-en").slice(0,12);
  if(!queue.length)queue=shuffledItems(items.filter(isVocabItem)).slice(0,12).map(i=>({...i,_vocabDirection:"de-en",_practiceKey:i.id+"::de-en"}));
  state.practice={queue,retry:[],index:0,round:1,current:null,locked:false};
  if(!queue.length){state.practice=null;toast("Noch keine Vokabeln vorhanden.");return}
  nextPractice()
}
function startVocabFlashcards(items,direction="de-en"){
  const queue=shuffledItems(items.filter(isVocabItem)).map(i=>({...i,_vocabMode:"flashcard",_vocabDirection:direction,_practiceKey:i.id+"::card::"+direction}));
  state.practice={queue,retry:[],index:0,round:1,current:null,locked:false};
  if(!queue.length){state.practice=null;toast("Noch keine Vokabeln vorhanden.");return}
  nextPractice()
}
function nextPractice(){
  const s=state.practice;if(!s)return;
  if(s.index>=s.queue.length){
    if(s.retry.length){s.queue=[...s.retry];s.retry=[];s.index=0;s.round++}
    else{
      closeDialog("#workDialog");state.practice=null;toast("✓ Übungsrunde geschafft!");
      renderTopic(state.currentSubject,state.currentTopic);return
    }
  }
  const i=s.queue[s.index++];s.current=i;s.locked=false;markWorking(i);renderPracticeItem(i)
}
function practiceHead(){
  const s=state.practice;
  return `<div class="sessionHead"><span>${s.round===1?`Aufgabe ${s.index} von ${s.queue.length}`:`Wiederholung · ${s.index} von ${s.queue.length}`}</span><span>${s.round===1?"Üben":"Nochmal dran"}</span></div>`
}
function retryPractice(i,msg,delay=850){
  const s=state.practice;if(!s||s.locked)return;s.locked=true;
  const key=i._practiceKey||i.id;
  if(!s.retry.some(x=>(x._practiceKey||x.id)===key))s.retry.push(i);
  const f=$("#practiceFeedback");if(f)f.innerHTML=`<div class="feedback no">${esc(msg)}</div>`;
  setTimeout(nextPractice,delay)
}
async function correctPractice(i,msg="✓ Richtig!"){
  const s=state.practice;if(!s||s.locked)return;s.locked=true;
  await completeItem(i);
  const f=$("#practiceFeedback");if(f)f.innerHTML=`<div class="feedback ok">${esc(msg)}</div>`;
  setTimeout(nextPractice,520)
}
function renderPracticeItem(i){
  if(i._vocabMode==="flashcard")renderVocabFlashcard(i);
  else if(i.id?.startsWith("m-zeit-mal-practice-"))renderTimeMathPractice(i);
  else if(i.type==="mcq")renderPracticeMCQ(i);
  else if(i.type==="roleplay")renderRoleplay(i);
  else if(isVocabItem(i))renderVocabWriting(i);
  else if(i.type==="flashcard")renderFlashcard(i);
  else if(i.type==="cloze")renderPracticeCloze(i);
  else if(i.type==="builder")renderPracticeBuilder(i);
  else if(i.type==="anglemeasure")renderAngleMeasure(i);
  addDialogClose("#workDialog",abortWorkDialog);
  $("#workDialog").showModal()
}

function renderRoleplay(i){
  let roleChoice=null,sceneIndex=0,answered=false;
  const renderRoleChoice=()=>{
    $("#workInside").innerHTML=practiceHead()+`<span class="badge">${esc(subjectMeta(i.subject).name)} · Rollenspiel</span>
      <h2>${esc(i.title)}</h2><p>${esc(i.question)}</p>
      <div class="grid">${(i.roles||[]).map(r=>`<button class="card rolePick" data-role="${esc(r.id)}" style="text-align:left"><div style="font-size:2rem">${esc(r.icon)}</div><strong>${esc(r.name)}</strong><div class="small">${esc(r.profile)}</div></button>`).join("")}</div>
      <div id="practiceFeedback"></div>`;
    $$(".rolePick").forEach(b=>b.onclick=()=>{roleChoice=(i.roles||[]).find(r=>r.id===b.dataset.role);sceneIndex=0;renderScene()})
  };
  const renderScene=()=>{
    const scene=roleChoice.scenes[sceneIndex];answered=false;
    $("#workInside").innerHTML=practiceHead()+`<span class="badge">${esc(roleChoice.icon)} ${esc(roleChoice.name)}</span>
      <div class="lessonSection"><strong>Deine Rolle</strong><p>${esc(roleChoice.profile)}</p></div>
      <div class="small">Situation ${sceneIndex+1} von ${roleChoice.scenes.length}</div><h2>${esc(scene.title)}</h2><div class="question">${esc(scene.text)}</div>
      <div>${scene.options.map((o,n)=>`<button class="choice roleOption" data-opt="${n}">${esc(o.text)}</button>`).join("")}</div>
      <div id="practiceFeedback"></div><button id="roleNext" class="primary big hidden">${sceneIndex+1<roleChoice.scenes.length?"Nächste Situation":"Rollenspiel abschließen"}</button>`;
    $$(".roleOption").forEach(b=>b.onclick=()=>{
      if(answered)return;answered=true;const option=scene.options[+b.dataset.opt];
      $$(".roleOption").forEach(x=>x.disabled=true);b.classList.add("selected");
      $("#practiceFeedback").innerHTML=`<div class="feedback ok">${esc(option.feedback)}</div>`;$("#roleNext").classList.remove("hidden")
    });
    $("#roleNext").onclick=async()=>{
      if(!answered)return;
      if(sceneIndex+1<roleChoice.scenes.length){sceneIndex++;renderScene();return}
      await completeItem(i,roleChoice.name);
      $("#workInside").innerHTML=practiceHead()+`<span class="badge good">✓ Rollenspiel beendet</span><h2>${esc(roleChoice.icon)} ${esc(roleChoice.name)}</h2>
        <div class="finalBox">${esc(roleChoice.summary)}</div><button id="finishRoleplay" class="primary big">Weiter</button>`;
      $("#finishRoleplay").onclick=nextPractice
    }
  };
  renderRoleChoice()
}

function ensureAngleStyles(){
  if($("#angleMeasureStyles"))return;
  const s=document.createElement("style");
  s.id="angleMeasureStyles";
  s.textContent=`
    .angleStage{background:#fbfcfd;border:1px solid #d9e0e8;border-radius:16px;padding:8px;margin:10px 0;touch-action:none}
    .angleStage svg{display:block;width:100%;height:auto;max-height:56vh;touch-action:none;user-select:none}
    .geoTool .geoOutline{fill:rgba(220,232,245,.52);stroke:#61758d;stroke-width:3;transition:.15s}
    .geoTool .geoArc{fill:none;stroke:#708398;stroke-width:2}
    .geoTool .geoTick{stroke:#63758a;stroke-width:1}
    .geoTool .geoMajor{stroke-width:2}
    .geoTool .geoCenter{fill:#31445f}
    .geoTool.correct .geoOutline{stroke:#2f9d57;stroke-width:5;filter:drop-shadow(0 0 3px rgba(47,157,87,.35))}
    .geoTool.correct .geoCenter{fill:#2f9d57}
    .geoTool.almost .geoOutline{stroke:#d79a2b;stroke-width:4}
    .geoRotateHandle{fill:#fff;stroke:#31445f;stroke-width:3;cursor:grab}
    .geoDragArea{fill:transparent;cursor:grab}
    .angleStatus{padding:11px 12px;border-radius:12px;margin:10px 0;font-weight:750}
    .angleStatus.ok{background:#e5f5e9;color:#246f3d}
    .angleStatus.hint{background:#fff3d8;color:#7c5b12}
    .angleAnswerRow{display:flex;gap:8px;align-items:end;flex-wrap:wrap}
    .angleAnswerRow label{flex:1;min-width:160px;margin:0}
    .angleAnswerRow button{flex:0 0 auto}
    .degreeLabel{font-size:12px;fill:#405268;font-weight:700;pointer-events:none}
    .angleRay{stroke:#263748;stroke-width:5;stroke-linecap:round}
    .angleVertex{fill:#263748}
  `;
  document.head.appendChild(s)
}
function angleNorm180(d){
  let x=((d%180)+180)%180;
  return x>90?180-x:x
}
function protractorTicks(){
  let out="";
  for(let d=0;d<=180;d+=5){
    const a=d*Math.PI/180,major=d%10===0;
    const r1=major?116:122,r2=132;
    const x1=r1*Math.cos(a),y1=-r1*Math.sin(a);
    const x2=r2*Math.cos(a),y2=-r2*Math.sin(a);
    out+=`<line class="geoTick ${major?"geoMajor":""}" x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
  }
  for(let d=0;d<=180;d+=30){
    const a=d*Math.PI/180,r=96;
    const x=r*Math.cos(a),y=-r*Math.sin(a)+4;
    out+=`<text class="degreeLabel" x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle">${d}</text>`;
  }
  return out
}
function renderAngleMeasure(i){
  ensureAngleStyles();
  const W=640,H=390,vx=320,vy=245;
  const target=Number(i.targetAngle||60),base=Number(i.baseDeg||0);
  const L=245;
  const rad=d=>d*Math.PI/180;
  const bx=vx+L*Math.cos(rad(base)),by=vy+L*Math.sin(rad(base));
  const second=base-target;
  const sx=vx+L*Math.cos(rad(second)),sy=vy+L*Math.sin(rad(second));

  let toolX=165,toolY=322,toolRot=base+28;
  let dragMode=null,dragDx=0,dragDy=0;

  $("#workInside").innerHTML=practiceHead()+`
    <span class="badge">${esc(subjectMeta(i.subject).name)} · ${esc(i.topic)}</span>
    <div class="question">${esc(i.question)}</div>
    <div class="small">Ziehe das Geodreieck am Körper. Am runden Griff kannst du es drehen.</div>
    <div class="angleStage">
      <svg id="angleSvg" viewBox="0 0 ${W} ${H}" aria-label="Interaktive Winkelmessung">
        <line class="angleRay" x1="${vx}" y1="${vy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/>
        <line class="angleRay" x1="${vx}" y1="${vy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}"/>
        <circle class="angleVertex" cx="${vx}" cy="${vy}" r="7"/>
        <g id="geoTool" class="geoTool" transform="translate(${toolX} ${toolY}) rotate(${toolRot})">
          <polygon class="geoOutline" points="-160,0 160,0 0,-165"/>
          <path class="geoArc" d="M -132 0 A 132 132 0 0 1 132 0"/>
          ${protractorTicks()}
          <line x1="-150" y1="0" x2="150" y2="0" stroke="#31445f" stroke-width="3"/>
          <circle class="geoCenter" cx="0" cy="0" r="6"/>
          <circle cx="0" cy="0" r="17" fill="none" stroke="#31445f" stroke-width="2"/>
          <rect id="geoDragArea" class="geoDragArea" x="-155" y="-148" width="310" height="148"/>
          <line x1="0" y1="-165" x2="0" y2="-188" stroke="#31445f" stroke-width="3"/>
          <circle id="geoRotateHandle" class="geoRotateHandle" cx="0" cy="-196" r="14"/>
        </g>
      </svg>
    </div>
    <div id="angleStatus" class="angleStatus hint">Mittelpunkt auf den Scheitelpunkt legen und die Grundlinie auf einen Schenkel drehen.</div>
    <div class="angleAnswerRow">
      <label>Gemessener Winkel in Grad
        <input id="angleAnswer" type="number" min="0" max="180" inputmode="numeric" disabled placeholder="z. B. 70">
      </label>
      <button id="checkAngle" class="primary" disabled>Prüfen</button>
    </div>
    <div id="practiceFeedback"></div>`;

  const svg=$("#angleSvg"),tool=$("#geoTool"),status=$("#angleStatus"),answer=$("#angleAnswer"),check=$("#checkAngle");

  function svgPoint(ev){
    const r=svg.getBoundingClientRect();
    return {x:(ev.clientX-r.left)/r.width*W,y:(ev.clientY-r.top)/r.height*H}
  }
  function updateTransform(){tool.setAttribute("transform",`translate(${toolX.toFixed(1)} ${toolY.toFixed(1)}) rotate(${toolRot.toFixed(1)})`)}
  function checkPlacement(){
    const dist=Math.hypot(toolX-vx,toolY-vy);
    const rotErr=angleNorm180(toolRot-base);
    const centerOK=dist<=15,rotationOK=rotErr<=4.5;
    tool.classList.toggle("correct",centerOK&&rotationOK);
    tool.classList.toggle("almost",!(centerOK&&rotationOK)&&(centerOK||rotationOK));
    if(centerOK&&rotationOK){
      status.className="angleStatus ok";
      status.textContent="✓ Richtig angelegt! Jetzt den Winkel an der Skala ablesen.";
      answer.disabled=false;check.disabled=false
    }else{
      status.className="angleStatus hint";
      answer.disabled=true;check.disabled=true;
      if(!centerOK&&rotationOK)status.textContent="Die Grundlinie stimmt schon. Schiebe jetzt den Mittelpunkt genau auf den Scheitelpunkt.";
      else if(centerOK&&!rotationOK)status.textContent="Der Mittelpunkt sitzt richtig. Drehe jetzt die Grundlinie genau auf einen Schenkel.";
      else status.textContent="Mittelpunkt auf den Scheitelpunkt legen und die Grundlinie auf einen Schenkel drehen."
    }
    return centerOK&&rotationOK
  }

  $("#geoDragArea").addEventListener("pointerdown",ev=>{
    ev.preventDefault();const p=svgPoint(ev);dragMode="move";dragDx=p.x-toolX;dragDy=p.y-toolY;svg.setPointerCapture?.(ev.pointerId)
  });
  $("#geoRotateHandle").addEventListener("pointerdown",ev=>{
    ev.preventDefault();dragMode="rotate";svg.setPointerCapture?.(ev.pointerId)
  });
  svg.addEventListener("pointermove",ev=>{
    if(!dragMode)return;ev.preventDefault();const p=svgPoint(ev);
    if(dragMode==="move"){
      toolX=Math.max(35,Math.min(W-35,p.x-dragDx));
      toolY=Math.max(180,Math.min(H-20,p.y-dragDy))
    }else{
      toolRot=Math.atan2(p.y-toolY,p.x-toolX)*180/Math.PI+90
    }
    updateTransform();checkPlacement()
  });
  const endDrag=()=>{dragMode=null};
  svg.addEventListener("pointerup",endDrag);svg.addEventListener("pointercancel",endDrag);

  check.onclick=()=>{
    if(!checkPlacement())return;
    const val=Number(answer.value);
    if(!Number.isFinite(val)||answer.value===""){
      $("#practiceFeedback").innerHTML='<div class="feedback no">Trage zuerst den gemessenen Winkel ein.</div>';return
    }
    const p=progressFor(i.id);p.attempts++;saveLocal();
    if(Math.abs(val-target)<=1){
      correctPractice(i,"✓ Richtig gemessen!")
    }else{
      retryPractice(i,"Noch nicht richtig abgelesen. Diese Winkelaufgabe kommt am Ende noch einmal.")
    }
  };
  checkPlacement()
}


function renderPracticeDiagram(kind){
  if(kind==="lens-focal")return `<div class="lessonSection softDiagram"><svg viewBox="0 0 760 230" class="learnSvg" role="img" aria-label="Sammellinse mit einem eingezeichneten und einem fehlenden Brennpunkt"><line x1="45" y1="115" x2="715" y2="115" stroke="#a9b8ca" stroke-dasharray="8 8"/><path d="M380 25 Q345 115 380 205 Q415 115 380 25" fill="#dce8f4" stroke="#536b88" stroke-width="4"/><circle cx="500" cy="115" r="7" fill="#7d6bc5"/><text x="488" y="94" font-size="25" font-weight="800">F</text><text x="235" y="96" font-size="34" font-weight="800" fill="#7d6bc5">?</text><line x1="380" y1="195" x2="500" y2="195" stroke="#7d6bc5" stroke-width="4"/><text x="430" y="220" font-size="23">f</text></svg></div>`;
  if(kind==="lens-a")return `<div class="lessonSection softDiagram"><div class="small"><strong>A:</strong> G = 4,7 cm · B = 2,8 cm → Bild kleiner</div><svg viewBox="0 0 760 270" class="learnSvg" role="img" aria-label="Sammellinse Aufgabe A mit kleinerem Bild"><line x1="35" y1="135" x2="725" y2="135" stroke="#a9b8ca" stroke-dasharray="8 8"/><path d="M430 25 Q395 135 430 245 Q465 135 430 25" fill="#dce8f4" stroke="#536b88" stroke-width="4"/><line x1="105" y1="135" x2="105" y2="35" stroke="#263a54" stroke-width="7"/><path d="M105 22 l-12 24 h24 z" fill="#263a54"/><circle cx="330" cy="135" r="6" fill="#7d6bc5"/><text x="319" y="160" font-size="22">F</text><circle cx="530" cy="135" r="6" fill="#7d6bc5"/><text x="521" y="160" font-size="22">F</text><line x1="610" y1="135" x2="610" y2="190" stroke="#7d6bc5" stroke-width="7"/><path d="M610 203 l-12 -24 h24 z" fill="#7d6bc5"/><text x="78" y="22" font-size="22" font-weight="800">G</text><text x="623" y="185" font-size="22" font-weight="800">B</text></svg></div>`;
  if(kind==="lens-b")return `<div class="lessonSection softDiagram"><div class="small"><strong>B:</strong> G = 4,7 cm · B = 5,7 cm → Bild größer</div><svg viewBox="0 0 760 270" class="learnSvg" role="img" aria-label="Sammellinse Aufgabe B mit größerem Bild"><line x1="35" y1="135" x2="725" y2="135" stroke="#a9b8ca" stroke-dasharray="8 8"/><path d="M395 25 Q360 135 395 245 Q430 135 395 25" fill="#dce8f4" stroke="#536b88" stroke-width="4"/><line x1="245" y1="135" x2="245" y2="65" stroke="#263a54" stroke-width="7"/><path d="M245 52 l-12 24 h24 z" fill="#263a54"/><circle cx="295" cy="135" r="6" fill="#7d6bc5"/><text x="284" y="160" font-size="22">F</text><circle cx="495" cy="135" r="6" fill="#7d6bc5"/><text x="486" y="160" font-size="22">F</text><line x1="610" y1="135" x2="610" y2="230" stroke="#7d6bc5" stroke-width="7"/><path d="M610 243 l-12 -24 h24 z" fill="#7d6bc5"/><text x="217" y="45" font-size="22" font-weight="800">G</text><text x="623" y="220" font-size="22" font-weight="800">B</text></svg></div>`;
  return ""
}

function renderTimeMathPractice(i){
  $("#workInside").innerHTML=practiceHead()+`<div class="question" style="font-size:1.55rem">${esc(i.question)}</div><label>Dein Ergebnis<input id="timeMathAnswer" inputmode="numeric" autocomplete="off" placeholder="Zahl eingeben"></label><button id="checkTimeMath" class="primary big">Prüfen</button><div id="practiceFeedback"></div>`;
  const input=$("#timeMathAnswer");
  const submit=()=>{
    if(!state.practice||state.practice.locked)return;
    const value=input.value.trim();
    if(!/^\d+$/.test(value)){$("#practiceFeedback").innerHTML='<div class="feedback no">Gib eine ganze Zahl ein.</div>';return}
    const ok=Number(value)===Number(i.options[i.correct]);progressFor(i.id).attempts++;saveLocal();studentEvent(i.id,"checked",{ok});
    if(ok)correctPractice(i);else retryPractice(i,"Noch nicht richtig. "+(i.explanation||("Richtig ist "+i.options[i.correct]+"."))+" Die Aufgabe kommt noch einmal.",i.explanation?3800:2000)
  };
  $("#checkTimeMath").onclick=submit;input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();submit()}});
}
function renderPracticeMCQ(i){
  const shown=shuffledOptions(i.options);
  $("#workInside").innerHTML=practiceHead()+`<span class="badge">${esc(subjectMeta(i.subject).name)} · ${esc(i.topic)}</span>
    ${renderPracticeDiagram(i.diagram)}<div class="question">${esc(i.question)}</div>
    <div>${shown.map(o=>`<button class="choice quizOption" data-opt="${o.originalIndex}">${esc(o.text)}</button>`).join("")}</div>
    <button id="checkPractice" class="primary big" style="margin-top:10px">Antwort prüfen</button><div id="practiceFeedback"></div>`;
  let selected=null;
  $$("[data-opt]").forEach(b=>b.onclick=()=>{$$("[data-opt]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");selected=+b.dataset.opt});
  $("#checkPractice").onclick=()=>{
    if(selected===null){$("#practiceFeedback").innerHTML='<div class="feedback no">Wähle zuerst eine Antwort.</div>';return}
    const p=progressFor(i.id);p.attempts++;saveLocal();studentEvent(i.id,"checked",{ok:selected===i.correct});
    if(selected===i.correct)correctPractice(i);else retryPractice(i,"Noch nicht richtig. Diese Frage kommt am Ende noch einmal.")
  }
}
function renderVocabWriting(i){
  const direction="de-en",parts=vocabParts(i);
  const prompt=parts.de,expected=parts.en;
  $("#workInside").innerHTML=practiceHead()+`<span class="badge">🇬🇧 Schreiben · Deutsch → Englisch</span>
    <div class="small">Schreibe das englische Wort.</div><div class="question">${esc(prompt)}</div>
    <label class="writeLabel">Deine Antwort<input id="vocabWriteAnswer" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Antwort eintippen …"></label>
    <button id="checkVocabWrite" class="primary big">Prüfen</button><div id="practiceFeedback"></div>`;
  const input=$("#vocabWriteAnswer"),check=$("#checkVocabWrite");
  input.focus();
  const submit=()=>{
    if(state.practice?.locked)return;
    const answer=input.value.trim();
    if(!answer){$("#practiceFeedback").innerHTML='<div class="feedback no">Schreibe zuerst eine Antwort.</div>';return}
    const ok=vocabAnswerVariants(expected,direction).includes(normalizeVocabAnswer(answer));
    recordVocabResult(i,direction,ok);
    if(ok)correctPractice(i,"✓ Richtig geschrieben!");
    else retryPractice(i,`Noch nicht richtig. Richtig wäre: ${expected}`,1700)
  };
  check.onclick=submit;
  input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();submit()}})
}
function renderVocabFlashcard(i){
  const direction=i._vocabDirection||"de-en",parts=vocabParts(i);
  const prompt=direction==="de-en"?parts.de:parts.en;
  const answer=direction==="de-en"?parts.en:parts.de;
  $("#workInside").innerHTML=practiceHead()+`<span class="badge">🇬🇧 Flashkarten · ${direction==="de-en"?"Deutsch → Englisch":"Englisch → Deutsch"}</span>
    <div id="vocabFlipCard" class="flashcard" role="button" tabindex="0" aria-label="Karte umdrehen">
      <div id="vocabCardFront"><div class="small">Vorderseite · tippe zum Umdrehen</div><div class="front">${esc(prompt)}</div></div>
      <div id="vocabCardBack" class="hidden"><div class="small">Rückseite · tippe zum Zurückdrehen</div><div class="backText">${esc(answer)}</div></div>
    </div>
    <button id="flipVocabCard" class="primary big">Karte umdrehen</button>
    <div id="vocabCardRate" class="actions hidden" style="margin-top:10px">
      <button class="ghost" data-vocab-rate="no">Nicht gewusst</button><button class="ghost" data-vocab-rate="maybe">Unsicher</button><button class="primary" data-vocab-rate="yes">Gewusst</button>
    </div><div id="practiceFeedback"></div>`;
  let back=false;
  const flip=()=>{
    back=!back;
    $("#vocabCardFront").classList.toggle("hidden",back);
    $("#vocabCardBack").classList.toggle("hidden",!back);
    $("#flipVocabCard").textContent=back?"Zur Vorderseite":"Karte umdrehen";
    if(back)$("#vocabCardRate").classList.remove("hidden")
  };
  $("#vocabFlipCard").onclick=flip;
  $("#vocabFlipCard").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();flip()}};
  $("#flipVocabCard").onclick=flip;
  $$("[data-vocab-rate]").forEach(b=>b.onclick=()=>{if(b.dataset.vocabRate==="yes")correctPractice(i,"✓ Gewusst.");else retryPractice(i,b.dataset.vocabRate==="maybe"?"Unsicher – die Karte kommt später noch einmal.":"Nicht gewusst – die Karte kommt später noch einmal.")})
}
function renderFlashcard(i){
  $("#workInside").innerHTML=practiceHead()+`<span class="badge">${esc(subjectMeta(i.subject).name)} · Flashkarte</span>
    <div class="flashcard"><div id="flashFront"><div class="small">Überlege zuerst selbst.</div><div class="front">${esc(i.question)}</div></div>
    <div id="flashBack" class="hidden"><div class="small">Antwort</div><div class="backText">${esc(i.answer)}</div></div></div>
    <button id="showFlash" class="primary big">Antwort zeigen</button>
    <div id="flashRate" class="actions hidden" style="margin-top:10px">
      <button class="ghost" data-rate="no">Nicht gewusst</button><button class="ghost" data-rate="maybe">Unsicher</button><button class="primary" data-rate="yes">Gewusst</button>
    </div><div id="practiceFeedback"></div>`;
  $("#showFlash").onclick=()=>{$("#flashFront").classList.add("hidden");$("#flashBack").classList.remove("hidden");$("#showFlash").classList.add("hidden");$("#flashRate").classList.remove("hidden")};
  $$("[data-rate]").forEach(b=>b.onclick=()=>{if(b.dataset.rate==="yes")correctPractice(i,"✓ Gewusst.");else retryPractice(i,b.dataset.rate==="maybe"?"Unsicher – die Karte kommt später noch einmal.":"Nicht gewusst – die Karte kommt später noch einmal.")})
}
function renderPracticeCloze(i){
  let line=esc(i.template);
  const fields=[];
  i.gaps.forEach((g,n)=>{
    const shown=shuffledOptions(g.options);
    const opts=['<option value="">Bitte wählen</option>',...shown.map(o=>`<option value="${o.originalIndex}">${esc(o.text)}</option>`)].join("");
    const field=`<select class="inlineSelect gap" data-gap="${n}" aria-label="Lücke ${n+1}" ${i.id==="n-eco-fotosynthese-blattbild"?'style="width:100%;max-width:100%;min-width:0;font-size:0.9rem"':""}>${opts}</select>`;
    fields.push(field);
    line=line.replace(`{${n}}`,field)
  });
  if(i.id==="n-eco-fotosynthese-blattbild"){
    const arrow=(symbol)=>`<span aria-hidden="true" style="display:block;text-align:center;font-size:2rem;font-weight:bold;line-height:1.15">${symbol}</span>`;
    line=`<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;align-items:center;text-align:center;padding:8px 0">
      <div style="grid-column:2;grid-row:1">${fields[0]}${arrow("↓")}</div>
      <div style="grid-column:3;grid-row:1">${fields[1]}${arrow("↑")}</div>
      <div style="grid-column:1;grid-row:2">${fields[2]}${arrow("→")}</div>
      <div style="grid-column:2 / 4;grid-row:2;background:#d9efce;color:#153a22;border:2px solid #639753;border-radius:60% 8% 60% 8%;min-height:110px;display:grid;align-content:center;justify-items:center;padding:14px 12px;box-sizing:border-box"><strong>Blattgrün</strong><div style="width:100%;max-width:200px">${fields[3]}</div></div>
      <div style="grid-column:3;grid-row:3">${arrow("↑")}${fields[4]}</div>
    </div>`;
  }
  $("#workInside").innerHTML=practiceHead()+`<h2>${esc(i.title)}</h2><div class="question">${esc(i.question)}</div>${i.readingText?`<div class="lessonSection"><strong>Lesetext – zum Nachlesen</strong><p style="white-space:pre-line;line-height:1.6">${esc(i.readingText)}</p></div><h3>Lückentext</h3>`:""}<div class="lessonSection" style="white-space:pre-line;line-height:2">${line}</div>
    <button id="checkPractice" class="primary big">Prüfen</button><div id="practiceFeedback"></div>`;
  $("#checkPractice").onclick=()=>{
    const vals=$$(".gap").sort((a,b)=>+a.dataset.gap-+b.dataset.gap).map(x=>x.value);if(vals.some(v=>v==="")){$("#practiceFeedback").innerHTML='<div class="feedback no">Fülle zuerst alle Lücken aus.</div>';return}
    const ok=vals.every((v,n)=>+v===i.gaps[n].correct);const p=progressFor(i.id);p.attempts++;saveLocal();
    if(ok)correctPractice(i);else retryPractice(i,"Noch nicht richtig. Diese Aufgabe kommt am Ende noch einmal.")
  }
}
function renderPracticeBuilder(i){
  let selected=[];
  $("#workInside").innerHTML=practiceHead()+`<div class="question">${esc(i.question)}</div>
    <div id="builderOut" class="builderOut">Tippe die Satzteile in der richtigen Reihenfolge an.</div>
    <div class="chips">${i.parts.map((x,n)=>`<button class="chip" data-part="${n}">${esc(x)}</button>`).join("")}</div>
    <div class="actions"><button id="resetBuilder" class="ghost">Neu</button><button id="checkPractice" class="primary">Prüfen</button></div><div id="practiceFeedback"></div>`;
  const redraw=()=>{$("#builderOut").textContent=selected.length?selected.map(n=>i.parts[n]).join(" "):"Tippe die Satzteile in der richtigen Reihenfolge an.";$$("[data-part]").forEach(b=>b.classList.toggle("used",selected.includes(+b.dataset.part)))};
  $$("[data-part]").forEach(b=>b.onclick=()=>{const n=+b.dataset.part;if(!selected.includes(n)){selected.push(n);redraw()}});
  $("#resetBuilder").onclick=()=>{selected=[];redraw()};
  $("#checkPractice").onclick=()=>{const ok=JSON.stringify(selected)===JSON.stringify(i.correctOrder);if(ok)correctPractice(i);else retryPractice(i,"Die Reihenfolge stimmt noch nicht. Diese Aufgabe kommt am Ende noch einmal.")}
}

/* Homework */
function renderPushPullSorting(i){
  const p=progressFor(i.id);
  const words=shuffledItems(i.steps.map((step,n)=>({word:step.prompt,correct:step.correct,n})));
  const placed=[["Krieg","Verfolgung wegen des Glaubens"],["freie Meinungsäußerung"]];
  let index=0,busy=false,drag=null;
  const close=()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)};
  const root=$("#workInside");
  root.innerHTML=`
    <span class="badge">${esc(subjectMeta(i.subject).name)} · Hausaufgabe</span><h2>${esc(i.title)}</h2>
    <p class="hint">Ziehe die Wortkarte in die richtige Spalte. Oder tippe direkt auf Push oder Pull.</p>
    <div id="ppProgress" class="small" role="status"></div>
    <div id="ppCardArea" style="padding:12px 0"></div>
    <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:start">
      ${["Push","Pull"].map((label,n)=>`<div class="ppZone" data-side="${n}" style="min-width:0;border:2px dashed currentColor;border-radius:12px;padding:8px;min-height:145px;box-sizing:border-box">
        <button type="button" class="choice ppTarget" data-side="${n}" style="width:100%;margin:0 0 8px;white-space:normal;overflow-wrap:anywhere;min-height:62px;text-align:center"><strong>${label}-Faktoren</strong><br><span class="small">${n===0?"← weg":"hin →"}</span></button>
        <div id="ppList${n}" style="max-height:160px;overflow-y:auto;overflow-wrap:anywhere"></div></div>`).join("")}
    </div>
    <div id="ppFeedback" role="status" aria-live="polite" style="min-height:44px;margin-top:8px"></div>
    <button id="ppReset" type="button" class="ghost big">Neu beginnen</button>
    <button id="closeHomework" type="button" class="ghost big" style="margin-top:8px">Schließen</button>`;
  function lists(){
    placed.forEach((list,n)=>{$("#ppList"+n).innerHTML=list.map(word=>`<div style="padding:6px;margin:3px 0;border:1px solid currentColor;border-radius:7px;font-size:.86rem;line-height:1.35">${esc(word)}</div>`).join("");});
    $("#ppProgress").textContent=index+" von "+words.length+" Begriffen zugeordnet";
  }
  function feedback(ok,text){
    $("#ppFeedback").innerHTML=`<div class="feedback ${ok?"ok":"no"}">${esc(text)}</div>`;
  }
  function draw(){
    lists();
    if(index>=words.length){
      $("#ppCardArea").innerHTML='<div class="lessonSection" style="text-align:center"><strong>✓ Alle Begriffe richtig zugeordnet!</strong></div>';
      $$(".ppTarget").forEach(b=>b.disabled=true);
      return;
    }
    $("#ppCardArea").innerHTML=`<button id="ppCard" class="choice" type="button" aria-label="Wortkarte: ${esc(words[index].word)}" style="display:block;width:100%;border:2px solid currentColor;border-radius:12px;padding:18px 10px;text-align:center;font-size:1.1rem;font-weight:bold;touch-action:none;user-select:none;cursor:grab;color:inherit;position:relative;overflow-wrap:anywhere">↔ &nbsp;${esc(words[index].word)}</button>`;
    const card=$("#ppCard");
    card.addEventListener("pointerdown",e=>{
      if(busy||drag||e.button!==0||index>=words.length)return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,card};
      card.setPointerCapture(e.pointerId);
    });
    card.addEventListener("pointermove",e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)>6)drag.moved=true;
      if(!drag.moved)return;
      card.style.transform=`translate(${dx}px,${dy}px)`;
      card.style.zIndex="30";card.style.cursor="grabbing";
      $$(".ppZone").forEach(z=>{const b=z.getBoundingClientRect();z.style.outline=(e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom)?"3px solid currentColor":"none";});
    });
    function clearDrag(){
      card.style.transform="";card.style.zIndex="";card.style.cursor="grab";
      $$(".ppZone").forEach(z=>z.style.outline="none");
      drag=null;
    }
    card.addEventListener("pointerup",e=>{
      if(!drag||drag.id!==e.pointerId)return;
      const moved=drag.moved;
      const hit=$$(".ppZone").find(z=>{const b=z.getBoundingClientRect();return e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom});
      clearDrag();
      if(moved&&hit)assign(+hit.dataset.side);
    });
    card.addEventListener("pointercancel",()=>{if(drag)clearDrag()});
    card.addEventListener("lostpointercapture",()=>{if(drag)clearDrag()});
    card.onclick=()=>{if(!busy&&index<words.length)card.focus()};
  }
  async function assign(side){
    if(busy||index>=words.length)return;
    const current=words[index];
    if(side!==current.correct){
      p.attempts=(p.attempts||0)+1;saveLocal();
      feedback(false,"Noch nicht richtig. Versuche die andere Seite.");
      return;
    }
    placed[side].push(current.word);index++;
    draw();feedback(true,"✓ Richtig: "+current.word);
    if(index===words.length){
      busy=true;p.attempts=(p.attempts||0)+1;saveLocal();
      feedback(true,"✓ Geschafft! Alle "+words.length+" Begriffe sind richtig eingeordnet.");
      const reset=$("#ppReset");reset.disabled=true;
      try{await completeItem(i,i.finalText)}finally{busy=false;if(reset.isConnected)reset.disabled=false}
    }
  }
  $$(".ppZone").forEach(z=>z.onclick=e=>{if(e.target.closest(".ppTarget")||e.target===z)assign(+z.dataset.side)});
  $("#ppReset").onclick=()=>{if(!busy)renderPushPullSorting(i)};
  $("#closeHomework").onclick=close;
  addDialogClose("#workDialog",close);
  if(!$("#workDialog").open)$("#workDialog").showModal();
  draw();
}

function renderHomework(i){
  if(i.id==="g1-migration-pushpull-aufgabe-2")return renderPushPullSorting(i);
  if(i.type==="choicewriting")return renderChoiceWritingHomework(i);
  if(i.type==="writing")return renderWritingHomework(i);
  const p=progressFor(i.id);let answers=Array(i.steps.length).fill(null);
  const shownSteps=i.steps.map(s=>({...s,shownOptions:shuffledOptions(s.options)}));
  $("#workInside").innerHTML=`<span class="badge">${esc(subjectMeta(i.subject).name)} · Hausaufgabe</span><h2>${esc(i.title)}</h2>
    ${homeworkDateText(i)?`<div class="badge warn">📅 ${esc(homeworkDateText(i))}</div>`:""}${originalPagesHtml(i)}
    <div class="homeworkIntro"><strong>Deine Aufgabe:</strong><p>${esc(i.question)}</p></div>
    ${shownSteps.map((s,n)=>`<div class="stepBox"><h3>${n+1}. ${esc(s.prompt)}</h3>${s.shownOptions.map(o=>`<button class="choice guidedChoice" data-step="${n}" data-opt="${o.originalIndex}">${esc(o.text)}</button>`).join("")}</div>`).join("")}
    <button id="checkHomework" class="primary big">Meine Auswahl prüfen</button><div id="homeFeedback"></div><div id="finalArea">${p.answer?`<div class="finalBox" style="white-space:pre-line"><strong>Endfassung:</strong><br>${esc(p.answer)}</div>`:""}</div>
    <button id="closeHomework" class="ghost big" style="margin-top:10px">Schließen</button>`;
  addDialogClose("#workDialog",()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)});
  $("#workDialog").showModal();
  $$(".guidedChoice").forEach(b=>b.onclick=()=>{const s=+b.dataset.step;answers[s]=+b.dataset.opt;$$(`.guidedChoice[data-step="${s}"]`).forEach(x=>x.classList.remove("selected"));b.classList.add("selected")});
  $("#checkHomework").onclick=async()=>{
    if(answers.some(x=>x===null)){$("#homeFeedback").innerHTML='<div class="feedback no">Beantworte zuerst alle kleinen Schritte.</div>';return}
    const ok=answers.every((v,n)=>v===i.steps[n].correct);p.attempts++;saveLocal();
    if(!ok){const wrong=answers.flatMap((v,n)=>v!==i.steps[n].correct?[n+1]:[]);$("#homeFeedback").innerHTML=`<div class="feedback no">Schau dir Schritt ${wrong.join(", ")} noch einmal an.</div>`;return}
    await completeItem(i,i.finalText);$("#homeFeedback").innerHTML='<div class="feedback ok">✓ Richtig ausgewählt.</div>';$("#finalArea").innerHTML=`<div class="finalBox" style="white-space:pre-line"><strong>Endfassung zum Abschreiben:</strong><br>${esc(i.finalText)}</div>`
  };
  $("#closeHomework").onclick=()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)}
}

function renderChoiceWritingHomework(i){
  const p=progressFor(i.id),variants=i.variants||[];
  p.variantAnswers??={};let selected=p.choiceVariant||"";
  const shell=()=>{
    $("#workInside").innerHTML=`<span class="badge">${esc(subjectMeta(i.subject).name)} · Hausaufgabe</span><h2>${esc(i.title)}</h2>
      ${homeworkDateText(i)?`<div class="badge warn">📅 ${esc(homeworkDateText(i))}</div>`:""}${originalPagesHtml(i)}
      <div class="homeworkIntro"><strong>Deine Aufgabe:</strong><p>${esc(i.question)}</p></div>
      <div class="grid">${variants.map(v=>`<button class="choice variantPick ${selected===v.id?"selected":""}" data-variant="${esc(v.id)}"><strong>${esc(v.title)}</strong></button>`).join("")}</div>
      <div id="variantWork"></div><button id="closeHomework" class="ghost big" style="margin-top:10px">Schließen</button>`;
    $$(".variantPick").forEach(b=>b.onclick=()=>{selected=b.dataset.variant;p.choiceVariant=selected;p.updatedAt=Date.now();saveLocal();shell();renderVariant()});
    $("#closeHomework").onclick=()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)}
  };
  const renderVariant=()=>{
    if(!selected)return;const v=variants.find(x=>x.id===selected),target=$("#variantWork");if(!v||!target)return;
    target.innerHTML=`<div class="stepBox"><h3>${esc(v.title)}</h3><p>${esc(v.question)}</p>
      <div class="softPanel"><strong>So kannst du vorgehen:</strong><ol>${(v.guide||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>
      <label class="writeLabel">Deine Antwort<textarea id="choiceWritingAnswer" rows="8" placeholder="Schreibe hier deine eigene Antwort …">${esc(p.variantAnswers[selected]||"")}</textarea></label>
      <div class="actions"><button id="choiceWritingHelp" class="ghost">💡 Satzanfang</button><button id="choiceWritingSave" class="primary">✓ Für heute fertig</button></div>
      <div id="choiceWritingHelpArea"></div><div id="choiceWritingFeedback"></div></div>`;
    $("#choiceWritingAnswer").oninput=()=>{p.variantAnswers[selected]=$("#choiceWritingAnswer").value;p.answer=p.variantAnswers[selected];p.status="working";p.updatedAt=Date.now();saveLocal()};
    let helpLevel=0;
    $("#choiceWritingHelp").onclick=()=>{helpLevel++;$("#choiceWritingHelpArea").innerHTML=`<div class="helpBox"><strong>${helpLevel===1?"Satzanfang":"Beispiel zum Vergleichen"}</strong><p>${esc(helpLevel===1?v.starter:v.example)}</p></div>`;if(helpLevel>=2)$("#choiceWritingHelp").disabled=true};
    $("#choiceWritingSave").onclick=async()=>{const answer=$("#choiceWritingAnswer").value.trim();if(!answer){$("#choiceWritingFeedback").innerHTML='<div class="feedback no">Schreibe zuerst deine Antwort.</div>';return}p.variantAnswers[selected]=answer;await completeItem(i,`Variante ${selected}: ${answer}`);$("#choiceWritingFeedback").innerHTML='<div class="feedback ok">✓ Gespeichert. Deine eigene Antwort bleibt erhalten.</div>'}
  };
  shell();renderVariant();addDialogClose("#workDialog",()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)});$("#workDialog").showModal()
}


function renderGuidedWritingHomework(i){
  const p=progressFor(i.id),parts=i.guidedParts||[];
  let answers=Array.isArray(p.guidedAnswers)?p.guidedAnswers.slice(0,parts.length):[];
  while(answers.length<parts.length)answers.push("");
  const checks={...(p.guidedChecks||{})},helpLevels=Array(parts.length).fill(0);
  const combinedText=()=>answers.map(x=>(x||"").trim()).filter(Boolean).join("\n\n");
  const checked=k=>checks[k]?"checked":"";
  $("#workInside").innerHTML=`<span class="badge">${esc(subjectMeta(i.subject).name)} · Hausaufgabe</span><h2>${esc(i.title)}</h2>
    ${homeworkDateText(i)?`<div class="badge warn">📅 ${esc(homeworkDateText(i))}</div>`:""}${originalPagesHtml(i)}
    <div class="homeworkIntro"><strong>Deine Aufgabe:</strong><p>${esc(i.question)}</p></div>
    ${parts.map((part,n)=>`<div class="stepBox guidedWritingStep">
      <h3>${esc(part.heading)}</h3><p>${esc(part.prompt)}</p>
      <div class="softPanel"><strong>Diese Stichpunkte gehören hierhin:</strong><ul>${part.bullets.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
      <label class="writeLabel">Deine Sätze<textarea class="guidedTextPart" data-part="${n}" rows="4" placeholder="Schreibe hier mit deinen eigenen Worten …">${esc(answers[n]||"")}</textarea></label>
      <button class="ghost guidedPartHelp" data-help-part="${n}">💡 Satzanfang</button>
      <div class="guidedPartHelpArea" id="guidedHelp${n}"></div>
    </div>`).join("")}
    <div class="finalBox"><strong>Deine Inhaltsangabe bisher:</strong><div id="guidedCombined" style="white-space:pre-wrap;margin-top:8px">${esc(combinedText()||"Deine Abschnitte werden hier zusammengesetzt.")}</div></div>
    <div class="lessonSection"><strong>Zum Schluss selbst prüfen:</strong>
      <label><input class="writingCheck" data-check="intro" type="checkbox" ${checked("intro")}> Titel, Autor, Textsorte und Thema stehen in der Einleitung.</label>
      <label><input class="writingCheck" data-check="present" type="checkbox" ${checked("present")}> Ich habe im Präsens geschrieben.</label>
      <label><input class="writingCheck" data-check="factual" type="checkbox" ${checked("factual")}> Mein Text ist sachlich.</label>
      <label><input class="writingCheck" data-check="own" type="checkbox" ${checked("own")}> Ich habe eigene Worte benutzt.</label>
      <label><input class="writingCheck" data-check="order" type="checkbox" ${checked("order")}> Die Reihenfolge stimmt.</label>
    </div>
    <button id="guidedWritingSave" class="primary big">✓ Für heute fertig</button>
    <div id="writingFeedback"></div><button id="closeHomework" class="ghost big" style="margin-top:10px">Schließen</button>`;
  addDialogClose("#workDialog",()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)});$("#workDialog").showModal();
  const refreshCombined=()=>{const out=$("#guidedCombined");if(out)out.textContent=combinedText()||"Deine Abschnitte werden hier zusammengesetzt."};
  $$(".guidedTextPart").forEach(el=>el.oninput=()=>{
    const n=+el.dataset.part;answers[n]=el.value;p.guidedAnswers=answers;p.answer=combinedText();p.status="working";p.updatedAt=Date.now();saveLocal();refreshCombined()
  });
  $$(".guidedPartHelp").forEach(button=>button.onclick=()=>{
    const n=+button.dataset.helpPart,part=parts[n];helpLevels[n]=Math.min(2,helpLevels[n]+1);
    $("#guidedHelp"+n).innerHTML=`<div class="helpBox"><strong>${helpLevels[n]===1?"Satzanfang":"Beispiel zum Vergleichen"}</strong>
      <p>${esc(helpLevels[n]===1?part.starter:part.example)}</p></div>`;
    button.textContent=helpLevels[n]===1?"💡 Noch mehr Hilfe":"✓ Alle Hilfen angezeigt";
    if(helpLevels[n]>=2)button.disabled=true
  });
  $$(".writingCheck").forEach(c=>c.onchange=()=>{checks[c.dataset.check]=c.checked;p.guidedChecks=checks;saveLocal()});
  $("#guidedWritingSave").onclick=async()=>{
    const missing=answers.findIndex(x=>!(x||"").trim());
    if(missing>=0){$("#writingFeedback").innerHTML=`<div class="feedback no">Bearbeite zuerst Abschnitt ${missing+1}.</div>`;return}
    if(["intro","present","factual","own","order"].some(k=>!checks[k])){$("#writingFeedback").innerHTML='<div class="feedback no">Prüfe deinen Text und setze danach alle fünf Haken.</div>';return}
    const answer=combinedText();p.guidedAnswers=answers;p.guidedChecks=checks;await completeItem(i,answer);
    $("#writingFeedback").innerHTML='<div class="feedback ok">✓ Gespeichert. Deine eigene Inhaltsangabe wurde übernommen.</div>'
  };
  $("#closeHomework").onclick=()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)}
}

function renderWritingHomework(i){
  if((i.guidedParts||[]).length)return renderGuidedWritingHomework(i);
  const p=progressFor(i.id);let helpCount=0;
  $("#workInside").innerHTML=`<span class="badge">${esc(subjectMeta(i.subject).name)} · Hausaufgabe</span><h2>${esc(i.title)}</h2>
    ${homeworkDateText(i)?`<div class="badge warn">📅 ${esc(homeworkDateText(i))}</div>`:""}${originalPagesHtml(i)}
    <div class="homeworkIntro"><strong>Deine Aufgabe:</strong><p>${esc(i.question)}</p></div>
    ${(i.bullets||[]).length?`<div class="softPanel"><strong>Stichpunkte von der Tafel</strong><ol>${i.bullets.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div><div class="checkStrip"><span>✓ Präsens</span><span>✓ sachlich</span><span>✓ eigene Worte</span><span>✓ richtige Reihenfolge</span></div>`:""}
    <label class="writeLabel">Deine Antwort<textarea id="writingAnswer" rows="9" placeholder="Schreibe hier deine Antwort …">${esc(p.answer||"")}</textarea></label>
    <div class="actions"><button id="writingHelp" class="ghost">💡 Hilfe</button><button id="writingSave" class="primary">✓ Für heute fertig</button></div>
    <div id="writingHelpArea"></div><div id="writingFeedback"></div><button id="closeHomework" class="ghost big" style="margin-top:10px">Schließen</button>`;
  addDialogClose("#workDialog",()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)});$("#workDialog").showModal();
  $("#writingAnswer").oninput=()=>{p.answer=$("#writingAnswer").value;p.status="working";p.updatedAt=Date.now();saveLocal()};
  $("#writingHelp").onclick=()=>{if(!$("#writingAnswer").value.trim()){$("#writingFeedback").innerHTML='<div class="feedback no">Schreibe zuerst selbst einen Anfang. Danach bekommst du die erste Hilfe.</div>';return}if(helpCount<(i.helps||[]).length){helpCount++;$("#writingHelpArea").innerHTML=(i.helps||[]).slice(0,helpCount).map((h,n)=>`<div class="helpBox"><strong>Hilfe ${n+1}</strong>${esc(h)}</div>`).join("")}else if(i.finalText){$("#writingHelpArea").innerHTML+=`<div class="helpBox"><strong>Beispiel – erst mit deiner Fassung vergleichen</strong>${esc(i.finalText)}</div>`}else{$("#writingFeedback").innerHTML='<div class="feedback ok">Mehr Hilfen sind nicht hinterlegt. Deine eigene Antwort bleibt maßgeblich.</div>'}};
  $("#writingSave").onclick=async()=>{const a=$("#writingAnswer").value.trim();if(!a){$("#writingFeedback").innerHTML='<div class="feedback no">Schreibe zuerst deinen Hauptteil.</div>';return}await completeItem(i,a);$("#writingFeedback").innerHTML='<div class="feedback ok">✓ Gespeichert. Deine eigene Fassung bleibt erhalten.</div>'};
  $("#closeHomework").onclick=()=>{closeDialog("#workDialog");renderTopic(i.subject,i.topic)}
}

/* Solo quiz */
function startSoloQuiz(items){
  state.quiz={items:[...items],index:0,score:0,correct:0,timer:null,answered:false};
  renderSoloQuizQuestion()
}
function renderSoloQuizQuestion(){
  const q=state.quiz;if(!q)return;
  if(q.index>=q.items.length){finishSoloQuiz();return}
  const i=q.items[q.index];q.answered=false;
  const shown=shuffledOptions(i.options);
  $("#workInside").innerHTML=`<div class="sessionHead"><span>Quiz · Frage ${q.index+1} von ${q.items.length}</span></div>
    <span class="badge">${esc(subjectMeta(i.subject).name)} · ${esc(i.topic)}</span>
    <div class="question">${esc(i.question)}</div>
    <div>${shown.map(o=>`<button class="choice quizOption" data-qopt="${o.originalIndex}" style="text-align:left"><span style="display:block;font-weight:700">${esc(o.text)}</span><span class="quizAnswerExplanation hidden" style="display:block;margin-top:8px;font-weight:400;line-height:1.45"></span></button>`).join("")}</div>
    <div id="quizFeedback"></div><button id="quizNext" class="primary big hidden">Weiter</button>`;
  addDialogClose("#workDialog",abortWorkDialog);
  $("#workDialog").showModal();
  $$("[data-qopt]").forEach(b=>b.onclick=()=>answerSoloQuiz(i,+b.dataset.qopt));
}
function answerSoloQuiz(i,opt){
  const q=state.quiz;if(!q||q.answered)return;q.answered=true;clearInterval(q.timer);
  const ok=opt===i.correct;let gained=0;
  if(ok){gained=1;q.score+=1;q.correct++}
  $$("[data-qopt]").forEach(b=>{
    const index=+b.dataset.qopt;b.disabled=true;b.style.opacity="1";
    if(index===i.correct)b.classList.add("correct");else if(index===opt)b.classList.add("wrong");
    const explanation=b.querySelector(".quizAnswerExplanation");
    explanation.textContent=(i.explanations||[])[index]||(index===i.correct?"Diese Antwort ist richtig.":"Diese Antwort ist nicht richtig.");
    explanation.classList.remove("hidden")
  });
  $("#quizFeedback").innerHTML=`<div class="feedback ${ok?"ok":"no"}">${ok?`✓ Richtig · +${gained} Punkt`:"Noch nicht richtig. Lies dir die Erklärungen in Ruhe durch."}</div>`;
  studentEvent(i.id,"checked",{ok,quiz:true,score:gained});
  $("#quizNext").classList.remove("hidden");
  $("#quizNext").onclick=()=>{q.index++;renderSoloQuizQuestion()}
}
function finishSoloQuiz(){
  const q=state.quiz;clearInterval(q.timer);
  const percent=Math.round(q.correct/q.items.length*100);
  $("#workInside").innerHTML=`<div style="text-align:center"><span class="sectionTitle">Quiz geschafft</span><div class="scoreBig">${q.score.toLocaleString("de-DE")} Punkte</div>
    <p><strong>${q.correct} von ${q.items.length}</strong> richtig · ${percent}%</p>
    <button id="quizDone" class="primary big">Zurück zum Thema</button></div>`;
  addDialogClose("#workDialog",()=>{clearInterval(q.timer);state.quiz=null;closeDialog("#workDialog");renderTopic(state.currentSubject,state.currentTopic)});
  $("#quizDone").onclick=()=>{closeDialog("#workDialog");state.quiz=null;renderTopic(state.currentSubject,state.currentTopic)}
}

/* Profile */
function renderProfileSetup(first){
  let selected=state.profile?.avatar||"🦊";
  $("#profileInside").innerHTML=`<span class="sectionTitle">Schülerprofil</span><h2>${first?"Dein Profil einrichten":"Profil ändern"}</h2>
    <p class="small">Andere Schüler sehen nur deinen Spitznamen und Avatar.</p>
    <label>Spitzname<input id="nicknameInput" maxlength="24" value="${esc(state.profile?.nickname||"")}"></label>
    <label>Avatar</label><div class="avatarGrid">${AVATARS.map(a=>`<button class="avatarChoice ${a===selected?"selected":""}" data-avatar="${a}">${a}</button>`).join("")}</div>
    <button id="saveProfile" class="primary big" style="margin-top:12px">Speichern</button>`;
  if(!first)addDialogClose("#profileDialog");
  else { const oldClose=$("#profileInside .dialogClose"); if(oldClose)oldClose.remove(); }
  $("#profileDialog").showModal();
  $$("[data-avatar]").forEach(b=>b.onclick=()=>{selected=b.dataset.avatar;$$("[data-avatar]").forEach(x=>x.classList.toggle("selected",x.dataset.avatar===selected))});
  $("#saveProfile").onclick=async()=>{
    const nickname=$("#nicknameInput").value.trim();if(!nickname){toast("Bitte einen Spitznamen eingeben.");return}
    if(studentSession?.demo){
      state.profile={...(state.profile||{}),nickname,avatar:selected};saveLocal()
    }else{
      try{
        state.profile=await rpc("lerninsel_student_set_profile",{p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode,p_nickname:nickname,p_avatar:selected})
      }catch(e){toast("Profil konnte noch nicht online gespeichert werden.");state.profile={...(state.profile||{}),nickname,avatar:selected}}
    }
    closeDialog("#profileDialog");renderStudentDashboard()
  }
}

/* Global reward game */
async function openGame(){
  const tokens=gameTokensAvailable();
  if(teacherTestMode){
    $("#gameInside").innerHTML=`<span class="sectionTitle">Testmodus</span><h2>🐚 Muschel-Sammler</h2>
      <p>Das Spiel ist zum Testen auch mit 0 Punkten freigeschaltet. Das Ergebnis wird nicht gespeichert.</p>
      <button id="startShellGame" class="primary big">Spiel testen</button>`;
    addDialogClose("#gameDialog");$("#gameDialog").showModal();
    $("#startShellGame").onclick=consumeGameTokenAndStart;return
  }
  if(tokens<=0){
    $("#gameInside").innerHTML=`<span class="sectionTitle">Minispiel</span><h2>🔒 Noch gesperrt</h2>
      <p>Für jeweils <strong>4 Inselpunkte</strong> bekommst du eine Spielrunde.</p>
      <p class="small">Du hast gerade ${pointsTotal()} Inselpunkte.</p><button id="closeGameInfo" class="ghost big">Zurück</button>`;
    addDialogClose("#gameDialog");$("#gameDialog").showModal();$("#closeGameInfo").onclick=()=>closeDialog("#gameDialog");return
  }
  $("#gameInside").innerHTML=`<span class="sectionTitle">Minispiel</span><h2>🐚 Muschel-Sammler</h2>
    <p>Eine Spielrunde kostet 1 Spielmarke. Tippe in 30 Sekunden so viele Muscheln wie möglich an.</p>
    <button id="startShellGame" class="primary big">Spiel starten · ${tokens} Marke(n) verfügbar</button>`;
  addDialogClose("#gameDialog");$("#gameDialog").showModal();
  $("#startShellGame").onclick=consumeGameTokenAndStart
}
async function consumeGameTokenAndStart(){
  if(teacherTestMode){startShellGame();return}
  if(studentSession?.demo){
    state.profile.games_spent=Number(state.profile.games_spent||0)+1;saveLocal();startShellGame();return
  }
  try{
    const r=await rpc("lerninsel_student_use_game_token",{p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode});
    if(!r?.ok){toast("Noch keine Spielmarke verfügbar.");return}
    state.profile.games_spent=r.games_spent;startShellGame()
  }catch(e){toast("Spielmarke konnte nicht eingelöst werden.")}
}
function startShellGame(){
  let score=0,time=30,timer=null,spawn=null;
  $("#gameInside").innerHTML=`<div class="gameHud"><span>🐚 <span id="shellScore">0</span></span><span>⏱️ <span id="shellTime">30</span>s</span></div><div id="gameArea" class="gameArea"></div>`;
  const area=$("#gameArea");
  function makeShell(){
    const b=document.createElement("button");b.className="shell";b.textContent=["🐚","⭐","🪸"][Math.floor(Math.random()*3)];
    b.style.left=(5+Math.random()*84)+"%";b.style.top=(10+Math.random()*75)+"%";
    b.onclick=()=>{score++;$("#shellScore").textContent=score;b.remove()};area.appendChild(b);setTimeout(()=>b.remove(),1200)
  }
  spawn=setInterval(makeShell,450);timer=setInterval(()=>{
    time--;$("#shellTime").textContent=time;
    if(time<=0){clearInterval(timer);clearInterval(spawn);finishShellGame(score)}
  },1000)
}
async function finishShellGame(score){
  const old=Number(state.profile?.game_best||0);if(score>old){
    state.profile.game_best=score;
    if(teacherTestMode){}
    else if(studentSession?.demo)saveLocal();
    else rpc("lerninsel_student_save_game_best",{p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode,p_score:score}).catch(()=>{})
  }
  $("#gameInside").innerHTML=`<div style="text-align:center"><span class="sectionTitle">Spiel vorbei</span><div class="scoreBig">${score}</div><p>Muscheln gesammelt</p>
    <p class="small">Bestwert: ${Math.max(old,score)}</p><button id="gameDone" class="primary big">Fertig</button></div>`;
  $("#gameDone").onclick=()=>{closeDialog("#gameDialog");updateGameButton()}
}

/* ---------------- PARENT ---------------- */
async function bootParent(){
  $("#gameTopBtn").classList.add("hidden");$("#teacherLogoutBtn").classList.add("hidden");
  if(parentSession){
    try{
      const r=await rpc("lerninsel_parent_code_login",{p_public_code:parentSession.roomCode,p_parent_code:parentSession.parentCode});
      if(r?.student){renderParentState(r);return}
    }catch{}
  }
  renderParentLogin()
}
function renderParentLogin(){
  MAIN.innerHTML=`<div class="card authCard"><span class="sectionTitle">Eltern</span><h2>Lernstand öffnen</h2>
    <p class="small">Keine E-Mail und kein Passwort nötig.</p>
    <label>Lernraum-Code<input id="parentRoom" autocapitalize="characters" placeholder="ABCD-EFGH"></label>
    <label>Persönlicher Elterncode<input id="parentCode" autocapitalize="characters" placeholder="ABCDE-FGHIJ"></label>
    <button id="parentLoginBtn" class="primary big" style="margin-top:12px">Öffnen</button><p id="parentMsg" class="small"></p></div>`;
  $("#parentLoginBtn").onclick=async()=>{
    const room=$("#parentRoom").value.trim().toUpperCase(),code=$("#parentCode").value.trim().toUpperCase(),m=$("#parentMsg");m.textContent="Verbinde …";
    try{const r=await rpc("lerninsel_parent_code_login",{p_public_code:room,p_parent_code:code});if(!r?.student)throw new Error();
      parentSession={roomCode:room,parentCode:code};localStorage.setItem(KEYS.parentSession,JSON.stringify(parentSession));renderParentState(r)
    }catch{m.textContent="Zugang nicht gefunden. Bitte beide Codes prüfen."}
  }
}
function renderParentState(r){
  const items=withCurrentGsel2SomaliaPiracy(withCurrentGsel1Grundherrschaft(withCurrentNatureLessons(withCurrentSandokan((r.items||[]).map(normalizeBuiltInTopic))))),prog=r.progress||{},profile=r.profile||{};
  const nonQuiz=items.filter(i=>i.kind!=="quiz"),done=nonQuiz.filter(i=>prog[i.id]?.status==="completed").length;
  const byTopic={};nonQuiz.forEach(i=>{const k=`${i.subject}|${i.topic}`;(byTopic[k]??=[]).push(i)});
  MAIN.innerHTML=`<div class="card profileBar"><div class="profileLeft"><div class="avatar">${esc(profile.avatar||"🙂")}</div>
    <div><strong>${esc(profile.nickname||r.student.label||"Kind")}</strong><div class="small">${done} von ${nonQuiz.length} Lernaufgaben erledigt</div></div></div></div>
    <span class="sectionTitle">Lernstand</span><h2>Übersicht</h2>
    <div class="grid">${Object.entries(byTopic).map(([k,arr])=>{const [sid,topic]=k.split("|"),d=arr.filter(i=>prog[i.id]?.status==="completed").length;
      return `<div class="card"><strong>${esc(subjectMeta(sid).name)} · ${esc(topic)}</strong><p class="small">${d}/${arr.length} erledigt</p>
        ${arr.map(i=>`<div class="small" style="padding:5px 0">${prog[i.id]?.status==="completed"?"✓":"○"} ${esc(kindName(i.kind))}: ${esc(i.title)}</div>`).join("")}</div>`}).join("")}</div>`
}

/* ---------------- TEACHER ---------------- */
async function bootTeacher(){
  teacherTestMode=false;
  $("#gameTopBtn").classList.add("hidden");$("#teacherLogoutBtn").classList.remove("hidden");$("#teacherLogoutBtn").textContent="Abmelden";$("#teacherLogoutBtn").onclick=teacherLogout;
  if(await ensureAuth())await openTeacher();else renderTeacherLogin()
}
function renderTeacherLogin(){
  $("#teacherLogoutBtn").classList.add("hidden");
  $("#teacherLogoutBtn").textContent="Abmelden";
  MAIN.innerHTML=`<div class="card authCard"><span class="sectionTitle">Lehrer</span><h2>Lehrerbereich</h2>
    <label>E-Mail<input id="teacherEmail" type="email" autocomplete="username"></label>
    <label>Passwort<input id="teacherPassword" type="password" autocomplete="current-password"></label>
    <button id="teacherLogin" class="primary big" style="margin-top:12px">Anmelden</button><p id="teacherMsg" class="small"></p></div>`;
  $("#teacherLogin").onclick=async()=>{
    const m=$("#teacherMsg");m.textContent="Anmeldung …";
    try{await signIn($("#teacherEmail").value.trim(),$("#teacherPassword").value);await openTeacher()}
    catch(e){m.textContent="Anmeldung fehlgeschlagen."}
  }
}
async function openTeacher(){
  $("#teacherLogoutBtn").classList.remove("hidden");
  try{
    const rooms=await rpc("lerninsel_teacher_list_rooms",{},true);
    state.teacher.rooms=Array.isArray(rooms)?rooms:[];
    if(Array.isArray(rooms)&&rooms.length){
      const saved=teacherRoom&&rooms.find(r=>r.id===teacherRoom.roomId),r=saved||rooms[0];
      teacherRoom={roomId:r.id,publicCode:r.publicCode,name:r.name};localStorage.setItem(KEYS.teacherRoom,JSON.stringify(teacherRoom));
      await teacherPull()
    }else{teacherRoom=null;state.teacher.library=[];renderTeacher()}
  }catch(e){renderTeacher();toast("Lehrerbereich konnte nicht vollständig geladen werden.")}
}
async function teacherPull(){
  if(!teacherRoom){renderTeacher();return}
  try{
    const r=await rpc("lerninsel_teacher_get_state",{p_room_id:teacherRoom.roomId},true);
    state.teacher.students=r?.students||[];state.teacher.items=(r?.items||[]).map(normalizeBuiltInTopic);state.teacher.progress=r?.progress||{};state.teacher.events=r?.events||[];state.teacher.parents=r?.parents||[];
    state.teacher.roomSubjects=r?.roomSubjects||{};state.teacher.studentSubjects=r?.studentSubjects||{};
    try{state.teacher.profiles=await rpc("lerninsel_teacher_get_profiles",{p_room_id:teacherRoom.roomId},true)||[]}catch{state.teacher.profiles=[]}
    try{state.teacher.library=await rpc("lerninsel_teacher_library_get",{},true)||[]}catch{state.teacher.library=[]}
  }catch{}
  renderTeacher()
}
function renderTeacher(){
  const room=teacherRoom?`<span class="badge good">Lernraum ${esc(teacherRoom.publicCode)}</span>`:'<span class="badge warn">Noch kein Lernraum</span>';
  const rooms=state.teacher.rooms||[];
  MAIN.innerHTML=`<div class="card"><span class="sectionTitle">Lehrerbereich</span><h2 style="margin:.3rem 0">Lerninsel verwalten</h2>${room}
    <div class="classBar"><label>Aktuelle Klasse<select id="teacherRoomSelect" ${rooms.length?"":"disabled"}>${rooms.map(r=>`<option value="${r.id}" ${teacherRoom?.roomId===r.id?"selected":""}>${esc(r.name)} · ${esc(r.publicCode)}</option>`).join("")||'<option>Noch keine Klasse</option>'}</select></label><button id="newClassTop" class="ghost">+ Neue Klasse</button></div></div>
    <div class="tabs"><button class="tab ${teacherActiveTab==="content"?"active":""}" data-tab="content">Inhalte</button><button class="tab ${teacherActiveTab==="students"?"active":""}" data-tab="students">Schüler</button>
    <button class="tab ${teacherActiveTab==="progress"?"active":""}" data-tab="progress">Lernstand</button><button class="tab ${teacherActiveTab==="live"?"active":""}" data-tab="live">Live-Quiz</button><button class="tab ${teacherActiveTab==="test"?"active":""}" data-tab="test">Testen</button><button class="tab ${teacherActiveTab==="online"?"active":""}" data-tab="online">Online</button></div>
    <div id="teacherPane"></div>`;
  $$("[data-tab]").forEach(b=>b.onclick=()=>{teacherActiveTab=b.dataset.tab;$$("[data-tab]").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderTeacherPane(teacherActiveTab)});
  if($("#teacherRoomSelect"))$("#teacherRoomSelect").onchange=async e=>{const r=rooms.find(x=>x.id===e.target.value);if(!r)return;teacherRoom={roomId:r.id,publicCode:r.publicCode,name:r.name};localStorage.setItem(KEYS.teacherRoom,JSON.stringify(teacherRoom));await teacherPull()};
  $("#newClassTop").onclick=()=>{teacherActiveTab="online";renderTeacher()};
  renderTeacherPane(teacherActiveTab)
}
function teacherRoomChecks(selected=[],className="roomAssign"){
  const chosen=new Set(selected||[]),rooms=state.teacher.rooms||[];
  return `<div class="roomChecks">${rooms.map(r=>`<label class="roomCheck"><input type="checkbox" class="${className}" value="${r.id}" ${chosen.has(r.id)?"checked":""}>${esc(r.name)}</label>`).join("")||'<span class="small">Zuerst eine Klasse anlegen.</span>'}</div>`
}
function selectedRoomIds(selector){return $$(selector).filter(x=>x.checked).map(x=>x.value)}
function libraryKindLabel(i){return itemCategory(i)==="bookpages"?"Buchseiten":itemCategory(i)==="homework"?"Hausaufgabe":itemCategory(i)==="vocab"?"Vokabel":"Lerninhalt"}
function libraryEntryHtml(entry){
  const i=entry.item||{},active=new Set(entry.roomIds||[]),rooms=state.teacher.rooms||[];
  return `<div class="libraryItem"><div><span class="badge">${esc(libraryKindLabel(i))}</span><h4>${esc(i.title||"Ohne Titel")}</h4><div class="small">${esc(subjectMeta(i.subject).name)} · ${esc(i.topic||"")}${homeworkDateText(i)?` · ${esc(homeworkDateText(i))}`:""}</div></div>
    <div class="roomChecks">${rooms.map(r=>`<label class="roomCheck"><input type="checkbox" class="libraryRoomToggle" data-item-id="${esc(i.id)}" data-room-id="${r.id}" ${active.has(r.id)?"checked":""}>${esc(r.name)}</label>`).join("")}</div></div>`
}
function renderTeacherPane(tab){
  const p=$("#teacherPane");if(!p)return;
  if(tab==="content"){
    const all=state.teacher.library||[];
    const q=teacherContentSearch.toLowerCase();
    const filtered=all.filter(e=>{const i=e.item||{},cat=itemCategory(i);return (teacherContentFilter==="all"||cat===teacherContentFilter)&&(!q||`${i.title||""} ${i.topic||""} ${subjectMeta(i.subject).name}`.toLowerCase().includes(q))});
    const defaultRooms=teacherRoom?[teacherRoom.roomId]:[];
    p.innerHTML=`<div class="card"><span class="sectionTitle">Dauerhafte Inhaltsbibliothek</span><h3>Inhalte und Klassen</h3><p class="small">Ein Haken zeigt den Inhalt in einer Klasse. Entfernst du ihn, bleiben Inhalt und bisheriger Lernstand erhalten.</p>
      <div class="libraryTools"><input id="contentSearch" placeholder="Inhalte suchen …" value="${esc(teacherContentSearch)}"><select id="contentFilter"><option value="all">Alle Inhalte</option><option value="bookpages" ${teacherContentFilter==="bookpages"?"selected":""}>Buchseiten</option><option value="homework" ${teacherContentFilter==="homework"?"selected":""}>Hausaufgaben</option><option value="vocab" ${teacherContentFilter==="vocab"?"selected":""}>Englisch-Vokabeln</option><option value="learning" ${teacherContentFilter==="learning"?"selected":""}>Weitere Lerninhalte</option></select></div>
      ${all.length?filtered.map(libraryEntryHtml).join("")||'<p class="small">Keine passenden Inhalte gefunden.</p>':`<div class="teacherForm"><strong>Noch keine zentrale Bibliothek geladen.</strong><p class="small">Die bisherigen Lerninhalte können übernommen und der aktuellen Klasse zugewiesen werden.</p></div>`}
      <button id="seedLibrary" class="ghost big" ${teacherRoom?"":"disabled"}>${all.length?"Grundinhalte für diese Klasse ergänzen":"Vorhandene Lerninhalte übernehmen"}</button>
      <button id="seedNotebookOptics" class="ghost big" ${teacherRoom?"":"disabled"}>Neue Natur-, GSEL- und Hausaufgaben übernehmen</button>
      <button id="seedSandokan" class="ghost big" ${teacherRoom?"":"disabled"}>Sandokan dauerhaft für diese Klasse speichern</button>
      <p class="small">Die neue App zeigt Sandokan bereits automatisch in GSEL 2. Hier kannst du die fünf Hausaufgaben dauerhaft der Klasse zuweisen und die beiden alten Piraten-Hausaufgaben ausblenden.</p>
    </div>
    <div class="card" style="margin-top:12px"><h3>Neue Inhalte anlegen</h3>
      <details class="teacherForm"><summary><strong>🧠 NotebookLM-Quiz importieren</strong></summary><p class="small">Den vollständigen JSON-Text aus NotebookLM hier einfügen. Jede Antwort sollte eine eigene Erklärung enthalten.</p><div class="formGrid"><label>Fach<select id="notebookSubject">${SUBJECTS.map(s=>`<option value="${s.id}" ${s.id==="natur"?"selected":""}>${s.icon} ${esc(s.name)}</option>`).join("")}</select></label><label>Thema<input id="notebookTopic" placeholder="z. B. Licht"></label></div><label>NotebookLM-JSON<textarea id="notebookJson" rows="10" placeholder='{"title":"…","questions":[…]}'></textarea></label>${teacherRoomChecks(defaultRooms,"notebookRoom")}<button id="importNotebookQuiz" class="primary big">Quiz importieren</button><p id="notebookMsg" class="small"></p></details>
      <details class="teacherForm"><summary><strong>🇬🇧 Englisch-Vokabel</strong></summary><div class="formGrid"><label>Englisch<input id="vocabEnglish" placeholder="z. B. school"></label><label>Deutsch<input id="vocabGerman" placeholder="z. B. die Schule"></label></div>${teacherRoomChecks(defaultRooms,"vocabRoom")}<button id="addVocabBtn" class="primary big" style="margin-top:10px">Vokabel speichern</button><p id="vocabMsg" class="small"></p></details>
      <details class="teacherForm"><summary><strong>📖 Buchseiten mit Zusammenfassung</strong></summary><div class="formGrid"><label>Fach<select id="bookSubject">${SUBJECTS.map(s=>`<option value="${s.id}">${s.icon} ${esc(s.name)}</option>`).join("")}</select></label><label>Worum geht es?<input id="bookTopic" placeholder="z. B. Ständeordnung"></label></div><label>Seitenangabe<input id="bookPages" placeholder="z. B. Seiten 42–43"></label><label>Originalseiten fotografieren oder auswählen<input id="bookFiles" type="file" accept="image/*,application/pdf" multiple></label><label>Zusammenfassung<textarea id="bookSummary" rows="6" placeholder="Einfache Zusammenfassung der Buchseiten …"></textarea></label>${teacherRoomChecks(defaultRooms,"bookRoom")}<button id="saveBookPages" class="primary big">Buchseiten speichern</button><p id="bookMsg" class="small"></p></details>
      <details class="teacherForm"><summary><strong>✏️ Hausaufgabe</strong></summary><div class="formGrid"><label>Fach<select id="homeSubject">${SUBJECTS.map(s=>`<option value="${s.id}">${s.icon} ${esc(s.name)}</option>`).join("")}</select></label><label>Thema<input id="homeTopic" placeholder="z. B. Balladen"></label><label>Aufgegeben am<input id="homeAssigned" type="date" value="${isoToday()}"></label><label>Abgabe bis<input id="homeDue" type="date"></label></div><label>Titel<input id="homeTitle" placeholder="z. B. John Maynard – Hauptteil"></label><label>Foto der Aufgabe<input id="homeFiles" type="file" accept="image/*,application/pdf" multiple></label><label>Aufgabe<textarea id="homeQuestion" rows="4" placeholder="Was soll erledigt werden?"></textarea></label><label>Hilfen – eine pro Zeile<textarea id="homeHelps" rows="4" placeholder="Erste Hilfe …&#10;Zweite Hilfe …"></textarea></label>${teacherRoomChecks(defaultRooms,"homeRoom")}<button id="saveHomework" class="primary big">Hausaufgabe speichern</button><p id="homeMsg" class="small"></p></details>
    </div>`;
    $("#contentSearch").onchange=e=>{teacherContentSearch=e.target.value;renderTeacherPane("content")};
    $("#contentFilter").onchange=e=>{teacherContentFilter=e.target.value;renderTeacherPane("content")};
    if($("#seedLibrary"))$("#seedLibrary").onclick=teacherSeedLibrary;
    $("#seedNotebookOptics").onclick=teacherSeedNotebookOptics;
    $("#seedSandokan").onclick=teacherSeedSandokan;
    $("#importNotebookQuiz").onclick=teacherImportNotebookQuiz;
    if($("#addVocabBtn"))$("#addVocabBtn").onclick=teacherAddVocab;
    $("#saveBookPages").onclick=teacherSaveBookPages;$("#saveHomework").onclick=teacherSaveHomework;
    $$(".libraryRoomToggle").forEach(x=>x.onchange=()=>teacherToggleLibraryRoom(x.dataset.itemId,x.dataset.roomId,x.checked))
  }
  if(tab==="students"){
    const suggestedCode=String(Math.floor(100000+Math.random()*900000));
    p.innerHTML=`<div class="card"><span class="sectionTitle">${esc(teacherRoom?.name||"Klasse")}</span><h3>Schüler und Eltern</h3><p class="small">Neue und neu vergebene Codes kannst du hier erneut kopieren. Ältere Codes wurden nur verschlüsselt gespeichert und müssen einmal neu vergeben werden.</p>
      ${teacherRoom?`<div class="teacherForm"><h4>Fächer für den ganzen Raum</h4><p class="small">Ohne Haken ist das Fach für alle Schüler pausiert. Inhalte und Lernstände bleiben erhalten.</p>${teacherSubjectChecks()}</div>`:""}
      ${teacherRoom?`<div class="teacherForm"><h4>Neuen Schüler anlegen</h4><label>Name oder Kürzel<input id="studentLabel" placeholder="z. B. Niklas"></label>
        <label>Persönlicher Schülercode<input id="studentCode" inputmode="numeric" maxlength="12" value="${suggestedCode}"></label>
        <button id="newStudent" class="primary big" style="margin-top:10px">Schüler anlegen</button><p id="studentCreateMsg" class="small"></p></div>`:
        `<p>Noch kein Lernraum vorhanden.</p><button id="newStudent" class="primary big">Lernraum erstellen</button>`}
      <div class="studentTable">${(state.teacher.students||[]).map(s=>{const pr=state.teacher.profiles.find(x=>x.studentId===s.id)||{},studentCode=savedTeacherAccessCode("students",s.id);
        const parents=(state.teacher.parents||[]).filter(x=>x.studentId===s.id&&x.active);
        return `<div class="libraryItem"><div class="studentRow" style="border:0;padding:0"><div><strong>${esc(s.label)}</strong><div class="small">${esc(pr.avatar||"")} ${esc(pr.nickname||"noch kein Profil")} · ${parents.length} ${parents.length===1?"Elternzugang":"Elternzugänge"}</div></div><div class="actions" style="flex:0 0 auto"><button class="ghost showParentForm" data-id="${s.id}">+ Eltern</button><button class="ghost deleteStudent" data-id="${s.id}">Löschen</button></div></div>
          <div class="teacherForm"><strong>Fächer für ${esc(s.label)}</strong><p class="small">Ohne Haken ist das Fach nur für diesen Schüler pausiert.</p>${teacherSubjectChecks(s.id)}</div>
          <div class="teacherForm"><strong>🎒 Schülercode: ${studentCode?`<code>${esc(studentCode.code)}</code>`:"nicht auslesbar"}</strong><div class="actions" style="margin-top:8px"><button class="ghost copyAccess" data-kind="students" data-id="${s.id}" ${studentCode?"":"disabled"}>Zugang kopieren</button><button class="ghost resetStudentCode" data-id="${s.id}">Code neu vergeben</button></div>${studentCode?"":'<div class="small">Der alte Code wurde nur verschlüsselt gespeichert.</div>'}</div>
          ${parents.map(x=>{const pc=savedTeacherAccessCode("parents",x.id);return `<div class="studentRow"><div><strong>👪 ${esc(x.label)}</strong><div class="small">Elterncode: ${pc?`<code>${esc(pc.code)}</code>`:"nicht auslesbar"}</div></div><div class="actions"><button class="ghost copyAccess" data-kind="parents" data-id="${x.id}" ${pc?"":"disabled"}>Kopieren</button><button class="ghost resetParentCode" data-id="${x.id}">Code neu</button></div></div>`}).join("")}
          <div class="parentForm hidden" data-parent-form="${s.id}"><label>Name/Bezeichnung<input class="parentLabel" placeholder="z. B. Mutter"></label><label>Elterncode<input class="parentAccessCode" value="${parentCode()}"></label><button class="primary big createParentAccess" data-id="${s.id}">Elternzugang erstellen</button><p class="small parentMsg"></p></div></div>`}).join("")||'<div class="small">Noch keine Schüler.</div>'}</div></div>`;
    $("#newStudent").onclick=teacherRoom?teacherCreateStudent:teacherCreateRoom;
    $$(".showParentForm").forEach(b=>b.onclick=()=>document.querySelector(`[data-parent-form="${b.dataset.id}"]`)?.classList.toggle("hidden"));
    $$(".createParentAccess").forEach(b=>b.onclick=()=>teacherCreateParentAccess(b.dataset.id));
    $$(".copyAccess").forEach(b=>b.onclick=()=>copyTeacherAccess(b.dataset.kind,b.dataset.id));
    $$(".resetStudentCode").forEach(b=>b.onclick=()=>teacherResetStudentCode(b.dataset.id));
    $$(".resetParentCode").forEach(b=>b.onclick=()=>teacherResetParentCode(b.dataset.id));
    $$(".deleteStudent").forEach(b=>b.onclick=()=>teacherDeleteStudent(b.dataset.id));
    $$(".roomSubjectToggle").forEach(x=>x.onchange=()=>teacherSetRoomSubject(x.dataset.subjectId,x.checked));
    $$(".studentSubjectToggle").forEach(x=>x.onchange=()=>teacherSetStudentSubject(x.dataset.studentId,x.dataset.subjectId,x.checked))
  }
  if(tab==="progress"){
    const prog=state.teacher.progress||{};
    p.innerHTML=(state.teacher.students||[]).map(s=>{
      const arr=(state.teacher.items||DEFAULT_CONTENT).filter(i=>subjectEnabledForStudent(s.id,i.subject)),d=arr.filter(i=>i.kind!=="quiz"&&prog?.[s.id]?.[i.id]?.status==="completed").length,total=arr.filter(i=>i.kind!=="quiz").length;
      return `<div class="card" style="margin-bottom:10px"><h3>${esc(s.label)}</h3><div class="kpiGrid"><div class="kpi"><strong>${d}/${total}</strong><span class="small">erledigt</span></div>
        <div class="kpi"><strong>${Object.values(prog?.[s.id]||{}).filter(x=>x?.rewarded).length}</strong><span class="small">Inselpunkte</span></div></div></div>`}).join("")||'<div class="card">Noch keine Schüler.</div>'
  }
  if(tab==="online"){
    p.innerHTML=`<div class="card"><h3>${teacherRoom?esc(teacherRoom.name):"Noch keine Klasse"}</h3>${teacherRoom?`<div class="liveCode">${esc(teacherRoom.publicCode)}</div><p class="small">Diesen Lernraum-Code bekommen Schüler und Eltern.</p><div class="teacherForm"><h4>Klasse benennen</h4><label>Klassenname<input id="renameRoomName" value="${esc(teacherRoom.name||"")}" placeholder="z. B. 7e"></label><button id="renameRoom" class="ghost big">Namen speichern</button><p id="renameRoomMsg" class="small"></p></div><button id="refreshTeacher" class="ghost big">Daten aktualisieren</button>`:""}
      <div class="teacherForm"><h4>Neue Klasse / neuen Lernraum erstellen</h4><label>Name der Klasse<input id="newRoomName" placeholder="z. B. 7e"></label><button id="createRoom" class="primary big">Klasse erstellen</button><p id="createRoomMsg" class="small"></p></div></div>`;
    $("#createRoom").onclick=teacherCreateRoom;if($("#refreshTeacher"))$("#refreshTeacher").onclick=teacherPull;if($("#renameRoom"))$("#renameRoom").onclick=teacherRenameRoom
  }
  if(tab==="live"){
    const items=(state.teacher.items?.length?state.teacher.items:DEFAULT_CONTENT).filter(i=>roomSubjectEnabled(i.subject));
    const topics=[...new Map(items.filter(i=>i.kind==="quiz").map(i=>[`${i.subject}|${i.topic}`,{subject:i.subject,topic:i.topic}])).values()];
    p.innerHTML=`<div class="card"><h3>⚡ Live-Quiz</h3><p class="small">Wie bei einem Klassenquiz: gleicher Fragensatz, Zeit läuft, richtige schnelle Antworten bringen mehr Punkte.</p>
      <label>Thema<select id="liveTopic">${topics.map(x=>`<option value="${x.subject}|${esc(x.topic)}">${esc(subjectMeta(x.subject).name)} · ${esc(x.topic)}</option>`).join("")}</select></label>
      <button id="startLiveTeacher" class="primary big" ${teacherRoom&&topics.length?"":"disabled"}>Live-Quiz erstellen</button><div id="teacherLiveArea"></div></div>`;
    $("#startLiveTeacher").onclick=teacherStartLiveQuiz
  }
  if(tab==="test"){
    p.innerHTML=`<div class="card"><h3>🧪 Schüleransicht testen</h3><p>Hier kannst du alle Fächer, Übungen, Quizze und das Spiel ausprobieren.</p>
      <p class="small">Der Test beginnt mit 0 Punkten. Nichts davon wird als echter Lernstand gespeichert.</p>
      <button id="startTeacherTest" class="primary big">Schüleransicht öffnen</button></div>`;
    $("#startTeacherTest").onclick=startTeacherTest
  }
}

function startTeacherTest(){
  teacherTestMode=true;
  teacherTestReturnSession=studentSession;
  role="student";
  studentSession={demo:true,teacherTest:true};
  state.student={id:"teacher-test",label:"Test-Schüler"};
  state.items=withCurrentGsel2SomaliaPiracy(withCurrentGsel1Grundherrschaft(withCurrentNatureLessons(withCurrentSandokan((state.teacher.items?.length?state.teacher.items:DEFAULT_CONTENT).filter(i=>roomSubjectEnabled(i.subject)).map(x=>normalizeBuiltInTopic(structuredClone(x)))))));
  state.progress={};
  state.profile={nickname:"Test",avatar:"🦊",games_spent:0,game_best:0};
  state.currentSubject=null;state.currentTopic=null;state.practice=null;state.quiz=null;state.live=null;
  $("#teacherLogoutBtn").classList.remove("hidden");
  $("#teacherLogoutBtn").textContent="← Lehreransicht";
  $("#teacherLogoutBtn").onclick=exitTeacherTest;
  openStudentHome()
}

async function exitTeacherTest(){
  ["#workDialog","#profileDialog","#gameDialog","#liveDialog"].forEach(closeDialog);
  teacherTestMode=false;
  role="teacher";
  studentSession=teacherTestReturnSession;
  teacherTestReturnSession=null;
  state.student=null;state.items=[];state.progress={};state.profile=null;
  state.currentSubject=null;state.currentTopic=null;state.practice=null;state.quiz=null;state.live=null;
  $("#gameTopBtn").classList.add("hidden");
  $("#teacherLogoutBtn").textContent="Abmelden";
  $("#teacherLogoutBtn").onclick=teacherLogout;
  await openTeacher()
}
function stableTextId(text){
  let hash=2166136261;
  for(const char of String(text)){hash^=char.charCodeAt(0);hash=Math.imul(hash,16777619)}
  return (hash>>>0).toString(36)
}
function parseNotebookQuizJson(raw){
  const cleaned=String(raw||"").trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");
  const data=JSON.parse(cleaned);
  if(!data||typeof data!=="object"||!Array.isArray(data.questions)||!data.questions.length)throw new Error("Keine Fragen gefunden.");
  if(data.questions.length>50)throw new Error("Bitte höchstens 50 Fragen auf einmal importieren.");
  const questions=data.questions.map((question,index)=>{
    if(!question||typeof question.question!=="string"||!question.question.trim())throw new Error(`Frage ${index+1} enthält keinen Fragetext.`);
    if(!Array.isArray(question.answers)||question.answers.length<2||question.answers.length>6)throw new Error(`Frage ${index+1} benötigt zwei bis sechs Antworten.`);
    const answers=question.answers.map((answer,answerIndex)=>{
      if(!answer||typeof answer.text!=="string"||!answer.text.trim())throw new Error(`Antwort ${answerIndex+1} bei Frage ${index+1} ist leer.`);
      if(typeof answer.explanation!=="string"||!answer.explanation.trim())throw new Error(`Bei Frage ${index+1} fehlt eine Erklärung.`);
      return {text:answer.text.trim(),correct:answer.correct===true,explanation:answer.explanation.trim()}
    });
    if(answers.filter(answer=>answer.correct).length!==1)throw new Error(`Frage ${index+1} muss genau eine richtige Antwort haben.`);
    return {question:question.question.trim(),answers}
  });
  return {title:String(data.title||"NotebookLM-Quiz").trim()||"NotebookLM-Quiz",questions}
}
async function teacherImportNotebookQuiz(){
  const msg=$("#notebookMsg"),button=$("#importNotebookQuiz"),subject=$("#notebookSubject")?.value,raw=$("#notebookJson")?.value;
  try{
    const quiz=parseNotebookQuizJson(raw),topic=$("#notebookTopic")?.value.trim()||quiz.title,roomIds=selectedRoomIds(".notebookRoom");
    if(!roomIds.length)throw new Error("Bitte mindestens eine Klasse auswählen.");
    button.disabled=true;msg.textContent=`${quiz.questions.length} Fragen werden gespeichert …`;
    for(const [index,question] of quiz.questions.entries()){
      const correct=question.answers.findIndex(answer=>answer.correct);
      const item={id:`quiz-${subject}-${stableTextId(`${topic}|${question.question}`)}`,subject,topic,kind:"quiz",type:"mcq",category:"learning",title:`${quiz.title} · Frage ${index+1}`,question:question.question,options:question.answers.map(answer=>answer.text),correct,explanations:question.answers.map(answer=>answer.explanation),source:"NotebookLM"};
      await rpc("lerninsel_teacher_library_upsert",{p_item:item,p_room_ids:roomIds},true)
    }
    toast(`✓ ${quiz.questions.length} Quizfragen importiert.`);await teacherPull()
  }catch(error){msg.textContent=error?.message||"Das Quiz konnte nicht importiert werden.";if(button)button.disabled=false}
}
async function teacherAddVocab(){
  const en=$("#vocabEnglish")?.value.trim(),de=$("#vocabGerman")?.value.trim(),msg=$("#vocabMsg");
  if(!en||!de){if(msg)msg.textContent="Bitte Englisch und Deutsch ausfüllen.";return}
  const v={id:"e-custom-"+uid(),en,de,topic:"Vokabeln & Sätze"};
  if(msg)msg.textContent="Vokabel wird gespeichert …";
  try{await teacherLibraryUpsert(vocabItem(v),selectedRoomIds(".vocabRoom"));toast("✓ Vokabel gespeichert.")}catch(e){if(msg)msg.textContent="Speichern nicht möglich. Bitte zuerst die v9-SQL-Datei in Supabase ausführen."}
}
async function teacherCreateRoom(){
  const input=$("#newRoomName"),name=input?.value.trim();
  if(!input){teacherActiveTab="online";renderTeacher();return}
  if(!name){$("#createRoomMsg").textContent="Bitte einen Klassennamen eingeben.";return}
  try{
    const code=roomCode(),id=await rpc("lerninsel_create_room",{p_name:name,p_public_code:code},true);
    teacherRoom={roomId:id,publicCode:code,name};localStorage.setItem(KEYS.teacherRoom,JSON.stringify(teacherRoom));toast("✓ Klasse erstellt: "+name);await openTeacher()
  }catch(e){$("#createRoomMsg").textContent="Klasse konnte nicht erstellt werden."}
}
async function teacherRenameRoom(){
  const name=$("#renameRoomName")?.value.trim(),msg=$("#renameRoomMsg");if(!name){if(msg)msg.textContent="Bitte einen Klassennamen eingeben.";return}
  try{await rpc("lerninsel_teacher_rename_room",{p_room_id:teacherRoom.roomId,p_name:name},true);teacherRoom.name=name;localStorage.setItem(KEYS.teacherRoom,JSON.stringify(teacherRoom));toast("✓ Klassenname gespeichert.");await openTeacher()}
  catch(e){if(msg)msg.textContent="Name konnte nicht gespeichert werden. Bitte die v9-SQL-Datei prüfen."}
}
async function teacherLibraryUpsert(item,roomIds){
  await rpc("lerninsel_teacher_library_upsert",{p_item:item,p_room_ids:roomIds||[]},true);
  await teacherPull()
}
async function teacherSeedLibrary(){
  if(!teacherRoom)return;
  try{await rpc("lerninsel_teacher_library_seed",{p_items:DEFAULT_CONTENT,p_room_id:teacherRoom.roomId},true);toast("✓ Lerninhalte übernommen.");await teacherPull()}
  catch(e){toast("Bitte zuerst supabase_v9_klassen_inhalte.sql in Supabase ausführen.")}
}
async function teacherSeedNotebookOptics(){
  if(!teacherRoom)return;
  const items=DEFAULT_CONTENT.filter(item=>item.subject==="natur"||item.id.startsWith("g1-staende-")||item.id.startsWith("g1-grundherrschaft-")||item.id.startsWith("g1-juedisch-")||item.id.startsWith("g1-migration-")||item.id.startsWith("g2-sandokan-")||(item.id.startsWith("g2-somalia-piracy-")||item.id.startsWith("g2-exam-")));
  try{
    await rpc("lerninsel_teacher_library_seed",{p_items:items,p_room_id:teacherRoom.roomId},true);
    await teacherPull();
    const homeworkLoaded=(state.teacher.items||[]).some(item=>item.id==="g1-staende-homework-aufgabe5-s13");
    if(homeworkLoaded){toast("✓ Neue Natur- und GSEL-Inhalte übernommen (inkl. Sandokan und Somalia).")}
    else{alert("Die GSEL-Hausaufgabe ist noch nicht in der aktuellen Klasse angekommen. Bitte die Seite einmal neu laden und danach erneut auf den Aktualisieren-Knopf tippen.")}
  }catch(error){alert("Die neuen Inhalte konnten nicht übernommen werden. Bitte prüfen, ob du im Lehrerbereich angemeldet bist, und versuche es erneut.")}
}
async function teacherSeedSandokan(){
  if(!teacherRoom)return;
  const items=SANDOKAN_CONTENT;
  try{
    await rpc("lerninsel_teacher_library_seed",{p_items:items,p_room_id:teacherRoom.roomId},true);
    await teacherPull();
    const got=items.filter(item=>item.kind==="lesson"||item.kind==="homework")
      .every(item=>(state.teacher.items||[]).some(saved=>saved.id===item.id));
    if(!got){alert("Sandokan ist noch nicht vollständig in dieser Klasse angekommen. Bitte erneut versuchen.");return}
    // Remove only room assignments. No old content or student progress is deleted.
    let retired=0;
    for(const oldId of RETIRED_PIRATE_HOMEWORK){
      const entry=(state.teacher.library||[]).find(e=>e.item?.id===oldId);
      if(entry?.roomIds?.includes(teacherRoom.roomId)){
        await rpc("lerninsel_teacher_library_upsert",{
          p_item:entry.item,
          p_room_ids:entry.roomIds.filter(id=>id!==teacherRoom.roomId)
        },true);
        retired++;
      }
    }
    if(retired)await teacherPull();
    toast("✓ Sandokan übernommen, alte Piraten-Hausaufgaben ausgeblendet.");
  }catch(error){alert("Die dauerhafte Übernahme ist fehlgeschlagen. In der Schüleransicht sind die aktuellen Sandokan-Inhalte trotzdem sichtbar, sobald die neuen App-Dateien geladen sind.")}
}
async function teacherSyncDefault(){return teacherSeedLibrary()}
async function teacherToggleLibraryRoom(itemId,roomId,checked){
  const entry=(state.teacher.library||[]).find(e=>e.item?.id===itemId);if(!entry)return;
  const ids=new Set(entry.roomIds||[]);if(checked)ids.add(roomId);else ids.delete(roomId);
  try{await teacherLibraryUpsert(entry.item,[...ids]);toast(checked?"✓ Inhalt eingeblendet.":"✓ Inhalt ausgeblendet, aber nicht gelöscht.")}catch(e){toast("Zuweisung konnte nicht gespeichert werden.");await teacherPull()}
}
async function teacherSetRoomSubject(subjectId,active){
  if(!teacherRoom)return;
  try{
    await rpc("lerninsel_teacher_set_room_subject",{p_room_id:teacherRoom.roomId,p_subject_id:subjectId,p_active:active},true);
    toast(active?"✓ Fach für den Raum fortgesetzt.":"✓ Fach für den Raum pausiert.");await teacherPull()
  }catch(e){toast("Fach konnte nicht geändert werden. Bitte zuerst die neue SQL-Datei ausführen.");await teacherPull()}
}
async function teacherSetStudentSubject(studentId,subjectId,active){
  if(!teacherRoom)return;
  try{
    await rpc("lerninsel_teacher_set_student_subject",{p_room_id:teacherRoom.roomId,p_student_id:studentId,p_subject_id:subjectId,p_active:active},true);
    toast(active?"✓ Fach für den Schüler fortgesetzt.":"✓ Fach für den Schüler pausiert.");await teacherPull()
  }catch(e){toast("Fach konnte nicht geändert werden. Bitte zuerst die neue SQL-Datei ausführen.");await teacherPull()}
}
function fileAsDataUrl(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})}
async function fileToStoredPage(file){
  if(file.type==="application/pdf"){
    if(file.size>5*1024*1024)throw new Error("PDF ist größer als 5 MB.");
    return {name:file.name,type:file.type,dataUrl:await fileAsDataUrl(file)}
  }
  const raw=await fileAsDataUrl(file);
  const img=await new Promise((resolve,reject)=>{const x=new Image();x.onload=()=>resolve(x);x.onerror=reject;x.src=raw});
  const max=1600,scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement("canvas");
  canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);
  return {name:file.name.replace(/\.[^.]+$/,"")+".jpg",type:"image/jpeg",dataUrl:canvas.toDataURL("image/jpeg",.8)}
}
async function storedPagesFromInput(selector,msg){
  const files=[...($(selector)?.files||[])];if(!files.length)throw new Error("Bitte mindestens eine Originalseite auswählen.");
  if(files.length>6)throw new Error("Bitte höchstens sechs Seiten auf einmal auswählen.");
  if(msg)msg.textContent="Originalseiten werden vorbereitet …";
  const pages=[];for(const f of files)pages.push(await fileToStoredPage(f));return pages
}
async function teacherSaveBookPages(){
  const subject=$("#bookSubject").value,topic=$("#bookTopic").value.trim(),sourcePages=$("#bookPages").value.trim(),summary=$("#bookSummary").value.trim(),msg=$("#bookMsg");
  if(!topic||!summary){msg.textContent="Bitte Thema und Zusammenfassung ausfüllen.";return}
  try{
    const originalPages=await storedPagesFromInput("#bookFiles",msg);
    const item={id:"book-"+uid(),subject,topic,kind:"lesson",type:"lesson",category:"bookpages",title:`Buchseiten – ${topic}`,summary:`Originalseiten und Zusammenfassung${sourcePages?` · ${sourcePages}`:""}`,sourcePages,originalPages,sections:[{heading:"Zusammenfassung",text:summary}],memory:"Die Originalseiten bleiben zusammen mit dieser Zusammenfassung gespeichert."};
    await teacherLibraryUpsert(item,selectedRoomIds(".bookRoom"));toast("✓ Buchseiten gespeichert.")
  }catch(e){msg.textContent=e.message||"Buchseiten konnten nicht gespeichert werden."}
}
async function teacherSaveHomework(){
  const subject=$("#homeSubject").value,topic=$("#homeTopic").value.trim(),assignedDate=$("#homeAssigned").value,dueDate=$("#homeDue").value,title=$("#homeTitle").value.trim(),question=$("#homeQuestion").value.trim(),msg=$("#homeMsg");
  if(!topic||!assignedDate||!title||!question){msg.textContent="Bitte Fach, Thema, Aufgabedatum, Titel und Aufgabe ausfüllen.";return}
  try{
    const originalPages=await storedPagesFromInput("#homeFiles",msg),helps=$("#homeHelps").value.split(/\n+/).map(x=>x.trim()).filter(Boolean);
    const item={id:"home-"+uid(),subject,topic,kind:"homework",type:"writing",category:"homework",title:`Hausaufgabe – ${title}`,summary:homeworkDateText({assignedDate,dueDate}),assignedDate,dueDate,originalPages,question,helps,bullets:[],finalText:""};
    await teacherLibraryUpsert(item,selectedRoomIds(".homeRoom"));toast("✓ Hausaufgabe gespeichert.")
  }catch(e){msg.textContent=e.message||"Hausaufgabe konnte nicht gespeichert werden."}
}
async function teacherCreateStudent(){
  const label=$("#studentLabel")?.value.trim(),code=$("#studentCode")?.value.trim(),msg=$("#studentCreateMsg"),button=$("#newStudent");
  if(!label){if(msg)msg.textContent="Bitte einen Namen oder ein Kürzel eingeben.";return}
  if(!code||code.length<4){if(msg)msg.textContent="Bitte einen Schülercode mit mindestens vier Zeichen eingeben.";return}
  if(button)button.disabled=true;if(msg)msg.textContent="Schüler wird angelegt …";
  try{
    const studentId=await rpc("lerninsel_teacher_upsert_student",{p_room_id:teacherRoom.roomId,p_student_id:null,p_label:label,p_student_code:code},true);
    saveTeacherAccessCode("students",studentId,{code,label});
    alert(`Schülerzugang für ${label}\n\nKlasse: ${teacherRoom.name}\nLernraum: ${teacherRoom.publicCode}\nSchülercode: ${code}\n\nBitte die beiden Codes jetzt weitergeben.`);await teacherPull()
  }catch(e){const reason=e?.message?` (${e.message})`:"";if(msg)msg.textContent="Schüler konnte nicht angelegt werden"+reason;toast("Schüler konnte nicht angelegt werden.");if(button)button.disabled=false}
}
async function teacherDeleteStudent(id){
  if(!confirm("Schüler wirklich löschen?"))return;
  try{
    const parentIds=(state.teacher.parents||[]).filter(x=>x.studentId===id).map(x=>x.id);
    await rpc("lerninsel_teacher_delete_student",{p_room_id:teacherRoom.roomId,p_student_id:id},true);
    deleteTeacherAccessCode("students",id);parentIds.forEach(x=>deleteTeacherAccessCode("parents",x));await teacherPull()
  }catch{toast("Löschen fehlgeschlagen.")}
}
async function teacherCreateParentAccess(studentId){
  const form=document.querySelector(`[data-parent-form="${studentId}"]`),label=form?.querySelector(".parentLabel")?.value.trim(),code=form?.querySelector(".parentAccessCode")?.value.trim(),msg=form?.querySelector(".parentMsg");
  if(!label){if(msg)msg.textContent="Bitte eine Bezeichnung eingeben, zum Beispiel Mutter oder Vater.";return}
  if(!code||code.length<6){if(msg)msg.textContent="Der Elterncode ist zu kurz.";return}
  try{
    const parentId=await rpc("lerninsel_teacher_create_parent_access",{p_room_id:teacherRoom.roomId,p_student_id:studentId,p_label:label,p_parent_code:code},true);
    saveTeacherAccessCode("parents",parentId,{code,label,studentId});
    alert(`Elternzugang für ${label}\n\nKlasse: ${teacherRoom.name}\nLernraum: ${teacherRoom.publicCode}\nElterncode: ${code}\n\nBitte den Code jetzt weitergeben.`);await teacherPull()
  }catch(e){if(msg)msg.textContent="Elternzugang konnte nicht erstellt werden. Bitte die v9-SQL-Datei prüfen."}
}
async function teacherResetStudentCode(studentId){
  const student=(state.teacher.students||[]).find(x=>x.id===studentId);if(!student)return;
  if(!confirm("Für "+student.label+" einen neuen Schülercode vergeben? Der alte Code funktioniert danach nicht mehr."))return;
  const code=String(Math.floor(100000+Math.random()*900000));
  try{
    await rpc("lerninsel_teacher_upsert_student",{p_room_id:teacherRoom.roomId,p_student_id:studentId,p_label:student.label,p_student_code:code},true);
    saveTeacherAccessCode("students",studentId,{code,label:student.label});
    alert("Neuer Schülercode für "+student.label+": "+code);await teacherPull()
  }catch(e){toast("Schülercode konnte nicht neu vergeben werden.")}
}
async function teacherResetParentCode(parentId){
  const parent=(state.teacher.parents||[]).find(x=>x.id===parentId);if(!parent)return;
  if(!confirm("Für "+parent.label+" einen neuen Elterncode vergeben? Der alte Code funktioniert danach nicht mehr."))return;
  const code=parentCode();
  try{
    await rpc("lerninsel_teacher_reset_parent_access",{p_room_id:teacherRoom.roomId,p_parent_id:parentId,p_parent_code:code},true);
    saveTeacherAccessCode("parents",parentId,{code,label:parent.label,studentId:parent.studentId});
    alert("Neuer Elterncode für "+parent.label+": "+code);await teacherPull()
  }catch(e){toast("Bitte zuerst die beigefügte SQL-Datei für die Code-Verwaltung in Supabase ausführen.")}
}

/* Live quiz: polling, Supabase migration required */
async function teacherStartLiveQuiz(){
  const [subject,topic]=$("#liveTopic").value.split("|"),code=quizCode();
  try{
    const r=await rpc("lerninsel_teacher_live_start",{p_room_id:teacherRoom.roomId,p_subject:subject,p_topic:topic,p_game_code:code,p_seconds:15},true);
    state.live={sessionId:r.session_id||r.sessionId,gameCode:code,teacher:true};renderTeacherLiveControl();startTeacherLivePolling()
  }catch(e){toast("Live-Quiz benötigt noch die v8-Supabase-Erweiterung.")}
}
let teacherLiveTimer=null;
function startTeacherLivePolling(){clearInterval(teacherLiveTimer);teacherLiveTimer=setInterval(renderTeacherLiveControl,1000)}
async function renderTeacherLiveControl(){
  if(!state.live?.teacher)return;const el=$("#teacherLiveArea");if(!el)return;
  try{
    const r=await rpc("lerninsel_teacher_live_state",{p_session_id:state.live.sessionId},true);
    const players=r.players||[];
    el.innerHTML=`<div class="liveCode">${esc(state.live.gameCode)}</div><p class="small">Spielcode</p>
      <div class="rankList">${players.map((x,n)=>`<div class="rankRow"><span>${n+1}. ${esc(x.avatar||"")} ${esc(x.nickname||x.label||"Spieler")}</span><strong>${x.score||0}</strong></div>`).join("")||'<div class="small">Warte auf Spieler …</div>'}</div>
      <div class="actions" style="margin-top:10px">
       ${r.status==="lobby"?'<button id="liveNext" class="primary">Erste Frage</button>':r.status==="question"?'<button id="liveReveal" class="primary">Antwort zeigen</button>':r.status==="reveal"?'<button id="liveNext" class="primary">Nächste Frage</button>':""}
       ${r.status!=="finished"?'<button id="liveFinish" class="ghost">Beenden</button>':""}
      </div>
      ${r.question?`<div class="lessonSection"><strong>${esc(r.question.question||"")}</strong><div class="small">Status: ${esc(r.status)}</div></div>`:""}`;
    if($("#liveNext"))$("#liveNext").onclick=()=>rpc("lerninsel_teacher_live_next",{p_session_id:state.live.sessionId},true).then(renderTeacherLiveControl);
    if($("#liveReveal"))$("#liveReveal").onclick=()=>rpc("lerninsel_teacher_live_reveal",{p_session_id:state.live.sessionId},true).then(renderTeacherLiveControl);
    if($("#liveFinish"))$("#liveFinish").onclick=()=>rpc("lerninsel_teacher_live_finish",{p_session_id:state.live.sessionId},true).then(()=>{clearInterval(teacherLiveTimer);renderTeacherLiveControl()})
  }catch{}
}
function renderLiveJoin(){
  $("#liveInside").innerHTML=`<span class="sectionTitle">Live-Quiz</span><h2>Spielcode eingeben</h2>
    <label>6-stelliger Spielcode<input id="liveCodeInput" inputmode="numeric" maxlength="6"></label>
    <button id="joinLiveBtn" class="primary big">Beitreten</button><p id="liveJoinMsg" class="small"></p>`;
  addDialogClose("#liveDialog",leaveLiveDialog);
  $("#liveDialog").showModal();
  $("#joinLiveBtn").onclick=async()=>{
    const code=$("#liveCodeInput").value.trim();
    try{
      const r=await rpc("lerninsel_student_live_join",{p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode,p_game_code:code});
      state.live={gameCode:code,sessionId:r.session_id||r.sessionId,teacher:false,lastQuestion:-1};renderStudentLive();startStudentLivePolling()
    }catch{$("#liveJoinMsg").textContent="Spiel nicht gefunden oder Zugang nicht möglich."}
  }
}
let studentLiveTimer=null;
function startStudentLivePolling(){clearInterval(studentLiveTimer);studentLiveTimer=setInterval(renderStudentLive,700)}
async function renderStudentLive(){
  if(!state.live||state.live.teacher)return;
  try{
    const r=await rpc("lerninsel_student_live_state",{p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode,p_game_code:state.live.gameCode});
    if(r.status==="lobby"){
      $("#liveInside").innerHTML=`<div style="text-align:center"><span class="sectionTitle">Live-Quiz</span><h2>Du bist dabei!</h2><div class="liveCode">${esc(state.live.gameCode)}</div><p>Warte, bis das Quiz startet.</p></div>`;addDialogClose("#liveDialog",leaveLiveDialog);return
    }
    if(r.status==="question"){
      const q=r.question||{};const idx=r.current_index??0;
      if(state.live.lastQuestion!==idx){
        state.live.lastQuestion=idx;
        state.live.optionMaps??={};
        const shown=state.live.optionMaps[idx]||(state.live.optionMaps[idx]=shuffledOptions(q.options||[]));
        $("#liveInside").innerHTML=`<div class="sessionHead"><span>Frage ${idx+1}</span><span id="liveRemain">${Math.max(0,Math.ceil(r.remaining||0))}</span></div>
          <div class="question">${esc(q.question||"")}</div>${shown.map(o=>`<button class="choice quizOption liveAnswer" data-opt="${o.originalIndex}">${esc(o.text)}</button>`).join("")}
          <div id="liveAnswerMsg"></div>`;
        addDialogClose("#liveDialog",leaveLiveDialog);
        $$(".liveAnswer").forEach(b=>b.onclick=async()=>{if(state.live.answered===idx)return;state.live.answered=idx;$$(".liveAnswer").forEach(x=>x.disabled=true);
          try{const a=await rpc("lerninsel_student_live_answer",{p_public_code:studentSession.roomCode,p_student_code:studentSession.studentCode,p_game_code:state.live.gameCode,p_option_index:+b.dataset.opt});
            $("#liveAnswerMsg").innerHTML=`<div class="feedback ${a.correct?"ok":"no"}">${a.correct?`✓ Richtig · +${a.points} Punkte`:"Antwort gespeichert."}</div>`
          }catch{$("#liveAnswerMsg").innerHTML='<div class="feedback no">Antwort konnte nicht mehr gespeichert werden.</div>'}
        })
      }
      if($("#liveRemain"))$("#liveRemain").textContent=Math.max(0,Math.ceil(r.remaining||0));return
    }
    if(r.status==="reveal"){
      const rank=r.rank||null;
      $("#liveInside").innerHTML=`<div style="text-align:center"><span class="sectionTitle">Zwischenstand</span><h2>${r.was_correct?"✓ Richtig":"Nächste Runde"}</h2>
        <div class="scoreBig">${r.score||0} Punkte</div>${rank?`<p>Platz ${rank}</p>`:""}<p class="small">Warte auf die nächste Frage.</p></div>`;addDialogClose("#liveDialog",leaveLiveDialog);return
    }
    if(r.status==="finished"){
      clearInterval(studentLiveTimer);$("#liveInside").innerHTML=`<div style="text-align:center"><span class="sectionTitle">Live-Quiz beendet</span><div class="scoreBig">${r.score||0}</div><p>Punkte · Platz ${r.rank||"-"}</p>
        <button id="closeLiveDone" class="primary big">Fertig</button></div>`;addDialogClose("#liveDialog",leaveLiveDialog);$("#closeLiveDone").onclick=leaveLiveDialog
    }
  }catch{}
}

$("#resetDeviceBtn").onclick=resetDevice;
boot();


(function addSoftModernStyles(){
 const st=document.createElement("style");st.id="softModern20260917";st.textContent=`
 :root{--softLilac:#f2efff;--softBlue:#eef6ff;--softGold:#fff7df}
 .card,.topicSection,.lessonSection,.homeworkIntro,.stepBox,.finalBox{border-radius:22px!important;box-shadow:0 8px 28px rgba(46,66,95,.055)!important}
 .topicSections{gap:16px}.topicSection{border:1px solid #e7ebf2!important}.primary,.ghost,.choice{border-radius:14px!important}
 .softPanel{background:linear-gradient(135deg,#eef6ff,#f5f2ff);border:1px solid #dde7f5;border-radius:20px;padding:16px;margin:14px 0;line-height:1.55}.softPanel li{margin:6px 0}
 .checkStrip{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.checkStrip span{background:#eef8ef;border:1px solid #d8eddc;border-radius:999px;padding:6px 10px;font-size:.88rem}
 .writeLabel textarea{margin-top:8px;min-height:180px;border-radius:16px!important;border:1px solid #cfdbea!important;padding:14px!important;line-height:1.55}
 .softDiagram{background:linear-gradient(135deg,#f7fbff,#f6f3ff)!important}.learnSvg{display:block;width:100%;height:auto;max-height:360px}.memoryGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.memoryGrid b{background:white;border:1px solid #dfe7f1;border-radius:14px;padding:10px;text-align:center}
 @media(max-width:680px){.card,.topicSection,.lessonSection{border-radius:18px!important}.topicSections{display:block}.topicSection{margin-bottom:12px}.memoryGrid{grid-template-columns:1fr}.learnSvg{max-height:250px}.softPanel{padding:13px}.checkStrip span{font-size:.8rem}.actions{display:grid;grid-template-columns:1fr}.actions button{width:100%}.writeLabel textarea{min-height:220px}.lessonSection{overflow-x:auto}}
 `;document.head.appendChild(st)
})();
