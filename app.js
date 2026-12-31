const lessons = [
 {title:"The 10-second scan",time:"3 min · Awareness",desc:"Before moving, pause and read the battlefield. Identify the nearest cover, likely enemy approach and a fallback route.",drill:["Stop somewhere protected and scan before committing.","Check the minimap and listen for nearby threats.","Pick your next position and a retreat route.","Move only when you know where you are going."],tip:"A driver who checks the map before moving is worth two drivers who panic."},
 {title:"Cover-to-cover movement",time:"4 min · Positioning",desc:"Use buildings, terrain and solid cover to limit how much of your tank the enemy can see.",drill:["Choose two pieces of cover with a safe route between them.","Move in a short burst, not a long open-road cruise.","Stop with cover protecting the most exposed side.","Keep enough room to reverse or turn away."],tip:"Don't park in the middle of a street like you're waiting for a bus."},
 {title:"Reverse is a superpower",time:"3 min · Escape skills",desc:"Practise backing out without turning your whole tank broadside to the enemy.",drill:["Find a quiet area and practise reversing in a straight line.","Reverse around a corner while keeping your front towards the threat.","Avoid getting stuck against walls, rubble or friendly vehicles.","Leave yourself room before taking a firing position."],tip:"If the plan goes wrong, reverse first and rethink second."},
 {title:"The hull-down habit",time:"4 min · Defensive driving",desc:"Where terrain allows, use a ridge or obstacle to hide much of your vehicle while keeping a useful view.",drill:["Find a gentle rise or low piece of cover.","Approach slowly and avoid cresting too far.","Keep an escape route behind you.","Relocate after enemies know your position."],tip:"A strong position is only strong until everyone knows where you are."},
 {title:"Flank awareness",time:"4 min · Threat detection",desc:"Avoid tunnel vision. Watch likely routes around your position and don't let the team leave you isolated.",drill:["Check the minimap regularly between engagements.","Avoid pushing beyond friendly infantry or support.","Notice where enemy vehicles could approach from.","If the flank is lost, reposition before you are surrounded."],tip:"The enemy you didn't see is usually the one that ruins your afternoon."},
 {title:"Disengage and reset",time:"4 min · Survival",desc:"Know when to stop fighting. Protect the vehicle, get help and return when the odds are better.",drill:["When damaged or outnumbered, stop trading shots.","Use cover to break line of sight.","Move towards friendly support or a safer repair opportunity.","Re-enter only after checking the route and threat picture."],tip:"A tactical retreat is not cowardice. It's tomorrow's killstreak."}
];
const missions = [
 {title:"No tourist driving",desc:"Complete one match without making an unnecessary long drive through open ground.",xp:30},
 {title:"Two-cover commute",desc:"Move between two protected positions at least three times in a match.",xp:25},
 {title:"Reverse gear graduate",desc:"Successfully reverse out of a dangerous position instead of turning into open fire.",xp:30},
 {title:"Map-check habit",desc:"Check the minimap before each major advance for one full match.",xp:20},
 {title:"Team player",desc:"Stay close enough to support friendly players instead of going solo hunting.",xp:25},
 {title:"Live to fight again",desc:"Finish a match with at least one smart disengagement or reposition.",xp:35}
];
const state = JSON.parse(localStorage.getItem("beezyAcademy") || '{"passed":[],"missions":[],"xp":0}');
const save = () => { localStorage.setItem("beezyAcademy",JSON.stringify(state)); updateStats(); };
function updateStats(){
 document.getElementById("xp").textContent=state.xp;
 document.getElementById("completed").textContent=`${state.passed.length}/6`;
 document.getElementById("streak").textContent=state.missions.length;
 const ranks=[["CADET",0],["CREW MEMBER",50],["DRIVER CLASS II",120],["ARMOURED ACE",220],["TANK LEGEND",350]];
 document.getElementById("rankName").textContent=[...ranks].reverse().find(r=>state.xp>=r[1])[0];
}
function renderLessons(){
 const list=document.getElementById("lessonList");list.innerHTML="";
 lessons.forEach((l,i)=>{
  const passed=state.passed.includes(i);
  const el=document.createElement("div");el.className="lesson";
  el.innerHTML=`<div class="lesson-number">${passed?"✓":String(i+1).padStart(2,"0")}</div><div class="lesson-copy"><strong>${l.title}</strong><small>${l.time}${passed?" · PASSED":""}</small></div><button class="small-btn"> ${passed?"REVIEW":"OPEN DRILL"} </button>`;
  el.querySelector("button").addEventListener("click",()=>openLesson(i));list.appendChild(el);
 });
}
function openLesson(i){
 const l=lessons[i],box=document.getElementById("lessonDetail");box.classList.remove("hidden");
 box.innerHTML=`<h3>${l.title}</h3><p>${l.desc}</p><b>FIELD DRILL</b><ul>${l.drill.map(x=>`<li>${x}</li>`).join("")}</ul><p><b>Instructor's tip:</b> ${l.tip}</p><button class="primary" id="passLesson">${state.passed.includes(i)?"LESSON ALREADY PASSED":"MARK LESSON PASSED · +20 XP"}</button>`;
 document.getElementById("passLesson").addEventListener("click",()=>{if(!state.passed.includes(i)){state.passed.push(i);state.xp+=20;save();renderLessons();openLesson(i);}else{box.classList.add("hidden");}});
 box.scrollIntoView({behavior:"smooth",block:"nearest"});
}
function renderMissions(){
 const list=document.getElementById("missionList");list.innerHTML="";
 missions.forEach((m,i)=>{
  const done=state.missions.includes(i),el=document.createElement("label");el.className="mission"+(done?" done":"");
  el.innerHTML=`<input type="checkbox" ${done?"checked":""}><div class="mission-copy"><strong>${m.title}</strong><p>${m.desc}</p><small>REWARD: ${m.xp} XP</small></div>`;
  el.querySelector("input").addEventListener("change",e=>{if(e.target.checked&&!state.missions.includes(i)){state.missions.push(i);state.xp+=m.xp;}else if(!e.target.checked){state.missions=state.missions.filter(x=>x!==i);state.xp=Math.max(0,state.xp-m.xp);}save();renderMissions();});list.appendChild(el);
 });
}
function showTab(name){
 document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===name));
 document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id===name));
}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>showTab(t.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.go)));
document.getElementById("resetProgress").addEventListener("click",()=>{if(confirm("Reset all Beezy's training XP, passed lessons and missions?")){state.passed=[];state.missions=[];state.xp=0;save();renderLessons();renderMissions();}});
renderLessons();renderMissions();updateStats();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
