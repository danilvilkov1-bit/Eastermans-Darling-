const SAVE_KEY = "eastermans-darling-visual-novel-v1";
const scenes = [
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · TASK BRIEFING",speaker:"Рассказчик",title:"Задание с ключами",
    text:"Тебя и остальных реагентов загоняют в старое крыло полицейского участка. В нескольких помещениях лежат тела — часть реквизита испытания, часть выглядит пугающе убедительно.\n\nЗадание простое только на бумаге: найти ключи, спрятанные внутри тел, собрать их и открыть запертую дверь в конце коридора. На выполнение отведено ограниченное время.\n\nТы замечаешь, что остальные реагенты уже нервно переглядываются. Все знают: если сегодня Койл решил лично участвовать в испытании, лёгкой прогулки не будет.",
    choices:[{label:"Сразу приступить к поиску ключей.",next:1,flag:"focused",stress:3},{label:"Сначала проверить, где находятся остальные реагенты.",next:1,flag:"team",stress:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · SEARCH ROOM",speaker:"Рассказчик",title:"Обыск",
    text:"Ты подходишь к первому столу. Приходится проверять тела одно за другим: нужный ключ спрятан не снаружи, а внутри. Испытание намеренно сделано неприятным и унизительным.\n\nЗа спиной слышатся тяжёлые шаги. Один из реагентов шепчет, что Койл уже в здании. Другой торопливо продолжает поиски — времени почти нет.",
    choices:[{label:"Продолжить обыск, пока Койл далеко.",next:2,flag:"searched",stress:9},{label:"Позвать остальных и проверить соседнюю комнату вместе.",next:2,flag:"teamwork",stress:5}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · COYLE APPROACHING",speaker:"Реагент",title:"Он здесь",
    text:"Дверь с грохотом распахивается. Койл врывается в комнату и набрасывается на ближайшего реагента. Тот падает, а Койл уже переключает внимание на остальных.\n\n— Вы что, решили тут устроить чаепитие?! Ключи сами себя не найдут!\n\nОн не останавливает испытание. Наоборот — продолжает требовать, чтобы вы искали ключи, пока сам избивает и преследует реагентов. Один из них кричит тебе, чтобы ты бежала.",
    choices:[{label:"Бросить поиски и скрыться за дверью.",next:3,flag:"escaped_first",stress:3},{label:"Отвлечь Койла и рискнуть получить удар, пока остальные убегают.",next:3,flag:"distracted",damage:12,stress:14}],
    coyle:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · LOCKER CORRIDOR",speaker:"Рассказчик",title:"Передышка ненадолго",
    text:"Ты успеваешь оторваться от Койла и скрываешься в боковом коридоре. За дверью слышны его шаги и крики. Где-то рядом реагенты всё ещё пытаются закончить задание.\n\nНо без ключей выход не открыть. Придётся вернуться к телам, пока Койл занят кем-то другим.",
    choices:[{label:"Вернуться в комнату обыска через боковой проход.",next:4,flag:"returned",damage:0,stress:5},{label:"Проверить соседний кабинет — возможно, там есть другой путь.",next:4,flag:"alternate_route",stress:2}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · BODY SEARCH",speaker:"Рассказчик",title:"Первый ключ",
    text:"В комнате на несколько секунд становится тихо. Ты заставляешь себя сосредоточиться и продолжаешь обыск. В одном из тел наконец находится ключ.\n\nИз коридора доносится шум: Койл снова гонится за реагентами. На столе остаются ещё тела, а значит, нужен и второй ключ. Ты прячешь найденное и продолжаешь работу.",
    choices:[{label:"Искать второй ключ, не теряя времени.",next:5,flag:"key_one",stress:7},{label:"Подождать, пока Койл пробежит мимо.",next:5,flag:"waited",damage:0,stress:3}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · PURSUIT",speaker:"Койл",title:"Никакого безопасного места",
    text:"Койл замечает тебя снова. Он резко сокращает расстояние, хватает одного из реагентов и сбивает его с ног.\n\n— Я сказал работать! Думаете, если побегаете по коридорам, задание выполнится само?!\n\nТебе приходится выбирать: продолжить поиск второго ключа или использовать короткую возможность и броситься к выходу из комнаты. Койл не собирается давать вам передышку.",
    choices:[{label:"Рвануть к последнему столу, даже если Койл успеет тебя задеть.",next:6,flag:"risked_search",damage:14,stress:15},{label:"Увести Койла за собой, получив удар, пока остальные ищут ключ.",next:6,flag:"lured_coyle",damage:8,stress:9}],
    coyle:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · EXIT DOOR",speaker:"Рассказчик",title:"Ключи собраны",
    text:"Второй ключ найден. Теперь у тебя оба. В коридоре начинается суматоха: реагенты бегут к запертой двери, а Койл пытается перехватить их.\n\nТы вставляешь ключи в замки. За спиной слышатся приближающиеся шаги. Осталось только открыть дверь и успеть проскочить внутрь.",
    choices:[{label:"Открыть дверь и помочь ближайшему реагенту пройти.",next:7,flag:"helped",stress:5},{label:"Проскользнуть первой, пока дверь открыта.",next:7,flag:"escaped",damage:0,stress:2}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · TRIAL COMPLETE",speaker:"Рассказчик",title:"Испытание окончено",
    text:"Дверь захлопывается за последними участниками. Сигнал объявляет об окончании этапа. Не все реагенты успели выбраться одновременно, и никто не спешит обсуждать произошедшее.\n\nКойл остался по ту сторону двери. Даже теперь его голос доносится из коридора — он обещает, что следующее испытание будет ещё хуже.\n\nТы выполнила задание: нашла ключи внутри тел, пережила погоню и добралась до выхода. Пока это лишь очередной день программы Murkoff. Но однажды ты узнаешь, что за стенами испытательного центра скрывается нечто гораздо большее.",
    choices:[],ending:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"TRIAL FAILED",speaker:"Система Murkoff",title:"Испытание провалено",
    text:"Ты больше не можешь продолжать. Система фиксирует провал задания и отправляет тебя на медицинскую проверку. Остальные реагенты вынуждены закончить этап без тебя.\n\nПопробуй ещё раз: выбирай укрытия и не рискуй без необходимости.",
    choices:[],ending:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"MENTAL BREAKDOWN",speaker:"Рассказчик",title:"Ты теряешь самообладание",
    text:"Шум, погоня и постоянное давление становятся невыносимыми. Ты замираешь и больше не можешь сосредоточиться на задании. Сотрудники Murkoff выводят тебя из испытания для наблюдения.\n\nВ следующий раз постарайся беречь рассудок: иногда лучше отступить и переждать опасность.",
    choices:[],ending:true
  }
];
let currentScene=0, selectedChoice=null, health=100, sanity=100;
const $=id=>document.getElementById(id);
const screens=["title-screen","story-screen","pause-screen"];
function showScreen(id){screens.forEach(x=>$(x).classList.toggle("active",x===id));}
function readSave(){try{return JSON.parse(localStorage.getItem(SAVE_KEY)||"null")}catch{return null}}
function updateContinue(){$("continue-button").hidden=!readSave();}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),1800);}
function updateStatus(){
  health=Math.max(0,Math.min(100,health));sanity=Math.max(0,Math.min(100,sanity));
  $("health-value").textContent=health;$("sanity-value").textContent=sanity;
  $("health-fill").style.width=health+"%";$("sanity-fill").style.width=sanity+"%";
  $("health-fill").classList.toggle("critical",health<=30);$("sanity-fill").classList.toggle("critical",sanity<=30);
}
function saveGame(showMessage=true){localStorage.setItem(SAVE_KEY,JSON.stringify({scene:currentScene,health,sanity,updated:Date.now()}));updateContinue();$("save-status").textContent="СОХРАНЕНО";if(showMessage)toast("Прогресс сохранён");}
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
  $("stage").className="stage "+(s.coyle?"stage-coyle stage-alert":"");
  $("other-character").classList.toggle("hidden",!s.coyle);
  updateStatus();showScreen("story-screen");saveGame(false);
}
function startGame(){localStorage.removeItem(SAVE_KEY);health=100;sanity=100;renderScene(0);}
function continueGame(){const data=readSave()||{};health=data.health??100;sanity=data.sanity??100;renderScene(data.scene??0);}
function applyChoice(choice){
  health-=choice.damage||0;sanity-=choice.stress||0;updateStatus();
  if(health<=0){renderScene(8);return;}
  if(sanity<=0){renderScene(9);return;}
  renderScene(choice.next);
  const changes=[];
  if(choice.damage)changes.push("Койл задел тебя: здоровье −"+choice.damage);
  if(choice.stress)changes.push("рассудок −"+choice.stress);
  if(changes.length)toast(changes.join(" · "));
}
$("start-button").addEventListener("click",startGame);
$("continue-button").addEventListener("click",continueGame);
$("next-button").addEventListener("click",()=>{const s=scenes[currentScene];if(s.choices.length&&!selectedChoice){toast("Сначала выбери вариант");return;}if(selectedChoice)applyChoice(selectedChoice);else renderScene(Math.min(currentScene+1,scenes.length-1));});
$("save-button").addEventListener("click",()=>saveGame(true));
$("menu-button").addEventListener("click",()=>showScreen("pause-screen"));
$("resume-button").addEventListener("click",()=>showScreen("story-screen"));
$("pause-menu-button").addEventListener("click",()=>showScreen("title-screen"));
$("reset-button").addEventListener("click",()=>{if(confirm("Удалить сохранённый прогресс?")){localStorage.removeItem(SAVE_KEY);health=100;sanity=100;updateContinue();renderScene(0);}});
updateContinue();
