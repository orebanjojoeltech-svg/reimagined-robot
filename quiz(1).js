"use strict";
/* 5. Offline question bank. Each question has question, answers, correct answer, category, difficulty and source. */
const BANK = [
{q:"What is the capital city of Nigeria?",a:["Lagos","Abuja","Kano","Ibadan"],c:"Abuja",cat:"Geography",d:"easy"},
{q:"Which arm of government makes laws?",a:["Executive","Judiciary","Legislature","Police"],c:"Legislature",cat:"Civic Education",d:"easy"},
{q:"What is the chemical symbol for water?",a:["CO2","H2O","O2","NaCl"],c:"H2O",cat:"Science",d:"easy"},
{q:"What is 12 × 8?",a:["86","96","108","92"],c:"96",cat:"Maths",d:"easy"},
{q:"Which word is a noun?",a:["Quickly","Beautiful","School","Run"],c:"School",cat:"English",d:"easy"},
{q:"What does CPU stand for?",a:["Central Processing Unit","Computer Personal Utility","Control Program Unit","Central Power User"],c:"Central Processing Unit",cat:"Computer Studies",d:"easy"},
{q:"Which continent is Nigeria located in?",a:["Asia","Africa","Europe","South America"],c:"Africa",cat:"Geography",d:"easy"},
{q:"What is the currency of Nigeria?",a:["Cedi","Naira","Rand","Shilling"],c:"Naira",cat:"Nigeria",d:"easy"},
{q:"Which gas do plants take in during photosynthesis?",a:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],c:"Carbon dioxide",cat:"Science",d:"easy"},
{q:"How many sides does a hexagon have?",a:["5","6","7","8"],c:"6",cat:"Maths",d:"easy"},
{q:"Which punctuation mark ends a direct question?",a:["Comma","Full stop","Question mark","Colon"],c:"Question mark",cat:"English",d:"easy"},
{q:"Which device is used to type text into a computer?",a:["Monitor","Keyboard","Speaker","Printer"],c:"Keyboard",cat:"Computer Studies",d:"easy"},
{q:"What is the largest ocean on Earth?",a:["Atlantic","Indian","Arctic","Pacific"],c:"Pacific",cat:"Geography",d:"easy"},
{q:"Nigeria gained independence in which year?",a:["1957","1960","1963","1970"],c:"1960",cat:"History",d:"easy"},
{q:"Which organ pumps blood around the human body?",a:["Liver","Lungs","Heart","Kidney"],c:"Heart",cat:"Science",d:"easy"},
{q:"What is 3/4 expressed as a percentage?",a:["25%","50%","75%","80%"],c:"75%",cat:"Maths",d:"medium"},
{q:"Choose the correct spelling.",a:["Enviroment","Environment","Envirornment","Enviromant"],c:"Environment",cat:"English",d:"easy"},
{q:"Which of these is an operating system?",a:["Windows","Keyboard","Mouse","Scanner"],c:"Windows",cat:"Computer Studies",d:"easy"},
{q:"Which is the longest river commonly taught in school geography?",a:["Niger","Amazon","Nile","Congo"],c:"Nile",cat:"Geography",d:"medium"},
{q:"Which Nigerian body conducts national elections?",a:["NCDC","INEC","NEMA","EFCC"],c:"INEC",cat:"Civic Education",d:"easy"},
{q:"What is the boiling point of pure water at sea level?",a:["50°C","80°C","100°C","120°C"],c:"100°C",cat:"Science",d:"easy"},
{q:"Solve: 45 ÷ 5.",a:["8","9","10","11"],c:"9",cat:"Maths",d:"easy"},
{q:"The opposite of 'ancient' is:",a:["Old","Historic","Modern","Early"],c:"Modern",cat:"English",d:"easy"},
{q:"Which storage device commonly uses flash memory?",a:["SSD","Paper","Chalk","CRT"],c:"SSD",cat:"Computer Studies",d:"medium"},
{q:"What is the Sahara?",a:["A river","A desert","A mountain range","An island"],c:"A desert",cat:"Geography",d:"easy"},
{q:"Which Nigerian river is among the country's major rivers?",a:["Niger","Thames","Danube","Mississippi"],c:"Niger",cat:"Geography",d:"easy"},
{q:"Which nutrient is the body's main quick energy source?",a:["Carbohydrate","Vitamin","Mineral","Water"],c:"Carbohydrate",cat:"Science",d:"easy"},
{q:"Find the perimeter of a square with side 5 cm.",a:["10 cm","15 cm","20 cm","25 cm"],c:"20 cm",cat:"Maths",d:"easy"},
{q:"In the sentence 'She sings beautifully', beautifully is a/an:",a:["Noun","Adverb","Pronoun","Verb"],c:"Adverb",cat:"English",d:"medium"},
{q:"Which is a web browser?",a:["Firefox","Excel","Linux","CPU"],c:"Firefox",cat:"Computer Studies",d:"easy"},
{q:"What is the imaginary line at 0 degrees latitude called?",a:["Tropic of Cancer","Prime Meridian","Equator","Arctic Circle"],c:"Equator",cat:"Geography",d:"easy"},
{q:"What is democracy?",a:["Rule by one king","Rule by the people","Rule by soldiers","Rule by a court"],c:"Rule by the people",cat:"Civic Education",d:"easy"},
{q:"Which state of matter has a fixed shape and volume?",a:["Gas","Liquid","Solid","Plasma"],c:"Solid",cat:"Science",d:"easy"},
{q:"Solve: 7².",a:["14","49","42","56"],c:"49",cat:"Maths",d:"easy"},
{q:"A synonym for 'brave' is:",a:["Cowardly","Courageous","Lazy","Weak"],c:"Courageous",cat:"English",d:"easy"},
{q:"What is the internet?",a:["A global network of connected computers","A single computer","A type of keyboard","Only a social media app"],c:"A global network of connected computers",cat:"Computer Studies",d:"medium"},
{q:"What is the capital of Delta State?",a:["Warri","Asaba","Sapele","Ughelli"],c:"Asaba",cat:"Nigeria",d:"easy"},
{q:"Which planet is known as the Red Planet?",a:["Venus","Mars","Jupiter","Mercury"],c:"Mars",cat:"Science",d:"easy"},
{q:"What is the value of 5 + 6 × 2?",a:["22","17","12","16"],c:"17",cat:"Maths",d:"medium"},
{q:"Which word is a pronoun?",a:["Table","They","Jump","Blue"],c:"They",cat:"English",d:"easy"},
{q:"Which file extension is commonly used for a web page?",a:[".mp3",".html",".jpg",".exe"],c:".html",cat:"Computer Studies",d:"easy"},
{q:"Which direction does the sun appear to rise from?",a:["West","North","East","South"],c:"East",cat:"Geography",d:"easy"},
{q:"What is one responsibility of a citizen?",a:["Breaking laws","Obeying laws","Destroying property","Avoiding all taxes"],c:"Obeying laws",cat:"Civic Education",d:"easy"},
{q:"Which part of a plant absorbs most water?",a:["Flower","Leaf","Root","Fruit"],c:"Root",cat:"Science",d:"easy"}
].map(x=>({...x,source:"Nigeria & School"}));

/* 6. Subject mapping, category mapping, helpers and app state */
const subject=document.getElementById("subject"),amount=document.getElementById("amount"),level=document.getElementById("level"),seconds=document.getElementById("seconds");
const home=document.getElementById("home"),game=document.getElementById("game"),results=document.getElementById("results");
const $=id=>document.getElementById(id);
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let questions=[],index=0,points=0,streak=0,bestStreak=0,correctCount=0,clock=null,timeLeft=0,locked=false,paused=false,usedHalf=false,usedSkip=false,misses=[],sourceCounts={},lastOTDB=0,soundEnabled=true;
const subjectMap={"General Knowledge":9,"Science":17,"Computers":18,"Maths":19,"Geography":22,"History":23,"Sports":21,"Music":12,"Film and TV":11,"Books and Art":10,"Animals":27,"Video Games":15,"Mythology":20,"Society and Politics":24};
const catMap={Science:["Science","science"],Computers:["Computers","computer"],Maths:["Maths","math"],Geography:["Geography","geo"],History:["History","history"],Sports:["Sports","sport"],Music:["Music","music"],"Film and TV":["Film and TV","film"],"Books and Art":["Books and Art","art"],Animals:["Animals","animal"],"Video Games":["Video Games","game"],Mythology:["Mythology","myth"],"Society and Politics":["Society and Politics","politic"],"General Knowledge":["General Knowledge","general"]};
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function clean(s){return String(s||"").replace(/&quot;/g,'"').replace(/&#039;/g,"'").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">")}
function normalize(q){return {q:q.q,a:q.a,c:q.c,cat:q.cat||"General",d:q.d||"medium",source:q.source||"Unknown"}}
function keyForBest(){return "chalk_best_"+subject.value}
function getBest(){try{return Number(localStorage.getItem(keyForBest())||0)}catch(e){return 0}}
function setBest(v){try{localStorage.setItem(keyForBest(),String(v))}catch(e){}}
function getHistory(){
 try{return JSON.parse(localStorage.getItem("chalk_history")||"[]")}catch(e){return []}
}
function saveHistory(entry){
 try{let history=getHistory();history.unshift(entry);localStorage.setItem("chalk_history",JSON.stringify(history.slice(0,30)))}catch(e){}
}
function playTone(correct){
 if(!soundEnabled)return;
 try{let ctx=playTone.ctx||(playTone.ctx=new (window.AudioContext||window.webkitAudioContext)());let osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine";osc.frequency.value=correct?660:180;gain.gain.setValueAtTime(.08,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.18)}catch(e){}
}

/* 7. Fetch online trivia from Open Trivia DB, Trivia API v2 and REST Countries concurrently */
async function fetchOTDB(cat, difficulty){
 const now=Date.now();if(now-lastOTDB<5000)await sleep(5000-(now-lastOTDB));lastOTDB=Date.now();
 let url="https://opentdb.com/api.php?amount=20&type=multiple"+(cat?"&category="+cat:"")+(difficulty!=="any"?"&difficulty="+difficulty:"");
 for(let attempt=0;attempt<2;attempt++){
  try{let res=await fetch(url,{signal:AbortSignal.timeout(9000)});if(res.status===429){await sleep(5200);continue}if(!res.ok)throw Error("HTTP "+res.status);
   let data=await res.json();if(data.response_code===5){await sleep(5200);continue}
   return (data.results||[]).map(x=>{let correct=clean(x.correct_answer),opts=shuffle([...x.incorrect_answers.map(clean),correct]);return {q:clean(x.question),a:opts,c:correct,cat:x.category,d:x.difficulty,source:"Open Trivia DB"}})
  }catch(e){if(attempt===1)throw e;await sleep(5200)}
 }return [];
}
async function fetchTriviaV2(sub,difficulty){
 try{
  let url="https://the-trivia-api.com/v2/questions?limit=20"+(sub&&sub!=="Mixed"&&sub!=="Nigeria and School"&&sub!=="General Knowledge"?"&categories="+encodeURIComponent(catMap[sub]?.[1]||"general"):"")+(difficulty!=="any"?"&difficulty="+difficulty:"");
  let res=await fetch(url,{signal:AbortSignal.timeout(9000)});if(!res.ok)throw Error("HTTP "+res.status);let data=await res.json();
  return data.map(x=>{let correct=x.correctAnswer,opts=shuffle([...x.incorrectAnswers,correct]);return {q:x.question.text,a:opts,c:correct,cat:x.category,d:x.difficulty,source:"The Trivia API"}})
 }catch(e){return []}
}
async function fetchCountries(){
 try{let res=await fetch("https://restcountries.com/v3.1/all?fields=name,capital,region,continents",{signal:AbortSignal.timeout(9000)});if(!res.ok)throw Error();let countries=await res.json();let qs=[];
  countries.filter(c=>c.capital&&c.capital.length&&c.continents&&c.name?.common).forEach(c=>{
   let others=countries.filter(o=>o.name?.common&&o.name.common!==c.name.common);
   if(others.length>=3){let wrong=shuffle(others).slice(0,3).map(o=>o.name.common);let opts=shuffle([c.name.common,...wrong]);qs.push({q:"Which country has "+c.capital[0]+" as its capital?",a:opts,c:c.name.common,cat:"Geography",d:"medium",source:"REST Countries"})}
   let cont=c.continents[0];let otherCont=["Africa","Asia","Europe","North America","South America","Oceania"].filter(x=>x!==cont);
   if(cont&&otherCont.length>=3){qs.push({q:"On which continent is "+c.name.common+" located?",a:shuffle([cont,...shuffle(otherCont).slice(0,3)]),c:cont,cat:"Geography",d:"easy",source:"REST Countries"})}
  });return shuffle(qs).slice(0,40)
 }catch(e){return []}
}
/* 8. Build a mixed, de-duplicated pool. Live sources are requested together and failure is tolerated. */
async function loadQuestions(){
 let sub=subject.value,diff=level.value;let offline= BANK.filter(q=>diff==="any"||q.d===diff);
 if(sub==="Nigeria and School")return shuffle(offline).slice(0,Number(amount.value));
 if(sub!=="Mixed")offline=offline.filter(q=>["Nigeria","Nigeria & School","Civic Education","Science","Maths","English","Computer Studies","Geography"].includes(q.cat));
 let cat=sub==="Mixed"||sub==="Nigeria and School"||sub==="Geography"?null:subjectMap[sub];
 let tasks=[fetchOTDB(cat,diff),fetchTriviaV2(sub,diff),fetchCountries()];
 let live=await Promise.allSettled(tasks);let online=[];
 live.forEach(x=>{if(x.status==="fulfilled")online.push(...x.value)});
 if(sub==="Geography")online=online.filter(q=>/country|capital|continent|geography/i.test(q.q)||q.source==="REST Countries");
 if(sub!=="Mixed"&&sub!=="Geography"&&sub!=="General Knowledge")online=online.filter(q=>q.cat===sub||String(q.cat).toLowerCase().includes(sub.toLowerCase())||sub==="Science"&&/science|nature/i.test(q.cat)||sub==="Computers"&&/computer|technology/i.test(q.cat));
 if(diff!=="any")online=online.filter(q=>q.d===diff);
 let pool=[...offline,...online].map(normalize);let seen=new Set();pool=pool.filter(q=>{let k=q.q.toLowerCase().replace(/\s+/g," ").trim();if(seen.has(k))return false;seen.add(k);return true});
 // Group by source then round-robin to reduce over-representation from one API.
 let groups={};pool.forEach(q=>(groups[q.source]||(groups[q.source]=[])).push(q));Object.values(groups).forEach(shuffle);
 let mixed=[];let keys=Object.keys(groups);while(keys.some(k=>groups[k].length)){for(let k of keys){if(groups[k].length)mixed.push(groups[k].pop())}}
 if(mixed.length<Number(amount.value))mixed=shuffle(pool);
 return shuffle(mixed).slice(0,Number(amount.value));
}

/* 9. Start quiz and render question state */
$("start").addEventListener("click",async()=>{
 $("start").disabled=true;$("loadmsg").textContent="Fetching questions from online sources… (offline questions are ready too)";
 try{questions=await loadQuestions()}catch(e){questions=shuffle(BANK.slice())}
 if(!questions.length)questions=shuffle(BANK.slice());
 questions=questions.slice(0,Number(amount.value));index=0;points=0;streak=0;bestStreak=0;correctCount=0;misses=[];sourceCounts={};usedHalf=false;usedSkip=false;
 questions.forEach(q=>sourceCounts[q.source]=(sourceCounts[q.source]||0)+0);
 home.classList.add("hidden");results.classList.add("hidden");game.classList.remove("hidden");$("loadmsg").textContent="";showQuestion();
 $("start").disabled=false;
});
function showQuestion(){
 if(index>=questions.length){finish();return}
 locked=false;paused=false;clearInterval(clock);let q=questions[index];timeLeft=Number(seconds.value);
 $("score").textContent=points;$("streak").textContent=streak;$("counter").textContent=(index+1)+" / "+questions.length;
 $("bar").style.width=(index/questions.length*100)+"%";$("subjectTag").textContent=q.cat;$("sourceTag").textContent="Source: "+q.source;
 $("question").textContent=q.q;$("feedback").textContent="";$("next").classList.add("hidden");
 $("half").disabled=usedHalf;$("skip").disabled=usedSkip;
 let container=$("answers");container.textContent="";
 q.a.forEach((answer,i)=>{let b=document.createElement("button");b.className="answer";b.dataset.answer=answer;
  let key=document.createElement("span");key.className="key";key.textContent=String(i+1);
  let label=document.createElement("span");label.textContent=answer;b.append(key,label);
  b.addEventListener("click",()=>choose(answer));container.appendChild(b)});
 if(Number(seconds.value)===0){$("timer").textContent="Timer off";$("timer").classList.remove("danger")}else{tick();clock=setInterval(tick,1000)}
}
function tick(){
 if(locked||paused)return;
 let total=Number(seconds.value);$("timer").textContent=timeLeft+"s";
 $("timer").classList.toggle("danger",timeLeft<=5);
 document.querySelector(".timer-ring").style.setProperty("--timer-progress",(total?timeLeft/total*100:0)+"%");
 if(timeLeft<=0){clearInterval(clock);choose(null,true)}else timeLeft--;
}
function choose(answer,timeout=false){
 if(locked)return;locked=true;clearInterval(clock);let q=questions[index],correct=answer===q.c;
 document.querySelectorAll(".answer").forEach(b=>{b.disabled=true;if(b.dataset.answer===q.c)b.classList.add("correct","reveal");if(answer!==null&&b.dataset.answer===answer&&!correct)b.classList.add("wrong")});
 if(correct){let bonus=Number(seconds.value)>0?Math.max(0,timeLeft)*2:0;let streakBonus=Math.min(streak,10)*3;points+=10+bonus+streakBonus;correctCount++;streak++;bestStreak=Math.max(bestStreak,streak);$("feedback").textContent="Correct! +"+(10+bonus+streakBonus)+" points (speed +"+bonus+", streak +"+streakBonus+")";$("feedback").style.color="#a8ffc6";playTone(true)}
 else{streak=0;misses.push({q:q.q,y:timeout?"Time ran out":answer||"Skipped",c:q.c,source:q.source});$("feedback").textContent=(timeout?"Time is up. ":"")+ "Correct answer: "+q.c;$("feedback").style.color="#ffb3aa"}
 if(!correct)playTone(false);
 $("score").textContent=points;$("streak").textContent=streak;
 sourceCounts[q.source]=(sourceCounts[q.source]||0)+(correct?1:0);
 $("next").classList.remove("hidden");$("next").textContent=index===questions.length-1?"See results":"Next question";
}
$("next").addEventListener("click",()=>{index++;showQuestion()});
$("half").addEventListener("click",()=>{if(usedHalf||locked)return;usedHalf=true;$("half").disabled=true;let q=questions[index],wrong=[...document.querySelectorAll(".answer")].filter(b=>b.dataset.answer!==q.c);shuffle(wrong).slice(0,2).forEach(b=>{b.disabled=true;b.style.visibility="hidden"})});
$("skip").addEventListener("click",()=>{if(usedSkip||locked)return;usedSkip=true;$("skip").disabled=true;choose(null)});
$("pause").addEventListener("click",()=>{if(locked||Number(seconds.value)==0)return;paused=!paused;$("pause").textContent=paused?"Resume timer":"Pause timer";$("pause").setAttribute("aria-pressed",paused?"true":"false")});
$("soundToggle").addEventListener("click",()=>{soundEnabled=!soundEnabled;$("soundToggle").textContent="Sound: "+(soundEnabled?"On":"Off");$("soundToggle").setAttribute("aria-pressed",soundEnabled?"true":"false")});
document.addEventListener("keydown",e=>{if(game.classList.contains("hidden")||locked||!["1","2","3","4"].includes(e.key))return;let btns=[...document.querySelectorAll(".answer")];let b=btns[Number(e.key)-1];if(b&&!b.disabled&&b.style.visibility!=="hidden")choose(b.dataset.answer)});

/* 10. Finish, scores, source totals, mistake review and restart */
function finish(){clearInterval(clock);game.classList.add("hidden");results.classList.remove("hidden");$("bar").style.width="100%";let pct=questions.length?Math.round(correctCount/questions.length*100):0;
 $("finalscore").textContent=points;$("percentage").textContent=pct+"%";$("beststreak").textContent=bestStreak;
 let best=getBest();if(points>best){setBest(points);best=points}$("bestscore").textContent="Best score for "+subject.value+": "+best;
 let rank=pct>=90?"Genius":pct>=75?"Scholar":pct>=60?"Achiever":pct>=40?"Explorer":"Keep Learning";
 let badge=$("rankBadge");badge.textContent=rank+" • "+pct+"% accuracy";badge.classList.add("show");
 saveHistory({date:new Date().toISOString(),subject:subject.value,accuracy:pct,points,streak:bestStreak,questions:questions.length});
 let src=$("sources");src.textContent="";let allSources=["Open Trivia DB","The Trivia API","REST Countries","Nigeria & School"];
 allSources.forEach(s=>{let p=document.createElement("p");p.textContent=s+": "+(sourceCounts[s]||0)+" correct";src.appendChild(p)});
 let review=$("review");review.textContent="";if(!misses.length){let p=document.createElement("p");p.textContent="Excellent! You answered every question correctly.";review.appendChild(p)}
 misses.forEach(m=>{let div=document.createElement("div");div.className="review-item";let p1=document.createElement("p"),p2=document.createElement("p"),p3=document.createElement("p");p1.textContent="Question: "+m.q;p2.textContent="Your answer: "+m.y;p3.textContent="Correct answer: "+m.c;div.append(p1,p2,p3);review.appendChild(div)});
}
$("again").addEventListener("click",()=>{results.classList.add("hidden");home.classList.remove("hidden")});
window.addEventListener("offline",()=>{$("connectionStatus").textContent="Offline • Bank ready"});window.addEventListener("online",()=>{$("connectionStatus").textContent="Online sources ready"});
