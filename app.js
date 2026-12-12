const SAVE_KEY = "eastermans-darling-visual-novel-v1";
const scenes = [
  {
    chapter:"ПЕРВЫЙ ДЕНЬ",label:"MURKOFF · ARRIVAL",speaker:"Рассказчик",title:"Новый этап",
    text:"Очередное испытание. Ты не разглядываешь помещение с открытым ртом: сначала выходы, потом люди, потом то, что Murkoff приготовила на этот раз.\\n\\nТы — Виктория. За плечами столько испытаний, что ты давно отличаешь обязательную часть программы от настоящей опасности. Новички нервничают, кто-то пытается шутить. Ты проверяешь метку на запястье и запоминаешь расположение дверей.\\n\\nИз полицейского участка доносится грохот и хриплый мужской ор. Сотрудник Murkoff торопит группу внутрь. Койл уже там. Значит, сегодня придётся следить не только за заданием, но и за тем, куда этот тип направит свою ярость.",
    choices:[{label:"Войти вместе с остальными реагентами.",next:1,flag:"arrived",gradePoints:0}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · TASK BRIEFING",speaker:"Рассказчик",title:"Задание с ключами",
    text:"Задача стандартная: найти ключи, спрятанные внутри тел, и открыть запертую дверь. Ничего нового для тебя — неприятная работа, ограниченное время и минимум права на ошибку.\\n\\nТы быстро оцениваешь помещение. Тела распределены по нескольким комнатам, выход один, укрытий мало. Остальные реагенты переговариваются и мешают друг другу.\\n\\nКойл не проводит инструктаж и не руководит испытанием. Он не знает и не хочет знать, зачем Murkoff привела вас в его участок. Это его территория, а вы для него — подозрительные ублюдки, которых он решил задержать. Если столкнётесь, никакие объяснения не помогут.",
    choices:[{label:"Сразу приступить к поиску ключей.",next:2,flag:"focused",stress:3,gradePoints:2},{label:"Сначала проверить, где находятся остальные реагенты.",next:2,flag:"team",stress:1,gradePoints:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · SEARCH ROOM",speaker:"Рассказчик",title:"Обыск",
    text:"Ты начинаешь с ближайшего стола. Проверяешь тела методично, не тратя время на суету. Сначала ближайшие помещения, затем дальние — так ты не будешь метаться по участку без плана.\\n\\nОдин из реагентов шепчет, что слышал Койла в соседнем коридоре. Ты и без него понимаешь: шаги становятся громче. Не надо паниковать и не надо геройствовать. Держи в голове ближайший выход и заканчивай обыск, пока есть время.",
    choices:[{label:"Продолжить обыск, пока Койл далеко.",next:3,flag:"searched",stress:9,gradePoints:2},{label:"Позвать остальных и проверить соседнюю комнату вместе.",next:3,flag:"teamwork",stress:5,gradePoints:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · COYLE APPROACHING",speaker:"Реагент",title:"Он здесь",
    text:"Дверь распахивается с грохотом. На пороге Койл — раскрасневшийся, взвинченный, с безумной уверенностью человека, который уже вынес всем приговор.\\n\\n— Стоять, я сказал! Вы все тут преступники, я по вашим рожам вижу! Закон здесь я! Не надо мне рассказывать про невиновность — я ещё ни одного невиновного не встречал. Сейчас я вам объясню, как у нас в участке с законом разговаривают!\\n\\nОн не объясняет, что вам нужно делать, и не пытается вернуть вас к заданию. Он орёт про преступников, закон и расплату, бросаясь на ближайших людей. Один реагент падает, остальные кидаются врассыпную.\\n\\nТы не тратишь ни секунды на разговоры. Перед тобой не ведущий испытания, а опасный псих, который уверен, что весь участок кишит преступниками.",
    choices:[{label:"Бросить поиски и скрыться за дверью.",next:4,flag:"escaped_first",stress:3,gradePoints:2},{label:"Отвлечь Койла и рискнуть получить удар, пока остальные убегают.",next:4,flag:"distracted",damage:12,stress:14,gradePoints:0}],
    coyle:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · LOCKER CORRIDOR",speaker:"Рассказчик",title:"Передышка ненадолго",
    text:"Ты уходишь в боковой коридор и прикрываешь за собой дверь. Койл проносится мимо, продолжая выкрикивать обвинения кому-то из реагентов.\\n\\nТы переводишь дыхание и прикидываешь маршрут. Ключи всё ещё нужны. Паниковать поздно, бросать задание бессмысленно — надо дождаться подходящего момента и вернуться к столам.",
    choices:[{label:"Вернуться в комнату обыска через боковой проход.",next:5,flag:"returned",damage:0,stress:5,gradePoints:1},{label:"Проверить соседний кабинет — возможно, там есть другой путь.",next:5,flag:"alternate_route",stress:2,gradePoints:2}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · BODY SEARCH",speaker:"Рассказчик",title:"Первый ключ",
    text:"В комнате на несколько секунд становится тише. Ты возвращаешься к обыску и находишь первый ключ. Прячешь его и сразу оцениваешь, сколько ещё осталось до выхода.\\n\\nИз коридора доносится голос Койла. Он снова кого-то обвиняет, перескакивая с угроз на бессвязные рассуждения о порядке и законе. Ты не вслушиваешься. Тебе нужен второй ключ, а не его исповедь.",
    choices:[{label:"Искать второй ключ, не теряя времени.",next:6,flag:"key_one",stress:7,gradePoints:2},{label:"Подождать, пока Койл пробежит мимо.",next:6,flag:"waited",damage:0,stress:3,gradePoints:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · PURSUIT",speaker:"Койл",title:"Он не знает, что вы здесь делаете",
    text:"Койл снова появляется в коридоре.\\n\\n— Тихо-тихо... Закон рядом. Думаете, спрятались — и уже чистенькие? Да я вас по одному из каждой щели вытащу! Вы все виноваты, просто некоторые ещё не поняли, в чём именно!\\n\\nОн не выбирает цель по важности и не следит за вашим заданием. Просто замечает движение и бросается туда, где увидел человека. Ты замечаешь, что его внимание переключилось на шум у дальней двери.\\n\\nТы уже знаешь этот принцип: не спорить, не привлекать внимание и не пытаться перехитрить его на открытом месте. Используй паузу и забери второй ключ.",
    choices:[{label:"Дождаться, пока Койл отвлечётся на шум, и спокойно добраться до последнего стола.",next:7,flag:"used_opening",damage:0,stress:3,gradePoints:2},{label:"Рискнуть и проскочить мимо него напрямую.",next:7,flag:"risked_search",damage:14,stress:15,gradePoints:1}],
    coyle:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · EXIT DOOR",speaker:"Рассказчик",title:"Ключи собраны",
    text:"Второй ключ у тебя. В коридоре начинается суматоха: реагенты одновременно бросаются к выходу, а Койл орёт им вслед, что каждый из них ответит перед законом.\\n\\nТы вставляешь ключи в замки. За спиной приближаются шаги и грохот. Дверь поддаётся. Ты успеваешь проскочить внутрь, пока Койл занят теми, кто остался в коридоре.",
    choices:[{label:"Открыть дверь и помочь ближайшему реагенту пройти.",next:8,flag:"helped",stress:5,gradePoints:2},{label:"Проскользнуть первой, пока дверь открыта.",next:8,flag:"escaped",damage:0,stress:2,gradePoints:1}]
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"POLICE STATION · TRIAL COMPLETE",speaker:"Рассказчик",title:"Испытание окончено",
    text:"Дверь захлопывается. Сигнал Murkoff объявляет об окончании этапа. Ты машинально проверяешь, все ли ключи остались при тебе, и только потом позволяешь себе выдохнуть. Задание выполнено.\\n\\nЗа дверью Койл продолжает орать. Теперь он обвиняет уже всех подряд, обещает каждому арест и расплату, требует уважать закон и выкрикивает, что никто не уйдёт от его правосудия. Он так и не понял, что для Murkoff это было испытание. Ему было плевать.\\n\\nТы проходила и более мерзкие этапы. Но этот участок запомнится не заданием, а человеком, который искренне считает себя единственным законом в округе.",
    choices:[{label:"Проследовать к капсуле отправки.",next:11,gradePoints:0}],ending:false
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"TRIAL FAILED",speaker:"Система Murkoff",title:"Испытание провалено",
    text:"Система фиксирует провал: ты больше не можешь продолжать испытание по состоянию здоровья. Сотрудники Murkoff забирают тебя на проверку. Это не конец программы, но сегодняшний этап для тебя окончен.\\n\\nВ следующий раз не принимай каждый риск на себя. Ты знаешь цену лишней секунде и умеешь выбирать момент для отхода.",
    choices:[],ending:true
  },
  {
    chapter:"ИСПЫТАНИЕ КОЙЛА",label:"MENTAL BREAKDOWN",speaker:"Рассказчик",title:"Ты теряешь самообладание",
    text:"Шум и постоянное давление сбивают концентрацию. Ты теряешь нить происходящего и больше не можешь продолжать задание. Сотрудники Murkoff выводят тебя из испытания для наблюдения.\\n\\nТы не новичок и знаешь, что рассудок — такой же ресурс, как время. Иногда разумнее переждать, чем пытаться выдержать всё на одном упрямстве.",
    choices:[],ending:true
  },
  {
    chapter:"ПЕРЕВОЗКА",label:"MURKOFF · TRANSFER CAPSULE",speaker:"Рассказчик",title:"Капсула отправки",
    text:"Капсула отправки закрывается, и знакомая вибрация сообщает о начале движения. Ты устраиваешься поудобнее и проверяешь, что ключи и метка на месте. Обычная процедура после испытания.\\n\\nВпереди оценка — та часть программы, которую ты действительно ждёшь. Не потому, что забыла, где находишься, а потому, что результат многое говорит о том, насколько хорошо ты сыграла по правилам Murkoff. Ты представляешь знакомый голос Истермана: похвала за A+ или спокойный разбор ошибок.\\n\\nКапсула замедляется. Пора узнать результат.",
    choices:[{label:"Дождаться прибытия и выйти на оценку.",next:12,gradePoints:0}]
  },
  {
    chapter:"ОЦЕНКА РЕАГЕНТКИ",label:"MURKOFF · EVALUATION ROOM",speaker:"Голос за стеклом",title:"Оценка",text:"",choices:[],ending:true
  },
  {
    chapter:"ЛИЧНАЯ КОМНАТА",label:"SLEEP ROOM · VICTORIA",speaker:"Рассказчик",title:"Тишина после оценки",
    text:"Дверь личной комнаты реагента открывается с привычным металлическим щелчком. Вика входит и на секунду замирает на пороге.\\n\\nЭто её обычная комната в жилом блоке: узкая кровать, небольшой стол с радиоприёмником, зеркало и скромные вещи, которые Murkoff разрешает хранить при себе. Ничего особенного. Просто место, куда она возвращается после испытаний.\\n\\nНо сегодня Вика не чувствует облегчения. Она всё ещё плачет после комнаты оценки. Слёзы оставили влажные дорожки на щеках, дыхание то и дело сбивается. Она закрывает дверь и остаётся стоять посреди комнаты, будто забыла, зачем сюда пришла.\\n\\nЕё взгляд поднимается к стене. Над кроватью висит портрет доктора Истермана. Над ним — аккуратная надпись: DADDY. Вика подходит ближе и долго смотрит на портрет.\\n\\n— Пап...\\n\\nОна пытается улыбнуться, но губы дрожат.\\n— Я же хорошо справилась. Правда. Я старалась. Я думала, ты будешь там... Я ждала тебя.\\n\\nВика садится на край кровати и смотрит на радиоприёмник. Обычно знакомый голос мог появиться хотя бы оттуда. Она ждёт несколько секунд. Радио молчит.\\n\\n— Почему меня отправили одну?.. Я не понимаю. Ты даже не пришёл посмотреть, как я справилась.\\n\\nОна закрывает лицо ладонями. Плечи вздрагивают от новых всхлипов. Потом ложится на кровать, не переодеваясь, и поворачивается к портрету.\\n\\n— Я хочу к тебе, папа...\\n\\nКомната остаётся тихой. На стене над портретом по-прежнему написано DADDY. Радиоприёмник не включается.",
    choices:[],ending:true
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
    s={...baseScene,speaker:"Голос за стеклом",title:"Оценка: "+grade,text:"Капсула мягко останавливается. Дверь открывается в небольшую комнату оценки. Перед тобой — толстое затемнённое стекло во всю стену. За ним находится сотрудник, который озвучивает результаты. Как и всегда, его не видно: ни лица, ни силуэта, только голос из динамика.\n\n— Виктория. Испытание завершено. Твоя оценка: "+grade+".\n\n"+(grade==="A+"?"— Выдающееся выполнение. Быстро, собранно и с хорошим пониманием приоритетов. Доктор Истерман обычно отмечает такие результаты.":grade==="A"?"— Очень хороший результат. Ты справилась почти безупречно.":grade==="A-"?"— Выше среднего. Несколько решений можно было принять лучше, но задание выполнено уверенно.":grade==="B+"?"— Неплохо. Ты справилась, хотя несколько раз потеряла темп.":grade==="B"?"— Удовлетворительно. Задание выполнено, но ошибок было достаточно.":"— Нижняя проходная оценка. Ты закончила испытание, но твои решения оставили желать лучшего.")+"\n\nТы ждала, что папочка либо похвалит тебя, либо отчитает. Ты даже приготовилась к его обычному разбору — к знакомому голосу, к его реакции на результат. Но за стеклом чужой человек. И от этого в комнате вдруг становится невыносимо пусто.\\n\\nВика резко подаётся к стеклу.\\n— Подождите. А папа где? Где Истерман? Позовите его.\\n\\n— Доктор Истерман сегодня не проводит оценку.\\n\\n— Нет, я спрашиваю, ГДЕ ПАПА?! — голос Вики срывается. — Почему я тут одна? Почему меня привезли сюда без него? Он должен был быть здесь!\\n\\n— Оценка проводится по стандартной процедуре. Ваш результат уже внесён в систему.\\n\\n— Мне плевать на вашу процедуру! — Вика ударяет ладонью по стеклу. — Я не для того прошла это испытание, чтобы вы посадили меня перед каким-то динамиком! Я хочу видеть папу. Позовите его сейчас же!\\n\\nОтвета нет. Только тихий фоновый шум динамика. Вика ещё несколько секунд смотрит на тёмное стекло, будто ждёт, что за ним наконец появится знакомая фигура. Но ничего не происходит.\\n\\n— Почему я тут без папы?.. — теперь она говорит тише. Голос дрожит, слова путаются. — Я же хорошо прошла. Я старалась. Он должен был узнать, как я справилась...\\n\\nВика отворачивается, пытается вытереть слёзы, но быстро сдаётся. Плечи вздрагивают, дыхание сбивается. Она уже не спорит с голосом за стеклом — только сквозь слёзы повторяет: — Позовите папу. Пожалуйста. Я хочу к папе.\\n\\n— Оценка завершена, Виктория. Ожидайте дальнейших распоряжений.\\n\\nЩёлкает динамик. Сотрудник отключается, оставляя Вику одну перед непрозрачным стеклом.",ending:false,choices:[{label:"Вернуться в свою комнату.",next:13,gradePoints:0}]};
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
  if(health<=0){renderScene(9);return;}
  if(sanity<=0){renderScene(10);return;}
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
