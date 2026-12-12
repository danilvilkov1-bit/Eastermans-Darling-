const SAVE_KEY = "eastermans-darling-alpha1";
const scenes = [
  {
    chapter:"ПРОЛОГ · ГДЕ ПАПОЧКА?", counter:"01 / 05", visual:"КОРИДОР · НОЧЬ",
    speaker:"Рассказчик", title:"Незнакомый коридор",
    text:"Сознание возвращается медленно. Белый потолок, запах антисептика и тихий гул ламп. За дверью слышны шаги — размеренные, будто человек никуда не торопится.\n\nНа тумбочке лежит пропуск. На нём твоё имя и незнакомая печать.",
    choices:[
      {label:"Взять пропуск и осмотреть его.",next:1,flag:"careful"},
      {label:"Сразу позвать кого-нибудь.",next:2,flag:"open"}
    ]
  },
  {
    chapter:"ПРОЛОГ · ГДЕ ПАПОЧКА?",counter:"02 / 05",visual:"ПАЛАТА · ПРОПУСК",
    speaker:"Рассказчик",title:"Чужая подпись",
    text:"На обратной стороне пропуска от руки выведено: «Не покидайте отделение без разрешения». Под подписью — фамилия Истерман.\n\nЗа дверью останавливаются шаги.",
    choices:[{label:"Спрятать пропуск и ждать.",next:3,flag:"quiet"},{label:"Открыть дверь первой.",next:4,flag:"bold"}]
  },
  {
    chapter:"ПРОЛОГ · ГДЕ ПАПОЧКА?",counter:"02 / 05",visual:"ПАЛАТА · ЗВОНОК",
    speaker:"Рассказчик",title:"Кто-нибудь услышал",
    text:"Твой голос тонет в гуле вентиляции. Но шаги за дверью всё-таки останавливаются. Несколько секунд тишины — затем раздаётся короткий стук.",
    choices:[{label:"Ответить: «Войдите».",next:4,flag:"open"},{label:"Промолчать.",next:3,flag:"quiet"}]
  },
  {
    chapter:"ПРОЛОГ · ГДЕ ПАПОЧКА?",counter:"03 / 05",visual:"ДВЕРЬ · СТУК",
    speaker:"Неизвестный",title:"Вас уже ищут",
    text:"— Вы наконец проснулись. Хорошо. Доктор Истерман просил сообщить ему сразу, как только вы придёте в себя.\n\nГолос звучит спокойно, почти буднично. Человек за дверью не представляется.",
    choices:[{label:"Спросить, кто такой Истерман.",next:5,flag:"question"},{label:"Спросить, где выход.",next:5,flag:"escape"}]
  },
  {
    chapter:"ПРОЛОГ · ГДЕ ПАПОЧКА?",counter:"03 / 05",visual:"ДВЕРЬ · ПРИОТКРЫТА",
    speaker:"Сотрудник",title:"Доктор Истерман",
    text:"Дверь приоткрывается. Сотрудник в форменной одежде держит руки на виду и смотрит куда-то поверх твоего плеча.\n\n— Доктор объяснит всё сам. Вам лучше пройти со мной.",
    choices:[{label:"Пойти за сотрудником.",next:5,flag:"compliant"},{label:"Попросить оставить дверь открытой.",next:5,flag:"cautious"}]
  },
  {
    chapter:"ПРОЛОГ · ГДЕ ПАПОЧКА?",counter:"04 / 05",visual:"ПРИЁМНАЯ · УТРО",
    speaker:"Рассказчик",title:"Первое правило",
    text:"Тебя проводят в небольшую приёмную. На стене висят часы, но секундная стрелка стоит на месте. На столе — папка с твоим именем.\n\n— Подождите здесь, — говорит сотрудник. — Доктор Истерман скоро будет.",
    choices:[{label:"Осмотреть папку.",next:6,flag:"curious"},{label:"Остаться у двери.",next:6,flag:"wary"}]
  },
  {
    chapter:"ПРОЛОГ · ГДЕ ПАПОЧКА?",counter:"05 / 05",visual:"ПРИЁМНАЯ · ОЖИДАНИЕ",
    speaker:"Рассказчик",title:"За дверью",
    text:"В коридоре звучит негромкий голос. Сотрудник тут же выпрямляется.\n\n— Доктор, она уже здесь.\n\nОтвет неразборчив, но шаги приближаются. На этом заканчивается первая часть истории.",
    choices:[],
    ending:true
  }
];

let currentScene = 0;
let selectedChoice = null;
let lastScreen = "title-screen";
let soundOn = false;

const $ = (id) => document.getElementById(id);
const screens = ["title-screen","story-screen","pause-screen"];
function showScreen(id){
  screens.forEach(screen => $(screen).classList.toggle("active",screen===id));
  lastScreen = id;
}
function toast(message){
  const node=$("toast"); node.textContent=message; node.classList.add("show");
  window.clearTimeout(toast.timer); toast.timer=window.setTimeout(()=>node.classList.remove("show"),1900);
}
function saveGame(){
  const previous=readSave()||{};
  localStorage.setItem(SAVE_KEY,JSON.stringify({...previous,scene:currentScene,choice:selectedChoice,updated:Date.now()}));
  updateContinue(); toast("Прогресс сохранён");
}
function readSave(){
  try{return JSON.parse(localStorage.getItem(SAVE_KEY)||"null")}catch{return null}
}
function updateContinue(){ $("continue-button").hidden = !readSave(); }
function renderScene(index){
  currentScene=Math.max(0,Math.min(index,scenes.length-1));
  const scene=scenes[currentScene];
  $("chapter-label").textContent=scene.chapter;
  $("scene-counter").textContent=scene.counter;
  $("visual-note").textContent=scene.visual;
  $("speaker").textContent=scene.speaker;
  $("dialogue-title").textContent=scene.title;
  $("dialogue-text").textContent=scene.text;
  const choices=$("choices"); choices.innerHTML="";
  selectedChoice=null;
  scene.choices.forEach((choice)=>{
    const button=document.createElement("button");
    button.className="choice-button"; button.type="button"; button.textContent=choice.label;
    button.addEventListener("click",()=>{
      selectedChoice=choice;
      [...choices.children].forEach(el=>el.classList.remove("selected"));
      button.classList.add("selected");
      $("next-button").textContent="Выбрать →";
    });
    choices.appendChild(button);
  });
  $("next-button").hidden=scene.ending;
  if(scene.ending){
    const done=document.createElement("button"); done.className="choice-button"; done.textContent="Вернуться в главное меню";
    done.addEventListener("click",()=>showScreen("title-screen")); choices.appendChild(done);
    $("next-button").hidden=true;
  } else $("next-button").textContent="Далее →";
  showScreen("story-screen");
}
function startGame(){renderScene(0)}
function continueGame(){const save=readSave();renderScene(save?.scene??0)}
$("start-button").addEventListener("click",startGame);
$("continue-button").addEventListener("click",continueGame);
$("next-button").addEventListener("click",()=>{
  const scene=scenes[currentScene];
  if(scene.choices.length && !selectedChoice){toast("Сначала выбери ответ");return}
  if(selectedChoice){
    const flags=JSON.parse(localStorage.getItem(SAVE_KEY)||"{}");
    flags.flags=[...(flags.flags||[]),selectedChoice.flag];
    flags.scene=selectedChoice.next; flags.updated=Date.now();
    localStorage.setItem(SAVE_KEY,JSON.stringify(flags));
    renderScene(selectedChoice.next);
  } else renderScene(Math.min(currentScene+1,scenes.length-1));
});
$("save-button").addEventListener("click",saveGame);
$("pause-save-button").addEventListener("click",saveGame);
$("menu-button").addEventListener("click",()=>showScreen("pause-screen"));
$("resume-button").addEventListener("click",()=>showScreen("story-screen"));
$("pause-menu-button").addEventListener("click",()=>showScreen("title-screen"));
$("reset-button").addEventListener("click",()=>{
  if(confirm("Удалить сохранённый прогресс?")){localStorage.removeItem(SAVE_KEY);updateContinue();toast("Прогресс сброшен")}
});
$("sound-toggle").addEventListener("click",()=>{
  soundOn=!soundOn;
  $("sound-toggle").textContent=soundOn?"♫":"♪";
  $("sound-toggle").setAttribute("aria-label",soundOn?"Звук включён":"Звук выключен");
  toast("Музыка появится в следующей альфе");
});
updateContinue();