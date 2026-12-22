// Κάθε ερώτηση: [πρόταση, σωστό, λάθος, λάθος, εξήγηση]
const EP=[
["Η οντισιόν","Παρόν",[
["I ___ for this audition all week.","have been practising","am practise","practise since","Διαρκεί ως τώρα: present perfect continuous."],
["The director usually ___ at nine.","arrives","is arriving","arrive","usually = συνήθεια."],
["Shh! They ___ a scene.","are filming","film","have film","Γίνεται τώρα."],
["I've wanted to act ___ I was six.","since","for","from","since + αρχή."],
["___ you ever been on stage?","Have","Did","Are","ever: present perfect."]]],
["Το παρασκήνιο","Παρελθόν",[
["The lights went out while she ___.","was singing","sang","has sung","Πράξη σε εξέλιξη."],
["By the time I arrived, the play ___.","had started","has started","was start","Έγινε πρώτο: past perfect."],
["He ___ the script last night.","read","has read","had been read","last night: past simple."],
["I ___ to be shy, but not any more.","used","use","was used","used to = παλιά συνήθεια."],
["They ___ for hours before the premiere.","had been waiting","have waited","are waiting","Διάρκεια πριν από κάτι στο παρελθόν."]]],
["Το μυστικό","Υποθετικοί",[
["If I get the part, I ___ you.","will call","would call","called","1ος τύπος."],
["If I ___ you, I'd tell the truth.","were","am","would be","2ος τύπος."],
["If she had listened, she ___ the secret.","would have known","would know","will know","3ος τύπος."],
["I wish I ___ speak French.","could","can","will","wish + past."],
["You won't improve unless you ___.","rehearse","don't rehearse","will rehearse","unless = if not."]]],
["Η πρεμιέρα","Παθητική & πλάγιος λόγος",[
["The film ___ in Greece last year.","was made","made","has making","Παθητική, αόριστος."],
["She said she ___ tired.","was","is being","has","Πλάγιος λόγος: πίσω ένας χρόνος."],
["He asked me where I ___.","lived","did live","do I live","Χωρίς αντιστροφή."],
["The costumes are being ___ now.","prepared","preparing","prepare","be being + 3η στήλη."],
["She told me ___ late.","not to be","to not being","don't be","tell + not to."]]],
["Το βραβείο","Λέξεις του Lower",[
["Never give ___ on your dream.","up","in to","out","give up = τα παρατάω."],
["Her ___ was amazing. (perform)","performance","performing","performation","perform → performance."],
["I'm really looking forward to ___ you.","seeing","see","saw","look forward to + -ing."],
["He is very ___. (talent)","talented","talentful","talenting","talent → talented."],
["The show was called ___ because of the storm.","off","out","away","call off = ακυρώνω."]]]];
const app=document.getElementById('app');
let S={stars:0,done:[],miss:[],days:[]};
try{S={...S,...JSON.parse(localStorage.getItem('bs'))}}catch(e){}
const save=()=>{try{localStorage.setItem('bs',JSON.stringify(S))}catch(e){}};
const mix=a=>[...a].sort(()=>Math.random()-.5);
const rank=()=>['Κομπάρσος','Δεύτερος ρόλος','Συμπρωταγωνίστρια','Πρωταγωνίστρια','Σταρ'][Math.min(4,Math.floor(S.stars/8))];
function el(tag,text,cls,fn){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;if(fn)e.onclick=fn;app.append(e);return e}
function home(){app.innerHTML='';
 const d=Math.max(0,Math.ceil((new Date(2027,4,1)-Date.now())/864e5));
 el('h1','Backstage English');
 el('p',`${rank()}, ${S.stars} ⭐. Ημέρες εξάσκησης: ${S.days.length}. Ως τον Μάιο: ${d} μέρες.`);
 EP.forEach((p,i)=>el('button',`${S.done.includes(i)?'🎬':'🎭'} Επεισόδιο ${i+1}: ${p[0]} (${p[1]})`,'',()=>play(p[2],i)));
 if(S.miss.length)el('button',`Πρόβα στα λάθη (${S.miss.length})`,'go',()=>play(EP.flatMap(p=>p[2]).filter(q=>S.miss.includes(q[0])),-1));
}
function play(list,ep){const qs=mix(list);let n=0,score=0;
 function ask(){app.innerHTML='';const q=qs[n];
  el('small',`Σκηνή ${n+1} από ${qs.length}`);el('p',q[0],'script');
  const btns=mix(q.slice(1,4)).map(o=>el('button',o,'',function(){
   const win=o===q[1];btns.forEach(b=>{b.disabled=true;if(b.textContent===q[1])b.className='ok'});
   const today=new Date().toDateString();if(!S.days.includes(today))S.days.push(today);
   if(win){score++;S.stars++;S.miss=S.miss.filter(x=>x!==q[0])}else{this.className='no';if(!S.miss.includes(q[0]))S.miss.push(q[0])}
   save();el('p',(win?'Μπράβο! ':'Ξανά στην πρόβα. ')+q[4]);
   const line=q[0].replace('___',q[1]).replace(/ \(\w+\)$/,'');
   if(window.speechSynthesis){el('button','🔊 Άκου την ατάκα','',()=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(line);u.lang='en-GB';speechSynthesis.speak(u)})}
   el('p','Πες την δυνατά: '+mix(['θυμωμένα 😠','ψιθυριστά 🤫','με δάκρυα 😢','σαν να κέρδισες βραβείο 🏆','σαν να αποκαλύπτεις μυστικό 👀'])[0]);
   el('button','Επόμενη σκηνή','go',()=>{++n<qs.length?ask():end()});
  }));
 }
 function end(){app.innerHTML='';if(ep>=0&&score>=4&&!S.done.includes(ep))S.done.push(ep);save();
  el('h1','Αυλαία!');el('p',`${score} στα ${qs.length}. Ο ρόλος σου τώρα: ${rank()}.`,'script');el('button','Πίσω στα επεισόδια','go',home)}
 ask();
}
home();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
