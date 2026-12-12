const SAVE_KEY = "eastermans-darling-alpha6";
const scenes = [
  {chapter:"ПРОЛОГ · ЛИЧНАЯ ЯЧЕЙКА",counter:"01 / 16",visual:"SLEEP ROOM · ЛИЧНАЯ КОМНАТА РЕАГЕНТКИ",type:"cell",speaker:"Рассказчик",title:"Твоя комната",text:"Ты просыпаешься в своей личной ячейке Sleep Room — маленькой комнате, которую Murkoff выделила тебе между испытаниями. Осмотрись: можно проверить портрет, кровать, радио и зеркало. Когда будешь готова, нажми на дверь, чтобы выйти в общую Sleep Room. За ней слышна обычная жизнь объекта: шаги реагентов, голоса персонала и далёкий гул вентиляции.\n\nНо взгляд сразу цепляется за стену напротив кровати. Там висит портрет доктора Истермана. Над рамкой аккуратно, почти торжественно, выведено одно слово: DADDY. Это место ты отвела ему сама. Здесь, среди одинаковых ячеек Murkoff, у тебя есть хотя бы один уголок, который рассказывает о тебе больше, чем хотелось бы показывать окружающим.",choices:[{label:"Подольше задержать взгляд на портрете.",next:1,flag:"portrait_first"},{label:"Отвести глаза, привести себя в порядок и выйти.",next:1,flag:"room_first"}]},
  {chapter:"ПРОЛОГ · СЛУХ",counter:"02 / 16",visual:"КОМНАТА ОТДЫХА · БАЗА РЕАГЕНТОВ",type:"base",speaker:"Рассказчик",title:"Имя, которое не должно было прозвучать",text:"На базе реагентов редко говорят о сотрудниках Murkoff вслух. Но сегодня в комнате отдыха кто-то произносит знакомую фамилию: Истерман.\n\nПо обрывкам разговора ты узнаёшь, что его перевели в Mount Massive Asylum — психиатрическую лечебницу, которая принадлежит Murkoff. Она всё ещё работает. Там есть персонал, охрана и пациенты. И, судя по слухам, попасть туда почти невозможно.",choices:[{label:"Выяснить, как добраться до Маунт-Мэссив.",next:2,flag:"curious"},{label:"Сначала узнать, зачем его туда перевели.",next:3,flag:"cautious"}]},
  {chapter:"ПРОЛОГ · СЛУХ",counter:"03 / 16",visual:"БАЗА РЕАГЕНТОВ · ОБЪЯВЛЕНИЕ",type:"base",speaker:"Реагент",title:"Маршрут существует",text:"Один из реагентов рассказывает, что некоторые испытания проходят в транспортном секторе, связанном с объектами Murkoff. Шаттл доставляет участников к месту проведения программы — и иногда маршрут проходит совсем рядом с Маунт-Мэссив.\n\nЭто не свободный транспорт. На шаттл допускают только тех, кого внесли в список отправки.",choices:[{label:"Попытаться попасть в ближайшую отправку.",next:4,flag:"shuttle_plan"},{label:"Расспросить о маршруте подробнее.",next:5,flag:"route_info"}]},
  {chapter:"ПРОЛОГ · СЛУХ",counter:"03 / 16",visual:"БАЗА РЕАГЕНТОВ · ТИХИЙ УГОЛ",type:"base",speaker:"Рассказчик",title:"Почему именно он?",text:"Никто не знает точной причины перевода. Одни говорят, что Истерман нужен для консультаций, другие — что он сам стал неудобен Murkoff.\n\nТы не можешь проверить ни одну из версий. Но теперь знаешь главное: он в Маунт-Мэссив, и шаттл может стать единственным шансом добраться до него.",choices:[{label:"Искать способ попасть в список отправки.",next:4,flag:"determined"},{label:"Запомнить всё и не привлекать внимания.",next:5,flag:"careful"}]},
  {chapter:"ПРОЛОГ · ОТПРАВКА",counter:"04 / 16",visual:"ТРАНСПОРТНЫЙ СЕКТОР · ШАТТЛ",type:"shuttle",speaker:"Динамик",title:"Посадка на испытание",text:"Вызов на отправку приходит неожиданно быстро. На табло — номер программы и время посадки. Ты понимаешь, что это твой шанс.\n\nШаттл совсем не похож на обычный поезд: тесная транспортная капсула, приглушённый свет, металлические двери и места для реагентов. В документах маршрут обозначен как служебная доставка к испытательному объекту.",choices:[{label:"Зайти вместе с остальными реагентами.",next:6,flag:"blended_in"},{label:"Проверить обозначение маршрута перед посадкой.",next:7,flag:"route_checked"}]},
  {chapter:"ПРОЛОГ · ОТПРАВКА",counter:"04 / 16",visual:"ТРАНСПОРТНЫЙ СЕКТОР · ТАБЛО",type:"shuttle",speaker:"Рассказчик",title:"Слишком знакомое название",text:"На служебном табло среди кодов объектов мелькает обозначение Mount Massive. Оно исчезает почти сразу, но сомнений нет: это та самая лечебница.\n\nТы понимаешь, что отправка может привести тебя туда. Или, по крайней мере, достаточно близко, чтобы найти путь внутрь.",choices:[{label:"Не упускать этот шанс.",next:6,flag:"focused"},{label:"Сохранить обозначение в памяти и вести себя обычно.",next:6,flag:"subtle"}]},
  {chapter:"ПРОЛОГ · ОТПРАВКА",counter:"05 / 16",visual:"ШАТТЛ · ВНУТРИ",type:"shuttle",speaker:"Рассказчик",title:"За закрытыми дверями",text:"Двери шаттла смыкаются. Несколько реагентов молча занимают места. Никто не задаёт вопросов о пункте назначения.\n\nКапсула приходит в движение. За узким окном сменяются бетонные стены и технические огни. Ты едешь не ради испытания. Ты едешь за Истерманом.",choices:[{label:"Сидеть тихо и наблюдать.",next:8,flag:"observant"},{label:"Попытаться расслышать разговор сопровождающих.",next:8,flag:"listening"}]},
  {chapter:"ПРОЛОГ · ОТПРАВКА",counter:"06 / 16",visual:"ШАТТЛ · ПРИБЫТИЕ",type:"shuttle",speaker:"Сопровождающий",title:"Не тот пункт назначения",text:"— Прибытие через минуту. Оставайтесь на местах до открытия дверей.\n\nНа панели загорается название Mount Massive. Один из сопровождающих замечает, что ты смотришь на экран, и закрывает его ладонью.\n\n— Не ваша программа. Не задавайте вопросов.",choices:[{label:"Сделать вид, что ничего не заметила.",next:9,flag:"quiet"},{label:"Запомнить реакцию сопровождающего.",next:9,flag:"suspicious"}]},
  {chapter:"АКТ I · МАУНТ-МЭССИВ",counter:"07 / 16",visual:"MOUNT MASSIVE · ПРИЁМНЫЙ ДВОР",type:"asylum",speaker:"Рассказчик",title:"Лечебница ещё жива",text:"Двери открываются. Перед тобой Mount Massive Asylum — большое, ухоженное здание за ограждением. Свет горит в окнах, у входа дежурит охрана, по двору движется медицинский персонал.\n\nЭто не заброшенная руина. Лечебница работает. Здесь принимают пациентов, ведут документацию и тщательно следят за порядком. И где-то внутри находится Истерман.",choices:[{label:"Держаться рядом с сопровождающими.",next:10,flag:"with_staff"},{label:"Осмотреть двор и входы, прежде чем двигаться.",next:11,flag:"scout"}]},
  {chapter:"АКТ I · МАУНТ-МЭССИВ",counter:"08 / 16",visual:"MOUNT MASSIVE · КОРИДОР",type:"asylum",speaker:"Сотрудник",title:"Здесь не место для прогулок",text:"Сотрудник в форме проверяет документы прибывших. Он не выглядит удивлённым твоим появлением, но задерживает взгляд на твоём пропуске.\n\n— Вас должны были провести в административный блок. Не отходите от группы. В лечебнице сейчас напряжённая обстановка.",choices:[{label:"Спросить, что произошло.",next:12,flag:"asked"},{label:"Кивнуть и запомнить направление к административному блоку.",next:12,flag:"compliant"}]},
  {chapter:"АКТ I · МАУНТ-МЭССИВ",counter:"09 / 16",visual:"MOUNT MASSIVE · СЛУЖЕБНЫЙ ПРОХОД",type:"asylum",speaker:"Рассказчик",title:"Первый тревожный звук",text:"Из глубины здания доносится металлический грохот. Персонал переглядывается. Где-то хлопает дверь, затем звучит короткий сигнал тревоги.\n\nОдин из сотрудников торопливо говорит по рации: «Проверьте восточное крыло. Пост охраны уже предупреждён». Тебе становится ясно: внутри что-то пошло не так.",choices:[{label:"Остаться с персоналом и выяснить обстановку.",next:13,flag:"stay_staff"},{label:"Отойти в сторону, пока все отвлечены.",next:14,flag:"slip_away"}]},
  {chapter:"АКТ II · НАРУШЕНИЕ РЕЖИМА",counter:"10 / 16",visual:"ВОСТОЧНОЕ КРЫЛО · ТРЕВОГА",type:"danger",speaker:"Голос по громкой связи",title:"Пациенты вышли из отделения",text:"Объявление звучит сухо и без подробностей: «В восточном крыле зафиксировано нарушение режима. Персоналу следовать указаниям охраны. Посетителям оставаться в безопасных зонах».\n\nТы замечаешь, как сотрудники спешно закрывают двери отделения. Часть пациентов уже покинула палаты. Их присутствие теперь чувствуется во всём здании.",choices:[{label:"Найти укрытие и переждать суматоху.",next:15,flag:"hide"},{label:"Попытаться пройти дальше, пока коридор не перекрыли.",next:15,flag:"move"}]},
  {chapter:"АКТ II · НАРУШЕНИЕ РЕЖИМА",counter:"11 / 16",visual:"MOUNT MASSIVE · КОРИДОРЫ",type:"danger",speaker:"Рассказчик",title:"Охрана тоже ищет тебя",text:"Ты оказываешься не там, где должна быть. Охрана проверяет коридоры и требует, чтобы все посторонние вернулись в назначенные зоны.\n\nТеперь опасность исходит не только от сбежавших пациентов. Если тебя задержат, объяснить, зачем ты приехала, будет непросто.",choices:[{label:"Спрятаться и дождаться, пока патруль пройдёт.",next:15,flag:"hide_guard"},{label:"Сменить направление и рискнуть добраться до лестницы.",next:15,flag:"run_guard"}]},
  {chapter:"АКТ II · НАРУШЕНИЕ РЕЖИМА",counter:"12 / 16",visual:"MOUNT MASSIVE · ТИХИЙ ПОСТ",type:"danger",speaker:"Рассказчик",title:"Никому нельзя доверять",text:"В суматохе ты замечаешь пациента в конце коридора. Он растерян, дезориентирован и явно не понимает, что происходит. За ним появляются сотрудники охраны.\n\nТы не знаешь, кто из встреченных людей опасен, кто напуган, а кто просто выполняет приказ. Но оставаться на виду становится всё рискованнее.",choices:[{label:"Уйти в ближайшую открытую зону и скрыться из поля зрения.",next:15,flag:"conceal"},{label:"Отступить к служебной лестнице.",next:15,flag:"stairs"}]},
  {chapter:"АКТ III · ПОИСК",counter:"13 / 16",visual:"СЛУЖЕБНАЯ ЛЕСТНИЦА",type:"danger",speaker:"Рассказчик",title:"Между двумя угрозами",text:"Тревога разносится по этажам. За одной дверью слышны голоса пациентов, в другом конце коридора переговаривается охрана. Ты вынуждена двигаться осторожно, прятаться, пережидать опасные моменты и иногда бросаться бежать, когда другого выхода нет.\n\nНа стене ты находишь указатель административного крыла. Это направление может привести к документам о переводе Истермана.",choices:[{label:"Продолжить путь к административному крылу.",next:15,flag:"admin_route"},{label:"Сначала найти место, где можно перевести дух.",next:15,flag:"rest"}]},
  {chapter:"АКТ III · ПОИСК",counter:"14 / 16",visual:"АДМИНИСТРАТИВНОЕ КРЫЛО",type:"asylum",speaker:"Рассказчик",title:"Фамилия в журнале",text:"В оставленном без присмотра помещении ты находишь журнал перемещений. Среди служебных записей есть фамилия Истермана и отметка о переводе в отдельную часть лечебницы.\n\nНо рядом стоит ещё одна подпись — Алиса Авельянос. Её имя встречается в документах слишком часто, чтобы это было случайностью.",choices:[{label:"Запомнить расположение крыла Истермана.",next:15,flag:"eastman_location"},{label:"Забрать сведения и продолжить искать.",next:15,flag:"records"}]},
  {chapter:"АКТ III · КОНЕЦ ГЛАВЫ",counter:"16 / 16",visual:"MOUNT MASSIVE · ЗАКРЫТОЕ КРЫЛО",type:"asylum",speaker:"Рассказчик",title:"Он действительно здесь",text:"За закрытой дверью находится нужное крыло. На табличке — служебный номер, а в журнале доступа снова встречается фамилия Истермана.\n\nС другой стороны коридора слышны шаги охраны. Где-то неподалёку кричит пациент. Ты добралась до следа, который искала, но теперь выбраться из этой части здания будет непросто.\n\nИ ещё одно: на внутреннем телефоне мигает вызов от Алисы Авельянос.",choices:[],ending:true}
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

let roomFrame = 0;
let roomCanvas = null;
let roomContext = null;
let roomPlayer = {x:400,y:365,speed:2.35,dir:0};
let roomKeys = {};
let roomTouch = {x:0,y:0,active:false};
let roomNear = null;
let roomLastTime = 0;
const roomObjects = [
  {id:"portrait",x:400,y:112,w:104,h:104,label:"Портрет · DADDY",detail:"Портрет доктора Истермана висит напротив кровати. Над рамкой аккуратно выведено DADDY. Ты поправляешь рамку, чтобы она висела ровно."},
  {id:"bed",x:225,y:305,w:210,h:115,label:"Кровать",detail:"Узкая кровать застелена казённым покрывалом. На подушке осталась складка после сна."},
  {id:"radio",x:615,y:290,w:82,h:60,label:"Радио",detail:"Старое радио тихо шипит. Между помехами слышны обрывки объявления о распорядке дня."},
  {id:"mirror",x:690,y:130,w:55,h:112,label:"Зеркало",detail:"В зеркале отражается небольшая комната и ты сама. Утро на объекте Murkoff кажется почти обычным."},
  {id:"door",x:55,y:250,w:65,h:155,label:"Дверь",detail:"Ты открываешь дверь своей ячейки и выходишь в общую Sleep Room."}
];
function visualMarkup(type){
  if(type==="cell") return '<div class="walk-room"><canvas id="room-canvas" aria-label="Комната героини, вид сверху"></canvas><div class="room-top-hud"><span>ЛИЧНАЯ ЯЧЕЙКА · SLEEP ROOM</span><button id="room-pause" type="button">Ⅱ</button></div><div class="room-interaction" id="room-interaction" hidden><span id="room-interaction-label"></span><button id="room-interact" type="button">Осмотреть</button></div><div class="touch-controls" id="touch-controls"><div class="touch-pad"><button data-dir="up" aria-label="Вверх">▲</button><div><button data-dir="left" aria-label="Влево">◀</button><button data-dir="down" aria-label="Вниз">▼</button><button data-dir="right" aria-label="Вправо">▶</button></div></div><span>ДВИЖЕНИЕ</span></div><div class="room-hint">WASD / стрелки · Подойди к предмету и нажми «Осмотреть»</div></div>';
  const common='<span class="visual-note" id="visual-note"></span>';
  if(type==="shuttle")return '<div class="shuttle-shell"><div class="shuttle-window"></div><div class="shuttle-seat one"></div><div class="shuttle-seat two"></div><div class="shuttle-light"></div></div>'+common;
  if(type==="base")return '<div class="base-room"><div class="base-screen"></div><div class="base-bench"></div><div class="base-light"></div></div>'+common;
  if(type==="asylum")return '<div class="asylum-hall"><div class="asylum-door"></div><div class="asylum-lamp"></div><div class="asylum-window"></div></div>'+common;
  if(type==="danger")return '<div class="danger-hall"><div class="red-light"></div><div class="danger-door"></div><div class="shadow"></div></div>'+common;
  return '<div class="asylum-hall"><div class="asylum-door"></div><div class="asylum-lamp"></div></div>'+common;
}
function drawRoom(){
  if(!roomContext||!roomCanvas)return;
  const c=roomContext, w=800,h=500;
  c.clearRect(0,0,w,h);
  c.fillStyle="#211d25";c.fillRect(0,0,w,h);
  c.fillStyle="#38313a";c.fillRect(18,18,764,464);
  c.fillStyle="#29232d";c.fillRect(32,32,736,436);
  c.strokeStyle="#665762";c.lineWidth=8;c.strokeRect(18,18,764,464);
  c.strokeStyle="#4a404a";c.lineWidth=2;
  for(let x=45;x<760;x+=42){c.beginPath();c.moveTo(x,345);c.lineTo(x,465);c.stroke();}
  c.fillStyle="#d2c2b0";c.fillRect(345,35,110,8);c.fillStyle="#e6d2b8";c.fillRect(370,35,60,5);
  // DADDY и портрет
  c.fillStyle="#d5bfae";c.font="bold 24px Georgia";c.textAlign="center";c.fillText("D A D D Y",400,82);
  c.fillStyle="#9a8065";c.fillRect(347,92,106,112);c.fillStyle="#2b252a";c.fillRect(355,100,90,96);
  c.fillStyle="#b6a18e";c.beginPath();c.ellipse(400,137,22,29,0,0,Math.PI*2);c.fill();
  c.fillStyle="#343039";c.beginPath();c.moveTo(365,195);c.lineTo(375,166);c.lineTo(425,166);c.lineTo(435,195);c.closePath();c.fill();
  c.fillStyle="#d8c9b6";c.font="10px Georgia";c.fillText("DR. EASTERMAN",400,190);
  // кровать
  c.fillStyle="#17141a";c.fillRect(125,285,220,125);c.fillStyle="#77717a";c.fillRect(132,278,210,116);
  c.fillStyle="#c5b9b1";c.fillRect(145,289,66,35);c.fillStyle="#51434e";c.fillRect(132,328,210,62);
  c.strokeStyle="#9a8790";c.strokeRect(132,278,210,116);
  // тумбочка и радио
  c.fillStyle="#66514c";c.fillRect(570,270,105,105);c.fillStyle="#24242a";c.fillRect(583,282,78,40);
  c.fillStyle="#9d8b79";c.fillRect(591,296,62,3);c.fillStyle="#b7a58f";c.beginPath();c.arc(649,313,4,0,Math.PI*2);c.fill();
  c.strokeStyle="#8b7067";c.strokeRect(570,270,105,105);
  // зеркало
  c.fillStyle="#64545a";c.fillRect(692,92,48,130);c.fillStyle="#879092";c.fillRect(698,98,36,118);c.fillStyle="#a2a19a";c.fillRect(704,103,7,106);
  // дверь
  c.fillStyle="#17131b";c.fillRect(32,195,48,170);c.fillStyle="#55434a";c.fillRect(38,201,36,158);c.fillStyle="#b59a75";c.beginPath();c.arc(66,280,4,0,Math.PI*2);c.fill();
  // личные вещи
  c.fillStyle="#9c8b7e";c.fillRect(490,390,42,28);c.fillStyle="#c1b2a2";c.fillRect(496,382,30,10);
  // персонаж
  c.save();c.translate(roomPlayer.x,roomPlayer.y);
  c.fillStyle="#0b0a0e";c.beginPath();c.ellipse(0,13,15,8,0,0,Math.PI*2);c.fill();
  c.fillStyle="#b9a18f";c.beginPath();c.arc(0,-14,10,0,Math.PI*2);c.fill();
  c.fillStyle="#5a4549";c.fillRect(-11,-4,22,28);
  c.fillStyle="#d4c0ac";c.fillRect(-13,0,5,19);c.fillRect(8,0,5,19);
  c.fillStyle="#24202a";c.fillRect(-9,22,7,10);c.fillRect(3,22,7,10);
  c.fillStyle="#29232b";c.fillRect(-9,-20,18,7);
  c.restore();
  // тонкая подсветка интерактивных предметов рядом
  if(roomNear){const o=roomObjects.find(x=>x.id===roomNear);if(o){c.strokeStyle="#d9b994";c.lineWidth=2;c.strokeRect(o.x-o.w/2-5,o.y-o.h/2-5,o.w+10,o.h+10);}}
}
function roomDistance(o){return Math.hypot(roomPlayer.x-o.x,roomPlayer.y-o.y);}
function updateRoomInteraction(){
  roomNear=null;
  for(const o of roomObjects){if(roomDistance(o)<Math.max(o.w,o.h)*.62+28){roomNear=o.id;break;}}
  const panel=$("room-interaction");
  if(panel){panel.hidden=!roomNear;if(roomNear){$("room-interaction-label").textContent=roomObjects.find(o=>o.id===roomNear).label;}}
}
function interactRoom(){
  if(!roomNear){toast("Подойди ближе к предмету");return;}
  const o=roomObjects.find(x=>x.id===roomNear);
  if(o.id==="door"){
    const saved=readSave()||{};saved.scene=1;saved.flags=[...(saved.flags||[]),"left_personal_cell"];saved.updated=Date.now();localStorage.setItem(SAVE_KEY,JSON.stringify(saved));updateContinue();cancelAnimationFrame(roomFrame);renderScene(1);return;
  }
  toast(o.detail);
}
function roomLoop(time){
  const dt=Math.min(32,time-roomLastTime||16);roomLastTime=time;
  let dx=0,dy=0;
  if(roomKeys.ArrowUp||roomKeys.w||roomKeys.W||roomTouch.up)dy--;
  if(roomKeys.ArrowDown||roomKeys.s||roomKeys.S||roomTouch.down)dy++;
  if(roomKeys.ArrowLeft||roomKeys.a||roomKeys.A||roomTouch.left)dx--;
  if(roomKeys.ArrowRight||roomKeys.d||roomKeys.D||roomTouch.right)dx++;
  if(dx&&dy){dx*=.707;dy*=.707;}
  const step=roomPlayer.speed*dt/16;
  roomPlayer.x=Math.max(105,Math.min(748,roomPlayer.x+dx*step));
  roomPlayer.y=Math.max(68,Math.min(440,roomPlayer.y+dy*step));
  updateRoomInteraction();drawRoom();
  roomFrame=requestAnimationFrame(roomLoop);
}
function mountRoom(){
  cancelAnimationFrame(roomFrame);
  roomPlayer={x:400,y:365,speed:2.35,dir:0};roomKeys={};roomTouch={};
  roomCanvas=$("room-canvas");roomContext=roomCanvas.getContext("2d");
  const resize=()=>{const rect=roomCanvas.getBoundingClientRect();const dpr=Math.min(window.devicePixelRatio||1,2);roomCanvas.width=Math.round(rect.width*dpr);roomCanvas.height=Math.round(rect.height*dpr);roomContext.setTransform(roomCanvas.width/800,0,0,roomCanvas.height/500,0,0);};
  resize();window.addEventListener("resize",resize,{passive:true});
  window.onkeydown=e=>{if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key))e.preventDefault();roomKeys[e.key]=true;};
  window.onkeyup=e=>{roomKeys[e.key]=false;};
  $("room-interact").onclick=interactRoom;
  $("room-pause").onclick=()=>{cancelAnimationFrame(roomFrame);showScreen("pause-screen");};
  document.querySelectorAll("[data-dir]").forEach(btn=>{
    const dir=btn.dataset.dir;
    const set=(value)=>{roomTouch[dir]=value;};
    btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);set(true);};
    btn.onpointerup=()=>set(false);btn.onpointercancel=()=>set(false);btn.onlostpointercapture=()=>set(false);
  });
  updateRoomInteraction();roomFrame=requestAnimationFrame(roomLoop);
}
function renderScene(index){
  cancelAnimationFrame(roomFrame);
  currentScene=Math.max(0,Math.min(index,scenes.length-1));
  const scene=scenes[currentScene];
  $("chapter-label").textContent=scene.chapter;
  $("scene-counter").textContent=scene.counter;
  $("speaker").textContent=scene.speaker;
  $("dialogue-title").textContent=scene.title;
  $("dialogue-text").textContent=scene.text;
  const visual=$("scene-visual");visual.className="scene-visual "+scene.type;visual.innerHTML=visualMarkup(scene.type);
  const note=$("visual-note");if(note)note.textContent=scene.visual;
  const panel=document.querySelector(".dialogue-panel");
  if(scene.type==="cell"){
    panel.hidden=true;visual.classList.add("walkable-scene");showScreen("story-screen");mountRoom();return;
  }
  panel.hidden=false;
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
$("resume-button").addEventListener("click",()=>{showScreen("story-screen");if(currentScene===0)mountRoom();});
$("pause-menu-button").addEventListener("click",()=>showScreen("title-screen"));
$("reset-button").addEventListener("click",()=>{if(confirm("Удалить сохранённый прогресс?")){localStorage.removeItem(SAVE_KEY);updateContinue();toast("Прогресс сброшен");}});
$("sound-toggle").addEventListener("click",()=>{soundOn=!soundOn;$("sound-toggle").textContent=soundOn?"♫":"♪";$("sound-toggle").setAttribute("aria-label",soundOn?"Звук включён":"Звук выключен");toast("Звуковое оформление добавим позже");});
updateContinue();
