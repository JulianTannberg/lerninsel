(()=>{
const prefix="n-eco-baumstamm-", topic="Der Baumstamm";
const unit=[];
function add(id,kind,type,data){
  unit.push({subject:"natur",topic,id:prefix+id,kind,type,...data});
}
add("lesen","lesson","lesson",{
 title:"Der Baumstamm – einfach erklärt",summary:"Buch S. 60 und 61 · Aufbau, Transport und Wachstum",
 sections:[
 ["1 und 2 · Von außen nach innen","Die Borke ist die raue Schutzschicht. Darunter liegt der Bast. Borke und Bast bilden zusammen die Rinde.\nDann kommt das Kambium. Es ist sehr dünn. Hier entstehen neue Zellen.\nWeiter innen liegt das Holz. Es macht den Stamm stabil. Markstrahlen verlaufen von innen nach außen. Sie speichern und verteilen Nährstoffe."],
 ["3a und 3b · Was wird wohin transportiert?","↑ Gefäße im Holz leiten Wasser und Mineralsalze von den Wurzeln zu den Blättern. Wenn Wasser an den Blättern verdunstet, wird Wasser nach oben gezogen.\n↓ Siebröhren im Bast transportieren Zucker aus den Blättern zu Stellen, die ihn brauchen oder speichern. Das sind zum Beispiel die Wurzeln oder junge Triebe."],
 ["3c · Was ist gleich? Was ist anders?","Beide bestehen aus Zellen, die wie eine lange Röhre übereinanderliegen.\nGefäße sind weiter. Ihre Zellen sind tot. Die Wände sind fest und verholzt. Die Endwände sind offen.\nSiebröhren sind enger. Ihre Zellen leben. Die Endwände haben kleine Löcher wie ein Sieb."],
 ["4 · Wie wird der Stamm dicker?","Im Kambium teilen sich Zellen. Nach außen entsteht neuer Bast. Nach innen entsteht neues Holz. Das jüngste Holz liegt direkt am Kambium.\nIm Frühjahr brauchen die neuen Blätter viel Wasser. Das helle Frühholz hat weite Gefäße. Später entstehen engere Gefäße. Dieses Spätholz ist dunkler. Zusammen bilden sie einen Jahresring."],
 ["5 · Wie alt ist ein Balken?","In trockenen Jahren wächst ein Baum oft weniger. Der Ring bleibt schmal. In guten Jahren wird er oft breiter. Bäume derselben Gegend zeigen häufig ähnliche Muster.\nFachleute vergleichen die Folge breiter und schmaler Ringe im Balken mit bekannten Ringmustern. Ist der letzte Ring unter der Rinde erhalten, lässt sich oft das Fälljahr bestimmen. So kann man die Bauzeit schätzen. Der Balken könnte auch später benutzt worden sein."]
 ].map(([heading,text])=>({heading,text})),
 memory:"Borke → Bast → Kambium → Holz. Ein heller und ein dunkler Teil ergeben zusammen einen Jahresring."
});
add("bild","practice","treeLabels",{title:"Den Baumstamm beschriften",question:"Wo gehören die neun Begriffe hin?"});
[
 ["Welche Reihenfolge stimmt von außen nach innen?","Borke, Bast, Kambium, Holz","Bast, Borke, Holz, Kambium","Holz, Kambium, Bast, Borke"],
 ["Was bildet zusammen die Rinde?","Borke und Bast","Bast und Kambium","Frühholz und Spätholz"],
 ["Welche zwei Transportsysteme hat der Baum?","Gefäße und Siebröhren","Borke und Bast","Markstrahlen und Jahresringe"],
 ["Was leiten die Gefäße im Holz nach oben?","Wasser und Mineralsalze","Zucker aus den Blättern","Luft aus der Borke"],
 ["Wie kommt Zucker aus den Blättern zu den Wurzeln?","Durch Siebröhren im Bast","Durch die Borke","Durch Gefäße im Holz"],
 ["Wie unterscheiden sich die Röhren?","Gefäße sind weiter. Siebröhren haben Siebplatten.","Gefäße haben Siebplatten. Siebröhren sind weiter.","Beide haben geschlossene Endwände."],
 ["Wie wächst der Stamm in die Dicke?","Das Kambium bildet innen Holz und außen Bast.","Die Borke bildet innen Holz.","Die Wurzeln schieben Holz nach oben."],
 ["Warum sind die Gefäße im Frühholz weit?","Neue Blätter brauchen viel Wasser.","Der Baum braucht dann kaum Wasser.","Die Borke wird im Frühling dicker."],
 ["Du siehst fünf helle und fünf dunkle Streifen im Wechsel. Wie viele ganze Jahresringe sind das?","5","10","2"],
 ["Wie findet man heraus, wann ein Baum für einen alten Balken gefällt wurde?","Man vergleicht sein Ringmuster mit bekannten Mustern.","Man zählt nur die Ringe und kennt sofort das Fälljahr.","Man misst nur die Länge des Balkens."]
].forEach(([question,...options],n)=>{
 for(const kind of ["practice","quiz"])add(kind+n,kind,"mcq",{title:question,question,options,correct:0});
});
DEFAULT_CONTENT.push(...unit);
NATURE_0610_CONTENT.push(...unit);
if(state.items.some(i=>i.subject==="natur"))state.items=withCurrentNatureLessons(state.items);

const names=["Borke","Bast","Kambium","Rinde","Holz","Markstrahl","Spätholz","Frühholz","Jahresring"];
const positions=[[70,25],[210,25],[350,25],[70,215],[210,215],[350,215],[70,352],[210,352],[350,352]];
const bars=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
function picture(test){
 let rings="";
 for(let x=162;x<402;x+=60){
  rings+=bars(x,80,16,86,"#b76b39")+bars(x+16,80,44,86,"#f2ce90");
  for(let j=1;j<=6;j++)rings+=`<path d="M${x+j*8} 80q-4 38 0 86" stroke="#89502b" opacity=".22" fill="none"/>`;
 }
 return `<div class="treeFig"><svg viewBox="0 0 420 380" role="img" aria-label="Stammausschnitt von außen links nach innen rechts. Darunter ein vergrößerter Ring mit engen und weiten Gefäßen.">
 <defs><pattern id="barkLines" width="21" height="46" patternUnits="userSpaceOnUse"><path d="M5 0l6 15-7 11 1 20M17 7l-3 15 6 9" stroke="#422b25" stroke-width="3" fill="none"/></pattern></defs>
 ${bars(18,80,65,86,"#815945")}${bars(18,80,65,86,"url(#barkLines)")}${bars(83,80,66,86,"#e3ac60")}${bars(149,80,13,86,"#779957")}${rings}
 <path d="M93 80v86m12 0V80m14 0v86m14 0V80" stroke="#b37c3a" stroke-width="3"/>
 <path d="M163 126L402 114V128L163 133Z" fill="#ffeac4" stroke="#8c512e" stroke-width="1.5"/>
 <g stroke="#203f43" stroke-width="2" fill="none" stroke-linejoin="round">
 <path d="M70 43L49 65V100M210 43L114 66V99M350 43L155 73V99"/>
 <path d="M18 170v9H149v-9M70 179v18M162 170v9H402v-9M210 179v18M350 198L411 184V149L366 122"/>
 </g>
 <g fill="#203f43" stroke="white" stroke-width="1.5"><circle cx="49" cy="100" r="4"/><circle cx="114" cy="99" r="4"/><circle cx="155" cy="99" r="4"/><circle cx="366" cy="122" r="4"/></g>
 ${bars(18,262,103,54,"#ae6135")}${bars(121,262,162,54,"#f1cb88")}
 <g stroke="#87502c" fill="#fff1d2">
 ${Array.from({length:40},(_,i)=>`<circle cx="${25+i%10*10}" cy="${270+Math.floor(i/10)*12}" r="4"/>`).join("")}
 ${Array.from({length:12},(_,i)=>`<circle cx="${134+i%6*27}" cy="${276+Math.floor(i/6)*26}" r="11"/>`).join("")}
 </g>
 <path d="M18 259v-9H283v9M283 250H350V334M70 316v18M210 316v18" stroke="#203f43" stroke-width="2" fill="none"/>
 </svg>${positions.map(([x,y],n)=>`<button type="button" class="treeSlot" style="left:${x/4.2}%;top:${y/3.8}%" data-slot="${n}" ${test?"":"disabled"}>${test?n+1:names[n]}</button>`).join("")}</div>`;
}
const css=document.createElement("style");
css.textContent=`
.treeFig,.treeBank{width:100%;max-width:510px;margin:auto;container-type:inline-size}
.treeFig{position:relative;background:#faf7ee;border-radius:14px}
.treeFig svg{display:block;width:100%;height:auto}
.treeBank{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin:10px auto}
.treeFig .treeSlot,.treeBank button,.treeDrag{padding:0;min-width:0;min-height:0;width:31%;height:10.7%;border-radius:8px;font:bold clamp(11px,4cqw,18px) system-ui;color:#164e45;background:white;border:2px dashed #59847d;opacity:1;box-shadow:none}
.treeFig .treeSlot{position:absolute;transform:translate(-50%,-50%)}
.treeBank button,.treeDrag{width:auto;height:42px;background:#d9eee6;touch-action:none;user-select:none;-webkit-user-select:none;border:1px solid #78ad9d}
.treeBank button[aria-pressed=true],.treeFig .over{background:#ffdf91}
.treeFig .treeSlot:disabled,.treeFig .right{border:2px solid #398368;background:#d5f3df}
.treeFig .wrong{border:2px solid #af4336;background:#ffe4da}
.treeDrag{position:fixed;pointer-events:none;transform:translate(-50%,-100%);padding:6px;font-size:16px;z-index:9999}
`;
document.head.append(css);
const extra=lessonExtra;
lessonExtra=i=>i.id===prefix+"lesen"?'<p>Links ist außen. Rechts geht es zur Mitte des Stammes. Unten siehst du einen Ring vergrößert.</p>'+picture(false):extra(i);
const practice=renderPracticeItem;
renderPracticeItem=function(i){
 if(i.id!==prefix+"bild")return practice(i);
 const root=$("#workInside");
 root.innerHTML=practiceHead()+'<h2>Der Baumstamm</h2><p>Ziehe jedes Wort ins Bild. Oder tippe erst das Wort an und dann die Nummer. Links ist außen. Unten siehst du einen Ring vergrößert.</p>'+picture(true)+
 '<div class="treeBank">'+shuffledItems(names).map(w=>'<button type="button">'+w+'</button>').join("")+'</div><div id="practiceFeedback" role="status"></div><button class="primary big" id="treeCheck">Prüfen</button> <button class="ghost" id="treeReset">Neu beginnen</button>';
 root.querySelector(".sessionHead").style.marginRight="38px";
 const slots=$$(".treeSlot"),words=$$(".treeBank button"),feedback=$("#practiceFeedback");
 let values=names.map(()=>""),selected="",drag;
 function paint(){
  words.forEach(b=>{b.disabled=values.includes(b.textContent);b.style.visibility=b.disabled?"hidden":"visible";b.setAttribute("aria-pressed",String(selected===b.textContent))});
  slots.forEach((b,n)=>{b.textContent=values[n]||n+1;b.className="treeSlot";b.setAttribute("aria-label","Feld "+(n+1)+" "+(values[n]||"leer"))});
  feedback.textContent=values.filter(Boolean).length+" von 9 eingesetzt";
 }
 function place(b){
  values[+b.dataset.slot]=selected;selected="";paint();
 }
 slots.forEach(b=>b.onclick=()=>place(b));
 function clearDrag(){
  drag?.ghost.remove();drag=null;slots.forEach(b=>b.classList.remove("over"));
 }
 words.forEach(b=>{
  b.onclick=()=>{selected=selected===b.textContent?"":b.textContent;paint()};
  b.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   b.setPointerCapture(e.pointerId);
   const ghost=document.createElement("span");ghost.className="treeDrag";ghost.textContent=b.textContent;ghost.hidden=true;root.append(ghost);
   drag={x:e.clientX,y:e.clientY,ghost};
  };
  b.onpointermove=e=>{
   if(!drag||!e.isPrimary)return;
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
   const g=drag.ghost;g.hidden=false;g.style.left=e.clientX+"px";g.style.top=e.clientY+"px";
   const target=document.elementFromPoint(e.clientX,e.clientY);
   slots.forEach(s=>s.classList.toggle("over",s===target));
  };
  b.onpointerup=e=>{
   if(!drag||!e.isPrimary)return;
   const target=document.elementFromPoint(e.clientX,e.clientY),moved=!drag.ghost.hidden;clearDrag();
   if(moved&&slots.includes(target)){selected=b.textContent;place(target)}
  };
  b.onpointercancel=clearDrag;
 });
 $("#treeReset").onclick=()=>{values.fill("");selected="";paint()};
 $("#treeCheck").onclick=()=>{
  const score=values.filter((v,n)=>v===names[n]).length;
  slots.forEach((b,n)=>{b.className="treeSlot "+(!values[n]?"":values[n]===names[n]?"right":"wrong")});
  const errors=values.flatMap((v,n)=>v&&v!==names[n]?[n+1]:[]);
  feedback.textContent=score+" von 9 richtig. "+(errors.length?"Tippe zum Entfernen auf Feld "+errors.join(", ")+".":"Fülle die freien Felder aus.");
  if(score===9){
   root.querySelectorAll(".treeSlot,#treeCheck,#treeReset").forEach(b=>b.disabled=true);
   progressFor(i.id).attempts++;saveLocal();studentEvent(i.id,"checked",{ok:true});correctPractice(i,"✓ Alle 9 richtig!");
  }
 };
 paint();addDialogClose("#workDialog",abortWorkDialog);$("#workDialog").showModal();$("#workDialog").scrollTop=0;
};
})();
