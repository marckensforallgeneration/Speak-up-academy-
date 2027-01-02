const defaultState={name:"",age:"",xp:0,hearts:5,streak:0,lastDay:"",completed:[],games:0,gameCorrect:0,theme:"light",quizBest:0,speakingDone:false,quizCount:0};

let state={...defaultState},currentLesson=null,lessonStep=0,lessonAnswers={},quizQuestions=[],quizIndex=0,quizScore=0,selectedWords=[],currentGame=null,gameAnswered=false;

const lessons=[
{level:"Beginner",title:"Greetings and Introductions",topic:"Learn how to greet people and introduce yourself.",explanation:"Use greetings when meeting people. Introduce yourself by saying your name.",creole:"Sèvi ak bonjou lè w ap rankontre yon moun. Ou ka prezante tèt ou lè w di non ou.",example:"Hello! My name is Alex. Nice to meet you.",exampleHT:"Bonjou! Non mwen se Alex. Mwen kontan rankontre ou.",practice:"Write a short introduction about yourself.",practiceHT:"Ekri yon ti prezantasyon sou tèt ou.",challenge:"Write a conversation between two people meeting for the first time.",challengeHT:"Ekri yon konvèsasyon ant de moun k ap rankontre pou premye fwa."},
{level:"Beginner",title:"Alphabet and Spelling",topic:"Learn the English alphabet and how to spell simple words.",explanation:"English has 26 letters. Practice saying each letter clearly.",creole:"Alfabè anglè a gen 26 lèt. Pratike pwononse chak lèt byen klè.",example:"A, B, C. The word CAT is spelled C-A-T.",exampleHT:"A, B, C. Mo CAT ekri C-A-T.",practice:"Write five English words and spell them.",practiceHT:"Ekri senk mo anglè epi eple yo.",challenge:"Introduce yourself and spell your first name.",challengeHT:"Prezante tèt ou epi eple non ou."},
{level:"Beginner",title:"Numbers and Time",topic:"Learn numbers and simple time expressions.",explanation:"Use numbers to count and tell time. Ask 'What time is it?' to find out the time.",creole:"Sèvi ak chif pou konte epi di lè. Sèvi ak 'What time is it?' pou mande ki lè li ye.",example:"It is three o'clock. I have two books.",exampleHT:"Li fè twazè. Mwen gen de liv.",practice:"Write five sentences using numbers.",practiceHT:"Ekri senk fraz ki itilize chif.",challenge:"Write a short conversation about asking for the time.",challengeHT:"Ekri yon ti konvèsasyon kote w ap mande ki lè li ye."},
{level:"Beginner",title:"Everyday Vocabulary",topic:"Learn words for common objects and activities.",explanation:"Vocabulary helps you understand and express everyday ideas.",creole:"Vokabilè ede w konprann epi eksprime lide chak jou.",example:"Book, school, family, water, food.",exampleHT:"Liv, lekòl, fanmi, dlo, manje.",practice:"Write ten everyday English words.",practiceHT:"Ekri dis mo anglè ou itilize chak jou.",challenge:"Write five sentences using your new words.",challengeHT:"Ekri senk fraz avèk nouvo mo ou aprann yo."},
{level:"Beginner",title:"Simple Sentences",topic:"Build basic English sentences.",explanation:"A simple sentence usually has a subject and a verb. Example: I study.",creole:"Yon fraz senp gen yon sijè ak yon vèb. Egzanp: I study.",example:"She reads a book. They play football.",exampleHT:"Li li yon liv. Yo jwe foutbòl.",practice:"Write five simple English sentences.",practiceHT:"Ekri senk fraz senp an anglè.",challenge:"Write a paragraph introducing your daily routine.",challengeHT:"Ekri yon paragraf pou prezante aktivite ou fè chak jou."},
{level:"Intermediate",title:"Present, Past and Future",topic:"Talk about actions in different times.",explanation:"Present describes now or habits. Past describes completed actions. Future describes what will happen.",creole:"Prezan pale de sa k ap fèt kounye a oswa abitid. Pase pale de aksyon ki fini. Fiti pale de sa k pral fèt.",example:"I study. I studied. I will study.",exampleHT:"Mwen etidye. Mwen te etidye. Mwen pral etidye.",practice:"Write one sentence in each tense.",practiceHT:"Ekri yon fraz nan chak tan vèb.",challenge:"Write a paragraph about yesterday, today, and tomorrow.",challengeHT:"Ekri yon paragraf sou yè, jodi a, ak demen."},
{level:"Intermediate",title:"Asking Questions",topic:"Learn how to ask clear questions.",explanation:"Use question words such as who, what, where, when, why, and how.",creole:"Sèvi ak mo kesyon tankou who, what, where, when, why, ak how.",example:"Where do you live? Why are you learning English?",exampleHT:"Ki kote ou rete? Poukisa w ap aprann anglè?",practice:"Write six questions in English.",practiceHT:"Ekri sis kesyon an anglè.",challenge:"Create a conversation using at least five questions.",challengeHT:"Kreye yon konvèsasyon ki gen omwen senk kesyon."},
{level:"Intermediate",title:"Describing People and Places",topic:"Use adjectives to describe people and places.",explanation:"Adjectives describe nouns. Examples include friendly, beautiful, quiet, and interesting.",creole:"Adjektif dekri moun, kote, ak bagay. Egzanp: friendly, beautiful, quiet, interesting.",example:"My school is large and beautiful.",exampleHT:"Lekòl mwen an gwo epi li bèl.",practice:"Describe a place you like.",practiceHT:"Dekri yon kote ou renmen.",challenge:"Write a paragraph describing someone you admire.",challengeHT:"Ekri yon paragraf pou dekri yon moun ou admire."},
{level:"Intermediate",title:"Reading Comprehension",topic:"Understand the main idea and details in a passage.",explanation:"Read carefully. Identify who, what, where, when, and why.",creole:"Li avèk atansyon. Idantifye kiyès, kisa, ki kote, ki lè, ak poukisa.",example:"Maria studies every evening because she wants to improve her English.",exampleHT:"Maria etidye chak aswè paske li vle amelyore anglè li.",practice:"Write the main idea of the example.",practiceHT:"Ekri lide prensipal egzanp lan.",challenge:"Write a short passage and create three questions about it.",challengeHT:"Ekri yon ti tèks epi kreye twa kesyon sou li."},
{level:"Intermediate",title:"Paragraph Writing",topic:"Organize your ideas into a paragraph.",explanation:"A paragraph has a topic sentence, supporting details, and a concluding sentence.",creole:"Yon paragraf gen yon fraz prensipal, detay ki soutni lide a, ak yon fraz konklizyon.",example:"Learning English is useful. It helps people communicate, study, and find information. That is why I practice every day.",exampleHT:"Aprann anglè itil. Li ede moun kominike, etidye, epi jwenn enfòmasyon. Se poutèt sa mwen pratike chak jou.",practice:"Write a paragraph about your favorite subject.",practiceHT:"Ekri yon paragraf sou matyè ou pi renmen.",challenge:"Write a paragraph with a clear beginning, supporting details, and conclusion.",challengeHT:"Ekri yon paragraf ki gen yon bon kòmansman, detay, ak konklizyon."},
{level:"Advanced",title:"Advanced Reading",topic:"Analyze ideas, evidence, and the author's purpose.",explanation:"Advanced reading requires identifying arguments, tone, evidence, and implied meaning.",creole:"Lektè avanse mande pou w idantifye agiman, ton, prèv, ak sans ki kache nan tèks la.",example:"An effective argument supports its central claim with relevant evidence.",exampleHT:"Yon agiman efikas sipòte lide prensipal li avèk prèv ki enpòtan.",practice:"Write the main argument of an article you have read.",practiceHT:"Ekri agiman prensipal yon atik ou li.",challenge:"Write a detailed analysis of an author's argument.",challengeHT:"Ekri yon analiz detaye sou agiman yon otè."},
{level:"Advanced",title:"Essay Writing",topic:"Write organized essays with strong arguments.",explanation:"An essay usually includes an introduction, body paragraphs, and a conclusion. Each paragraph should develop one main idea.",creole:"Yon redaksyon gen yon entwodiksyon, paragraf devlopman, ak yon konklizyon. Chak paragraf dwe devlope yon lide prensipal.",example:"Education creates opportunities because it develops knowledge and critical thinking.",exampleHT:"Edikasyon kreye opòtinite paske li devlope konesans ak kapasite pou reflechi kritikman.",practice:"Write an introduction for an essay about education.",practiceHT:"Ekri yon entwodiksyon pou yon redaksyon sou edikasyon.",challenge:"Write a complete essay explaining why education matters.",challengeHT:"Ekri yon redaksyon konplè ki esplike poukisa edikasyon enpòtan."},
{level:"Advanced",title:"Advanced Grammar and Editing",topic:"Improve sentence structure, punctuation, and grammar.",explanation:"Review subject-verb agreement, transitions, sentence variety, punctuation, and clarity.",creole:"Revize akò ant sijè ak vèb, mo tranzisyon, divès kalite fraz, ponktiyasyon, ak klète.",example:"Incorrect: She go to school. Correct: She goes to school.",exampleHT:"Pa kòrèk: She go to school. Kòrèk: She goes to school.",practice:"Correct five sentences that contain grammar mistakes.",practiceHT:"Korije senk fraz ki gen erè gramè.",challenge:"Write a paragraph and edit it for grammar, clarity, and punctuation.",challengeHT:"Ekri yon paragraf epi korije gramè, klète, ak ponktiyasyon li."},
{level:"Advanced",title:"Formal and Professional Writing",topic:"Write professional letters, reports, and emails.",explanation:"Formal writing uses respectful language, clear organization, and complete sentences.",creole:"Ekriti fòmèl itilize langaj ki respekte moun, bon òganizasyon, ak fraz konplè.",example:"Dear Sir or Madam, I am writing to request further information.",exampleHT:"Bonjou, m ap ekri pou mande plis enfòmasyon.",practice:"Write a formal email requesting information.",practiceHT:"Ekri yon imèl fòmèl pou mande enfòmasyon.",challenge:"Write a professional report about a school or community project.",challengeHT:"Ekri yon rapò pwofesyonèl sou yon pwojè lekòl oswa kominote."},
{level:"Advanced",title:"Debates and Final Writing",topic:"Present arguments and defend your ideas.",explanation:"A strong argument includes a clear position, reasons, evidence, and a response to opposing ideas.",creole:"Yon bon agiman gen yon pozisyon klè, rezon, prèv, ak yon repons pou lide ki opoze yo.",example:"I believe reading should be encouraged because it develops vocabulary and critical thinking.",exampleHT:"Mwen kwè moun ta dwe ankouraje lekti paske li devlope vokabilè ak refleksyon kritik.",practice:"Write one argument supporting a position you believe in.",practiceHT:"Ekri yon agiman pou soutni yon pozisyon ou kwè ladan l.",challenge:"Write a complete argumentative essay with a counterargument and conclusion.",challengeHT:"Ekri yon redaksyon agimantatif konplè ki gen yon agiman opoze ak yon konklizyon."}
];

const vocabulary=[["Hello","Bonjou"],["Goodbye","Orevwa"],["Thank you","Mèsi"],["Please","Tanpri"],["School","Lekòl"],["Teacher","Pwofesè"],["Student","Elèv"],["Family","Fanmi"],["Friend","Zanmi"],["Book","Liv"],["Water","Dlo"],["Food","Manje"],["House","Kay"],["Beautiful","Bèl"],["Happy","Kontan"],["Important","Enpòtan"],["Learn","Aprann"],["Speak","Pale"],["Listen","Koute"],["Write","Ekri"],["Read","Li"],["Understand","Konprann"],["Question","Kesyon"],["Answer","Repons"],["Improve","Amelyore"],["Opportunity","Opòtinite"],["Knowledge","Konesans"],["Confidence","Konfyans"],["Experience","Eksperyans"],["Challenge","Defi"]];

const grammar=[
["Present Simple","Use for habits and facts. Example: She studies every day.","I work. / He plays.","Itilize l pou abitid ak verite jeneral."],
["Past Simple","Use for completed past actions. Example: We visited the museum.","I studied yesterday.","Itilize l pou aksyon ki te fini nan pase."],
["Future Simple","Use 'will' for future actions. Example: I will call tomorrow.","She will travel.","Itilize will pou aksyon nan fiti."],
["Present Continuous","Use am/is/are + verb-ing for actions happening now.","I am learning English.","Itilize am/is/are ak vèb ki fini an -ing pou aksyon k ap fèt kounye a."],
["Present Perfect","Use have/has + past participle for experiences or actions connected to now.","I have finished my work.","Itilize have/has ak patisip pase vèb la."],
["Subject-Verb Agreement","The subject and verb must agree. Example: She works, they work.","He likes music.","Sijè a ak vèb la dwe mache ansanm."],
["Adjectives","Adjectives describe nouns.","The interesting book.","Adjektif dekri non."],
["Adverbs","Adverbs describe verbs, adjectives, or other adverbs.","She speaks clearly.","Advèb dekri vèb, adjektif, oswa lòt advèb."],
["Prepositions","Prepositions show relationships such as place and time.","The book is on the table.","Prepozisyon montre relasyon tankou kote ak tan."],
["Conjunctions","Conjunctions connect words and ideas.","I studied because I had a test.","Konjonksyon konekte mo ak lide."]
];

const questions=[
{category:"Vocabulary",q:"What does 'Thank you' mean in Haitian Creole?",a:["Mèsi","Bonjou","Orevwa"],correct:0},
{category:"Vocabulary",q:"What is the English word for 'Dlo'?",a:["Food","Water","Book"],correct:1},
{category:"Vocabulary",q:"What does 'Beautiful' mean?",a:["Bèl","Tris","Vit"],correct:0},
{category:"Vocabulary",q:"What does 'School' mean?",a:["Lekòl","Kay","Fanmi"],correct:0},
{category:"Vocabulary",q:"What does 'Friend' mean?",a:["Zanmi","Pwofesè","Liv"],correct:0},
{category:"Vocabulary",q:"What is the English word for 'Manje'?",a:["Water","Food","Book"],correct:1},
{category:"Vocabulary",q:"What does 'Knowledge' mean?",a:["Konesans","Defi","Repons"],correct:0},
{category:"Vocabulary",q:"What does 'Improve' mean?",a:["Bliye","Amelyore","Koute"],correct:1},
{category:"Vocabulary",q:"What is the English word for 'Mèsi'?",a:["Please","Thank you","Goodbye"],correct:1},
{category:"Grammar",q:"Choose the correct sentence.",a:["She go to school.","She goes to school.","She going school."],correct:1},
{category:"Grammar",q:"Which sentence is in the past tense?",a:["I study.","I will study.","I studied."],correct:2},
{category:"Grammar",q:"Choose the correct future sentence.",a:["I will learn.","I learned yesterday.","I am learn."],correct:0},
{category:"Grammar",q:"Complete: He ___ happy.",a:["are","is","am"],correct:1},
{category:"Grammar",q:"Which word is an adjective?",a:["Quickly","Beautiful","Run"],correct:1},
{category:"Grammar",q:"Choose the present continuous sentence.",a:["I learn.","I am learning.","I learned."],correct:1},
{category:"Grammar",q:"Choose the correct subject-verb agreement.",a:["They plays.","They play.","They playing."],correct:1},
{category:"Grammar",q:"Which word is a conjunction?",a:["Because","Table","Blue"],correct:0},
{category:"Sentences",q:"Choose the correct question.",a:["Where you live?","Where do you live?","Where live you?"],correct:1},
{category:"Sentences",q:"Complete: They ___ playing.",a:["is","am","are"],correct:2},
{category:"Sentences",q:"Choose the correct sentence.",a:["I have a book.","I has a book.","I having book."],correct:0},
{category:"Sentences",q:"Put the words in the correct sentence: tomorrow / study / will / We.",a:["We will study tomorrow.","Tomorrow study we will.","Will tomorrow we study."],correct:0},
{category:"Sentences",q:"Which sentence introduces someone?",a:["My name is Ana.","Close the door.","It is raining."],correct:0},
{category:"Sentences",q:"Choose the correctly punctuated sentence.",a:["Where are you.","Where are you?","Where are you!"],correct:1}
];

const listeningItems=[["Beautiful","Bèl"],["Water","Dlo"],["Friend","Zanmi"],["Happy","Kontan"],["Important","Enpòtan"],["Knowledge","Konesans"],["School","Lekòl"],["Challenge","Defi"],["Improve","Amelyore"],["Listen","Koute"],["Write","Ekri"],["Answer","Repons"],["Opportunity","Opòtinite"],["Experience","Eksperyans"],["Confidence","Konfyans"],["Family","Fanmi"],["Teacher","Pwofesè"],["Read","Li"],["Food","Manje"],["Question","Kesyon"]];

const matchingItems=[["Apple","Pòm"],["House","Kay"],["Water","Dlo"],["Book","Liv"],["Friend","Zanmi"],["School","Lekòl"],["Family","Fanmi"],["Food","Manje"]];

const sentenceItems=[
{words:["I","am","learning","English"],answer:"I am learning English",ht:"M ap aprann anglè."},
{words:["She","goes","to","school"],answer:"She goes to school",ht:"Li ale lekòl."},
{words:["They","are","my","friends"],answer:"They are my friends",ht:"Yo se zanmi mwen."},
{words:["We","will","study","tomorrow"],answer:"We will study tomorrow",ht:"Nou pral etidye demen."}
];

function save(){localStorage.setItem("speakUpState",JSON.stringify(state))}

function load(){try{const saved=JSON.parse(localStorage.getItem("speakUpState"));if(saved)state={...defaultState,...saved}}catch(e){}}

function dayKey(date=new Date()){return "${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}"}

function updateStreak(){const day=dayKey();if(state.lastDay===day)return;const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);state.streak=state.lastDay===dayKey(yesterday)?state.streak+1:1;state.lastDay=day}

function addXP(amount){state.xp+=amount;save();updateUI()}

function updateUI(){
["headerXP","homeXP","progressXP"].forEach(id=>document.getElementById(id).textContent=state.xp);
document.getElementById("headerHearts").textContent=state.hearts;
document.getElementById("headerStreak").textContent=state.streak;
document.getElementById("homeStreak").textContent=state.streak+" days";
document.getElementById("homeHearts").textContent=state.hearts;
document.getElementById("homeLessons").textContent=state.completed.length;
document.getElementById("progressLessons").textContent=state.completed.length;
document.getElementById("progressGames").textContent=state.games;
document.getElementById("progressStreak").textContent=state.streak;
const daily=state.lastDay===dayKey();
document.getElementById("dailyProgress").style.width=daily?"100%":"0%";
document.getElementById("dailyMessage").textContent=daily?"Great work! You practiced today! / Bon travay! Ou pratike jodi a!":"Complete a lesson or practice game today!";
renderAchievements();
renderLevelProgress();
}

function startAcademy(){
const name=document.getElementById("userName").value.trim(),age=document.getElementById("userAge").value;
if(!name||!age){alert("Please enter your name and age. / Tanpri antre non ou ak laj ou.");return}
state.name=name;
state.age=age;
save();
document.getElementById("welcome").classList.add("hidden");
document.getElementById("academy").classList.remove("hidden");
initializeAcademy()
}

function initializeAcademy(){
document.getElementById("welcomeName").textContent="Welcome, "+state.name+"!";
document.getElementById("homeGreeting").textContent="Welcome back, "+state.name+"!";
document.body.classList.toggle("dark",state.theme==="dark");
renderCourses();
renderGrammar();
renderVocabulary();
updateUI()
}

function showPage(id,button){
document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
const target=document.getElementById(id);
if(target)target.classList.remove("hidden");
document.querySelectorAll("#navigation button").forEach(b=>b.classList.remove("active"));
if(button)button.classList.add("active")
}

function toggleTheme(){
state.theme=state.theme==="dark"?"light":"dark";
document.body.classList.toggle("dark",state.theme==="dark");
save()
}

function renderCourses(){
const box=document.getElementById("courseLevels");
box.innerHTML="";
["Beginner","Intermediate","Advanced"].forEach(level=>{
const items=lessons.filter(x=>x.level===level),done=items.filter(x=>state.completed.includes(x.title)).length,section=document.createElement("div");
section.className="panel";
section.innerHTML="<h2>${level} Level</h2><p>${done} of ${items.length} lessons completed</p><div class="progress"><span style="width:${done/items.length*100}%"></span></div><div class="grid"></div>";
const grid=section.querySelector(".grid");
items.forEach(item=>{
const index=lessons.indexOf(item),card=document.createElement("div");
card.className="card";
card.innerHTML="<h3>${state.completed.includes(item.title)?"✅ ":"📘 "}${item.title}</h3><p>${item.topic}</p><button>Open Lesson / Louvri leson</button>";
card.querySelector("button").onclick=()=>openLesson(index);
grid.appendChild(card)
});
box.appendChild(section)
})
}

function openLesson(index){currentLesson=index;lessonStep=0;lessonAnswers={};renderLessonStep();showPage("lesson")}

function renderLessonStep(){
const l=lessons[currentLesson],box=document.getElementById("lessonContent"),steps=[
{title:"What you will learn / Sa w pral aprann",en:l.topic,ht:"Objektif leson an: "+l.topic},
{title:"Explanation / Eksplikasyon",en:l.explanation,ht:l.creole},
{title:"Example / Egzanp",en:l.example,ht:l.exampleHT},
{title:"Practice Exercise / Egzèsis pratik",en:l.practice,ht:l.practiceHT},
{title:"Final Challenge / Dènye defi",en:l.challenge,ht:l.challengeHT}
],s=steps[lessonStep];
box.innerHTML="<p class="small">${l.level} Level / Nivo ${l.level}</p><h1>${l.title}</h1><div class="progress"><span style="width:${(lessonStep+1)/steps.length*100}%"></span></div><p class="small">Step ${lessonStep+1} of ${steps.length} / Etap ${lessonStep+1} sou ${steps.length}</p><h2>${s.title}</h2><p>${s.en}</p><div class="panel"><b>🇭🇹 An kreyòl:</b><p>${s.ht}</p></div>${lessonStep>=3?"<textarea id="lessonAnswer" placeholder="Write your answer here... / Ekri repons ou la...">${lessonAnswers[lessonStep]||""}</textarea>":""}<div class="row"><button class="secondary" onclick="previousLessonStep()" ${lessonStep===0?"disabled":""}>← BACK / RETOUNEN</button>${lessonStep<steps.length-1?"<button onclick="nextLessonStep()">NEXT / PWOCHEN →</button>":"<button class="success" onclick="submitLesson()">SUBMIT / SOUMÈT ✓</button>"}</div>"
}

function nextLessonStep(){
if(lessonStep>=3){
const answer=document.getElementById("lessonAnswer").value.trim();
if(!answer){alert("Write your answer first. / Ekri repons ou anvan.");return}
lessonAnswers[lessonStep]=answer
}
lessonStep++;
renderLessonStep()
}

function previousLessonStep(){
if(lessonStep>0){
if(lessonStep>=3){const a=document.getElementById("lessonAnswer");if(a)lessonAnswers[lessonStep]=a.value}
lessonStep--;
renderLessonStep()
}
}

function submitLesson(){
const answer=document.getElementById("lessonAnswer").value.trim();
if(!answer){alert("Please write your answer before submitting. / Tanpri ekri repons ou anvan ou soumèt.");return}
lessonAnswers[lessonStep]=answer;
const title=lessons[currentLesson].title;
if(!state.completed.includes(title)){state.completed.push(title);state.xp+=30;updateStreak()}
state.lessonAnswers=state.lessonAnswers||{};
state.lessonAnswers[title]=lessonAnswers;
save();
updateUI();
renderCourses();
document.getElementById("lessonContent").innerHTML="<div class="center"><h1>🎉 Lesson Completed!</h1><h2>Ou fini leson an!</h2><p>You earned ${state.completed.includes(title)?30:0} XP! / Ou genyen 30 XP!</p><p>Your lesson answers have been saved.</p><button onclick="openLesson(${currentLesson})">Review Lesson / Revize leson an</button> <button onclick="showPage('courses')">Back to Courses / Retounen nan kou yo</button> <button onclick="openNextLesson()">NEXT LESSON / PWOCHEN LESON →</button></div>"
}

function openNextLesson(){
if(currentLesson<lessons.length-1)openLesson(currentLesson+1);
else{alert("You have reached the end of the courses! / Ou rive nan fen kou yo!");showPage("courses")}
}

function renderGrammar(){
document.getElementById("grammarList").innerHTML=grammar.map(g=>"<div class="panel"><h3>${g[0]}</h3><p>${g[1]}</p><p><b>Example:</b> ${g[2]}</p><p><b>🇭🇹 Kreyòl:</b> ${g[3]}</p></div>").join("")
}

function renderVocabulary(){
const query=(document.getElementById("vocabSearch")?.value||"").toLowerCase();
document.getElementById("vocabularyList").innerHTML=vocabulary.filter(v=>v.join(" ").toLowerCase().includes(query)).map(v=>"<div class="card"><h3>${v[0]}</h3><p>🇭🇹 ${v[1]}</p><button onclick="speakText(${JSON.stringify(v[0])})">🔊 Listen / Koute</button></div>").join("")
}

function speakText(text){
if(!("speechSynthesis"in window)){alert("Speech is not supported in this browser.");return}
speechSynthesis.cancel();
const utterance=new SpeechSynthesisUtterance(text);
utterance.lang="en-US";
speechSynthesis.speak(utterance)
}

function renderAchievements(){
const a=[
["🌱","First Steps",state.completed.length>=1],
["📚","Bookworm",state.completed.length>=5],
["🎓","Course Finisher",state.completed.length>=15],
["⭐","100 XP Club",state.xp>=100],
["🏆","500 XP Club",state.xp>=500],
["🎮","Game Starter",state.games>=1],
["🕹️","Game Player",state.games>=5],
["🔥","Three-Day Streak",state.streak>=3],
["🎤","Speaking Practice",state.speakingDone]
];
document.getElementById("achievements").innerHTML=a.map(x=>"<div class="card" style="opacity:${x[2]?1:.45}"><h2>${x[0]}</h2><b>${x[1]}</b><p class="small">${x[2]?"Unlocked! / Debloke!":"Not unlocked yet / Poko debloke"}</p></div>").join("")
}

function renderLevelProgress(){
document.getElementById("levelProgress").innerHTML=["Beginner","Intermediate","Advanced"].map(level=>{
const total=lessons.filter(l=>l.level===level).length,done=lessons.filter(l=>l.level===level&&state.completed.includes(l.title)).length;
return "<p><b>${level}</b> — ${done}/${total}</p><div class="progress"><span style="width:${done/total*100}%"></span></div>"
}).join("")
}

function requireHeart(){
if(state.hearts<=0){alert("You are out of hearts! Review your lessons and try again later. / Ou pa gen kè ankò!");return false}
return true
}

function gameWrong(){state.hearts=Math.max(0,state.hearts-1);save();updateUI()}

function gameFinished(correct){
state.games++;
if(correct)state.gameCorrect++;
updateStreak();
state.xp+=correct?15:5;
save();
updateUI()
}

function gameMessage(message){
const result=document.getElementById("gameFeedback");
if(result){result.textContent=message;result.classList.remove("hidden")}
}

function gameNextButton(callback){
const area=document.getElementById("gameArea"),b=document.createElement("button");
b.id="gameNext";
b.style.marginTop="12px";
b.textContent="NEXT / PWOCHEN →";
b.onclick=callback;
area.appendChild(b)
}

function gameRetryButton(callback){
const area=document.getElementById("gameArea"),b=document.createElement("button");
b.className="secondary";
b.style.margin="12px";
b.textContent="RETRY / ESEYE ANKÒ";
b.onclick=callback;
area.appendChild(b)
}

function startListeningGame(){
showPage("training");
if(!requireHeart())return;
gameAnswered=false;
const item=listeningItems[Math.floor(Math.random()*listeningItems.length)];
currentGame=item;
const opts=[item[1],...listeningItems.filter(x=>x[1]!==item[1]).sort(()=>Math.random()-.5).slice(0,2).map(x=>x[1])].sort(()=>Math.random()-.5),area=document.getElementById("gameArea");
area.innerHTML="<div class="panel"><h2>🎧 Listening Challenge / Defi Koute</h2><p>Press play. Listen carefully to the English word.</p><button onclick="speakText(${JSON.stringify(item[0])})">🔊 PLAY WORD / KOUTE MO A</button><h3>What does this word mean in Haitian Creole?</h3><div id="listeningChoices"></div><button class="success" id="listenSubmit" onclick="submitListening()">SUBMIT / SOUMÈT ✓</button><p id="gameFeedback" class="feedback hidden"></p></div>";
opts.forEach(o=>{
const b=document.createElement("button");
b.className="choice";
b.textContent=o;
b.onclick=()=>{
if(gameAnswered)return;
document.querySelectorAll("#listeningChoices button").forEach(x=>{x.classList.remove("selected");x.dataset.selected="false"});
b.classList.add("selected");
b.dataset.selected="true"
};
document.getElementById("listeningChoices").appendChild(b)
})
}

function submitListening(){
if(gameAnswered)return;
const selected=document.querySelector('#listeningChoices button[data-selected="true"]');
if(!selected){alert("Choose an answer first.");return}
gameAnswered=true;
const item=currentGame,correct=selected.textContent===item[1];
document.querySelectorAll("#listeningChoices button").forEach(b=>{b.disabled=true;if(b.textContent===item[1])b.classList.add("correct")});
if(correct)gameMessage("🎉 Correct! "+item[0]+" means "+item[1]+". +15 XP");
else{selected.classList.add("wrong");gameWrong();gameMessage("Not quite! "+item[0]+" means "+item[1]+".")}
gameFinished(correct);
document.getElementById("listenSubmit").disabled=true;
gameNextButton(startListeningGame);
gameRetryButton(startListeningGame)
}

function startMatchingGame(){
showPage("training");
if(!requireHeart())return;
gameAnswered=false;
const pair=matchingItems[Math.floor(Math.random()*matchingItems.length)],opts=[pair,...matchingItems.filter(x=>x!==pair).sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5),area=document.getElementById("gameArea");
area.innerHTML="<div class="panel"><h2>🧩 Word Matching / Matche Mo</h2><h3>What does "${pair[0]}" mean?</h3><div id="matchingChoices"></div><button class="success" onclick="submitMatching()">SUBMIT / SOUMÈT ✓</button><p id="gameFeedback" class="feedback hidden"></p></div>";
opts.forEach(o=>{
const b=document.createElement("button");
b.className="choice";
b.textContent=o[1];
b.dataset.correct=o===pair?"true":"false";
b.onclick=()=>{
if(gameAnswered)return;
document.querySelectorAll("#matchingChoices button").forEach(x=>x.classList.remove("selected"));
b.classList.add("selected")
};
document.getElementById("matchingChoices").appendChild(b)
});
currentGame=pair
}

function submitMatching(){
if(gameAnswered)return;
const b=document.querySelector("#matchingChoices button.selected");
if(!b){alert("Choose an answer first.");return}
gameAnswered=true;
const correct=b.dataset.correct==="true";
document.querySelectorAll("#matchingChoices button").forEach(x=>{x.disabled=true;if(x.dataset.correct==="true")x.classList.add("correct")});
if(!correct){b.classList.add("wrong");gameWrong()}
gameMessage(correct?"Excellent match! +15 XP":"The correct meaning is "+currentGame[1]+".");
gameFinished(correct);
gameNextButton(startMatchingGame);
gameRetryButton(startMatchingGame)
}

function startSentenceGame(){
showPage("training");
if(!requireHeart())return;
gameAnswered=false;
const item=sentenceItems[Math.floor(Math.random()*sentenceItems.length)];
selectedWords=[];
const shuffled=[...item.words].sort(()=>Math.random()-.5),area=document.getElementById("gameArea");
area.innerHTML="<div class="panel"><h2>📝 Sentence Builder / Konstwi Fraz</h2><p>Put these words in the correct order.</p><div id="wordOptions"></div><h3>Your sentence / Fraz ou a:</h3><div id="builtSentence" class="panel"></div><button class="success" onclick="checkSentence()">SUBMIT / SOUMÈT ✓</button><p id="gameFeedback" class="feedback hidden"></p></div>";
shuffled.forEach(word=>{
const b=document.createElement("button");
b.className="word";
b.textContent=word;
b.onclick=()=>{
if(gameAnswered||b.disabled)return;
selectedWords.push(word);
b.disabled=true;
document.getElementById("builtSentence").textContent=selectedWords.join(" ")
};
document.getElementById("wordOptions").appendChild(b)
});
currentGame=item
}

function checkSentence(){
if(gameAnswered)return;
const built=selectedWords.join(" ");
if(!built){alert("Choose words first.");return}
gameAnswered=true;
const correct=built.toLowerCase()===currentGame.answer.toLowerCase();
document.querySelectorAll("#wordOptions button").forEach(b=>b.disabled=true);
if(!correct)gameWrong();
gameMessage(correct?"Perfect sentence! +15 XP":"Correct sentence: "+currentGame.answer+". "+currentGame.ht);
gameFinished(correct);
gameNextButton(startSentenceGame);
gameRetryButton(startSentenceGame)
}

function newSpeakingSentence(){
const items=[
["I would like to share my opinion.","Mwen ta renmen pataje opinyon mwen."],
["Learning English takes practice.","Aprann anglè mande pratik."],
["I want to improve my communication skills.","Mwen vle amelyore kapasite kominikasyon mwen."],
["Education creates new opportunities.","Edikasyon kreye nouvo opòtinite."],
["Could you please explain that again?","Èske ou ta ka eksplike sa ankò, tanpri?"],
["I enjoy learning something new every day.","Mwen renmen aprann yon nouvo bagay chak jou."]
],item=items[Math.floor(Math.random()*items.length)];
document.getElementById("speakingSentence").textContent=item[0];
document.getElementById("speakingCreole").textContent=item[1]
}

function speakSentence(){speakText(document.getElementById("speakingSentence").textContent)}

function startSpeechRecognition(){
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!Recognition){document.getElementById("speechStatus").textContent="Speech recognition is not supported by this browser. Try a supported browser.";return}
const recognition=new Recognition();
recognition.lang="en-US";
recognition.interimResults=false;
recognition.maxAlternatives=1;
document.getElementById("speechStatus").textContent="Listening... Speak clearly.";
recognition.onresult=event=>{
const said=event.results[0][0].transcript,target=document.getElementById("speakingSentence").textContent,normalize=s=>s.toLowerCase().replace(/[.,!?]/g,"").trim(),matched=normalize(said)===normalize(target);
document.getElementById("speechStatus").textContent="You said: "+said+(matched?" — Great job! +15 XP":" — Keep practicing.");
if(matched){state.speakingDone=true;state.xp+=15;updateStreak();save();updateUI()}
};
recognition.onerror=()=>document.getElementById("speechStatus").textContent="Microphone issue. Check your browser permissions.";
recognition.start()
}

function startQuiz(){
if(!requireHeart())return;
const category=document.getElementById("quizCategory").value,count=Number(document.getElementById("quizCount").value);
quizQuestions=questions.filter(q=>category==="All"||q.category===category).sort(()=>Math.random()-.5).slice(0,count);
quizIndex=0;
quizScore=0;
renderQuizQuestion()
}

function renderQuizQuestion(){
const area=document.getElementById("quizArea");
if(quizIndex>=quizQuestions.length){
const earned=quizScore*10;
state.quizBest=Math.max(state.quizBest,quizScore);
state.quizCount++;
state.hearts=Math.min(5,state.hearts+1);
state.xp+=earned;
updateStreak();
save();
updateUI();
area.innerHTML="<div class="panel center"><h2>🎉 Quiz Completed! / Ou fini egzamen an!</h2><h3>You scored ${quizScore} out of ${quizQuestions.length}</h3><p>You earned ${earned} XP and restored one heart!</p><button onclick="startQuiz()">Try Again / Eseye ankò</button> <button class="secondary" onclick="showPage('home')">Home / Akèy</button></div>";
return
}
const q=quizQuestions[quizIndex];
let selected=null;
area.innerHTML="<div class="panel"><p>Question ${quizIndex+1} of ${quizQuestions.length}</p><div class="progress"><span style="width:${quizIndex/quizQuestions.length*100}%"></span></div><h3>${q.q}</h3><div id="quizChoices"></div><button class="success" id="quizSubmit" onclick="submitQuizAnswer()">SUBMIT / SOUMÈT ✓</button><p id="quizFeedback" class="feedback hidden"></p></div>";
q.a.forEach((answer,index)=>{
const b=document.createElement("button");
b.className="choice";
b.textContent=answer;
b.onclick=()=>{if(selected!==null)return;selected=index;b.classList.add("selected")};
document.getElementById("quizChoices").appendChild(b)
});
window.quizSelected=()=>selected
}

function submitQuizAnswer(){
const selected=window.quizSelected?window.quizSelected():null;
if(selected===null){alert("Choose an answer first.");return}
const q=quizQuestions[quizIndex],correct=selected===q.correct;
document.querySelectorAll("#quizChoices button").forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct")});
if(correct)quizScore++;
else{document.querySelectorAll("#quizChoices button")[selected].classList.add("wrong");gameWrong()}
const feedback=document.getElementById("quizFeedback");
feedback.textContent=correct?"Correct! / Kòrèk! +10 points.":"Incorrect. Correct answer: "+q.a[q.correct];
feedback.classList.remove("hidden");
document.getElementById("quizSubmit").disabled=true;
const next=document.createElement("button");
next.style.marginTop="12px";
next.textContent=quizIndex===quizQuestions.length-1?"FINISH / FINI ✓":"NEXT QUESTION / PWOCHEN KESYON →";
next.onclick=()=>{quizIndex++;renderQuizQuestion()};
document.getElementById("quizArea").querySelector(".panel").appendChild(next)
}

function resetProgress(){
if(!confirm("Are you sure you want to reset all your progress? / Èske ou sèten ou vle efase tout pwogrè ou?"))return;
const name=state.name,age=state.age,theme=state.theme;
state={...defaultState,name,age,theme};
save();
updateUI();
renderCourses();
alert("Your learning progress has been reset. / Pwogrè ou reyajiste.")
}

load();

if(state.name){
document.getElementById("welcome").classList.add("hidden");
document.getElementById("academy").classList.remove("hidden");
initializeAcademy()
}