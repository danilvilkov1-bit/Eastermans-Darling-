const SAVE_KEY = "eastermans-darling-visual-novel-v1";
const scenes = [
  {
    chapter:"ПЕРВЫЙ ДЕНЬ",label:"MURKOFF · ARRIVAL",speaker:"Рассказчик",title:"Новый этап",
    text:"Очередное испытание. Для кого-то из группы это, возможно, первый раз, но для тебя — давно знакомая рутина. Ты уже прошла столько испытаний Murkoff, что научилась узнавать их по запаху коридоров, инструкциям персонала и напряжённым лицам новичков.\n\nТы — Виктория, опытная реагентка. Проверяешь идентификационную метку на запястье и привычным взглядом оцениваешь помещение, выходы и людей рядом. Паниковать заранее ты не собираешься.\n\nСотрудник Murkoff останавливает группу у двери с табличкой полицейского участка. Изнутри доносятся грохот и чей-то яростный крик. Ты уже знаешь: сегодня испытание будет проходить в участке Койла. И это может оказаться куда менее предсказуемым, чем обычное задание.",
    choices:[{label:"Войти вместе с остальными реагентами.",next:1,flag:"arrived",gradePoints:0}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · TASK BRIEFING",speaker:"Рассказчик",title:"Задание с ключами",
    text:"Тебя и остальных реагентов загоняют в старое крыло полицейского участка. В нескольких помещениях лежат тела — часть реквизита испытания, часть выглядит пугающе убедительно.\n\nЗадание простое только на бумаге: найти ключи, спрятанные внутри тел, собрать их и открыть запертую дверь в конце коридора. На выполнение отведено ограниченное время.\n\nТы замечаешь, что остальные реагенты уже нервно переглядываются. Койл — не часть инструктажа и не ведущий испытания. Он просто находится в участке, и Murkoff почему-то считает допустимым отправлять реагентов туда, где этот человек может на них наброситься.",
    choices:[{label:"Сразу приступить к поиску ключей.",next:2,flag:"focused",stress:3,gradePoints:2},{label:"Сначала проверить, где находятся остальные реагенты.",next:2,flag:"team",stress:1,gradePoints:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · SEARCH ROOM",speaker:"Рассказчик",title:"Обыск",
    text:"Ты без лишних движений приступаешь к обыску. За годы испытаний ты привыкла сохранять концентрацию даже в неприятных условиях: сначала проверить ближайшие места, запомнить расположение выходов, не толпиться у одного стола.\n\nЗа спиной слышатся тяжёлые шаги. Один из реагентов шепчет, что Койл уже в здании. Ты знаешь о нём достаточно, чтобы не принимать его появление за часть сценария. Он не играет роль надзирателя — он действительно опасен и нападает на тех, кто попадается ему на глаза.,
    choices:[{label:"Продолжить обыск, пока Койл далеко.",next:3,flag:"searched",stress:9,gradePoints:2},{label:"Позвать остальных и проверить соседнюю комнату вместе.",next:3,flag:"teamwork",stress:5,gradePoints:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · COYLE APPROACHING",speaker:"Реагент",title:"Он здесь",
    text:"Дверь с грохотом распахивается. Койл влетает в комнату и набрасывается на ближайшего человека. Реагент падает, остальные бросаются врассыпную. Койл не объявляет правила и не объясняет задание — он просто орёт и кидается на всех, кто оказался рядом.\n\n— А ну стоять! Куда?!\n\nТы понимаешь это сразу: он не изображает надзирателя и не пытается заставить вас выполнять испытание. Он вообще не думает о задании Murkoff. Для него вы просто чужие люди в его участке, на которых он решил сорваться. Один из реагентов кричит тебе, чтобы ты уходила.,
    choices:[{label:"Бросить поиски и скрыться за дверью.",next:4,flag:"escaped_first",stress:3,gradePoints:2},{label:"Отвлечь Койла и рискнуть получить удар, пока остальные убегают.",next:4,flag:"distracted",damage:12,stress:14,gradePoints:0}],
    coyle:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · LOCKER CORRIDOR",speaker:"Рассказчик",title:"Передышка ненадолго",
    text:"Ты успеваешь оторваться от Койла и скрываешься в боковом коридоре. За дверью слышны его шаги и крики. Где-то рядом реагенты всё ещё пытаются закончить задание.\n\nНо без ключей выход не открыть. Придётся вернуться к телам, пока Койл занят кем-то другим.",
    choices:[{label:"Вернуться в комнату обыска через боковой проход.",next:5,flag:"returned",damage:0,stress:5,gradePoints:1},{label:"Проверить соседний кабинет — возможно, там есть другой путь.",next:5,flag:"alternate_route",stress:2,gradePoints:2}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · BODY SEARCH",speaker:"Рассказчик",title:"Первый ключ",
    text:"В комнате на несколько секунд становится тихо. Ты заставляешь себя сосредоточиться и продолжаешь обыск. В одном из тел наконец находится ключ.\n\nИз коридора доносится шум: Койл снова гонится за реагентами. На столе остаются ещё тела, а значит, нужен и второй ключ. Ты прячешь найденное и продолжаешь работу.",
    choices:[{label:"Искать второй ключ, не теряя времени.",next:6,flag:"key_one",stress:7,gradePoints:2},{label:"Подождать, пока Койл пробежит мимо.",next:6,flag:"waited",damage:0,stress:3,gradePoints:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · PURSUIT",speaker:"Койл",title:"Он не знает, что вы здесь делаете",
    text:"Койл снова появляется в коридоре. Он не проверяет, кто отстал от группы, и не следит за ходом задания — просто бросается на первого попавшегося человека. Реагенты разбегаются в разные стороны. Ты замечаешь, что его внимание на несколько секунд переключилось на шум у дальней двери.\n\nТы знаешь, что нельзя пытаться переспорить или отвлечь его словами. Нужно воспользоваться моментом и закончить поиск, не оказываясь у него на пути.",
    choices:[{label:"Дождаться, пока Койл отвлечётся на шум, и спокойно добраться до последнего стола.",next:7,flag:"used_opening",damage:0,stress:3,gradePoints:2},{label:"Рискнуть и проскочить мимо него напрямую.",next:7,flag:"risked_search",damage:14,stress:15,gradePoints:1}],
    coyle:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · EXIT DOOR",speaker:"Рассказчик",title:"Ключи собраны",
    text:"Второй ключ найден. Теперь у тебя оба. В коридоре начинается суматоха: реагенты бегут к запертой двери, а Койл пытается перехватить их.\n\nТы вставляешь ключи в замки. За спиной слышатся приближающиеся шаги. Осталось только открыть дверь и успеть проскочить внутрь.",
    choices:[{label:"Открыть дверь и помочь ближайшему реагенту пройти.",next:8,flag:"helped",stress:5,gradePoints:2},{label:"Проскользнуть первой, пока дверь открыта.",next:8,flag:"escaped",damage:0,stress:2,gradePoints:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · TRIAL COMPLETE",speaker:"Рассказчик",title:"Испытание окончено",
    text:"Дверь захлопывается за последними участниками. Сигнал объявляет об окончании этапа. Не все реагенты успели выбраться одновременно, и никто не спешит обсуждать произошедшее.\n\nКойл остался по ту сторону двери. Даже теперь его голос доносится из коридора — Койл продолжает выкрикивать угрозы и ругательства, не понимая и не интересуясь, что для вас это было организованное испытание.\n\nТы выполнила задание: нашла ключи внутри тел, пережила погоню и добралась до выхода. Пока это лишь очередной день программы Murkoff. Но однажды ты узнаешь, что за стенами испытательного центра скрывается нечто гораздо большее.",
    choices:[{label:"Проследовать к капсуле отправки.",next:11,gradePoints:0}],ending:false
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
  },
  {
    chapter:"ПЕРЕВОЗКА",label:"MURKOFF · TRANSFER CAPSULE",speaker:"Рассказчик",title:"Капсула отправки",
    text:"Сотрудник в защитной форме молча сопровождает тебя к транспортному отсеку. Вдоль стены стоят капсулы отправки — такие используют, чтобы перемещать реагентов между корпусами.\n\nТебе указывают на одну из них. Внутри тесно, пахнет металлом и дезинфицирующим средством. На панели загорается маршрут: административный блок оценки.\n\nТы садишься, и крышка закрывается. Капсула приходит в движение.\n\nОценка. Твоя любимая часть. Даже после такого испытания мысли сами собой возвращаются к ней. Сейчас назовут результат, и станет понятно, заметили ли, как ты справилась. Ты представляешь знакомый голос Истермана: может, он похвалит тебя за A+, а может, спокойно разберёт каждую ошибку. От одной этой мысли внутри появляется нетерпеливое волнение.\n\nТы почти не замечаешь, как капсула замедляется. Скоро узнаешь свою оценку.",
    choices:[{label:"Дождаться прибытия и выйти на оценку.",next:12,gradePoints:0}]
  },
  {
    chapter:"ОЦЕНКА РЕАГЕНТКИ",label:"MURKOFF · EVALUATION ROOM",speaker:"Алиса Авельянос",title:"Оценка",text:"",choices:[],ending:true
  }
];
let currentScene=0, selectedChoice=null, health=100, sanity=100, gradeScore=0;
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
function saveGame(showMessage=true){localStorage.setItem(SAVE_KEY,JSON.stringify({scene:currentScene,health,sanity,gradeScore,updated:Date.now()}));updateContinue();$("save-status").textContent="СОХРАНЕНО";if(showMessage)toast("Прогресс сохранён");}
function getGrade(){return gradeScore>=13?"A+":gradeScore>=11?"A":gradeScore>=9?"A-":gradeScore>=7?"B+":gradeScore>=5?"B":"B-";}
function renderScene(index){
  currentScene=Math.max(0,Math.min(index,scenes.length-1));
  const baseScene=scenes[currentScene];selectedChoice=null;
  let s=baseScene;
  if(currentScene===12){
    const grade=getGrade();
    s={...baseScene,speaker:"Голос за стеклом",title:"Оценка: "+grade,text:"Капсула мягко останавливается. Дверь открывается в небольшую комнату оценки. Перед тобой — толстое затемнённое стекло во всю стену. За ним находится сотрудник, который озвучивает результаты. Как и всегда, его не видно: ни лица, ни силуэта, только голос из динамика.\n\n— Виктория. Испытание завершено. Твоя оценка: "+grade+".\n\n"+(grade==="A+"?"— Выдающееся выполнение. Быстро, собранно и с хорошим пониманием приоритетов. Доктор Истерман обычно отмечает такие результаты.":grade==="A"?"— Очень хороший результат. Ты справилась почти безупречно.":grade==="A-"?"— Выше среднего. Несколько решений можно было принять лучше, но задание выполнено уверенно.":grade==="B+"?"— Неплохо. Ты справилась, хотя несколько раз потеряла темп.":grade==="B"?"— Удовлетворительно. Задание выполнено, но ошибок было достаточно.":"— Нижняя проходная оценка. Ты закончила испытание, но твои решения оставили желать лучшего.")+"\n\nТы ждала, что папочка либо похвалит тебя, либо отчитаeт. Ты была готова к любому его тону — но никак не к тому, что его здесь не окажется. За стеклом по-прежнему ничего не разглядеть.\n\nВика хмурится: — А папа где? Куда вы дели папу?\n\nЗа стеклом наступает короткая пауза.\n— Доктор Истерман сегодня не проводит оценку, — отвечает тот же ровный голос. — Результат уже внесён в систему.",ending:true,choices:[]};
  }
  $("chapter-label").textContent=s.chapter;$("stage-label").textContent=s.label;
  $("speaker").textContent=s.speaker.toUpperCase();$("scene-counter").textContent=String(currentScene+1).padStart(2,"0")+" / "+String(scenes.length).padStart(2,"0");
  $("dialogue-title").textContent=s.title;$("dialogue-text").textContent=s.text;
  $("choices").innerHTML="";
  s.choices.forEach(choice=>{const b=document.createElement("button");b.className="choice";b.textContent=choice.label;b.addEventListener("click",()=>{selectedChoice=choice;document.querySelectorAll(".choice").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");$("next-button").innerHTML="Выбрать <span>→</span>";});$("choices").appendChild(b);});
  $("next-button").hidden=s.ending;
  if(s.ending){const b=document.createElement("button");b.className="choice";b.textContent="Вернуться в главное меню";b.addEventListener("click",()=>showScreen("title-screen"));$("choices").appendChild(b);}
  $("next-button").innerHTML="Продолжить <span>→</span>";
  $("stage").className="stage scene-"+currentScene+(s.coyle?" stage-alert":"");
  $("other-character").classList.toggle("hidden",!s.coyle);
  updateStatus();showScreen("story-screen");saveGame(false);
}
function startGame(){localStorage.removeItem(SAVE_KEY);health=100;sanity=100;gradeScore=0;renderScene(0);}
function continueGame(){const data=readSave()||{};health=data.health??100;sanity=data.sanity??100;gradeScore=data.gradeScore??0;renderScene(data.scene??0);}
function applyChoice(choice){
  health-=choice.damage||0;sanity-=choice.stress||0;gradeScore+=choice.gradePoints||0;updateStatus();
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
$("reset-button").addEventListener("click",()=>{if(confirm("Удалить сохранённый прогресс?")){localStorage.removeItem(SAVE_KEY);health=100;sanity=100;gradeScore=0;updateContinue();renderScene(0);}});
updateContinue();
