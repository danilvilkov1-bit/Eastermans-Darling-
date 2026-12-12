const SAVE_KEY = "eastermans-darling-alpha2";
const scenes = [
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"01 / 09",visual:"ВОКЗАЛ · НОЧЬ",type:"platform",
    speaker:"Рассказчик",title:"Билет в один конец",
    text:"Всё началось с короткого сообщения. Истермана перевели в закрытый комплекс Murkoff. Официально — на допрос и дополнительное обследование. Неофициально никто не знает, что с ним собираются сделать.\n\nУ тебя есть старый билет на поезд, который идёт к ближайшей станции возле комплекса. Если хочешь добраться до него первой, другого пути нет.",
    choices:[{label:"Сесть на поезд и попытаться его спасти.",next:1,flag:"determined"},{label:"Ещё раз проверить сообщение и билет.",next:2,flag:"careful"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"02 / 09",visual:"ПОЕЗД · ПОСАДКА",type:"train",
    speaker:"Рассказчик",title:"Двери закрываются",
    text:"Ты поднимаешься в вагон. Внутри почти никого нет: несколько пустых купе, тусклые лампы и ровный стук колёс. На стекле отражается твоё лицо — за окном вокзал уже медленно уплывает назад.\n\nТеперь остаётся только добраться до Истермана.",
    choices:[{label:"Пройти в своё купе.",next:3,flag:"quiet"},{label:"Осмотреть вагон.",next:4,flag:"observant"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"02 / 09",visual:"ПОЕЗД · БИЛЕТ",type:"train",
    speaker:"Рассказчик",title:"Слишком удобное совпадение",
    text:"На билете указана станция, которой нет в обычном расписании. Но печать настоящая, а поезд уже отправляется. На обороте кто-то оставил карандашную пометку: «Не опаздывайте».\n\nТы убираешь билет. Сейчас важнее всего добраться до него.",
    choices:[{label:"Убрать билет и идти в вагон.",next:1,flag:"determined"},{label:"Сфотографировать пометку.",next:1,flag:"suspicious"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"03 / 09",visual:"ПОЕЗД · КУПЕ",type:"train",
    speaker:"Рассказчик",title:"Письмо без отправителя",
    text:"На сиденье лежит конверт. Внутри — копия документа о переводе Истермана. В графе «место содержания» указан комплекс, до которого идёт этот поезд.\n\nНи подписи, ни обратного адреса. Только аккуратная строка: «Вы ещё можете успеть».",
    choices:[{label:"Забрать документ с собой.",next:5,flag:"evidence"},{label:"Оставить конверт и осмотреть коридор.",next:5,flag:"wary"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"03 / 09",visual:"ПОЕЗД · КОРИДОР",type:"train",
    speaker:"Пассажир",title:"Вы тоже к комплексу?",
    text:"У двери стоит пассажир в сером пальто. Лица почти не видно из-за тени.\n\n— Редко кто едет на эту станцию добровольно, — произносит он. — Особенно ночью.\n\nПрежде чем ты успеваешь спросить, пассажир проходит в соседний вагон.",
    choices:[{label:"Попытаться догнать пассажира.",next:5,flag:"bold"},{label:"Не отвлекаться от цели.",next:5,flag:"focused"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"04 / 09",visual:"ПОЕЗД · ОБЪЯВЛЕНИЕ",type:"train",
    speaker:"Голос по громкой связи",title:"Следующая остановка",
    text:"— Уважаемые пассажиры. Следующая остановка — станция «Синяя дверь». Просим не покидать вагон до полной остановки состава.\n\nНазвание станции совпадает с пометкой на билете. Поезд начинает замедляться. За окном вместо обычных платформ появляются высокие ограждения и холодный свет прожекторов.",
    choices:[{label:"Подготовиться к выходу.",next:6,flag:"ready"},{label:"Подождать, пока поезд полностью остановится.",next:6,flag:"patient"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"05 / 09",visual:"СТАНЦИЯ · СИНЯЯ ДВЕРЬ",type:"station",
    speaker:"Рассказчик",title:"Станция без людей",
    text:"Поезд останавливается у пустой платформы. Ни касс, ни указателей, ни других пассажиров. Только дверь с синей табличкой и камера под потолком.\n\nЗа дверью начинается территория Murkoff. Где-то там держат Истермана.",
    choices:[{label:"Выйти на платформу.",next:7,flag:"arrived"},{label:"Осмотреть камеру и табличку.",next:8,flag:"alert"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"06 / 09",visual:"ПЛАТФОРМА · ВХОД",type:"station",
    speaker:"Рассказчик",title:"Никого не осталось",
    text:"Ты выходишь из вагона. Двери за спиной закрываются, и поезд сразу трогается с места. На платформе остаётся только слабый гул электричества.\n\nНа двери висит табличка: «Приём реагентов. Предъявите пропуск». Твой билет неожиданно подходит к считывателю.",
    choices:[{label:"Приложить билет к считывателю.",next:8,flag:"entered"},{label:"Поискать другой вход.",next:8,flag:"defiant"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"07 / 09",visual:"ВХОД В КОМПЛЕКС",type:"facility",
    speaker:"Рассказчик",title:"Тебя ждали",
    text:"Замок щёлкает. За дверью — длинный белый коридор. На стене висит схема комплекса, но часть названий заклеена. Внизу схемы видна знакомая фамилия: ИСТЕРМАН.\n\nДинамик оживает: «Добро пожаловать. Проследуйте к зоне регистрации». Ты приехала. Теперь нужно найти его.",
    choices:[{label:"Идти к зоне регистрации.",next:9,flag:"registered"},{label:"Сначала изучить схему комплекса.",next:9,flag:"investigate"}]
  },
  {
    chapter:"ПРОЛОГ · ПОСЛЕДНИЙ РЕЙС",counter:"09 / 09",visual:"КОМПЛЕКС MURKOFF · РЕГИСТРАЦИЯ",type:"facility",
    speaker:"Рассказчик",title:"Первый шаг",
    text:"За дверью регистрации загорается свет. На столе лежит папка с твоим именем — будто её приготовили заранее. Внутри пока только пустой бланк и фотография закрытого крыла.\n\nТы приехала сюда спасать Истермана. И пока ничто не заставило тебя усомниться, что это возможно. Но почему Murkoff так легко позволила тебе попасть внутрь?",
    choices:[],
    ending:true
  }
];

let currentScene = 0;
let selectedChoice = null;
let soundOn = false;

const $ = (id) => document.getElementById(id);
const screens = ["title-screen","story-screen","pause-screen"];
function showScreen(id){ screens.forEach(screen => $(screen).classList.toggle("active",screen===id)); }
function toast(message){
  const node=$("toast"); node.textContent=message; node.classList.add("show");
  window.clearTimeout(toast.timer); toast.timer=window.setTimeout(()=>node.classList.remove("show"),1900);
}
function readSave(){ try{return JSON.parse(localStorage.getItem(SAVE_KEY)||"null")}catch{return null} }
function updateContinue(){ $("continue-button").hidden = !readSave(); }
function saveGame(){
  const previous=readSave()||{};
  localStorage.setItem(SAVE_KEY,JSON.stringify({...previous,scene:currentScene,updated:Date.now()}));
  updateContinue(); toast("Прогресс сохранён");
}
function renderScene(index){
  currentScene=Math.max(0,Math.min(index,scenes.length-1));
  const scene=scenes[currentScene];
  $("chapter-label").textContent=scene.chapter;
  $("scene-counter").textContent=scene.counter;
  $("visual-note").textContent=scene.visual;
  $("speaker").textContent=scene.speaker;
  $("dialogue-title").textContent=scene.title;
  $("dialogue-text").textContent=scene.text;
  const visual=$("scene-visual");
  visual.className="scene-visual "+(scene.type||"hall");
  if(scene.type==="train") visual.innerHTML='<div class="train-window"><div class="window-glow"></div></div><div class="train-seat"></div><div class="train-seat second"></div><div class="train-aisle"></div><span class="visual-note" id="visual-note"></span>';
  else if(scene.type==="platform") visual.innerHTML='<div class="platform-roof"></div><div class="platform-light"></div><div class="train-front"></div><span class="visual-note" id="visual-note"></span>';
  else if(scene.type==="station") visual.innerHTML='<div class="station-door"></div><div class="station-lamp"></div><span class="visual-note" id="visual-note"></span>';
  else visual.innerHTML='<div class="facility-door"></div><div class="facility-light"></div><span class="visual-note" id="visual-note"></span>';
  $("visual-note").textContent=scene.visual;
  const choices=$("choices"); choices.innerHTML=""; selectedChoice=null;
  scene.choices.forEach(choice=>{
    const button=document.createElement("button");
    button.className="choice-button"; button.type="button"; button.textContent=choice.label;
    button.addEventListener("click",()=>{
      selectedChoice=choice;
      [...choices.children].forEach(el=>el.classList.remove("selected"));
      button.classList.add("selected"); $("next-button").textContent="Выбрать →";
    });
    choices.appendChild(button);
  });
  $("next-button").hidden=scene.ending;
  if(scene.ending){
    const done=document.createElement("button"); done.className="choice-button"; done.textContent="Вернуться в главное меню";
    done.addEventListener("click",()=>showScreen("title-screen")); choices.appendChild(done);
  }else $("next-button").textContent="Далее →";
  showScreen("story-screen");
}
function startGame(){localStorage.removeItem(SAVE_KEY);renderScene(0)}
function continueGame(){const save=readSave();renderScene(save?.scene??0)}
$("start-button").addEventListener("click",startGame);
$("continue-button").addEventListener("click",continueGame);
$("next-button").addEventListener("click",()=>{
  const scene=scenes[currentScene];
  if(scene.choices.length&&!selectedChoice){toast("Сначала выбери ответ");return}
  if(selectedChoice){
    const save=readSave()||{};
    save.flags=[...(save.flags||[]),selectedChoice.flag];
    save.scene=selectedChoice.next; save.updated=Date.now();
    localStorage.setItem(SAVE_KEY,JSON.stringify(save));
    renderScene(selectedChoice.next);
  }else renderScene(Math.min(currentScene+1,scenes.length-1));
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
  soundOn=!soundOn; $("sound-toggle").textContent=soundOn?"♫":"♪";
  $("sound-toggle").setAttribute("aria-label",soundOn?"Звук включён":"Звук выключен");
  toast("Звуковое оформление добавим позже");
});
updateContinue();