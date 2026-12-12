const SAVE_KEY = "eastermans-darling-alpha3";
const scenes = [
  {chapter:"ПРОЛОГ · СЛУХ",counter:"01 / 15",visual:"КОМНАТА ОТДЫХА · БАЗА РЕАГЕНТОВ",type:"base",speaker:"Рассказчик",title:"Имя, которое не должно было прозвучать",text:"На базе реагентов редко говорят о сотрудниках Murkoff вслух. Но сегодня в комнате отдыха кто-то произносит знакомую фамилию: Истерман.\\n\\nПо обрывкам разговора ты узнаёшь, что его перевели в Mount Massive Asylum — психиатрическую лечебницу, которая принадлежит Murkoff. Она всё ещё работает. Там есть персонал, охрана и пациенты. И, судя по слухам, попасть туда почти невозможно.",choices:[{label:"Выяснить, как добраться до Маунт-Мэссив.",next:1,flag:"curious"},{label:"Сначала узнать, зачем его туда перевели.",next:2,flag:"cautious"}]},
  {chapter:"ПРОЛОГ · СЛУХ",counter:"02 / 15",visual:"БАЗА РЕАГЕНТОВ · ОБЪЯВЛЕНИЕ",type:"base",speaker:"Реагент",title:"Маршрут существует",text:"Один из реагентов рассказывает, что некоторые испытания проходят в транспортном секторе, связанном с объектами Murkoff. Шаттл доставляет участников к месту проведения программы — и иногда маршрут проходит совсем рядом с Маунт-Мэссив.\\n\\nЭто не свободный транспорт. На шаттл допускают только тех, кого внесли в список отправки.",choices:[{label:"Попытаться попасть в ближайшую отправку.",next:3,flag:"shuttle_plan"},{label:"Расспросить о маршруте подробнее.",next:4,flag:"route_info"}]},
  {chapter:"ПРОЛОГ · СЛУХ",counter:"02 / 15",visual:"БАЗА РЕАГЕНТОВ · ТИХИЙ УГОЛ",type:"base",speaker:"Рассказчик",title:"Почему именно он?",text:"Никто не знает точной причины перевода. Одни говорят, что Истерман нужен для консультаций, другие — что он сам стал неудобен Murkoff.\\n\\nТы не можешь проверить ни одну из версий. Но теперь знаешь главное: он в Маунт-Мэссив, и шаттл может стать единственным шансом добраться до него.",choices:[{label:"Искать способ попасть в список отправки.",next:3,flag:"determined"},{label:"Запомнить всё и не привлекать внимания.",next:4,flag:"careful"}]},
  {chapter:"ПРОЛОГ · ОТПРАВКА",counter:"03 / 15",visual:"ТРАНСПОРТНЫЙ СЕКТОР · ШАТТЛ",type:"shuttle",speaker:"Динамик",title:"Посадка на испытание",text:"Вызов на отправку приходит неожиданно быстро. На табло — номер программы и время посадки. Ты понимаешь, что это твой шанс.\\n\\nШаттл совсем не похож на обычный поезд: тесная транспортная капсула, приглушённый свет, металлические двери и места для реагентов. В документах маршрут обозначен как служебная доставка к испытательному объекту.",choices:[{label:"Зайти вместе с остальными реагентами.",next:5,flag:"blended_in"},{label:"Проверить обозначение маршрута перед посадкой.",next:6,flag:"route_checked"}]},
  {chapter:"ПРОЛОГ · ОТПРАВКА",counter:"03 / 15",visual:"ТРАНСПОРТНЫЙ СЕКТОР · ТАБЛО",type:"shuttle",speaker:"Рассказчик",title:"Слишком знакомое название",text:"На служебном табло среди кодов объектов мелькает обозначение Mount Massive. Оно исчезает почти сразу, но сомнений нет: это та самая лечебница.\\n\\nТы понимаешь, что отправка может привести тебя туда. Или, по крайней мере, достаточно близко, чтобы найти путь внутрь.",choices:[{label:"Не упускать этот шанс.",next:5,flag:"focused"},{label:"Сохранить обозначение в памяти и вести себя обычно.",next:5,flag:"subtle"}]},
  {chapter:"ПРОЛОГ · ОТПРАВКА",counter:"04 / 15",visual:"ШАТТЛ · ВНУТРИ",type:"shuttle",speaker:"Рассказчик",title:"За закрытыми дверями",text:"Двери шаттла смыкаются. Несколько реагентов молча занимают места. Никто не задаёт вопросов о пункте назначения.\\n\\nКапсула приходит в движение. За узким окном сменяются бетонные стены и технические огни. Ты едешь не ради испытания. Ты едешь за Истерманом.",choices:[{label:"Сидеть тихо и наблюдать.",next:7,flag:"observant"},{label:"Попытаться расслышать разговор сопровождающих.",next:7,flag:"listening"}]},
  {chapter:"ПРОЛОГ · ОТПРАВКА",counter:"05 / 15",visual:"ШАТТЛ · ПРИБЫТИЕ",type:"shuttle",speaker:"Сопровождающий",title:"Не тот пункт назначения",text:"— Прибытие через минуту. Оставайтесь на местах до открытия дверей.\\n\\nНа панели загорается название Mount Massive. Один из сопровождающих замечает, что ты смотришь на экран, и закрывает его ладонью.\\n\\n— Не ваша программа. Не задавайте вопросов.",choices:[{label:"Сделать вид, что ничего не заметила.",next:8,flag:"quiet"},{label:"Запомнить реакцию сопровождающего.",next:8,flag:"suspicious"}]},
  {chapter:"АКТ I · МАУНТ-МЭССИВ",counter:"06 / 15",visual:"MOUNT MASSIVE · ПРИЁМНЫЙ ДВОР",type:"asylum",speaker:"Рассказчик",title:"Лечебница ещё жива",text:"Двери открываются. Перед тобой Mount Massive Asylum — большое, ухоженное здание за ограждением. Свет горит в окнах, у входа дежурит охрана, по двору движется медицинский персонал.\\n\\nЭто не заброшенная руина. Лечебница работает. Здесь принимают пациентов, ведут документацию и тщательно следят за порядком. И где-то внутри находится Истерман.",choices:[{label:"Держаться рядом с сопровождающими.",next:9,flag:"with_staff"},{label:"Осмотреть двор и входы, прежде чем двигаться.",next:10,flag:"scout"}]},
  {chapter:"АКТ I · МАУНТ-МЭССИВ",counter:"07 / 15",visual:"MOUNT MASSIVE · КОРИДОР",type:"asylum",speaker:"Сотрудник",title:"Здесь не место для прогулок",text:"Сотрудник в форме проверяет документы прибывших. Он не выглядит удивлённым твоим появлением, но задерживает взгляд на твоём пропуске.\\n\\n— Вас должны были провести в административный блок. Не отходите от группы. В лечебнице сейчас напряжённая обстановка.",choices:[{label:"Спросить, что произошло.",next:11,flag:"asked"},{label:"Кивнуть и запомнить направление к административному блоку.",next:11,flag:"compliant"}]},
  {chapter:"АКТ I · МАУНТ-МЭССИВ",counter:"08 / 15",visual:"MOUNT MASSIVE · СЛУЖЕБНЫЙ ПРОХОД",type:"asylum",speaker:"Рассказчик",title:"Первый тревожный звук",text:"Из глубины здания доносится металлический грохот. Персонал переглядывается. Где-то хлопает дверь, затем звучит короткий сигнал тревоги.\\n\\nОдин из сотрудников торопливо говорит по рации: «Проверьте восточное крыло. Пост охраны уже предупреждён». Тебе становится ясно: внутри что-то пошло не так.",choices:[{label:"Остаться с персоналом и выяснить обстановку.",next:12,flag:"stay_staff"},{label:"Отойти в сторону, пока все отвлечены.",next:13,flag:"slip_away"}]},
  {chapter:"АКТ II · НАРУШЕНИЕ РЕЖИМА",counter:"09 / 15",visual:"ВОСТОЧНОЕ КРЫЛО · ТРЕВОГА",type:"danger",speaker:"Голос по громкой связи",title:"Пациенты вышли из отделения",text:"Объявление звучит сухо и без подробностей: «В восточном крыле зафиксировано нарушение режима. Персоналу следовать указаниям охраны. Посетителям оставаться в безопасных зонах».\\n\\nТы замечаешь, как сотрудники спешно закрывают двери отделения. Часть пациентов уже покинула палаты. Их присутствие теперь чувствуется во всём здании.",choices:[{label:"Найти укрытие и переждать суматоху.",next:14,flag:"hide"},{label:"Попытаться пройти дальше, пока коридор не перекрыли.",next:14,flag:"move"}]},
  {chapter:"АКТ II · НАРУШЕНИЕ РЕЖИМА",counter:"10 / 15",visual:"MOUNT MASSIVE · КОРИДОРЫ",type:"danger",speaker:"Рассказчик",title:"Охрана тоже ищет тебя",text:"Ты оказываешься не там, где должна быть. Охрана проверяет коридоры и требует, чтобы все посторонние вернулись в назначенные зоны.\\n\\nТеперь опасность исходит не только от сбежавших пациентов. Если тебя задержат, объяснить, зачем ты приехала, будет непросто.",choices:[{label:"Спрятаться и дождаться, пока патруль пройдёт.",next:14,flag:"hide_guard"},{label:"Сменить направление и рискнуть добраться до лестницы.",next:14,flag:"run_guard"}]},
  {chapter:"АКТ II · НАРУШЕНИЕ РЕЖИМА",counter:"11 / 15",visual:"MOUNT MASSIVE · ТИХИЙ ПОСТ",type:"danger",speaker:"Рассказчик",title:"Никому нельзя доверять",text:"В суматохе ты замечаешь пациента в конце коридора. Он растерян, дезориентирован и явно не понимает, что происходит. За ним появляются сотрудники охраны.\\n\\nТы не знаешь, кто из встреченных людей опасен, кто напуган, а кто просто выполняет приказ. Но оставаться на виду становится всё рискованнее.",choices:[{label:"Уйти в ближайшую открытую зону и скрыться из поля зрения.",next:14,flag:"conceal"},{label:"Отступить к служебной лестнице.",next:14,flag:"stairs"}]},
  {chapter:"АКТ III · ПОИСК",counter:"12 / 15",visual:"СЛУЖЕБНАЯ ЛЕСТНИЦА",type:"danger",speaker:"Рассказчик",title:"Между двумя угрозами",text:"Тревога разносится по этажам. За одной дверью слышны голоса пациентов, в другом конце коридора переговаривается охрана. Ты вынуждена двигаться осторожно, прятаться, пережидать опасные моменты и иногда бросаться бежать, когда другого выхода нет.\\n\\nНа стене ты находишь указатель административного крыла. Это направление может привести к документам о переводе Истермана.",choices:[{label:"Продолжить путь к административному крылу.",next:14,flag:"admin_route"},{label:"Сначала найти место, где можно перевести дух.",next:14,flag:"rest"}]},
  {chapter:"АКТ III · ПОИСК",counter:"13 / 15",visual:"АДМИНИСТРАТИВНОЕ КРЫЛО",type:"asylum",speaker:"Рассказчик",title:"Фамилия в журнале",text:"В оставленном без присмотра помещении ты находишь журнал перемещений. Среди служебных записей есть фамилия Истермана и отметка о переводе в отдельную часть лечебницы.\\n\\nНо рядом стоит ещё одна подпись — Алиса Авельянос. Её имя встречается в документах слишком часто, чтобы это было случайностью.",choices:[{label:"Запомнить расположение крыла Истермана.",next:14,flag:"eastman_location"},{label:"Забрать сведения и продолжить искать.",next:14,flag:"records"}]},
  {chapter:"АКТ III · КОНЕЦ ГЛАВЫ",counter:"15 / 15",visual:"MOUNT MASSIVE · ЗАКРЫТОЕ КРЫЛО",type:"asylum",speaker:"Рассказчик",title:"Он действительно здесь",text:"За закрытой дверью находится нужное крыло. На табличке — служебный номер, а в журнале доступа снова встречается фамилия Истермана.\\n\\nС другой стороны коридора слышны шаги охраны. Где-то неподалёку кричит пациент. Ты добралась до следа, который искала, но теперь выбраться из этой части здания будет непросто.\\n\\nИ ещё одно: на внутреннем телефоне мигает вызов от Алисы Авельянос.",choices:[],ending:true}
];

let currentScene = 0;
let selectedChoice = null;
let soundOn = false;
const $ = id => document.getElementById(id);
const screens = ["title-screen","story-screen","pause-screen"];
function showScreen(id){screens.forEach(screen=>$(screen).classList.toggle("active",screen===id));}
function toast(message){const node=$("toast");node.textContent=message;node.classList.add("show");window.clearTimeout(toast.timer);toast.timer=window.setTimeout(()=>node.classList.remove("show"),1900);}
function readSave(){try{return JSON.parse(localStorage.getItem(SAVE_KEY)||"null")}catch{return null}}
function updateContinue(){$("continue-button").hidden=!readSave();}
function saveGame(){const previous=readSave()||{};localStorage.setItem(SAVE_KEY,JSON.stringify({...previous,scene:currentScene,updated:Date.now()}));updateContinue();toast("Прогресс сохранён");}
function visualMarkup(type){
  const common='<span class="visual-note" id="visual-note"></span>';
  if(type==="shuttle")return '<div class="shuttle-shell"><div class="shuttle-window"></div><div class="shuttle-seat one"></div><div class="shuttle-seat two"></div><div class="shuttle-light"></div></div>'+common;
  if(type==="base")return '<div class="base-room"><div class="base-screen"></div><div class="base-bench"></div><div class="base-light"></div></div>'+common;
  if(type==="asylum")return '<div class="asylum-hall"><div class="asylum-door"></div><div class="asylum-lamp"></div><div class="asylum-window"></div></div>'+common;
  if(type==="danger")return '<div class="danger-hall"><div class="red-light"></div><div class="danger-door"></div><div class="shadow"></div></div>'+common;
  return '<div class="asylum-hall"><div class="asylum-door"></div><div class="asylum-lamp"></div></div>'+common;
}
function renderScene(index){
  currentScene=Math.max(0,Math.min(index,scenes.length-1));
  const scene=scenes[currentScene];
  $("chapter-label").textContent=scene.chapter;
  $("scene-counter").textContent=scene.counter;
  $("speaker").textContent=scene.speaker;
  $("dialogue-title").textContent=scene.title;
  $("dialogue-text").textContent=scene.text;
  const visual=$("scene-visual");visual.className="scene-visual "+scene.type;visual.innerHTML=visualMarkup(scene.type);
  $("visual-note").textContent=scene.visual;
  const choices=$("choices");choices.innerHTML="";selectedChoice=null;
  scene.choices.forEach(choice=>{
    const button=document.createElement("button");button.className="choice-button";button.type="button";button.textContent=choice.label;
    button.addEventListener("click",()=>{selectedChoice=choice;[...choices.children].forEach(el=>el.classList.remove("selected"));button.classList.add("selected");$("next-button").textContent="Выбрать →";});
    choices.appendChild(button);
  });
  $("next-button").hidden=scene.ending;
  if(scene.ending){const done=document.createElement("button");done.className="choice-button";done.textContent="Вернуться в главное меню";done.addEventListener("click",()=>showScreen("title-screen"));choices.appendChild(done);}
  else $("next-button").textContent="Далее →";
  showScreen("story-screen");
}
function startGame(){localStorage.removeItem(SAVE_KEY);updateContinue();renderScene(0);}
function continueGame(){const save=readSave();renderScene(save?.scene??0);}
$("start-button").addEventListener("click",startGame);
$("continue-button").addEventListener("click",continueGame);
$("next-button").addEventListener("click",()=>{
  const scene=scenes[currentScene];
  if(scene.choices.length&&!selectedChoice){toast("Сначала выбери ответ");return;}
  if(selectedChoice){
    const save=readSave()||{};save.flags=[...(save.flags||[]),selectedChoice.flag];save.scene=selectedChoice.next;save.updated=Date.now();
    localStorage.setItem(SAVE_KEY,JSON.stringify(save));renderScene(selectedChoice.next);
  }else renderScene(Math.min(currentScene+1,scenes.length-1));
});
$("save-button").addEventListener("click",saveGame);
$("pause-save-button").addEventListener("click",saveGame);
$("menu-button").addEventListener("click",()=>showScreen("pause-screen"));
$("resume-button").addEventListener("click",()=>showScreen("story-screen"));
$("pause-menu-button").addEventListener("click",()=>showScreen("title-screen"));
$("reset-button").addEventListener("click",()=>{if(confirm("Удалить сохранённый прогресс?")){localStorage.removeItem(SAVE_KEY);updateContinue();toast("Прогресс сброшен");}});
$("sound-toggle").addEventListener("click",()=>{soundOn=!soundOn;$("sound-toggle").textContent=soundOn?"♫":"♪";$("sound-toggle").setAttribute("aria-label",soundOn?"Звук включён":"Звук выключен");toast("Звуковое оформление добавим позже");});
updateContinue();
