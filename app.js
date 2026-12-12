const SAVE_KEY = "eastermans-darling-visual-novel-v1";
const scenes = [
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА", label:"POLICE STATION · CHECKPOINT", speaker:"Рассказчик", title:"Обычный день в испытании",
    text:"Сирена давно стихла, но напряжение никуда не исчезло. Ты стоишь в коридоре полицейского участка, который Murkoff превратила в очередную декорацию для испытания. На стене мигает тусклая лампа, где-то за дверью гремит металл.\n\nЭто испытание Койла. Ты уже знаешь правила: выполнять задания, слушать объявления и не тратить силы на лишние вопросы. Сегодня всё должно пройти так же, как сотни предыдущих раз.",
    choices:[{label:"Осмотреться и проверить, куда идти дальше.",next:1,flag:"observant"},{label:"Не задерживаться и следовать указателям.",next:1,flag:"focused"}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · BRIEFING",speaker:"Голос по громкой связи",title:"Очередная выходка Койла",
    text:"Из динамиков внезапно раздаётся голос Койла. Никакого инструктажа — только его привычная издёвка.\n\n— Эй, вы там! Что за черепашья скорость? Я видел трупы и те соображали быстрее. Давайте, покажите, на что годитесь!\n\nОн продолжает отпускать колкости, пока ты пытаешься сосредоточиться на задании. Похоже, доставлять реагентам удовольствие от прохождения испытания в его планы точно не входит.",
    choices:[{label:"Подтвердить готовность и продолжить.",next:2,flag:"ready"},{label:"Молча дождаться окончания объявления.",next:2,flag:"patient"}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · TASK AREA",speaker:"Рассказчик",title:"Работа есть работа",
    text:"За дверью начинается очередная часть задания. Помещение выглядит как кабинет участка: металлические столы, папки, старый монитор и холодный свет ламп. На стене висит табличка с номером сектора.\n\nТы выполняешь то, что от тебя требуют, стараясь не думать о том, сколько ещё продлится испытание. Остальные реагенты заняты своими задачами. Никто не разговаривает без необходимости.",
    choices:[{label:"Спокойно закончить свою часть задания.",next:3,flag:"steady"},{label:"Помочь соседнему реагенту, если это разрешено.",next:3,flag:"helpful"}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · ANNOUNCEMENT",speaker:"Динамик",title:"Он не собирается помогать",
    text:"Койл снова даёт о себе знать. Он не объясняет правила и не помогает пройти испытание — он просто издевается над реагентами, комментирует каждую ошибку и намеренно мешает сосредоточиться.\n\n— О, посмотрите-ка! Наша звезда почти справилась с простейшей задачкой. Может, мне самому за тебя всё сделать? Хотя нет, это было бы слишком милосердно.\n\nЗа стеклом мелькает его фигура. Кажется, он следит именно за тем, как вы мучаетесь. Ты заставляешь себя не отвлекаться и продолжаешь выполнять задачу.",
    choices:[{label:"Закончить задание вместе с остальными.",next:4,flag:"completed_task"},{label:"Сосредоточиться и не отвлекаться на голос.",next:4,flag:"calm"}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · END OF ROUND",speaker:"Рассказчик",title:"Конец раунда",
    text:"Последний сигнал возвещает об окончании этапа. Ты отходишь от рабочего места и переводишь дыхание. Испытание Койла продолжается по расписанию, а впереди, вероятно, ещё несколько заданий.\n\nПока это просто очередное прохождение программы. Ты не знаешь, что именно изменится после сегодняшнего испытания. И уж точно не представляешь, насколько далеко всё это однажды заведёт.",
    choices:[],ending:true
  }
];
let currentScene=0, selectedChoice=null;
const $=id=>document.getElementById(id);
const screens=["title-screen","story-screen","pause-screen"];
function showScreen(id){screens.forEach(x=>$(x).classList.toggle("active",x===id));}
function readSave(){try{return JSON.parse(localStorage.getItem(SAVE_KEY)||"null")}catch{return null}}
function updateContinue(){$("continue-button").hidden=!readSave();}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),1800);}
function saveGame(showMessage=true){localStorage.setItem(SAVE_KEY,JSON.stringify({scene:currentScene,updated:Date.now()}));updateContinue();$("save-status").textContent="СОХРАНЕНО";if(showMessage)toast("Прогресс сохранён");}
function renderScene(index){
  currentScene=Math.max(0,Math.min(index,scenes.length-1));
  const s=scenes[currentScene];selectedChoice=null;
  $("chapter-label").textContent=s.chapter;$("stage-label").textContent=s.label;
  $("speaker").textContent=s.speaker.toUpperCase();$("scene-counter").textContent=String(currentScene+1).padStart(2,"0")+" / "+String(scenes.length).padStart(2,"0");
  $("dialogue-title").textContent=s.title;$("dialogue-text").textContent=s.text;
  $("choices").innerHTML="";
  s.choices.forEach(choice=>{const b=document.createElement("button");b.className="choice";b.textContent=choice.label;b.addEventListener("click",()=>{selectedChoice=choice;document.querySelectorAll(".choice").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("next-button").innerHTML="Выбрать <span>→</span>";});$("choices").appendChild(b);});
  $("next-button").hidden=s.ending;
  if(s.ending){const b=document.createElement("button");b.className="choice";b.textContent="Вернуться в главное меню";b.addEventListener("click",()=>showScreen("title-screen"));$("choices").appendChild(b);}
  $("next-button").innerHTML="Продолжить <span>→</span>";
  $("stage").className="stage "+(currentScene===3?"stage-coyle stage-alert":"");
  $("other-character").classList.toggle("hidden",currentScene!==3);
  showScreen("story-screen");saveGame(false);
}
function startGame(){localStorage.removeItem(SAVE_KEY);renderScene(0);}
function continueGame(){renderScene(readSave()?.scene??0);}
$("start-button").addEventListener("click",startGame);
$("continue-button").addEventListener("click",continueGame);
$("next-button").addEventListener("click",()=>{const s=scenes[currentScene];if(s.choices.length&&!selectedChoice){toast("Сначала выбери вариант");return;}renderScene(selectedChoice?selectedChoice.next:Math.min(currentScene+1,scenes.length-1));});
$("save-button").addEventListener("click",()=>saveGame(true));
$("menu-button").addEventListener("click",()=>showScreen("pause-screen"));
$("resume-button").addEventListener("click",()=>showScreen("story-screen"));
$("pause-menu-button").addEventListener("click",()=>showScreen("title-screen"));
$("reset-button").addEventListener("click",()=>{if(confirm("Удалить сохранённый прогресс?")){localStorage.removeItem(SAVE_KEY);updateContinue();renderScene(0);}});
updateContinue();