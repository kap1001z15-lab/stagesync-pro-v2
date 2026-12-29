// @ts-nocheck
// StageSync Pro v16.0 — App runtime wired to modular TypeScript core (src/core, src/sync, src/ai, src/desktop)
export function startStageSyncRuntime() {

(() => {
  'use strict';

  const DEPT_LABELS = {
    ALL: 'Все цеха',
    SOUND: 'Звук',
    LIGHT: 'Свет',
    VIDEO: 'Видео / LED',
    BACKSTAGE: 'Закулисье',
    ASSISTANT: 'Помреж',
    DIRECTOR: 'Режиссёр',
  };

  const PROFILE_LABELS = {
    HALL_MIC: ' Зал',
    MIXER_LINE: ' Пульт',
    HEADSET: ' Гарнитура',
  };

  const STOP_WORDS = new Set([
    'и','в','во','не','что','он','на','я','с','со','как','а','то','все','она','так','его','но','да',
    'ты','к','у','же','вы','за','бы','по','только','ее','мне','было','вот','от','меня','еще','нет',
    'о','из','ему','теперь','когда','даже','ну','вдруг','ли','если','уже','или','ни','быть','был',
    'него','до','вас','нибудь','опять','уж','вам','ведь','там','потом','себя','ничего','ей','может',
    'они','тут','где','есть','надо','ней','для','мы','тебя','их','чем','была','сам','чтоб','без',
    'будто','чего','раз','тоже','себе','под','будет','ж','тогда','кто','этот','того','потому','этого',
    'какой','совсем','ним','здесь','этом','один','почти','мой','тем','чтобы','нее','сейчас','были',
    'куда','зачем','всех','никогда','можно','при','наконец','два','об','другой','хоть','после','над',
    'больше','тот','через','эти','нас','про','всего','них','какая','много','разве','три','эту','моя',
    'впрочем','хорошо','свою','этой','перед','иногда','лучше','чуть','том','нельзя','такой','им',
    'более','всегда','конечно','всю','между','ребята','привет','ого','ой','ах','эх','давайте'
  ]);

  const NY_SHOW_SCRIPT = [{"id": 0, "isHeader": true, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Справка", "text": "Персонажи и место действия: - Снегурочка — добрая, ответственная, справедливая, умная. - Эльф Фрол — рассеянный, суетливый, смешной, эмоциональный. - Ледышка — наивный, ранимый, дружелюбный, преданный. - Эльф Ванда — саркастичная, хитрая, любит внимание, уверенная в себе. Место действия — волшебная деревня Деда Мороза.", "cues": []}, {"id": 1, "isHeader": true, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Начало", "cues": []}, {"id": 2, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Открывается занавес. Звучит музыка. К сцене суетливо бежит эльф Фрол. Что-то теряет на ходу, просит зрителей помощи. У него в руках свитки, и прочий реквизит.", "cues": [{"id": "ny_c_2_0", "dept": "BACKSTAGE", "text": "Открытие занавеса", "techNote": "Занавес"}, {"id": "ny_c_2_1", "dept": "SOUND", "text": "Запуск фонограммы / музыки", "techNote": "MUSIC"}]}, {"id": 3, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Это не то, это не то, это не то! Мне нужно что-то особенное. Но тут все такое старое! Это уже было! Этим никого не удивишь… А может это? Знать бы еще, что Ванда придумала… О! Ребята, может у вас есть какие-то оригинальные идеи! Понимаете, мне в этом году оооочень нужно победить. Ой, простите, где мои манеры? Здравствуйте, ребята!", "cues": []}, {"id": 4, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Дети отвечают.", "cues": []}, {"id": 5, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Звук фанатеющей толпы смешивается с голосами из зала. Заходит Ванда на сцену спиной, прощаясь со своими фанатами. Оборачивается и видит Фрола.", "cues": [{"id": "ny_c_5_0", "dept": "BACKSTAGE", "text": "Выход / уход Ванды"}, {"id": "ny_c_5_1", "dept": "SOUND", "text": "SFX: шум фанатеющей толпы", "techNote": "SFX Толпа"}]}, {"id": 6, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "А вот и она, наша звезда инстаграмма!", "cues": []}, {"id": 7, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "А… Это ты. Наконец-то нашел свое место - среди хлама?", "cues": []}, {"id": 8, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "… (Не найдя, что ответить, кривляется).", "cues": []}, {"id": 9, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "Искрометные ответы не твой конек, да?", "cues": []}, {"id": 10, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Задирайся, не долго тебе осталось щеголять своей прошлогодней победой!", "cues": []}, {"id": 11, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "ой, ты каждый год, так говоришь! Но все в деревне знают, никто не может создать шоу лучше Ванды. И в этом году ты снова не сможешь победить. Но ты можешь постараться, слезы побежденных обостряют вкус победы!", "cues": []}, {"id": 12, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Ванда уходит. Фрол злится. Находит свиток.", "cues": [{"id": "ny_c_12_0", "dept": "BACKSTAGE", "text": "Выход / уход Ванды"}]}, {"id": 13, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Вот оно! То, что нужно! Это будет оригинально, смело и незабываемо! Так, попробуем. Свет! Микрофон! Начали.", "cues": [{"id": "ny_c_13_0", "dept": "LIGHT", "text": "Свет: проба номера (по команде Фрола)"}, {"id": "ny_c_13_1", "dept": "SOUND", "text": "Микрофон / подложка номера"}]}, {"id": 14, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Фрол рассматривает свиток и резким движением взмахивает им в сторону экрана. На экране появляется футаж, звучит фонограмма.", "cues": [{"id": "ny_c_14_0", "dept": "SOUND", "text": "Запуск фонограммы / музыки", "techNote": "MUSIC"}, {"id": "ny_c_14_1", "dept": "VIDEO", "text": "Видео / LED-экран", "techNote": "Screen cue"}]}, {"id": 15, "isHeader": true, "isAction": false, "blockType": "MUSIC", "durationSec": 150, "exitPhrase": "** это что такое было?", "speaker": "", "text": "Номер 1 — выступление коллектива с новогодним номером", "cues": [{"id": "ny_c_15_0", "dept": "SOUND", "text": "Запуск фонограммы / музыки", "techNote": "MUSIC"}]}, {"id": 16, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "*(смеется)* это что такое было?", "cues": []}, {"id": 17, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "это было то, после чего ты проиграешь!", "cues": []}, {"id": 18, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "проиграю на конкурсе неудачников? Это точно!", "cues": []}, {"id": 19, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Фрол бросает в нее колпак, Ванда, смеясь, убегает.", "cues": [{"id": "ny_c_19_0", "dept": "BACKSTAGE", "text": "Выход / уход Ванды"}]}, {"id": 20, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Выходит Снегурочка.", "cues": [{"id": "ny_c_20_0", "dept": "BACKSTAGE", "text": "Выход / уход Снегурочки"}]}, {"id": 21, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Фрол, что тут происходит?", "cues": []}, {"id": 22, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Я репетирую новогодний номер. В этом году я точно выиграю конкурс и обыграю, наконец-то, эту Ванду-обзыванду!", "cues": []}, {"id": 23, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "ты не забыл, что Дед Мороз доверил тебе самое ответственное задание - украсить все снегом до наступления Нового года? А список, который я давала тебя вчера? Ты все сделал?", "cues": []}, {"id": 24, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "ты же знаешь, я ничего не забываю. Все готово.", "cues": []}, {"id": 25, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "давай проверим по списку. Украсить все фонариками, нарядить елку, подготовить подарки…", "cues": []}, {"id": 26, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "купить лучший колпак, стащить сладости из мешка Ванды, ой… это другой список.", "cues": []}, {"id": 27, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "у меня такое чувство, что мы все-таки что-то забыли.", "cues": []}, {"id": 28, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "да уж. И новогоднего настроения у меня все еще нет, если честно. А все из-за этой Ванды-зазнаванды.", "cues": []}, {"id": 29, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Фрол, прекрати! Свяжись со Снежной Королевой и закажи у нее снег!", "cues": []}, {"id": 30, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "да помню я! Сейчас займусь этим.", "cues": []}, {"id": 31, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "(уходя) И проверь все еще раз по списку.", "cues": []}, {"id": 32, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Ну и как мне успеть подготовить лучший новогодний номер, если у меня так много работы? И как эта Ванда все успевает?! Или ей кто-то помогает? Вот бы мне кто-нибудь помог совместить и работу и репетиции. Стоп! А это идея! Я же гений! Ай да я, светлая моя голова!", "cues": []}, {"id": 33, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Находит нужный свиток, колдует вместе с детьми.", "cues": []}, {"id": 34, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Так ребята. Мне нужна ваша помощь. Ану-ка помогите мне произнести заклинание, а то у меня своей волшебной силы не хватает. Поможете?", "cues": []}, {"id": 35, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Зал отвечает.", "cues": []}, {"id": 36, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Потираем ладошки, что бы добыть энергию для волшебства. Дуем на ладони - создаем холодный вихрь! Топаем ногами - покрываем землю льдом! Поднимаем руки вверх - собираем морозную энергию под потолком! А теперь замерли! Повторяем за мной, очень тихо.", "cues": []}, {"id": 37, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Крио-фрост, морозная вспышка!", "cues": []}, {"id": 38, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Появись перед нами, Ледышка!", "cues": []}, {"id": 39, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "А теперь еще раз громче.", "cues": []}, {"id": 40, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Крио-фрост, морозная вспышка!", "cues": []}, {"id": 41, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Появись перед нами, Ледышка!", "cues": []}, {"id": 42, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "И еще громче.", "cues": []}, {"id": 43, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Крио-фрост, морозная вспышка!", "cues": []}, {"id": 44, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Появись перед нами, Ледышка!", "cues": []}, {"id": 45, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "На экране портал. Из портала выходит Ледышка.", "cues": [{"id": "ny_c_45_0", "dept": "BACKSTAGE", "text": "Выход / уход Ледышки"}, {"id": "ny_c_45_1", "dept": "VIDEO", "text": "Видео / LED-экран", "techNote": "Screen cue"}]}, {"id": 46, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Привет! Ты видимо Ледышка? Помощник Снежной Королевы?", "cues": []}, {"id": 47, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "(смотрит на Фрола растерянно) Здравствуйте. (Смотрит в зал. Пугается). Ого! Как тут много, вас… А это кто?", "cues": []}, {"id": 48, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Это дети.", "cues": []}, {"id": 49, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "(непонимая о чем речь) Ааа… А ты… кто? (Обращается к эльфу и растерянно машет залу).", "cues": []}, {"id": 50, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Да, я понимаю, это все очень не обычно. Но нет времени объяснять, ведь мне безумно нужна твоя помощь! Ты любишь какие-нибудь развлечения?", "cues": []}, {"id": 51, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "(кивает) Я люблю разводить сосульки… Считать снежинки. А еще я люблю чемпионат по лежанию на льду с тюленями. Я всегда побеждаю. *(Улыбается мечтательно).* А еще я люблю красить носы белых медведей… Вот ты например знал, что у белых медведей 24 оттенка носа, носов… цветов носов!", "cues": []}, {"id": 52, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "(перебивает) Как интересно! Значит мы с тобой поладим! Мне нужно что бы ты помог мне в моем новогоднем номере. Ты можешь устроить снежный салют? Или… вот, построить живую ледяную сцену? Нет, еще лучше, если ты…", "cues": []}, {"id": 53, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Звук фанатеющей толпы.", "cues": [{"id": "ny_c_53_0", "dept": "SOUND", "text": "SFX: шум фанатеющей толпы", "techNote": "SFX Толпа"}]}, {"id": 54, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Ой, нет! Опять она! Если она тебя увидит, то все испортит! Прячься скорее! *(Прикасается к Ледышке).* Ой! Какой же ты холодный! Запомни, правило номер один - мы никогда не прикасаемся друг к другу. Да прячься скорее.", "cues": []}, {"id": 55, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "Как же я уже устала от этой славы! Не пройти ни шагу! Так-с. Здесь никого нет? Фрол? Ты здесь, сварливый олух? И почему тут так холодно?! Ладно, можешь подсматривать и подслушивать. Эта песня для тебя!", "cues": []}, {"id": 56, "isHeader": true, "isAction": false, "blockType": "MUSIC", "durationSec": 120, "exitPhrase": "", "speaker": "", "text": "Номер 2. Песня Ванды", "cues": [{"id": "ny_c_56_0", "dept": "SOUND", "text": "Запуск фонограммы / музыки", "techNote": "MUSIC"}]}, {"id": 57, "isHeader": false, "isAction": true, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "(Короткая, фонограмма Meghan Trainor — No Excuses)", "cues": [{"id": "ny_c_57_0", "dept": "SOUND", "text": "Запуск фонограммы / музыки", "techNote": "MUSIC"}]}, {"id": 58, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Все твои слова звучат как полная чушь", "cues": []}, {"id": 59, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Ты меня не волнуешь", "cues": []}, {"id": 60, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Я тебя не ищу", "cues": []}, {"id": 61, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Как бы как бы не старался ты не станешь крутым", "cues": []}, {"id": 62, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Оставаясь простым", "cues": []}, {"id": 63, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Как ребенок смешным", "cues": []}, {"id": 64, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Ты сошел с ума", "cues": []}, {"id": 65, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Ну открой глаза", "cues": []}, {"id": 66, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Только я", "cues": []}, {"id": 67, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "На сцене блистаю блистаю я", "cues": []}, {"id": 68, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Только я", "cues": []}, {"id": 69, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "И не замечаю опять тебя", "cues": []}, {"id": 70, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Только я", "cues": []}, {"id": 71, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "На сцене блистаю блистаю я", "cues": []}, {"id": 72, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Только я", "cues": []}, {"id": 73, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Тебе так далеко до меня", "cues": []}, {"id": 74, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Что ты хочешь знать я все тебе расскажу", "cues": []}, {"id": 75, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Как в софитах живу", "cues": []}, {"id": 76, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Как звездою свечу", "cues": []}, {"id": 77, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Ты мне ты мне не завидуй не ходи по пятам", "cues": []}, {"id": 78, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Я тебе не отдам", "cues": []}, {"id": 79, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Свою жизнь не отдам", "cues": []}, {"id": 80, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Ты сошел с ума", "cues": []}, {"id": 81, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Ну открой глаза", "cues": []}, {"id": 82, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Только я", "cues": []}, {"id": 83, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "На сцене блистаю блистаю я", "cues": []}, {"id": 84, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Только я", "cues": []}, {"id": 85, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "И не замечаю опять тебя", "cues": []}, {"id": 86, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Только я", "cues": []}, {"id": 87, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "На сцене блистаю блистаю я", "cues": []}, {"id": 88, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Только я", "cues": []}, {"id": 89, "isHeader": false, "isAction": false, "isLyric": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Вокал", "text": "Тебе так далеко до меня", "cues": []}, {"id": 90, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Ближе к концу номера на сцену выходит Ледышка. Герои начинают мерзнуть. А когда замечают Ледышку пугаются и убегают.", "cues": [{"id": "ny_c_90_0", "dept": "BACKSTAGE", "text": "Выход / уход Ледышки"}]}, {"id": 91, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "что происходит, вы куда? И почему так холодно?! (Видит Ледышку). Что?! Ты что за монстр такой?! Помогите! Спасите!", "cues": []}, {"id": 92, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Ледышка расстраивается.", "cues": []}, {"id": 93, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "*(смеется)* Ну вот так ей и надо! Теперь до самого нового года не выйдет из своей комнаты!", "cues": []}, {"id": 94, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Ледышка начинает плакать и убегает.", "cues": [{"id": "ny_c_94_0", "dept": "BACKSTAGE", "text": "Выход / уход Ледышки"}]}, {"id": 95, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Эй! Куда же ты? Стой?!", "cues": []}, {"id": 96, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Снегурочка быстро и обеспокоено выходит на сцену.", "cues": [{"id": "ny_c_96_0", "dept": "BACKSTAGE", "text": "Выход / уход Снегурочки"}]}, {"id": 97, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Фрол, почему все бегут в ужасе отсюда? И почему тут все покрыто льдом?", "cues": []}, {"id": 98, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "О-оу…", "cues": []}, {"id": 99, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Что случилось?", "cues": []}, {"id": 100, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Кажется, я потерял Ледышку…", "cues": []}, {"id": 101, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Какую ледышку?", "cues": []}, {"id": 102, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Не какую, а какого. Я потерял помощника Снежной Королевы. А точнее, он сильно расстроился и убежал.", "cues": []}, {"id": 103, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Что? Так он же...", "cues": []}, {"id": 104, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Должен быть на Северном полюсе? Да, знаю.", "cues": []}, {"id": 105, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "А когда он…", "cues": []}, {"id": 106, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Расстраивается все превращается в вечную мерзлоту? Тоже знаю.", "cues": []}, {"id": 107, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "А без него…", "cues": []}, {"id": 108, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Северный полюс растает? Да, вот тут это написано.", "cues": []}, {"id": 109, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Прекрати мешать мне тебя ругать! Как вообще он тут оказался?", "cues": []}, {"id": 110, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Это тоже я. Я хотел позвать его совсем ненадолго… а тут Ванда стала петь, и все танцевали, а потом увидели Ледышку и испугались, а он расстроился и убежал…", "cues": []}, {"id": 111, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Фрол, ты поступил…", "cues": []}, {"id": 112, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Очень безответственно. Ой, прости. Ругай меня дальше, пожалуйста.", "cues": []}, {"id": 113, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Безответственно, глупо и… *(Снегурочке сложно отчитывать других, даже когда она злится).* Не важно, нужно немедленно его найти и вернуть.", "cues": []}, {"id": 114, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "его сложно будет найти, он может быть где угодно.", "cues": []}, {"id": 115, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "что ж, будем искать его в местах где стало неожиданно холодно.", "cues": []}, {"id": 116, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "И как мы узнаем. где эти места?", "cues": []}, {"id": 117, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Поднимемся на воздушном шаре, и посмотрим сверху!", "cues": []}, {"id": 118, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Круто! Ой, да-да, прости, я страдаю и раскаиваюсь. Никакого веселья…", "cues": []}, {"id": 119, "isHeader": true, "isAction": false, "blockType": "GAME", "durationSec": 120, "exitPhrase": "Как же тут холодно! Я", "speaker": "", "text": "Игра с залом — огромные воздушные шары", "cues": [{"id": "ny_c_119_0", "dept": "VIDEO", "text": "Экран игры / графика", "techNote": "GAME"}, {"id": "ny_c_119_1", "dept": "SOUND", "text": "Игровая подложка"}]}, {"id": 120, "isHeader": true, "isAction": false, "blockType": "MUSIC", "durationSec": 150, "exitPhrase": "Как же тут холодно! Я", "speaker": "", "text": "Номер 3. Выступление коллектива с новогодним номером", "cues": [{"id": "ny_c_120_0", "dept": "SOUND", "text": "Запуск фонограммы / музыки", "techNote": "MUSIC"}]}, {"id": 121, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "В конце номера выходит Ледышка. Артисты его пугаются и убегают. Ледышка грустит. Слышны голоса героев.", "cues": [{"id": "ny_c_121_0", "dept": "BACKSTAGE", "text": "Выход / уход Ледышки"}]}, {"id": 122, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Как же тут холодно! Я даже отморозил свой колпак. Ой, а это случайно не Ледышка?", "cues": []}, {"id": 123, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Видят Ледышку на другом краю сцены.", "cues": []}, {"id": 124, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Стой! Если ты подойдешь ближе, ты тоже замерзнешь, посмотри!", "cues": []}, {"id": 125, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "И что же нам делать, как мы поймаем Ледышку, если мы не можем к нему подойти.", "cues": []}, {"id": 126, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "эй, господин Ледышка! Вы нас слышите?", "cues": []}, {"id": 127, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Ледышка слышит персонажей, но не видит их.", "cues": []}, {"id": 128, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "кажется он нас плохо слышит. Покричи громче.", "cues": []}, {"id": 129, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "может быть ты попробуешь!", "cues": []}, {"id": 130, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "нет ничего проще. Ледышка! О! Он нас услышал.", "cues": []}, {"id": 131, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Ледышка радостно идет к героям.", "cues": []}, {"id": 132, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Нет! Он нас услышал!!! Стой!! Не подходи к нам! Не смей приближаться!", "cues": []}, {"id": 133, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Ледышка расстраивается и убегает.", "cues": [{"id": "ny_c_133_0", "dept": "BACKSTAGE", "text": "Выход / уход Ледышки"}]}, {"id": 134, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "ну вот, ты его напугал.", "cues": []}, {"id": 135, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "неожиданная чувствительность для льда. Я поражен.", "cues": []}, {"id": 136, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "что мы теперь будем делать? Если Ледышка будет от нас убегать, мы не сможем вернуть его Снежной Королеве.", "cues": [{"id": "ny_c_136_0", "dept": "BACKSTAGE", "text": "Выход / уход Ледышки"}]}, {"id": 137, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "это элементарно. Нам нужно его чем-то приманить!", "cues": []}, {"id": 138, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "и чем же? Я ничего не знаю о Ледышках.", "cues": []}, {"id": 139, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "У меня же есть свиток! Где же он? Кажется я его забыл…", "cues": []}, {"id": 140, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Фрол, ну что мне с тобой делать…", "cues": []}, {"id": 141, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "О! Придумал. А давай у ребят помощи попросим.", "cues": []}, {"id": 142, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Ну давай.", "cues": []}, {"id": 143, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "ребята, сейчас мы с вами будем играть в волшебную игру и собирать предметы, которые должны нравятся Ледышке. Они буду падать вниз, а вам нужно будет громко кричать правильную цифру, куда мне нужно бежать что бы их поймать. Внизу они будут гореть красным цветом. Понятно?", "cues": []}, {"id": 144, "isHeader": true, "isAction": false, "blockType": "GAME", "durationSec": 120, "exitPhrase": "спасибо, ребята. Вы нам очень", "speaker": "", "text": "Игра 2 с экраном", "cues": [{"id": "ny_c_144_0", "dept": "VIDEO", "text": "Видео / LED-экран", "techNote": "Screen cue"}, {"id": "ny_c_144_1", "dept": "VIDEO", "text": "Экран игры / графика", "techNote": "GAME"}, {"id": "ny_c_144_2", "dept": "SOUND", "text": "Игровая подложка"}]}, {"id": 145, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "На экране появляется видео-игра.", "cues": [{"id": "ny_c_145_0", "dept": "VIDEO", "text": "Видео / LED-экран", "techNote": "Screen cue"}]}, {"id": 146, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "спасибо, ребята. Вы нам очень помогли.", "cues": []}, {"id": 147, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "скорее, отправляемся на поиски Ледышки. Пока ледяные следы не растаяли.", "cues": []}, {"id": 148, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "как же неприятно в этом мире. Все от меня убегают. Никому не нравится мороз и холод. Жаль, что я не могу вернуться обратно, на северный полюс. Я совсем потерялся. И я такой одинокий! Сейчас бы пить леденящие коктейли со Снежной Королевой. Эх. (Обращается к залу). А вы знаете где северный полюс? *(Зал отвечает).* Нет? Вы вроде бы хорошие ребята. А играть со мной будете? (Зал отвечает). А вы не будете пугаться и обзываться? (Зал отвечает). Тогда давайте поиграем!", "cues": []}, {"id": 149, "isHeader": true, "isAction": false, "blockType": "GAME", "durationSec": 120, "exitPhrase": "Загадаю вам, ребятки,", "speaker": "", "text": "Игра (Новогодние загадки)", "cues": [{"id": "ny_c_149_0", "dept": "VIDEO", "text": "Экран игры / графика", "techNote": "GAME"}, {"id": "ny_c_149_1", "dept": "SOUND", "text": "Игровая подложка"}]}, {"id": 150, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Загадаю вам, ребятки,", "cues": []}, {"id": 151, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Новогодние загадки.", "cues": []}, {"id": 152, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Я начну - вы продолжайте,", "cues": []}, {"id": 153, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Хором, дружно отвечайте.", "cues": []}, {"id": 154, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Возле елки в каждом доме,", "cues": []}, {"id": 155, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Дети водят хоровод.", "cues": [{"id": "ny_c_155_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_155_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 156, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Как зовется этот праздник?", "cues": []}, {"id": 157, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Ну конечно… (Новый год.)", "cues": []}, {"id": 158, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Промчалось солнечное лето,", "cues": []}, {"id": 159, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "И белым снегом все одето.", "cues": []}, {"id": 160, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Явилась в гости к нам она -", "cues": []}, {"id": 161, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Сама красавица… (Зима.)", "cues": []}, {"id": 162, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Все девчонки и мальчишки,", "cues": []}, {"id": 163, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Мамы, папы, бабушки,", "cues": []}, {"id": 164, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Когда были малышами,", "cues": []}, {"id": 165, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Все играли в… (Ладушки.)", "cues": []}, {"id": 166, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Мягко светятся иголки,", "cues": []}, {"id": 167, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Хвойный дух идет от… (Елки.)", "cues": []}, {"id": 168, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Ветви слабо шелестят,", "cues": []}, {"id": 169, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Бусы яркие… *(Блестят.)", "cues": []}, {"id": 170, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "И качаются игрушки,", "cues": []}, {"id": 171, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Звездочки, фонарики… (Хлопушки.)", "cues": []}, {"id": 172, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Нити пестрой мишуры,", "cues": []}, {"id": 173, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Колокольчики… *(Шары.)", "cues": []}, {"id": 174, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Белоус и краснонос", "cues": []}, {"id": 175, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Под ветвями… *(Дед Мороз.)", "cues": []}, {"id": 176, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Ну и елка, просто диво,", "cues": []}, {"id": 177, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Как нарядна, как… (Красива.)", "cues": []}, {"id": 178, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Вот они, зажглись на ней,", "cues": []}, {"id": 179, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Сотни крошечных… *(Огней.)", "cues": []}, {"id": 180, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Двери настежь, точно в сказке,", "cues": []}, {"id": 181, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Хоровод несется в… (Пляске.)", "cues": [{"id": "ny_c_181_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_181_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 182, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "И над этим хороводом", "cues": [{"id": "ny_c_182_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_182_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 183, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Говор, песни, звонкий смех.", "cues": []}, {"id": 184, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Поздравляем С Новым… *(Годом.)", "cues": []}, {"id": 185, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "С новым счастьем сразу… (Всех.)", "cues": []}, {"id": 186, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "Молодцы ребята! А давайте еще поиграем?", "cues": []}, {"id": 187, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Зал отвечает.", "cues": []}, {"id": 188, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "А теперь давайте представим, что мы с вами на соревнованиях по оленьим бегам. Я вам буду показывать, что делать, а вы повторяйте за мной. И так, приготовились, на страт, внимание, марш. Олени побежали *(стучат по коленям)*. Впереди у нас лед, и мы заскользили *(трет ладошки)*. А теперь впереди у нас болото *(стучит по щекам)*. Дальше бежим по дороге *(стучат по коленям)*. А таперь у нас впереди барьер, прыгаем *(хлопает в ладоши)*. Бежим дальше *(стучат по коленям)*. А теперь впереди двойной барьер, прыгаем (два раза хлопают в ладоши). Бежим дальше (стучат по коленям). Мы пробегаем трибуны с мальчиками и кричат только мальчики *(кричат)*. А теперь пробегаем трибуны с девочками, кричат только девочки *(кричат)*. А теперь мы приближаемся к финишу, бежим быстрее, быстрее, быстрее *(стучат по коленям быстрее)*. И мы победили! *(Аплодисменты).* как весело с вами! Так же весело мне было играть со снеговиками и моржами. Ах, как же я скучаю по северному полюсу!", "cues": []}, {"id": 189, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "*(за кулисами)* Ледышка!", "cues": []}, {"id": 190, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "(за кулисами) Ледышка!", "cues": []}, {"id": 191, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Вот ты где! Наконец-то мы тебя нашли!", "cues": []}, {"id": 192, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "только не убегай пожалуйста, у нас есть для тебя блестящие штуки, звонкие колокольчики и прочие игрушки.", "cues": []}, {"id": 193, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "это от меня все убегают. И обзываются.", "cues": []}, {"id": 194, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Ну это было вполне предсказуемо.", "cues": []}, {"id": 195, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "а ты никого не хотел обидеть?", "cues": []}, {"id": 196, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "угу.", "cues": []}, {"id": 197, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "это конечно грустно, но наши края не подходят для вечной мерзлоты. Все убегают, потому что боятся замерзнуть.", "cues": []}, {"id": 198, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "Ну я же не виноват, что оказался в ваших краях.", "cues": []}, {"id": 199, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Весомое замечание, это конечно моя вина.", "cues": []}, {"id": 200, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "А вот я не боюсь холода, ведь я сама изо льда. Давай дружить!", "cues": []}, {"id": 201, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "а я боюсь! Но это не мешает нам дружить, но только на расстоянии.", "cues": []}, {"id": 202, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "правда - правда?! И мы будем вместе играть?", "cues": []}, {"id": 203, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Конечно!", "cues": []}, {"id": 204, "isHeader": true, "isAction": false, "blockType": "MUSIC", "durationSec": 120, "exitPhrase": "Новый день наступает быстрее", "speaker": "", "text": "Номер 4 — песня Снегурочки (о дружбе)", "cues": [{"id": "ny_c_204_0", "dept": "SOUND", "text": "Запуск фонограммы / музыки", "techNote": "MUSIC"}]}, {"id": 205, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "(Короткая, фонограмма «Вещи вечные» из «Холодное сердце 2»)", "cues": [{"id": "ny_c_205_0", "dept": "SOUND", "text": "Запуск фонограммы / музыки", "techNote": "MUSIC"}]}, {"id": 206, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Новый день наступает быстрее", "cues": []}, {"id": 207, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "И мы станем взрослее", "cues": []}, {"id": 208, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Только дружбе будут не страшны года", "cues": []}, {"id": 209, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Кто-то станет веселей и смелее", "cues": []}, {"id": 210, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Кто-то станет сильнее", "cues": []}, {"id": 211, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Но не все изменит времени река", "cues": []}, {"id": 212, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Вещи вечные,", "cues": []}, {"id": 213, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Как когда мы поем вдвоем.", "cues": []}, {"id": 214, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Неизменные-", "cues": []}, {"id": 215, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Наша дружба, как милый дом", "cues": []}, {"id": 216, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Пусть как стен гранит", "cues": []}, {"id": 217, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Дружба сохранит", "cues": []}, {"id": 218, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Этот секрет простой.", "cues": []}, {"id": 219, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Вещи вечные-", "cues": []}, {"id": 220, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Я буду всегда с тобой.", "cues": []}, {"id": 221, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Дружбе не страшны испытания", "cues": []}, {"id": 222, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "И расстояние.", "cues": []}, {"id": 223, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Не страшат ее далекие края", "cues": []}, {"id": 224, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Будем мы друг к другу добрее", "cues": []}, {"id": 225, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Станет дружба сильнее", "cues": []}, {"id": 226, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Победит она невзгоды все всегда.", "cues": []}, {"id": 227, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Вещи вечные,", "cues": []}, {"id": 228, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Как когда мы поем вдвоем.", "cues": []}, {"id": 229, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Неизменные-", "cues": []}, {"id": 230, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Наша дружба, как милый дом", "cues": []}, {"id": 231, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Пусть как стен гранит", "cues": []}, {"id": 232, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Дружба сохранит", "cues": []}, {"id": 233, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Этот секрет простой.", "cues": []}, {"id": 234, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Вещи вечные-", "cues": []}, {"id": 235, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Я буду всегда с тобой.", "cues": []}, {"id": 236, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Ледышка, мы бы с удовольствием еще поиграли с тобой, но тебе пора возвращаться на Северный Полюс. Снежная Королева наверно очень волнуется за тебя.", "cues": []}, {"id": 237, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "И я очень по ней скучаю! И по моим сосулькам! Но как? Я совсем заблудился!", "cues": []}, {"id": 238, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "не переживай, мы сейчас откроем портал и отправим тебя обратно.", "cues": [{"id": "ny_c_238_0", "dept": "VIDEO", "text": "Видео / LED-экран", "techNote": "Screen cue"}]}, {"id": 239, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Ищет свиток.", "cues": []}, {"id": 240, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "(тревожно) Так, я знаю все, что вы скажете! Но хочу заметить, что в этой суматохе, кто угодно может растеряться, и может даже ошибиться, совсем не сложно…", "cues": []}, {"id": 241, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Потерял?", "cues": []}, {"id": 242, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "(почти плача) Ну что за день то такой…", "cues": []}, {"id": 243, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Не переживай. Я знаю, что нам делать. Нам нужно собрать волшебный навигатор, а ребята нам с этим помогут. Правда ребята?", "cues": []}, {"id": 244, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Дети отвечают.", "cues": []}, {"id": 245, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Сейчас на экране появятся детали волшебного навигатора, а вам нужно будет громко кричать нашему помощнику эльфу, куда ему бежать за деталью. Сверху будет надпись подсказка. Ну что, вы готовы?", "cues": [{"id": "ny_c_245_0", "dept": "VIDEO", "text": "Видео / LED-экран", "techNote": "Screen cue"}]}, {"id": 246, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Дети отвечают.", "cues": []}, {"id": 247, "isHeader": true, "isAction": false, "blockType": "GAME", "durationSec": 120, "exitPhrase": "Этот волшебный навигатор приведет тебя", "speaker": "", "text": "Игра 3 с экраном — собираем навигатор", "cues": [{"id": "ny_c_247_0", "dept": "VIDEO", "text": "Видео / LED-экран", "techNote": "Screen cue"}, {"id": "ny_c_247_1", "dept": "VIDEO", "text": "Экран игры / графика", "techNote": "GAME"}, {"id": "ny_c_247_2", "dept": "SOUND", "text": "Игровая подложка"}]}, {"id": 248, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Этот волшебный навигатор приведет тебя прямо на северный полюс, держи. *(Отдает навигатор Ледышке).* Очень жаль с тобой расставаться, Ледышка.", "cues": []}, {"id": 249, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "И мне тоже. В Новый год принято дарить друзьям подарки, и у меня есть небольшой подарок для вас, который будет напоминать вам обо мне.", "cues": []}, {"id": 250, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Снегопад в лазерных лучах.", "cues": [{"id": "ny_c_250_0", "dept": "LIGHT", "text": "Лазеры / Снегопад", "techNote": "SFX Snow/Laser"}]}, {"id": 251, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "ура! Снег!", "cues": []}, {"id": 252, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Как красиво. Спасибо, Ледышка! Так жаль, что у нас нет для тебя подарка.", "cues": []}, {"id": 253, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ледышка", "text": "вы уже подарили для меня самый лучший подарок - дружбу. Но мне пора, домой на Северный Полюс! До встречи, друзья! Спасибо!", "cues": []}, {"id": 254, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "а Ледышка на самом деле оказался классным парнем, существом, льдом… А как его? …", "cues": []}, {"id": 255, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "давай скорее начинать наш праздник, скоро Дед Мороз придет поздравлять детей.", "cues": []}, {"id": 256, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "да, точно. Нам как-раз не хватало только снега.", "cues": []}, {"id": 257, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "ребята, а вы готовы к празднованию Нового года?", "cues": []}, {"id": 258, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "наконец-то я вас нашла! Со мной такое случилось!", "cues": []}, {"id": 259, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "о нет! Какое ужасное несчастье могло настигнуть нашу недотрогу?! Сломала ноготь? Потеряла пуговицу? Нет? Выложила фотографию без фильтра???", "cues": []}, {"id": 260, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "тебе лишь бы поиздеваться! А на меня напало чудовище. Огромное, ледяное, он так рычал и стучал! И хотел меня схватить и утащить в свою берлогу. Страшную… Темную…", "cues": []}, {"id": 261, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "это был не чудовище, а всего лишь наш друг, Ледышка. И он не хотел никого обидеть, а просто искал друзей.", "cues": []}, {"id": 262, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "Да?! Ну ему тогда стоит поработать над образом! Напугал всех до смерти. Вид у него далеко не дружелюбный!", "cues": []}, {"id": 263, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Зато ты у нас само «дружелюбие»!", "cues": []}, {"id": 264, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "Да? А вот ты не думал, почему я такая? Может быть потому что у меня друзей нет.", "cues": []}, {"id": 265, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "А как же все твои «фанаты»?", "cues": []}, {"id": 266, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "Это не одно и тоже. Дружба это когда тебя любят не только когда ты идеальный, а вообще всегда. Когда ты обычный, или нелепый, или неуверенный в себе…", "cues": []}, {"id": 267, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Это очень мудрое замечание, Ванда. Я уверенна, если ты позволишь нам, узнать тебя настоящую, мы с радостью станем твоими друзьями. Договорились?", "cues": []}, {"id": 268, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Согласен! Мир? *(Протягивает руку Ванде).*", "cues": []}, {"id": 269, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "*(немного стеснительно)* Угу.", "cues": []}, {"id": 270, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Дорогие ребята! Пришло время отправится в наш тронный зал Деда Мороза, где вас ждут игры, танцы и хороводы!", "cues": [{"id": "ny_c_270_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_270_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 271, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Но мы пешком уже не успеем, Снегурочка.", "cues": []}, {"id": 272, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "А вот тут я знаю, что делать. Отправимся на санях! Ребята, а вы нам поможете? *(Зал отвечает).* Тогда кричите громко влево или вправо нам ехать, и мы отправимся все вместе на наш, новогодний праздник!", "cues": []}, {"id": 273, "isHeader": true, "isAction": false, "blockType": "GAME", "durationSec": 120, "exitPhrase": "ну вот мы и приехали.", "speaker": "", "text": "Игра 4 с экраном — поездка на санях", "cues": [{"id": "ny_c_273_0", "dept": "VIDEO", "text": "Видео / LED-экран", "techNote": "Screen cue"}, {"id": "ny_c_273_1", "dept": "VIDEO", "text": "Экран игры / графика", "techNote": "GAME"}, {"id": "ny_c_273_2", "dept": "SOUND", "text": "Игровая подложка"}]}, {"id": 274, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "ну вот мы и приехали. До встречи на празднике!", "cues": []}, {"id": 275, "isHeader": true, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Сценарий утренника в фойе", "cues": []}, {"id": 276, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "дорогие ребята, как приятно видеть всех вас так близко!", "cues": []}, {"id": 277, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "Вы все такие красивые!", "cues": []}, {"id": 278, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "Но пришло время кое-что сделать всем вместе. Вы уже догадались? *(Дети отвечают).* Правильно. Пришло время позвать Дедушку Мороза на наш праздник. Вы готовы? Итак, все вместе!", "cues": []}, {"id": 279, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Зовут ДМ.", "cues": []}, {"id": 280, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Под сказочную музыку выходит Дед Мороз.", "cues": [{"id": "ny_c_280_0", "dept": "BACKSTAGE", "text": "Выход Деда Мороза на сцену", "techNote": "Выход ДМ"}, {"id": "ny_c_280_1", "dept": "LIGHT", "text": "Свет: встреча Деда Мороза"}]}, {"id": 281, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "", "cues": []}, {"id": 282, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Слышу ваши голоса,", "cues": []}, {"id": 283, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "И спешу скорее к вам!", "cues": []}, {"id": 284, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Что б случились чудеса", "cues": []}, {"id": 285, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Долгожданные сердцам.", "cues": []}, {"id": 286, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Всюду сказки красота.", "cues": []}, {"id": 287, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Праздник добрый нас настиг.", "cues": []}, {"id": 288, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Счастье, радость, доброта", "cues": []}, {"id": 289, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Пусть хранят ваш каждый миг!", "cues": []}, {"id": 290, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "Здравствуйте ребята. (Дети отвечают). Вы хорошо себя вели в этом году? (Дети отвечают). Были добрыми к себе и всем вокруг? *(Дети отвечают).* Это хорошо. Значит и Новый год будет добрым и счастливым. Давайте же зажжем огни волшебные на нашей елочке. Говорите со мной волшебные слова.", "cues": [{"id": "ny_c_290_0", "dept": "LIGHT", "text": "Зажечь огни на ёлке!", "techNote": "Ёлка ON"}, {"id": "ny_c_290_1", "dept": "SOUND", "text": "SFX: волшебное зажжение ёлки"}]}, {"id": 291, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "Дед Мороз:", "cues": []}, {"id": 292, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "Дружно мы ногами топнем", "cues": []}, {"id": 293, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "И в ладони звонко хлопнем", "cues": []}, {"id": 294, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "Скажем громко: раз, два, три", "cues": []}, {"id": 295, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "Наша елочка - гори!", "cues": [{"id": "ny_c_295_0", "dept": "LIGHT", "text": "Зажечь огни на ёлке!", "techNote": "Ёлка ON"}, {"id": "ny_c_295_1", "dept": "SOUND", "text": "SFX: волшебное зажжение ёлки"}]}, {"id": 296, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "А теперь все вместе станцуем в хороводе вокруг елочки.", "cues": [{"id": "ny_c_296_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_296_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 297, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Хоровод.", "cues": [{"id": "ny_c_297_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_297_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 298, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ванда", "text": "Дедушка Мороз. А теперь давай потанцуем с ребятами новые современные танцы.", "cues": []}, {"id": 299, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "Как интересно! Покажите мне ваши новые танцы.", "cues": []}, {"id": 300, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Снегурочка", "text": "Мы будем вам показывать движения, а вы повторяйте их за нами.", "cues": []}, {"id": 301, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Игра-танец", "cues": [{"id": "ny_c_301_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_301_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 302, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Игра-танец", "cues": [{"id": "ny_c_302_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_302_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 303, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Игра-танец", "cues": [{"id": "ny_c_303_0", "dept": "SOUND", "text": "Музыка: Хоровод / Танец"}, {"id": "ny_c_303_1", "dept": "LIGHT", "text": "Заливка зала (Хоровод / Танец)"}]}, {"id": 304, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Ремарка", "text": "Во время танцы артисты общаются с детьми, создают праздничную атмосферу.", "cues": []}, {"id": 305, "isHeader": false, "isAction": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "Спасибо, ребята, повеселили вы меня. Мне очень понравился ваш праздник! Но мне пора отправляться в путь. Но прежде загадайте свои самые добрые желания, и в новом году они обязательно исполнятся!", "cues": []}, {"id": 306, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Дед Мороз", "text": "", "cues": []}, {"id": 307, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Пусть Новый год тепло подарит,", "cues": []}, {"id": 308, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Уют и мир в ваш тихий дом,", "cues": []}, {"id": 309, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "А всё плохое пусть оставит", "cues": []}, {"id": 310, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "За дверью, в старом, прошлом дне.", "cues": []}, {"id": 311, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Снегурочка:", "cues": []}, {"id": 312, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Здоровья крепкого, удачи,", "cues": []}, {"id": 313, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Любви, что греет сквозь года,", "cues": []}, {"id": 314, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "И пусть любые в жизни задачи", "cues": []}, {"id": 315, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Решаются легко всегда!", "cues": []}, {"id": 316, "isHeader": false, "isAction": true, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "Фрол", "text": "", "cues": []}, {"id": 317, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "С Новым годом! Пусть везёт", "cues": []}, {"id": 318, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "В каждом деле и задумке,", "cues": []}, {"id": 319, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Пусть удача не пройдёт", "cues": []}, {"id": 320, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Мимо вас на полминутки.", "cues": []}, {"id": 321, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Ванда:", "cues": []}, {"id": 322, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Больше радостных вестей,", "cues": []}, {"id": 323, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Смеха, отдыха, идей,", "cues": []}, {"id": 324, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "Ярких встреч и добрых дней,", "cues": []}, {"id": 325, "isHeader": false, "isAction": false, "isLyric": false, "blockType": "DIALOGUE", "durationSec": 0, "exitPhrase": "", "speaker": "", "text": "И надёжных всех друзей!", "cues": []}];
  const DEMO_SCRIPT = NY_SHOW_SCRIPT;

  const TEMPLATE_SCRIPT_TEXT = `# Открытие · Выход ведущих
[СВЕТ: Мягкий синий залив сцены, контровой 60%]
[ЗВУК: Фоновая подложка -12 дБ, открыть микрофоны 1–2]
[ВИДЕО: Стартовая заставка на LED-экран]
**Ведущий:** Добрый вечер, дорогие гости! Мы начинаем наш праздничный концерт!

# Номер 1 · Вокальный блок [МУЗЫКА: 180] [EXIT: "спасибо большое"]
[ЗВУК: Запуск трека 01, приглушить микрофон ведущего]
[СВЕТ: Сценический пресет №1]
[ЗАКУЛИСЬЕ: Следующий коллектив — готовность за левой кулисой]

# Интерактив с залом [ИГРА] [EXIT: "переходим к финалу"]
[СВЕТ: Свет в зал 40%]
[ВИДЕО: Графика интерактива на экраны]
**Ведущий:** А теперь давайте проверим, кто громче всех аплодирует!

# Финал
[СВЕТ: Полный сценический финал]
[ЗВУК: Финальная фанфара]
**Ведущий:** Спасибо, что провели этот вечер с нами! До новых встреч!`;

  const LS_CFG_KEY = 'stagesync_pro_v2_cfg';
  const LS_EVENTS_KEY = 'stagesync_pro_v2_events';
  const LS_MQTT_OUTBOX_KEY = 'stagesync_mqtt_outbox_v10';
  const LS_OFFLINE_Q_KEY = 'stagesync_pro_v2_offline_q';
  const LS_SHOWLOG_KEY = 'stagesync_pro_v8_logs';
  const DEVICE_ID = localStorage.getItem('stagesync_did') || (() => {
    const id = 'devp_' + Math.random().toString(36).slice(2, 10);
    safeLsSet('stagesync_did', id);
    return id;
  })();

  const CLIENT_ID = 'dev-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

  const DEFAULT_CFG = {
    appMode: 'TEAM',
    supabaseUrl: '',
    supabaseAnon: '',
    workerUrl: '',
    accessKey: '',
    userName: 'Оператор',
    role: 'DIRECTOR',
    allowControlOverride: false,
    onboardedRooms: {},
    roomPins: {},
    roomKeys: {},
    directorPins: {},
    lastRoomCode: '',
    welcomed: false,
    layout: {
      leftWidth: 250,
      rightWidth: 340,
      topHeight: 0,
      scriptMaxW: 1400,
      density: 'normal',
      showLeft: true,
      showRight: true,
      showInlineCues: true,
      tabletSplit: false,
    },
    audioProfile: 'HALL_MIC',
    micDeviceId: '',
    audioChannel: 'SUM',
    inputGainDb: 0,
    recognitionEngine: 'HYBRID',
    compressorEnabled: true,
    strictHallMode: false,
    forwardOnlyAi: true,
    smartBidirectional: true,
    autoAdaptHall: true,
    contextAliases: {},
    vadThreshold: 45,
    cooldownSec: 2,
    v9SpeechMigrated: true,
    recoverSec: 45,
    hpfHz: 220,
    presenceDb: 5,
    handoffPct: 65,
    improvMode: true,
    songAutoAdvance: true,
    watchdogEnabled: true,
    preferredBrokerIdx: 0,
    recordTrainingData: true,
    roomAuthStrict: true,
    bridgeUrl: 'ws://127.0.0.1:8765/bridge',
    bridgeToken: '',
    autoThreshold: 0.72,
    tgAlerts: true,
    silentMode: true,
    v4SilentMigrated: true,
    fontScale: 15.5,
  };

  function serializeScriptClean(script) {
    if (!Array.isArray(script)) return [];
    return script.map((l) => {
      if (!l || typeof l !== 'object') return l;
      const { _tokens, _phons, _stems, _openingPhons, _bigrams, _wordCount, ...clean } = l;
      return clean;
    });
  }

  let stateDbPromise = null;
  function openStateDb() {
    if (stateDbPromise) return stateDbPromise;
    stateDbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
      const req = indexedDB.open('StageSyncStateDB', 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('rooms')) db.createObjectStore('rooms', { keyPath: 'code' });
        if (!db.objectStoreNames.contains('logs')) db.createObjectStore('logs', { keyPath: 'code' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return stateDbPromise;
  }
  async function loadRoomStateFromIdb(code) {
    try {
      const db = await openStateDb();
      return await new Promise((res) => {
        const tx = db.transaction('rooms', 'readonly');
        const req = tx.objectStore('rooms').get(code);
        req.onsuccess = () => res(req.result || null);
        req.onerror = () => res(null);
      });
    } catch { return null; }
  }

  async function saveRoomStateToIdb(code, snap) {
    try {
      const db = await openStateDb();
      const tx = db.transaction('rooms', 'readwrite');
      tx.objectStore('rooms').put({ ...snap, code });
    } catch {}
  }
  async function saveShowLogToIdb(code, events) {
    try {
      const db = await openStateDb();
      const tx = db.transaction('logs', 'readwrite');
      tx.objectStore('logs').put({ code, events: events.slice(-1500), updatedAt: Date.now() });
    } catch {}
  }

  let quotaWarnedOnce = false;
  function safeLsSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {
      if (e && (e.name === 'QuotaExceededError' || e.code === 22 || e.code === 1014)) {
        try {
          const map = loadLocalEvents();
          const codes = Object.keys(map).sort((a, b) => (map[a].updatedAt || 0) - (map[b].updatedAt || 0));
          let pruned = false;
          while (codes.length > 1) {
            const oldest = codes.shift();
            if (oldest !== state.code) { delete map[oldest]; pruned = true; }
          }
          if (pruned) localStorage.setItem(LS_EVENTS_KEY, JSON.stringify(map));
          const allLogs = JSON.parse(localStorage.getItem(LS_SHOWLOG_KEY) || '{}');
          Object.keys(allLogs).forEach((k) => {
            if (Array.isArray(allLogs[k]) && allLogs[k].length > 80) allLogs[k] = allLogs[k].slice(-80);
          });
          localStorage.setItem(LS_SHOWLOG_KEY, JSON.stringify(allLogs));
          localStorage.setItem(key, val);
          if (!quotaWarnedOnce && typeof toast === 'function') {
            quotaWarnedOnce = true;
            toast('Память браузера была почти заполнена — старые логи автоматически сжаты.', 5000);
          }
          return true;
        } catch {
          if (typeof toast === 'function') {
            toast('Память браузера переполнена (QuotaExceededError)! Экспортируйте отчёт и очистите старые логи.', 6500);
          }
          return false;
        }
      }
      return false;
    }
    return true;
  }

  function loadCfg() {
    try {
      const parsed = JSON.parse(localStorage.getItem(LS_CFG_KEY) || '{}');
      const res = {
        ...DEFAULT_CFG,
        ...parsed,
        onboardedRooms: parsed.onboardedRooms || {},
        roomPins: parsed.roomPins || {},
        roomKeys: parsed.roomKeys || {},
        directorPins: parsed.directorPins || {},
        lastRoomCode: parsed.lastRoomCode || '',
        layout: { ...DEFAULT_CFG.layout, ...(parsed.layout || {}) },
        fontScale: Number(parsed.fontScale) || 15.5,
      };
      if (!parsed.v4SilentMigrated) {
        res.silentMode = true;
        res.v4SilentMigrated = true;
        safeLsSet(LS_CFG_KEY, JSON.stringify(res));
      }
      if (!parsed.v9SpeechMigrated) {
        res.v9SpeechMigrated = true;
        if (Number(res.cooldownSec) >= 6) res.cooldownSec = 2;
        safeLsSet(LS_CFG_KEY, JSON.stringify(res));
      }
      return res;
    } catch { return { ...DEFAULT_CFG }; }
  }
  function saveCfg() { safeLsSet(LS_CFG_KEY, JSON.stringify(cfg)); }

  function loadLocalEvents() {
    try { return JSON.parse(localStorage.getItem(LS_EVENTS_KEY) || '{}'); } catch { return {}; }
  }
  function saveLocalEvents(map) { safeLsSet(LS_EVENTS_KEY, JSON.stringify(map)); }

  function loadOfflineQueue() {
    try { return JSON.parse(localStorage.getItem(LS_OFFLINE_Q_KEY) || '[]'); } catch { return []; }
  }
  function saveOfflineQueue(q) { safeLsSet(LS_OFFLINE_Q_KEY, JSON.stringify(q.slice(-40))); }

  function encodeB64Utf8(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function decodeB64Utf8(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function normalizeText(str) { return window.__StageSyncV16.speech.normalizeText(str); }
  function tokenize(str) { return window.__StageSyncV16.speech.tokenize(str, STOP_WORDS); }
  function escapeHtml(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeUuid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      try { return window.crypto.randomUUID(); } catch {}
    }
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: ctrl.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  function computeScriptFingerprint(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  function legacyHashDirectorPin(code, pin) {
    const p = String(pin || '').trim();
    if (!p) return '';
    return 'h_' + computeScriptFingerprint(`ss-dir:${String(code || '').toUpperCase()}:${p}`) + computeScriptFingerprint(`salt:${p}:${code}`);
  }

  function bytesToHex(bytes) {
    return Array.from(bytes).map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function bytesToB64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function b64UrlToBytes(b64url) {
    const s = String(b64url || '').replace(/-/g, '+').replace(/_/g, '/');
    const pad = s.length % 4 ? '='.repeat(4 - (s.length % 4)) : '';
    const bin = atob(s + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function hashDirectorPinAsync(code, pin) {
    const p = String(pin || '').trim();
    if (!p) return '';
    if (window.crypto && crypto.subtle) {
      try {
        const enc = new TextEncoder();
        const keyMat = await crypto.subtle.importKey('raw', enc.encode(p), 'PBKDF2', false, ['deriveBits']);
        const salt = enc.encode(`stagesync-pin-v15:${String(code || '').toUpperCase()}`);
        const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, keyMat, 256);
        return 'pbkdf2$' + bytesToHex(new Uint8Array(bits));
      } catch {}
    }
    return legacyHashDirectorPin(code, p);
  }

  function hashDirectorPin(code, pin) {
    return legacyHashDirectorPin(code, pin);
  }

  async function verifyDirectorPinHashValue(code, pin, expectedHash) {
    const exp = String(expectedHash || '');
    if (!exp) return true;
    const p = String(pin || '').trim();
    if (!p) return false;
    if (exp.startsWith('pbkdf2$')) {
      const got = await hashDirectorPinAsync(code, p);
      return timingSafeEqualClient(got, exp);
    }
    return timingSafeEqualClient(legacyHashDirectorPin(code, p), exp);
  }

  function timingSafeEqualClient(a, b) {
    const sa = String(a || '');
    const sb = String(b || '');
    const len = Math.max(sa.length, sb.length);
    let diff = sa.length ^ sb.length;
    for (let i = 0; i < len; i++) diff |= (sa.charCodeAt(i) || 0) ^ (sb.charCodeAt(i) || 0);
    return diff === 0;
  }

  // E2E AES-GCM + HMAC-SHA256 room crypto cache (key passed strictly in URL #key=...)
  const roomCryptoCache = new Map();
  function generateRoomKey() {
    const bytes = new Uint8Array(32);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else for (let i = 0; i < 32; i++) bytes[i] = Math.floor(Math.random() * 256);
    return bytesToB64Url(bytes);
  }

  function ensureRoomKey(code) {
    if (!cfg.roomKeys) cfg.roomKeys = {};
    if (!cfg.roomKeys[code]) {
      cfg.roomKeys[code] = generateRoomKey();
      saveCfg();
    }
    return cfg.roomKeys[code];
  }

  async function deriveRoomCrypto(code, keyB64Url) {
    const k = String(keyB64Url || '').trim();
    if (!k || !window.crypto || !crypto.subtle) return null;
    const cacheId = `${code}:${k}`;
    if (roomCryptoCache.has(cacheId)) return roomCryptoCache.get(cacheId);
    try {
      const rawKey = b64UrlToBytes(k);
      const hkdfBase = await crypto.subtle.importKey('raw', rawKey, 'HKDF', false, ['deriveBits', 'deriveKey']);
      const salt = new TextEncoder().encode(`stagesync-e2e-v15:${String(code || '').toUpperCase()}`);
      const aesKey = await crypto.subtle.deriveKey(
        { name: 'HKDF', hash: 'SHA-256', salt, info: new TextEncoder().encode('aes-gcm') },
        hkdfBase,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
      const hmacKey = await crypto.subtle.deriveKey(
        { name: 'HKDF', hash: 'SHA-256', salt, info: new TextEncoder().encode('hmac-sha256') },
        hkdfBase,
        { name: 'HMAC', hash: 'SHA-256', length: 256 },
        false,
        ['sign', 'verify']
      );
      const tokBits = await crypto.subtle.deriveBits(
        { name: 'HKDF', hash: 'SHA-256', salt, info: new TextEncoder().encode('room-token') },
        hkdfBase,
        128
      );
      const bundle = { aesKey, hmacKey, roomToken: bytesToHex(new Uint8Array(tokBits)) };
      roomCryptoCache.set(cacheId, bundle);
      return bundle;
    } catch {
      return null;
    }
  }

  async function encryptRoomEnvelope(obj) {
    const code = state.code || '';
    const rKey = (cfg.roomKeys && cfg.roomKeys[code]) || '';
    if (!rKey) return obj;
    const ctx = await deriveRoomCrypto(code, rKey);
    if (!ctx) return obj;
    try {
      const iv = new Uint8Array(12);
      crypto.getRandomValues(iv);
      const plain = new TextEncoder().encode(typeof obj === 'string' ? obj : JSON.stringify(obj));
      const ctBuf = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, ctx.aesKey, plain);
      const ctBytes = new Uint8Array(ctBuf);
      const macInput = new Uint8Array(iv.length + ctBytes.length);
      macInput.set(iv, 0);
      macInput.set(ctBytes, iv.length);
      const macBuf = await crypto.subtle.sign('HMAC', ctx.hmacKey, macInput);
      return {
        e2e: 1,
        v: 15,
        iv: bytesToB64Url(iv),
        ct: bytesToB64Url(ctBytes),
        mac: bytesToB64Url(new Uint8Array(macBuf)),
        token: ctx.roomToken,
      };
    } catch {
      return obj;
    }
  }

  async function decryptRoomEnvelope(rawOrObj) {
    const env = typeof rawOrObj === 'string' ? (() => { try { return JSON.parse(rawOrObj); } catch { return null; } })() : rawOrObj;
    if (!env || typeof env !== 'object') return null;
    const code = state.code || '';
    const rKey = (cfg.roomKeys && cfg.roomKeys[code]) || '';
    const strictE2e = Boolean(rKey && window.crypto && crypto.subtle);
    if (env.e2e !== 1 || !env.iv || !env.ct) {
      // Strictly reject plaintext downgrade when room E2E key & WebCrypto are active
      if (strictE2e) {
        logShowEvent('E2E_REJECT', 'Отклонён незашифрованный пакет (downgrade protection)');
        return null;
      }
      return env;
    }
    if (!rKey) return null;
    const ctx = await deriveRoomCrypto(code, rKey);
    if (!ctx) return null;
    try {
      // Mandatory HMAC verification on E2E envelopes
      if (!env.mac) return null;
      const iv = b64UrlToBytes(env.iv);
      const ctBytes = b64UrlToBytes(env.ct);
      const macInput = new Uint8Array(iv.length + ctBytes.length);
      macInput.set(iv, 0);
      macInput.set(ctBytes, iv.length);
      const okMac = await crypto.subtle.verify('HMAC', ctx.hmacKey, b64UrlToBytes(env.mac), macInput);
      if (!okMac) return null;
      const plainBuf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, ctx.aesKey, ctBytes);
      return JSON.parse(new TextDecoder().decode(plainBuf));
    } catch {
      return null;
    }
  }

  async function getCurrentRoomToken() {
    const code = state.code || '';
    const rKey = ensureRoomKey(code);
    if (rKey) {
      const ctx = await deriveRoomCrypto(code, rKey);
      if (ctx) return ctx.roomToken;
      // Deterministic 16-hex fallback when running on non-HTTPS LAN IP without crypto.subtle
      return computeScriptFingerprint(`tok1:${code}:${rKey}`) + computeScriptFingerprint(`tok2:${rKey}:${code}`);
    }
    return computeScriptFingerprint(`fallback1:${code}`) + computeScriptFingerprint(`fallback2:${code}`);
  }

  async function compressJsonToB64(obj) {
    const json = JSON.stringify(obj);
    if (typeof CompressionStream !== 'undefined') {
      try {
        const cs = new CompressionStream('gzip');
        const writer = cs.writable.getWriter();
        writer.write(new TextEncoder().encode(json));
        writer.close();
        const ab = await new Response(cs.readable).arrayBuffer();
        const bytes = new Uint8Array(ab);
        let bin = '';
        for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return { gz: true, data: btoa(bin) };
      } catch {}
    }
    return { gz: false, data: json };
  }

  async function decompressB64ToJson(pkt) {
    if (!pkt) return null;
    if (!pkt.gz) return typeof pkt.data === 'string' ? JSON.parse(pkt.data) : pkt.data;
    if (typeof DecompressionStream === 'undefined') return null;
    const bin = atob(pkt.data);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const ds = new DecompressionStream('gzip');
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const txt = await new Response(ds.readable).text();
    return JSON.parse(txt);
  }

  function generateSecureRoomCode(len = 9) { return window.__StageSyncV16.crypto.generateSecureRoomCode(len); }
  function randomRoomCode() {
    return generateSecureRoomCode(9);
  }
  function randomPin() {
    const bytes = new Uint32Array(1);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(bytes);
    else bytes[0] = Math.floor(Math.random() * 900000);
    return String(100000 + (bytes[0] % 900000));
  }

  let cfg = loadCfg();
  const params = new URLSearchParams(window.location.search);
  const hadRoomParam = params.has('room');
  const urlPinParam = params.has('pin') ? (params.get('pin') || '').trim() : null;
  let joinedViaShareLink = false;
  let sharedPinFromHash = '';
  let sharedKeyFromHash = '';

  if (window.location.hash && window.location.hash.length > 1) {
    try {
      const hp = new URLSearchParams(window.location.hash.slice(1));
      if (hp.has('key')) {
        sharedKeyFromHash = String(hp.get('key') || '').trim();
      }
      if (hp.has('pin')) {
        sharedPinFromHash = String(hp.get('pin') || '').trim();
      }
      if (hp.has('cfg')) {
        const jsonStr = decodeB64Utf8(hp.get('cfg'));
        const shared = JSON.parse(jsonStr);
        if (shared.supabaseUrl) cfg.supabaseUrl = shared.supabaseUrl;
        if (shared.supabaseAnon) cfg.supabaseAnon = shared.supabaseAnon;
        if (shared.workerUrl) cfg.workerUrl = shared.workerUrl;
        if (shared.accessKey) cfg.accessKey = shared.accessKey;
        if (shared.pin && !sharedPinFromHash) sharedPinFromHash = String(shared.pin);
        if (shared.key && !sharedKeyFromHash) sharedKeyFromHash = String(shared.key);
        cfg.appMode = 'TEAM';
        joinedViaShareLink = true;
      }
      saveCfg();
      // Strip BOTH hash (#key/#pin/#cfg) and any legacy ?pin= from address bar immediately
      const cleanParams = new URLSearchParams(window.location.search);
      cleanParams.delete('pin');
      const cleanQs = cleanParams.toString();
      history.replaceState(null, '', window.location.pathname + (cleanQs ? '?' + cleanQs : ''));
    } catch {}
  } else if (urlPinParam !== null) {
    const cleanParams = new URLSearchParams(window.location.search);
    cleanParams.delete('pin');
    const cleanQs = cleanParams.toString();
    history.replaceState(null, '', window.location.pathname + (cleanQs ? '?' + cleanQs : ''));
  }

  if (params.get('mode') === 'solo') { cfg.appMode = 'SOLO'; saveCfg(); }

  const rawRoomFromUrl = (params.get('room') || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  let roomCode = rawRoomFromUrl || (cfg.lastRoomCode || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  if (!roomCode) {
    roomCode = generateSecureRoomCode(9);
  }
  cfg.lastRoomCode = roomCode;
  if (!cfg.roomKeys) cfg.roomKeys = {};
  if (sharedKeyFromHash) {
    cfg.roomKeys[roomCode] = sharedKeyFromHash;
  } else if (!cfg.roomKeys[roomCode]) {
    cfg.roomKeys[roomCode] = generateRoomKey();
  }
  saveCfg();
  const effectiveUrlPin = sharedPinFromHash || (urlPinParam !== null ? urlPinParam : '');
  if (effectiveUrlPin) {
    cfg.roomPins[roomCode] = effectiveUrlPin;
    sharedPinFromHash = effectiveUrlPin;
    saveCfg();
  } else if (urlPinParam === '' && (hadRoomParam || joinedViaShareLink)) {
    delete cfg.roomPins[roomCode];
    saveCfg();
  }
  if ((joinedViaShareLink || hadRoomParam) && !cfg.onboardedRooms[roomCode]) {
    cfg.role = 'ALL';
    cfg.allowControlOverride = false;
    saveCfg();
  }

  let state = {
    code: roomCode,
    roomPin: cfg.roomPins[roomCode] || '',
    directorPin: (cfg.directorPins && cfg.directorPins[roomCode]) || '',
    directorPinHash: (cfg.directorPins && cfg.directorPins[roomCode]) ? hashDirectorPin(roomCode, cfg.directorPins[roomCode]) : '',
    title: 'Новогодний спектакль · Волшебная деревня Деда Мороза',
    currentLineId: 0,
    controlMode: 'AI_AUTO',
    sessionMode: 'REHEARSAL',
    stateVersion: 1,
    masterEpoch: 1,
    stateSeq: 1,
    masterId: DEVICE_ID,
    masterName: cfg.userName || 'Режиссёр',
    aiCooldownUntil: 0,
    blockStartedAt: Date.now(),
    activeSuggestion: null,
    listenerId: '',
    listenerName: '',
    listenerLeaseUntil: 0,
    skippedLines: [],
    script: JSON.parse(JSON.stringify(DEMO_SCRIPT)),
    firedCues: [],
    ackedCues: [],
    standbyReady: [],
    messages: [],
  };

  let deptFilter = (cfg.role && cfg.role !== 'DIRECTOR' && cfg.role !== 'ASSISTANT' && cfg.role !== 'ALL') ? cfg.role : 'ALL';
  let sideTab = 'WALKIE';
  let mobileView = 'SCRIPT';
  let autoScroll = true;
  let urgentNext = false;
  let scriptSearchQuery = '';
  let blockWarnedId = '';
  let wakeLock = null;
  let audioCtx = null;
  let networkOnline = navigator.onLine;
  let offlineQueue = loadOfflineQueue();
  let jumpHistory = [];
  const locallyAlertedCues = new Set();

  let showRunning = false;
  let showStartedAt = 0;
  let showElapsedCarry = 0;

  let supabaseClient = null;
  let supabaseClientSig = '';
  let supaChannel = null;
  let bcChannel = null;
  let isCloudOnline = false;

  let isListening = false;
  let micStream = null;
  let processedStream = null;
  let activeAudioNodes = [];
  let clipAnalyserNode = null;
  let vadAnalyserNode = null;
  let gainNode = null;
  let vadIntervalId = null;
  let vuRafId = null;
  let currentVuPct = 0;
  let currentDbVal = -60;
  let lastVadIsMusic = false;
  let lastHeardTokenSet = new Set();
  let radarSuggestedLineId = null;
  let leaseTimerId = null;

  let peerInstance = null;
  let peerConns = new Map();
  let peerProfiles = new Map();
  let peerHostConn = null;
  let peerRetryTimer = null;
  let peerStatus = 'idle'; // idle | connecting | host | connected | waiting_host | offline
  let isPeerConnected = false;
  let isPeerHost = false;
  let onlinePeersCount = 1;
  let supaPresenceCount = 1;
  let onlineRoster = [];

  const MQTT_BROKERS = [
    { host: 'broker.emqx.io', port: 8084, path: '/mqtt', useSSL: true, label: 'EMQX' },
    { host: 'broker.hivemq.com', port: 8884, path: '/mqtt', useSSL: true, label: 'HiveMQ' },
    { host: 'test.mosquitto.org', port: 8081, path: '/mqtt', useSSL: true, label: 'Mosquitto' },
  ];
  function getPahoApi() {
    if (window.Paho && window.Paho.Client && window.Paho.Message) return window.Paho;
    if (window.Paho && window.Paho.MQTT && window.Paho.MQTT.Client) return window.Paho.MQTT;
    return null;
  }
  let surfacedMissedCues = [];
  let mqttClient = null;
  let mqttBrokerIdx = Math.max(0, Math.min(MQTT_BROKERS.length - 1, params.get('b') !== null ? Number(params.get('b')) : (Number(cfg.preferredBrokerIdx) || 0)));
  let mqttConnected = false;
  let mqttConnecting = false;
  let mqttRetryTimer = null;
  let mqttInitialSyncTimer = null;
  let mqttHeartbeatTimer = null;
  let lastSyncReplyTs = 0;
  let mqttInitialSynced = false;
  let mqttConnectedAt = 0;
  let mqttFastDropCount = 0;
  let mqttBackoffMs = 2000;
  let mqttTopicBase = '';
  let mqttRoomSig = '';
  let lastPublishedScriptHash = '';
  let lastHiddenAt = 0;
  let connectSeq = 0;
  let persistTimerId = null;
  let unmuteTimerId = null;
  let workletModuleLoadedCtx = null;
  let tier2InFlight = false;
  let activeLineReadWordIdx = -1;
  let activeLineCompletionRatio = 0;
  let userBrowseUntil = 0;
  let lastGlobalScanTs = 0;
  let interimHitState = { lineId: null, ts: 0 };
  let lastEtaUpdateTs = 0;
  let pendingShowOnb = false;
  let hallFloorSamples = [];
  let lastHallSampleTs = 0;
  let lastLoggedHallFloor = 0;
  let ambientFloorPct = 20;
  let showLogEnabled = true;
  let showLogEvents = [];
  let logPersistTimerId = null;
  let lastAiAdvanceMeta = null;
  let lastManualPrevLineId = null;
  let lastSrResultTs = 0;
  let voiceWithoutSrSince = 0;
  let lastSrWatchdogRestartTs = 0;
  let lastImprovLogTs = 0;
  let lastClipLogTs = 0;
  const cueGoTimestamps = new Map();
  const mqttPresenceMap = new Map();

  let renderedScriptSig = '';
  let scrollAnimRaf = null;
  let isIntercomDictating = false;
  let pttHolding = false;
  let pttHoldStartTs = 0;
  let pttAccumulatedFinal = '';
  let pttLastInterim = '';
  let pttStopFlushTimer = null;
  const myJoinedAt = Date.now();
  let unreadWalkieCount = 0;
  let incomingAlertTimer = null;
  let activeIncomingMsgId = '';
  let deferredInstallPrompt = null;
  let lastRecognizedPhrase = '';
  const stageTimings = new Map();
  let dictationActive = false;
  let dictationRec = null;
  let dictationPausedStageSr = false;
  let recognition = null;
  let srFailCount = 0;
  let srLastStartTs = 0;
  let finalTranscriptBuffer = [];
  let liveInterim = '';
  let lastMatchedTs = Date.now();
  let lastTier2Ts = 0;
  let lastRecoverTs = 0;
  let pendingBigJump = null;
  let clipTimeout = null;
  let isCalibrating = false;
  let calibSamples = [];
  let lastKnownChannelCount = 2;

  let directRec = null;
  let directStopping = false;
  let directSpeechStart = 0;
  let directSilenceStart = 0;
  let directBusy = false;
  let workletNode = null;
  let workletReady = false;
  let workletRecording = false;
  let workletSpeechStart = 0;
  let workletSilenceStart = 0;

  let pttRecorder = null;
  let pttChunks = [];
  let pttStartTs = 0;
  let pttMime = '';
  let pttTimerId = null;
  let voiceQueue = [];
  let voicePlaying = false;
  let isPlayingWalkie = false;
  let talkingTimer = null;

  const walkiePlayer = new Audio();
  walkiePlayer.playsInline = true;

  let editingLineId = null;
  let editCuesDraft = [];
  let wordDocFreq = new Map();

  const el = (id) => document.getElementById(id);

  function canControlShow() {
    if (cfg.appMode === 'SOLO') return true;
    if (cfg.role === 'DIRECTOR' || cfg.role === 'ASSISTANT') return true;
    return Boolean(cfg.allowControlOverride);
  }

  function canEditDeptCue(dept) {
    if (cfg.appMode === 'SOLO' || canControlShow()) return true;
    if (!cfg.role || cfg.role === 'ALL') return false;
    return safeDept(dept) === safeDept(cfg.role);
  }

  // Non-blocking HTML modal helpers (replace window.prompt / window.confirm)
  let appDialogResolver = null;
  function openAppDialog({ title = 'Подтверждение', message = '', showInput = false, defaultValue = '', inputType = 'text', okText = 'OK', cancelText = 'Отмена', danger = false }) {
    return new Promise((resolve) => {
      const modal = el('appDialogModal');
      if (!modal) { resolve(showInput ? null : false); return; }
      if (appDialogResolver) appDialogResolver(showInput ? null : false);
      appDialogResolver = resolve;
      if (el('appDialogTitle')) el('appDialogTitle').textContent = title;
      if (el('appDialogMessage')) el('appDialogMessage').textContent = message;
      const wrap = el('appDialogInputWrap');
      const inp = el('appDialogInput');
      if (wrap && inp) {
        wrap.style.display = showInput ? 'block' : 'none';
        inp.type = inputType;
        inp.value = defaultValue || '';
      }
      const okBtn = el('appDialogOkBtn');
      const cancelBtn = el('appDialogCancelBtn');
      if (okBtn) {
        okBtn.textContent = okText;
        okBtn.className = danger ? 'danger-solid' : 'primary';
      }
      if (cancelBtn) cancelBtn.textContent = cancelText;
      const finish = (val) => {
        modal.classList.remove('open');
        if (appDialogResolver === resolve) appDialogResolver = null;
        if (okBtn) okBtn.onclick = null;
        if (cancelBtn) cancelBtn.onclick = null;
        if (inp) inp.onkeydown = null;
        resolve(val);
      };
      if (okBtn) okBtn.onclick = () => finish(showInput ? (inp ? inp.value : '') : true);
      if (cancelBtn) cancelBtn.onclick = () => finish(showInput ? null : false);
      if (inp) inp.onkeydown = (e) => {
        if (e.key === 'Enter') { e.preventDefault(); finish(inp.value); }
        else if (e.key === 'Escape') { e.preventDefault(); finish(null); }
      };
      modal.classList.add('open');
      setTimeout(() => {
        if (showInput && inp) inp.focus();
        else if (okBtn) okBtn.focus();
      }, 30);
    });
  }
  function uiConfirm(message, opts = {}) {
    return openAppDialog({ title: opts.title || 'Подтверждение', message, showInput: false, okText: opts.okText || 'Подтвердить', cancelText: opts.cancelText || 'Отмена', danger: Boolean(opts.danger) });
  }
  function uiPrompt(message, defaultValue = '', opts = {}) {
    return openAppDialog({ title: opts.title || 'Ввод значения', message, showInput: true, defaultValue, inputType: opts.inputType || 'text', okText: opts.okText || 'Продолжить', cancelText: opts.cancelText || 'Отмена' });
  }

  function isStageManagerOrDirector() {
    if (cfg.appMode === 'SOLO') return true;
    const r = String(cfg.role || '').toUpperCase();
    return r === 'DIRECTOR' || r === 'STAGE_MANAGER' || r === 'ASSISTANT';
  }

  async function verifyDirectorPinIfNeeded(actionLabel = 'переключение в роль Режиссёра') {
    const localPin = (state.directorPin || (cfg.directorPins && cfg.directorPins[state.code]) || '').trim();
    const expectedHash = state.directorPinHash || (localPin ? await hashDirectorPinAsync(state.code, localPin) : '');
    if (!expectedHash) return true;
    const entered = await uiPrompt(`Защита мастер-PIN (${actionLabel}).\nВведите PIN режиссёра:`, '', { title: 'Мастер-PIN режиссёра', inputType: 'password', okText: 'Проверить' });
    if (entered === null) return false;
    const ok = await verifyDirectorPinHashValue(state.code, entered.trim(), expectedHash);
    if (ok) {
      if (!String(expectedHash).startsWith('pbkdf2$')) {
        state.directorPinHash = await hashDirectorPinAsync(state.code, entered.trim());
      }
      return true;
    }
    toast('Неверный мастер-PIN режиссёра.', 3800);
    return false;
  }

  function applyLayoutPrefs() {
    const lay = { ...DEFAULT_CFG.layout, ...(cfg.layout || {}) };
    cfg.layout = lay;
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--col-left-w', Math.max(170, Math.min(440, Number(lay.leftWidth) || 250)) + 'px');
    rootStyle.setProperty('--col-right-w', Math.max(240, Math.min(580, Number(lay.rightWidth) || 340)) + 'px');
    const maxW = Number(lay.scriptMaxW) || 1400;
    rootStyle.setProperty('--script-max-w', maxW >= 1360 ? '100%' : `${Math.max(600, maxW)}px`);
    const topH = Number(lay.topHeight) || 0;
    const cueStripEl = el('liveCueStrip');
    if (topH >= 72) {
      rootStyle.setProperty('--hud-height', `${Math.min(280, topH)}px`);
      if (cueStripEl) cueStripEl.classList.add('custom-h');
    } else {
      rootStyle.removeProperty('--hud-height');
      if (cueStripEl) cueStripEl.classList.remove('custom-h');
    }

    const d = lay.density || 'normal';
    if (d === 'compact') {
      rootStyle.setProperty('--card-pad-y', '6px');
      rootStyle.setProperty('--card-pad-x', '10px');
      rootStyle.setProperty('--card-gap', '4px');
    } else if (d === 'spacious') {
      rootStyle.setProperty('--card-pad-y', '14px');
      rootStyle.setProperty('--card-pad-x', '16px');
      rootStyle.setProperty('--card-gap', '11px');
    } else {
      rootStyle.setProperty('--card-pad-y', '10px');
      rootStyle.setProperty('--card-pad-x', '12px');
      rootStyle.setProperty('--card-gap', '7px');
    }

    document.body.classList.toggle('hide-left', lay.showLeft === false);
    document.body.classList.toggle('hide-right', lay.showRight === false);
    document.body.classList.toggle('hide-inline-cues', lay.showInlineCues === false);
    document.body.classList.toggle('tablet-split', Boolean(lay.tabletSplit));
  }

  function bindColResizer(resizerEl, side) {
    if (!resizerEl) return;
    resizerEl.addEventListener('pointerdown', (e) => {
      if (window.innerWidth <= 980 && !document.body.classList.contains('tablet-split')) return;
      e.preventDefault();
      try { resizerEl.setPointerCapture(e.pointerId); } catch {}
      resizerEl.classList.add('dragging');
      const startX = e.clientX;
      const lay = cfg.layout || { ...DEFAULT_CFG.layout };
      const startW = side === 'left' ? (Number(lay.leftWidth) || 250) : (Number(lay.rightWidth) || 340);

      const onMove = (ev) => {
        const dx = ev.clientX - startX;
        if (side === 'left') {
          const w = Math.max(170, Math.min(440, Math.round(startW + dx)));
          lay.leftWidth = w;
          document.documentElement.style.setProperty('--col-left-w', w + 'px');
        } else {
          const w = Math.max(240, Math.min(580, Math.round(startW - dx)));
          lay.rightWidth = w;
          document.documentElement.style.setProperty('--col-right-w', w + 'px');
        }
      };
      const onUp = () => {
        resizerEl.classList.remove('dragging');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        cfg.layout = lay;
        saveCfg();
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
    resizerEl.addEventListener('dblclick', () => {
      cfg.layout = cfg.layout || { ...DEFAULT_CFG.layout };
      if (side === 'left') cfg.layout.leftWidth = 250;
      else cfg.layout.rightWidth = 340;
      saveCfg();
      applyLayoutPrefs();
      toast('Ширина панели сброшена.');
    });
  }

  function bindRowResizer(resizerEl) {
    if (!resizerEl) return;
    resizerEl.addEventListener('pointerdown', (e) => {
      if (window.innerWidth <= 980) return;
      e.preventDefault();
      try { resizerEl.setPointerCapture(e.pointerId); } catch {}
      resizerEl.classList.add('dragging');
      const startY = e.clientY;
      const strip = el('liveCueStrip');
      const lay = cfg.layout || { ...DEFAULT_CFG.layout };
      const startH = (Number(lay.topHeight) >= 72) ? Number(lay.topHeight) : (strip ? strip.getBoundingClientRect().height : 120);
      const onMove = (ev) => {
        const dy = ev.clientY - startY;
        const h = Math.max(72, Math.min(260, Math.round(startH + dy)));
        lay.topHeight = h;
        document.documentElement.style.setProperty('--hud-height', h + 'px');
        if (strip) strip.classList.add('custom-h');
      };
      const onUp = () => {
        resizerEl.classList.remove('dragging');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
        cfg.layout = lay;
        saveCfg();
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    });
    resizerEl.addEventListener('dblclick', () => {
      cfg.layout = cfg.layout || { ...DEFAULT_CFG.layout };
      cfg.layout.topHeight = 0;
      saveCfg();
      applyLayoutPrefs();
      toast('Высота верхней панели сброшена (Авто).');
    });
  }

  function applyFontScale() {
    const val = Math.max(13, Math.min(22, Number(cfg.fontScale) || 15.5));
    cfg.fontScale = val;
    document.documentElement.style.setProperty('--script-font-size', val + 'px');
    const lbl = el('fontScaleVal');
    if (lbl) lbl.textContent = val + 'px';
  }

  function stripStageDirections(str) {
    return String(str || '').replace(/\*\([^)]*\)\*|\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function rebuildWordWeights() {
    wordDocFreq = new Map();
    const total = Math.max(1, state.script.length);
    state.script.forEach((l) => {
      const spokenText = l.isAction ? '' : stripStageDirections(l.text);
      const toks = tokenize(spokenText);
      const phons = toks.map(phoneticRu);
      l._tokens = toks;
      l._phons = phons;
      l._stems = toks.map((w) => w.slice(0, 4));
      l._openingPhons = phons.slice(0, 5);
      l._wordCount = spokenText ? spokenText.split(/\s+/).filter(Boolean).length : 0;
      const bg = new Set();
      for (let i = 0; i < phons.length - 1; i++) {
        if (phons[i] && phons[i + 1]) bg.add(`${phons[i]}_${phons[i + 1]}`);
      }
      l._bigrams = bg;
      const uniq = new Set(toks);
      uniq.forEach((w) => wordDocFreq.set(w, (wordDocFreq.get(w) || 0) + 1));
    });
    wordDocFreq._total = total;
  }

  function wordWeight(w) {
    const df = wordDocFreq.get(w) || 1;
    const total = wordDocFreq._total || 10;
    const boost = typeof customGlossarySet !== 'undefined' && customGlossarySet.has(w) ? 1.45 : 1.0;
    return Math.min(2.8, (0.8 + Math.log((total + 1) / (df + 0.5)) * 0.65) * boost);
  }

  function toast(msg, ms = 3200) {
    const wrap = el('toastWrap');
    if (!wrap) return;
    while (wrap.children.length >= 2) wrap.firstElementChild.remove();
    const div = document.createElement('div');
    div.className = 'toast';
    div.textContent = msg;
    wrap.appendChild(div);
    setTimeout(() => div.remove(), ms);
  }

  function closeModal(id) { el(id).classList.remove('open'); }
  window.closeModal = closeModal;
  function openModal(id) { el(id).classList.add('open'); }

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        if (backdrop.id === 'authGateModal' && document.body.classList.contains('auth-locked')) return;
        backdrop.classList.remove('open');
      }
    });
  });

  async function ensureAudioCtxRunning() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted') {
      await audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(type = 'standby') {
    if (cfg.silentMode) {
      if (type === 'urgent' && navigator.vibrate) navigator.vibrate([160, 80, 160]);
      return;
    }
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted') audioCtx.resume().catch(() => {});
      const seq = type === 'urgent' ? [880, 660, 880] : type === 'go' ? [660, 880] : [520];
      seq.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = type === 'urgent' ? 'square' : 'sine';
        osc.frequency.value = freq;
        g.gain.value = 0.08;
        osc.connect(g);
        g.connect(audioCtx.destination);
        const start = audioCtx.currentTime + i * 0.13;
        osc.start(start);
        osc.stop(start + 0.1);
      });
      if (navigator.vibrate) navigator.vibrate(type === 'urgent' ? [220, 80, 220] : 85);
    } catch {}
  }

  function flashScreen(kind = 'cue') {
    const cls = kind === 'urgent' ? 'flash-urgent' : 'flash-cue';
    document.body.classList.remove('flash-urgent', 'flash-cue');
    void document.body.offsetWidth;
    document.body.classList.add(cls);
  }

  async function requestWakeLockSafe() {
    if (!('wakeLock' in navigator)) return null;
    try {
      const wl = await navigator.wakeLock.request('screen');
      wl.addEventListener('release', () => { wakeLock = null; });
      return wl;
    } catch { return null; }
  }

  async function unlockAudioAndWake() {
    wakeLockWanted = true;
    try {
      if (!wakeLock) wakeLock = await requestWakeLockSafe();
      if (!cfg.silentMode) {
        await ensureAudioCtxRunning();
        playTone('standby');
      }
      el('unlockAudioBtn').className = wakeLock ? 'success' : '';
      el('unlockAudioBtn').innerHTML = wakeLock ? '<svg class="ic"><use href="#ic-sun"/></svg> Экран не гаснет' : '<svg class="ic"><use href="#ic-sun"/></svg> Экран';
      toast(wakeLock ? 'Экран удерживается включённым (без звука).' : 'Удержание экрана не поддерживается этим браузером.');
    } catch (e) {
      toast('Ошибка удержания экрана: ' + e.message);
    }
  }

  document.addEventListener('visibilitychange', async () => {
    if (document.visibilityState === 'hidden') {
      lastHiddenAt = Date.now();
      return;
    }
    if (document.visibilityState === 'visible') {
      const sleptMs = lastHiddenAt ? Date.now() - lastHiddenAt : 0;
      if (!wakeLock && (typeof wakeLockWanted !== 'undefined' && wakeLockWanted || (el('unlockAudioBtn') && el('unlockAudioBtn').className === 'success'))) {
        wakeLock = await requestWakeLockSafe();
      }
      if (audioCtx && (audioCtx.state === 'suspended' || audioCtx.state === 'interrupted')) {
        audioCtx.resume().catch(() => {});
      }
      if (cfg.appMode === 'TEAM') {
        if (isCloudOnline) pullLatestRoomFromCloud();
        else if (!cfg.supabaseUrl && networkOnline && (!mqttClient || !mqttConnected || sleptMs > 12000)) {
          startMqttRelaySync();
        }
      }
    }
  });

  if (navigator.getBattery) {
    navigator.getBattery().then((bat) => {
      const upd = () => {
        const pct = Math.round(bat.level * 100);
        const badge = el('batteryBadge');
        if (pct <= 20 && !bat.charging) {
          badge.style.display = 'inline-flex';
          badge.style.color = '#ff8a82';
          badge.textContent = `[Низкий заряд] ${pct}% — питание!`;
        } else {
          badge.style.display = 'none';
        }
      };
      upd();
      bat.addEventListener('levelchange', upd);
      bat.addEventListener('chargingchange', upd);
    }).catch(() => {});
  }

  // Живой замок от кармана
  let pocketHoldTimer = null;
  function updatePocketOverlayContent() {
    const curIdx = getLineIndexById(state.currentLineId);
    const cur = state.script[curIdx];
    el('pocketNowText').textContent = cur ? `Сейчас #${cur.id}: ${cur.text.slice(0, 120)}` : 'Сценарий синхронизируется.';
    const area = el('pocketCuesArea');
    area.innerHTML = '';
    if (cur && cur.cues) {
      cur.cues.filter((c) => deptFilter === 'ALL' || c.dept === deptFilter).forEach((c) => {
        const d = document.createElement('div');
        d.className = 'pocket-cue-box go';
        d.textContent = ` GO [${DEPT_LABELS[c.dept] || c.dept}]: ${c.text}`;
        area.appendChild(d);
      });
    }
    const nextLine = getNextActiveLine(curIdx);
    if (nextLine && nextLine.cues) {
      nextLine.cues.filter((c) => deptFilter === 'ALL' || c.dept === deptFilter).slice(0, 2).forEach((c) => {
        const d = document.createElement('div');
        d.className = 'pocket-cue-box standby';
        d.textContent = ` STANDBY [${DEPT_LABELS[c.dept] || c.dept}]: ${c.text}`;
        area.appendChild(d);
      });
    }
  }

  el('pocketLockBtn').onclick = () => {
    updatePocketOverlayContent();
    el('pocketClock').textContent = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    el('pocketOverlay').classList.add('open');
  };
  const unlockBtn = el('pocketUnlockBtn');
  unlockBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    unlockBtn.classList.add('holding');
    el('pocketUnlockLabel').textContent = 'Держите…';
    pocketHoldTimer = setTimeout(() => {
      el('pocketOverlay').classList.remove('open');
      unlockBtn.classList.remove('holding');
      el('pocketUnlockLabel').textContent = 'Удерживайте 1 сек для разблокировки';
    }, 900);
  });
  const cancelPocketHold = () => {
    if (pocketHoldTimer) { clearTimeout(pocketHoldTimer); pocketHoldTimer = null; }
    unlockBtn.classList.remove('holding');
    el('pocketUnlockLabel').textContent = 'Удерживайте 1 сек для разблокировки';
  };
  unlockBtn.addEventListener('pointerup', cancelPocketHold);
  unlockBtn.addEventListener('pointerleave', cancelPocketHold);
  unlockBtn.addEventListener('pointercancel', cancelPocketHold);

  function detectDeviceLabel() {
    const ua = navigator.userAgent || '';
    if (/iPhone/i.test(ua)) return 'iPhone';
    if (/iPad|Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return 'iPad';
    if (/Android/i.test(ua)) return 'Android';
    if (/Macintosh|Mac OS/i.test(ua)) return 'Mac';
    if (/Windows/i.test(ua)) return 'Windows';
    return 'Web';
  }

  let liveBatteryPct = null;
  if (navigator.getBattery) {
    navigator.getBattery().then((bat) => {
      liveBatteryPct = Math.round((bat.level || 0) * 100);
      bat.addEventListener('levelchange', () => { liveBatteryPct = Math.round((bat.level || 0) * 100); });
    }).catch(() => {});
  }

  function detectNetLabel() {
    if (lanWsConnected) return 'LAN Wi-Fi';
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (c && c.effectiveType) return String(c.effectiveType).toUpperCase();
    return networkOnline ? 'Онлайн' : 'Офлайн';
  }

  function getMyProfileEntry() {
    return {
      cid: CLIENT_ID,
      did: DEVICE_ID,
      name: (cfg.userName || 'Участник').trim(),
      role: cfg.role || 'ALL',
      device: detectDeviceLabel(),
      canControl: canControlShow(),
      isHost: isPeerHost,
      isListening: isListening,
      haState: haState,
      masterEpoch: state.masterEpoch || 1,
      batteryPct: liveBatteryPct,
      netType: detectNetLabel(),
      joinedAt: myJoinedAt,
    };
  }

  function updateCrewCountBadges() {
    const count = Math.max(1, onlineRoster.length || (isCloudOnline ? supaPresenceCount : onlinePeersCount) || 1);
    if (el('crewCountBadge')) el('crewCountBadge').textContent = String(count);
    if (el('rosterCountLabel')) el('rosterCountLabel').textContent = String(count);
    if (el('shareModal') && el('shareModal').classList.contains('open')) renderCrewRoster();
  }

  function applyAppModeUI() {
    const isSolo = cfg.appMode === 'SOLO';
    document.body.classList.toggle('solo-mode', isSolo);
    el('btnModeSolo').classList.toggle('active', isSolo);
    el('btnModeTeam').classList.toggle('active', !isSolo);
    if (el('audioProfilePill')) el('audioProfilePill').textContent = PROFILE_LABELS[cfg.audioProfile] || ' Зал';
    updatePermUI();
    if (isSolo) {
      onlineRoster = [getMyProfileEntry()];
      updateConnectionUI('local', 'Solo');
    } else if (isCloudOnline) {
      updateConnectionUI('online', `Облако · ${Math.max(1, onlineRoster.length || supaPresenceCount)}`);
    } else if (mqttConnected) {
      updateConnectionUI('online', `Онлайн · ${Math.max(1, onlineRoster.length || onlinePeersCount)}`);
    } else if (lanWsConnected) {
      updateConnectionUI('online', `LAN · ${Math.max(1, onlineRoster.length || onlinePeersCount)}`);
    } else if (mqttConnecting) {
      updateConnectionUI('connecting', 'Подключение…');
    } else if (isPeerConnected) {
      updateConnectionUI('online', `Онлайн · ${Math.max(1, onlineRoster.length || onlinePeersCount)}`);
    } else if (peerStatus === 'waiting_host') {
      updateConnectionUI('connecting', 'Ждём ведущего…');
    } else if (peerStatus === 'connecting') {
      updateConnectionUI('connecting', 'Подключение…');
    } else {
      updateConnectionUI(networkOnline ? 'local' : 'offline', networkOnline ? 'Локально' : 'Офлайн');
    }
    updateCrewCountBadges();
  }

  function updatePermUI() {
    const ctrl = canControlShow();
    document.body.classList.toggle('role-crew', cfg.appMode === 'TEAM' && !ctrl);
    el('overridePermBtn').className = ctrl ? 'success' : 'warn';
    el('overridePermBtn').innerHTML = ctrl ? '<svg class="ic"><use href="#ic-shield"/></svg> Упр.' : '<svg class="ic"><use href="#ic-lock"/></svg> Чтен.';
    el('prevLineBtn').disabled = !ctrl;
    el('nextLineBtn').disabled = !ctrl;
    el('modeToggleBtn').disabled = !ctrl;
    el('stopAiBtn').disabled = !ctrl;
    if (el('stopAiToolsBtn')) el('stopAiToolsBtn').disabled = !ctrl;
    const canUndo = ctrl && jumpHistory.length > 0;
    el('undoJumpBtn').disabled = !canUndo;
    if (el('undoToolsBtn')) el('undoToolsBtn').disabled = !canUndo;
    el('resetCuesBtn').disabled = !ctrl;
    el('addLineQuickBtn').disabled = !ctrl;
    el('myRoleSelect').value = cfg.role;
    const roleName = DEPT_LABELS[cfg.role] || cfg.role;
    if (el('profileChipBtn')) el('profileChipBtn').innerHTML = `<svg class="ic"><use href="#ic-user"/></svg> <span class="prof-lbl">${escapeHtml(cfg.userName || 'Оператор')} · ${escapeHtml(roleName)}</span>`;
  }

  function setDeptFilter(dept) {
    deptFilter = dept || 'ALL';
    document.querySelectorAll('.dept-tab').forEach((t) => t.classList.toggle('active', t.dataset.dept === deptFilter));
  }

  function flushPersistLocalSnapshot() {
    if (persistTimerId) { clearTimeout(persistTimerId); persistTimerId = null; }
    const map = loadLocalEvents();
    const safeMessages = state.messages.slice(-80).map((m) => ({
      ...m,
      audio_url: m.audio_url && m.audio_url.startsWith('data:') ? '' : (m.audio_url || ''),
    }));
    const snap = {
      code: state.code,
      roomPin: state.roomPin,
      directorPinHash: state.directorPinHash || '',
      title: state.title,
      currentLineId: state.currentLineId,
      controlMode: state.controlMode,
      stateVersion: state.stateVersion,
      masterEpoch: state.masterEpoch || 1,
      stateSeq: state.stateSeq || 1,
      masterId: state.masterId || DEVICE_ID,
      masterName: state.masterName || cfg.userName || 'Режиссёр',
      showHold: typeof showHold !== 'undefined' ? Boolean(showHold) : false,
      aiCooldownUntil: state.aiCooldownUntil,
      blockStartedAt: state.blockStartedAt,
      activeSuggestion: state.activeSuggestion,
      listenerId: state.listenerId,
      listenerName: state.listenerName,
      listenerLeaseUntil: state.listenerLeaseUntil,
      skippedLines: state.skippedLines,
      script: serializeScriptClean(state.script),
      firedCues: state.firedCues,
      ackedCues: state.ackedCues,
      standbyReady: state.standbyReady,
      messages: safeMessages,
      updatedAt: Date.now(),
    };
    saveRoomStateToIdb(state.code, snap);
    map[state.code] = snap;
    const keys = Object.keys(map).sort((a, b) => (map[b].updatedAt || 0) - (map[a].updatedAt || 0));
    if (keys.length > 3) {
      keys.slice(3).forEach((oldKey) => { if (oldKey !== state.code) delete map[oldKey]; });
    }
    saveLocalEvents(map);
  }

  function persistLocalSnapshot(immediate = false) {
    if (immediate) { flushPersistLocalSnapshot(); return; }
    if (persistTimerId) return;
    persistTimerId = setTimeout(flushPersistLocalSnapshot, 1200);
  }

  function applyRemoteRoomState(row, source = 'cloud') {
    if (!row) return;
    if (row.sender_cid && row.sender_cid === CLIENT_ID && source !== 'init') return;
    const incomingEpoch = Number(row.master_epoch ?? row.masterEpoch ?? 0);
    const incomingSeq = Number(row.state_seq ?? row.stateSeq ?? 0);
    const incomingVer = Number(row.state_version ?? row.stateVersion ?? 0);
    const forceAccept = Boolean(row._forceSync);
    if (source !== 'init' && !forceAccept) {
      if (incomingEpoch && state.masterEpoch) {
        if (compareOrder(incomingEpoch, incomingSeq, state.masterEpoch, state.stateSeq) < 0) return;
      } else if (incomingVer && incomingVer < state.stateVersion) {
        return;
      }
    }
    if (incomingEpoch > (state.masterEpoch || 1) && (row.master_id || '') !== DEVICE_ID && haState === 'ACTIVE_MASTER') {
      demoteToObserver(incomingEpoch, row.master_name || 'Резервный пульт');
    }

    const incomingListener = row.listener_id ?? row.listenerId ?? '';
    const incomingLease = Number(row.listener_lease_until ?? row.listenerLeaseUntil ?? 0);
    if (isListening && cfg.appMode === 'TEAM' && incomingListener && incomingListener !== CLIENT_ID && incomingLease > Date.now()) {
      stopListening(false);
      toast(`Микрофон перехвачен устройством «${row.listener_name || 'Коллега'}» — ваш слушатель остановлен.`, 5000);
    }

    const prevLineId = state.currentLineId;
    state.title = row.title ?? state.title;
    if (source !== 'init' || !effectiveUrlPin) {
      if (row.room_pin !== undefined) state.roomPin = String(row.room_pin || '');
      else if (row.roomPin !== undefined) state.roomPin = String(row.roomPin || '');
    }
    if (row.director_pin_hash !== undefined) state.directorPinHash = String(row.director_pin_hash || '');
    else if (row.directorPinHash !== undefined) state.directorPinHash = String(row.directorPinHash || '');
    state.currentLineId = Number(row.current_line_id ?? row.currentLineId ?? state.currentLineId);
    state.controlMode = row.control_mode ?? row.controlMode ?? state.controlMode;
    if (incomingEpoch >= 1) state.masterEpoch = incomingEpoch;
    if (incomingSeq >= 1) state.stateSeq = incomingSeq;
    if (row.master_id) state.masterId = row.master_id;
    if (row.master_name) state.masterName = row.master_name;
    state.stateVersion = incomingVer || ((state.masterEpoch || 1) * 1e13 + (state.stateSeq || 1));
    if (row.show_hold !== undefined && typeof applyShowHoldState === 'function') {
      applyShowHoldState(Boolean(row.show_hold), false);
    }
    state.aiCooldownUntil = Number(row.ai_cooldown_until ?? row.aiCooldownUntil ?? 0);
    if (typeof row.block_elapsed_ms === 'number' && row.block_elapsed_ms >= 0) {
      state.blockStartedAt = Date.now() - Number(row.block_elapsed_ms);
    } else {
      state.blockStartedAt = Number(row.block_started_at ?? row.blockStartedAt ?? state.blockStartedAt);
    }
    state.activeSuggestion = row.active_suggestion ?? row.activeSuggestion ?? null;
    state.listenerId = incomingListener;
    state.listenerName = row.listener_name ?? row.listenerName ?? '';
    state.listenerLeaseUntil = incomingLease;
    if (Array.isArray(row.skipped_lines)) state.skippedLines = row.skipped_lines;
    else if (Array.isArray(row.skippedLines)) state.skippedLines = row.skippedLines;
    if (Array.isArray(row.script_json)) { state.script = row.script_json; rebuildWordWeights(); }
    else if (Array.isArray(row.script)) { state.script = row.script; rebuildWordWeights(); }
    if (Array.isArray(row.fired_cues)) state.firedCues = row.fired_cues;
    else if (Array.isArray(row.firedCues)) state.firedCues = row.firedCues;
    if (Array.isArray(row.acked_cues)) state.ackedCues = row.acked_cues;
    else if (Array.isArray(row.ackedCues)) state.ackedCues = row.ackedCues;
    if (Array.isArray(row.standby_ready)) state.standbyReady = row.standby_ready;
    else if (Array.isArray(row.standbyReady)) state.standbyReady = row.standbyReady;
    if (typeof row.live_wps === 'number' && row.live_wps >= 1.4 && row.live_wps <= 4.5) {
      liveWordsPerSec = row.live_wps;
    }
    if (typeof row.active_word_ratio === 'number' && !isListening) {
      activeLineCompletionRatio = Math.max(0, Math.min(1, row.active_word_ratio));
    }

    persistLocalSnapshot();
    renderAll();
    if (prevLineId !== state.currentLineId && source !== 'init' && autoScroll && Date.now() >= userBrowseUntil) {
      scrollToActiveCue(true);
    }
    if (source !== 'init') checkAndTriggerCues(false);
  }

  function buildCompactRoomPayload(patch = {}, includeScript = false) {
    const localPin = state.directorPin || (cfg.directorPins && cfg.directorPins[state.code]) || '';
    const dHash = state.directorPinHash || (localPin ? hashDirectorPin(state.code, localPin) : '');
    const payload = {
      sender_cid: CLIENT_ID,
      code: state.code,
      room_pin: state.roomPin || '',
      director_pin_hash: dHash,
      title: state.title,
      current_line_id: state.currentLineId,
      control_mode: state.controlMode,
      state_version: state.stateVersion,
      master_epoch: state.masterEpoch || 1,
      state_seq: state.stateSeq || 1,
      master_id: state.masterId || DEVICE_ID,
      master_name: state.masterName || cfg.userName || 'Режиссёр',
      ai_cooldown_until: state.aiCooldownUntil,
      block_started_at: state.blockStartedAt,
      block_elapsed_ms: Math.max(0, Date.now() - (state.blockStartedAt || Date.now())),
      active_suggestion: state.activeSuggestion,
      listener_id: state.listenerId,
      listener_name: state.listenerName,
      listener_lease_until: state.listenerLeaseUntil,
      skipped_lines: state.skippedLines,
      fired_cues: state.firedCues,
      acked_cues: state.ackedCues,
      standby_ready: state.standbyReady,
      show_hold: typeof showHold !== 'undefined' ? Boolean(showHold) : false,
      live_wps: Number((liveWordsPerSec || 2.5).toFixed(2)),
      active_word_ratio: Number((activeLineCompletionRatio || 0).toFixed(2)),
      updated_by: cfg.userName || cfg.role,
      ...patch,
    };
    if (includeScript) payload.script_json = state.script;
    return payload;
  }

  function broadcastPeerPacket(pkt) {
    if (isPeerHost) {
      peerConns.forEach((conn) => {
        if (conn && conn.open) {
          try { conn.send(pkt); } catch {}
        }
      });
    } else if (peerHostConn && peerHostConn.open) {
      try { peerHostConn.send(pkt); } catch {}
    }
  }

  async function publishMqttScriptIfNeeded(force = false) {
    if (!mqttConnected || !mqttTopicBase || haState !== 'ACTIVE_MASTER') return;
    const h = computeScriptFingerprint(JSON.stringify(serializeScriptClean(state.script)));
    if (!force && h === lastPublishedScriptHash) return;
    lastPublishedScriptHash = h;
    const packed = await compressJsonToB64(state.script);
    mqttPublish(`${mqttTopicBase}/script`, {
      sender_cid: CLIENT_ID,
      master_epoch: state.masterEpoch || 1,
      state_version: state.stateVersion,
      script_hash: h,
      title: state.title,
      gz: packed.gz,
      data: packed.data,
    }, true);
  }

  function publishMqttChatSnapshot() {
    if (!mqttConnected || !mqttTopicBase) return;
    const snap = state.messages
      .filter((m) => m.kind !== 'SYSTEM')
      .slice(-25)
      .map((m) => ({
        ...m,
        audio_url: m.audio_url && m.audio_url.startsWith('data:') ? '' : (m.audio_url || ''),
      }));
    mqttPublish(`${mqttTopicBase}/chat`, { sender_cid: CLIENT_ID, messages: snap }, true);
  }

  function applyAtomicCueFlag(kind, cueId, active, shouldRelayState = false) {
    const isStandby = kind === 'STANDBY';
    const arr = isStandby ? state.standbyReady : state.ackedCues;
    const has = arr.includes(cueId);
    if (active && !has) arr.push(cueId);
    else if (!active && has) {
      if (isStandby) state.standbyReady = state.standbyReady.filter((x) => x !== cueId);
      else state.ackedCues = state.ackedCues.filter((x) => x !== cueId);
    }
    if (active && !isStandby) {
      surfacedMissedCues = surfacedMissedCues.filter((c) => c.id !== cueId);
      if (typeof evaluateAutomationRules === 'function') evaluateAutomationRules('ACK', cueId);
    }
    document.querySelectorAll(`.cue-chip[data-ack-id="${cueId}"]`).forEach((chip) => {
      chip.classList.toggle('acked', active && !isStandby);
    });
    renderBanners();
    if (sideTab === 'CUES') renderSideFeed();
    persistLocalSnapshot();
    if (shouldRelayState && canControlShow()) {
      bumpStateVersion();
      pushRoomState({}, false);
    }
  }

  function applyAtomicCuePatch(patch, shouldRelay = false) {
    if (!patch || patch.lineId == null || !patch.op) return;
    const line = state.script.find((l) => l.id === patch.lineId);
    if (!line) return;
    if (!Array.isArray(line.cues)) line.cues = [];
    const cueObj = patch.cue || {};
    const dept = safeDept(cueObj.dept || 'SOUND');
    if (patch.op === 'add' && cueObj.text) {
      const id = cueObj.id || `c_${line.id}_${Date.now().toString(36)}`;
      if (!line.cues.some((c) => c.id === id)) {
        const entry = { id, dept, text: String(cueObj.text).trim(), techNote: String(cueObj.techNote || '').trim() };
        if (cueObj.hwAction && typeof cueObj.hwAction === 'object') entry.hwAction = cueObj.hwAction;
        line.cues.push(entry);
      }
    } else if (patch.op === 'update' && cueObj.id) {
      const target = line.cues.find((c) => c.id === cueObj.id);
      if (target) {
        target.dept = dept;
        target.text = String(cueObj.text || target.text).trim();
        target.techNote = String(cueObj.techNote || '').trim();
        if (cueObj.hwAction && typeof cueObj.hwAction === 'object') target.hwAction = cueObj.hwAction;
        else delete target.hwAction;
      }
    } else if (patch.op === 'delete' && cueObj.id) {
      line.cues = line.cues.filter((c) => c.id !== cueObj.id);
      state.ackedCues = state.ackedCues.filter((x) => x !== cueObj.id);
      state.standbyReady = state.standbyReady.filter((x) => x !== cueObj.id);
    }
    renderedScriptSig = '';
    persistLocalSnapshot();
    renderCueHud();
    renderScript();
    if (sideTab === 'CUES') renderSideFeed();
    logShowEvent('CUE_PATCH', `${patch.op} ${DEPT_LABELS[dept] || dept} (Q${String(line.id).padStart(3, '0')})${patch.updatedBy ? ' · ' + patch.updatedBy : ''}`);

    if (shouldRelay && cfg.appMode === 'TEAM') {
      const packet = { ...patch, updatedBy: cfg.userName || DEPT_LABELS[cfg.role] || 'Цех', ts: Date.now() };
      publishRoomEvent('cue_patch', { patch: packet });
      if (haState === 'ACTIVE_MASTER' && mqttConnected && mqttTopicBase) publishMqttScriptIfNeeded(true);
    } else if (!shouldRelay && haState === 'ACTIVE_MASTER' && mqttConnected && mqttTopicBase) {
      publishMqttScriptIfNeeded(true);
    }
  }

  async function pushRoomState(patch = {}, includeScript = false) {
    if (cfg.appMode === 'TEAM' && haState === 'DEMOTED_OBSERVER') return;
    const payload = buildCompactRoomPayload(patch, includeScript);

    persistLocalSnapshot();
    if (bcChannel) bcChannel.postMessage({ type: 'room_state', payload });
    if (cfg.appMode === 'SOLO') return;

    if (mqttConnected && mqttTopicBase) {
      const mqttCompact = buildCompactRoomPayload(patch, false);
      mqttPublish(`${mqttTopicBase}/state`, mqttCompact, true);
      mqttPublish(`${mqttTopicBase}/evt`, {
        type: 'line_go',
        sender_cid: CLIENT_ID,
        msg_id: safeUuid(),
        line_id: state.currentLineId,
        master_epoch: state.masterEpoch || 1,
        state_seq: state.stateSeq || 1,
        state_version: state.stateVersion,
        control_mode: state.controlMode,
        block_started_at: state.blockStartedAt,
        block_elapsed_ms: Math.max(0, Date.now() - (state.blockStartedAt || Date.now())),
        live_wps: mqttCompact.live_wps,
        active_word_ratio: mqttCompact.active_word_ratio,
      }, false);
      if (includeScript) publishMqttScriptIfNeeded(true);
    }
    if (isPeerConnected) {
      broadcastPeerPacket({ type: 'room_state', payload });
    }
    if (lanWs && lanWs.readyState === WebSocket.OPEN) {
      const rHash = computeRoomTopicBase(state.code, state.roomPin || '');
      encryptRoomEnvelope({ type: 'room_state', sender_cid: CLIENT_ID, payload }).then((encPayload) => {
        try {
          if (lanWs && lanWs.readyState === WebSocket.OPEN) {
            lanWs.send(JSON.stringify({
              type: 'pub',
              room_hash: rHash,
              topic: `${rHash}/state`,
              epoch: state.masterEpoch || 1,
              payload: encPayload,
              retain: true,
              msg_id: safeUuid(),
            }));
          }
        } catch {}
      });
      if (includeScript && haState === 'ACTIVE_MASTER') {
        publishLanScriptAndRules();
      }
    }
    if (supaChannel && isCloudOnline) {
      supaChannel.send({ type: 'broadcast', event: 'room_state', payload }).catch(() => {});
    }
    if (supabaseClient && isCloudOnline && networkOnline) {
      try {
        // Тяжёлый script_json вынесен в отдельную не-Realtime таблицу public.room_scripts
        const lightPayload = { ...payload };
        delete lightPayload.script_json;
        const { error } = await supabaseClient.from('rooms').upsert(lightPayload, { onConflict: 'code' });
        if (error) console.warn('Supabase upsert error:', error.message);
        if (includeScript) {
          await supabaseClient.from('room_scripts').upsert({
            room_code: state.code,
            schema_version: 15,
            title: state.title,
            script_json: serializeScriptClean(state.script),
          }, { onConflict: 'room_code' });
        }
      } catch (e) { console.warn('Supabase upsert failed:', e); }
    }
  }

  async function renewListenerLeaseOnly() {
    state.listenerId = CLIENT_ID;
    state.listenerName = cfg.userName || cfg.role;
    state.listenerLeaseUntil = Date.now() + 20000;
    const leasePatch = {
      listener_id: state.listenerId,
      listener_name: state.listenerName,
      listener_lease_until: state.listenerLeaseUntil,
    };
    if (bcChannel) bcChannel.postMessage({ type: 'lease', payload: leasePatch });
    if (cfg.appMode === 'SOLO') return;
    if (mqttConnected && mqttTopicBase) mqttPublish(`${mqttTopicBase}/evt`, { type: 'lease', sender_cid: CLIENT_ID, payload: leasePatch }, false);
    if (isPeerConnected) broadcastPeerPacket({ type: 'lease', payload: leasePatch });

    if (supaChannel && isCloudOnline) {
      supaChannel.send({ type: 'broadcast', event: 'lease', payload: leasePatch }).catch(() => {});
    }
    if (supabaseClient && isCloudOnline && networkOnline) {
      try {
        const { error } = await supabaseClient.from('rooms').update(leasePatch).eq('code', state.code);
        if (error) console.warn('Lease update error:', error.message);
      } catch {}
    }
  }

  async function pullLatestRoomFromCloud() {
    if (!supabaseClient || cfg.appMode === 'SOLO') return;
    try {
      const { data, error } = await supabaseClient.from('rooms').select('*').eq('code', state.code).maybeSingle();
      if (error) return;
      if (data) {
        const cloudVer = Number(data.state_version || 0);
        if (cloudVer > state.stateVersion) {
          applyRemoteRoomState(data, 'cloud');
          toast('Состояние комнаты обновлено после восстановления связи.');
        } else if (state.stateVersion > cloudVer && canControlShow()) {
          await pushRoomState();
          toast(`Синхронизация: локальные изменения (v${state.stateVersion}) отправлены в облако.`);
        }
      }
      await flushOfflineQueue();
    } catch {}
  }

  async function flushOfflineQueue() {
    if (!offlineQueue.length || !supabaseClient || !isCloudOnline || !networkOnline) return;
    const pending = [...offlineQueue];
    offlineQueue = [];
    saveOfflineQueue(offlineQueue);
    for (const msg of pending) {
      try {
        const { error } = await supabaseClient.from('messages').insert({
          id: msg.id,
          room_code: msg.room_code,
          sender_name: msg.sender_name,
          sender_role: msg.sender_role,
          target_role: msg.target_role,
          priority: msg.priority,
          kind: msg.kind,
          text_content: msg.text_content,
          audio_path: msg.audio_path || null,
          audio_url: msg.audio_url || null,
          audio_mime: msg.audio_mime || null,
          duration_ms: msg.duration_ms || 0,
        });
        if (error) throw error;
      } catch { offlineQueue.push(msg); }
    }
    saveOfflineQueue(offlineQueue);
  }

  function updateConnectionUI(status, text) {
    el('connDot').className = 'dot ' + status;
    el('connLabel').textContent = `${text} · ${state.code}`;
  }

  window.addEventListener('online', () => {
    networkOnline = true;
    renderBanners();
    if (cfg.appMode === 'TEAM') connectSync();
  });
  window.addEventListener('offline', () => {
    networkOnline = false;
    isCloudOnline = false;
    if (cfg.appMode === 'TEAM') updateConnectionUI('offline', 'Офлайн');
    renderBanners();
    toast('Связь пропала — работаем автономно, изменения дошлются при появлении сети.', 4500);
  });

  function getOrCreateSupabaseClient() {
    const url = cfg.supabaseUrl.trim();
    const anon = cfg.supabaseAnon.trim();
    const pin = cfg.roomPins[state.code] || state.roomPin || '';
    const sig = `${url}|${anon}|${pin}`;
    if (supabaseClient && supabaseClientSig === sig) return supabaseClient;

    if (supabaseClient) {
      try { supabaseClient.removeAllChannels(); } catch {}
      try { supabaseClient.realtime.disconnect(); } catch {}
    }
    supabaseClientSig = sig;
    supabaseClient = window.supabase.createClient(url, anon, {
      global: { headers: { 'x-room-pin': pin } },
    });
    return supabaseClient;
  }

  function cleanupPeerSync() {
    if (peerRetryTimer) { clearTimeout(peerRetryTimer); peerRetryTimer = null; }
    peerConns.forEach((c) => { try { c.close(); } catch {} });
    peerConns.clear();
    peerProfiles.clear();
    if (peerHostConn) { try { peerHostConn.close(); } catch {} peerHostConn = null; }
    if (peerInstance) { try { peerInstance.destroy(); } catch {} peerInstance = null; }
    isPeerConnected = false;
    isPeerHost = false;
    peerStatus = 'idle';
    onlinePeersCount = 1;
    onlineRoster = [getMyProfileEntry()];
  }

  function rebuildPeerRosterAndBroadcast() {
    const map = new Map();
    map.set(CLIENT_ID, getMyProfileEntry());
    peerProfiles.forEach((p) => {
      if (p && p.cid) map.set(p.cid, p);
    });
    onlineRoster = Array.from(map.values());
    onlinePeersCount = Math.max(1, onlineRoster.length);
    if (isPeerConnected) {
      updateConnectionUI('online', `Онлайн · ${onlinePeersCount}`);
      broadcastPeerPacket({ type: 'roster', roster: onlineRoster });
    }
    updateCrewCountBadges();
  }

  let wakeLockWanted = false;
  function broadcastMyHello() {
    if (cfg.appMode !== 'TEAM') return;
    const me = getMyProfileEntry();
    if (mqttConnected && mqttTopicBase) {
      mqttPresenceMap.set(CLIENT_ID, me);
      mqttPublish(`${mqttTopicBase}/p/${CLIENT_ID}`, me, true);
      rebuildMqttRoster();
    }
    if (isPeerHost) {
      rebuildPeerRosterAndBroadcast();
    } else if (peerHostConn && peerHostConn.open) {
      try { peerHostConn.send({ type: 'hello', profile: me }); } catch {}
    }
    if (supaChannel && isCloudOnline) {
      try { supaChannel.track(me); } catch {}
    }
  }

  function toggleRemoteControlPerm(targetCid, nextCanControl) {
    if (!canControlShow() || !targetCid || targetCid === CLIENT_ID) return;
    const pkt = {
      type: 'perm_update',
      sender_cid: CLIENT_ID,
      targetCid,
      canControl: Boolean(nextCanControl),
      grantedBy: cfg.userName || 'Режиссёр',
    };
    if (mqttConnected && mqttTopicBase) mqttPublish(`${mqttTopicBase}/evt`, pkt, false);
    if (isPeerConnected) broadcastPeerPacket(pkt);
    if (supaChannel && isCloudOnline) {
      supaChannel.send({ type: 'broadcast', event: 'perm_update', payload: pkt }).catch(() => {});
    }
    if (mqttPresenceMap.has(targetCid)) {
      mqttPresenceMap.set(targetCid, { ...mqttPresenceMap.get(targetCid), canControl: Boolean(nextCanControl) });
      rebuildMqttRoster();
    }
    peerProfiles.forEach((p, key) => {
      if (p && p.cid === targetCid) peerProfiles.set(key, { ...p, canControl: Boolean(nextCanControl) });
    });
    if (isPeerHost) rebuildPeerRosterAndBroadcast();
    else {
      onlineRoster = onlineRoster.map((u) => (u.cid === targetCid ? { ...u, canControl: Boolean(nextCanControl) } : u));
      updateCrewCountBadges();
    }
    toast(nextCanControl ? 'Права управления выданы участнику.' : 'Участник переведён в режим просмотра.');
  }

  function applyIncomingPermUpdate(pkt) {
    if (!pkt || pkt.targetCid !== CLIENT_ID) return;
    cfg.allowControlOverride = Boolean(pkt.canControl);
    if (!pkt.canControl && cfg.role === 'DIRECTOR') cfg.role = 'ALL';
    saveCfg();
    updatePermUI();
    renderAll();
    broadcastMyHello();
    toast(pkt.canControl
      ? `Режиссёр (${pkt.grantedBy || 'Пульт'}) выдал вам права управления.`
      : `Режиссёр (${pkt.grantedBy || 'Пульт'}) перевёл вас в режим просмотра.`, 4500);
  }

  function handlePeerPacket(pkt, fromConn) {
    if (!pkt || !pkt.type) return;
    if (pkt.type === 'room_state' && pkt.payload) {
      applyRemoteRoomState(pkt.payload, 'cloud');
      if (isPeerHost && fromConn) {
        peerConns.forEach((c) => { if (c !== fromConn && c.open) try { c.send(pkt); } catch {} });
      }
    } else if (pkt.type === 'lease' && pkt.payload) {
      state.listenerId = pkt.payload.listener_id || '';
      state.listenerName = pkt.payload.listener_name || '';
      state.listenerLeaseUntil = Number(pkt.payload.listener_lease_until || 0);
      renderLeaseBadge();
      if (isPeerHost && fromConn) {
        peerConns.forEach((c) => { if (c !== fromConn && c.open) try { c.send(pkt); } catch {} });
      }
    } else if (pkt.type === 'message' && pkt.payload) {
      receiveIncomingMessage(pkt.payload, true);
      if (isPeerHost && fromConn) {
        peerConns.forEach((c) => { if (c !== fromConn && c.open) try { c.send(pkt); } catch {} });
      }
    } else if (pkt.type === 'talking' && pkt.payload) {
      showTalkingIndicator(pkt.payload);
      if (isPeerHost && fromConn) {
        peerConns.forEach((c) => { if (c !== fromConn && c.open) try { c.send(pkt); } catch {} });
      }
    } else if (pkt.type === 'hello' && pkt.profile) {
      if (isPeerHost && fromConn) {
        peerProfiles.set(fromConn.peer, { ...pkt.profile, peerId: fromConn.peer });
        rebuildPeerRosterAndBroadcast();
      }
    } else if (pkt.type === 'roster' && Array.isArray(pkt.roster)) {
      onlineRoster = pkt.roster;
      onlinePeersCount = Math.max(1, onlineRoster.length);
      if (isPeerConnected) updateConnectionUI('online', `Онлайн · ${onlinePeersCount}`);
      updateCrewCountBadges();
    } else if (pkt.type === 'perm_update') {
      applyIncomingPermUpdate(pkt);
      if (isPeerHost && fromConn) {
        peerConns.forEach((c) => { if (c !== fromConn && c.open) try { c.send(pkt); } catch {} });
      }
    } else if (pkt.type === 'msg_ack' && pkt.msgId && pkt.ackBy) {
      applyIncomingMsgAck(pkt.msgId, pkt.ackBy);
      if (isPeerHost && fromConn) {
        peerConns.forEach((c) => { if (c !== fromConn && c.open) try { c.send(pkt); } catch {} });
      }
    } else if (pkt.type === 'peers_count') {
      onlinePeersCount = Math.max(1, Number(pkt.count) || 1);
      if (isPeerConnected) updateConnectionUI('online', `Онлайн · ${onlinePeersCount}`);
      updateCrewCountBadges();
    }
  }

  async function waitForPeerLib(maxMs = 4500) {
    const start = Date.now();
    while (!window.Peer && Date.now() - start < maxMs) {
      await new Promise((r) => setTimeout(r, 150));
    }
    return Boolean(window.Peer);
  }

  function startPeerSync(forceHost = false) {
    cleanupPeerSync();
    if (cfg.appMode !== 'TEAM' || !window.Peer || !networkOnline) {
      applyAppModeUI();
      return;
    }
    const pin = (state.roomPin || cfg.roomPins[state.code] || '0000').replace(/[^a-zA-Z0-9_-]/g, '');
    const hostId = `stagesync-v4-${state.code}-${pin}`;
    const wantHost = forceHost || canControlShow();
    const peerOpts = {
      config: {
        iceServers: [
          { urls: 'stun:stun.l.google.com:19302' },
          { urls: 'stun:stun1.l.google.com:19302' },
          { urls: 'stun:stun2.l.google.com:19302' },
        ],
      },
    };
    peerStatus = 'connecting';
    updateConnectionUI('connecting', 'Подключение…');

    const scheduleRetry = (ms = 2500) => {
      if (peerRetryTimer) clearTimeout(peerRetryTimer);
      peerRetryTimer = setTimeout(() => {
        if (!cfg.supabaseUrl && cfg.appMode === 'TEAM' && networkOnline) startPeerSync();
      }, ms);
    };

    const connectAsClient = () => {
      if (cfg.appMode !== 'TEAM' || cfg.supabaseUrl) return;
      isPeerHost = false;
      peerStatus = 'connecting';
      const clientPeer = new window.Peer(undefined, peerOpts);
      peerInstance = clientPeer;
      clientPeer.on('open', () => {
        const conn = clientPeer.connect(hostId, { reliable: true });
        peerHostConn = conn;
        conn.on('open', () => {
          isPeerConnected = true;
          peerStatus = 'connected';
          conn.send({ type: 'hello', profile: getMyProfileEntry() });
          updateConnectionUI('online', `Онлайн · ${Math.max(1, onlineRoster.length || onlinePeersCount)}`);
          updateCrewCountBadges();
          renderBanners();
        });
        conn.on('data', (pkt) => handlePeerPacket(pkt, conn));
        conn.on('close', () => {
          isPeerConnected = false;
          peerStatus = 'waiting_host';
          updateConnectionUI('connecting', 'Ждём ведущего…');
          scheduleRetry(2500);
        });
        conn.on('error', () => {
          isPeerConnected = false;
          peerStatus = 'waiting_host';
          updateConnectionUI('connecting', 'Ждём ведущего…');
          scheduleRetry(2500);
        });
      });
      clientPeer.on('disconnected', () => {
        try { clientPeer.reconnect(); } catch {}
      });
      clientPeer.on('error', (err) => {
        isPeerConnected = false;
        peerStatus = (err && err.type === 'peer-unavailable') ? 'waiting_host' : 'offline';
        updateConnectionUI(peerStatus === 'waiting_host' ? 'connecting' : 'offline',
          peerStatus === 'waiting_host' ? 'Ждём ведущего…' : 'Переподкл…');
        scheduleRetry(2500);
      });
    };

    if (wantHost) {
      const hostPeer = new window.Peer(hostId, peerOpts);
      peerInstance = hostPeer;
      hostPeer.on('open', () => {
        isPeerHost = true;
        isPeerConnected = true;
        peerStatus = 'host';
        rebuildPeerRosterAndBroadcast();
        renderBanners();
      });
      hostPeer.on('connection', (conn) => {
        peerConns.set(conn.peer, conn);
        peerProfiles.set(conn.peer, { cid: conn.peer, name: 'Участник', role: 'ALL', device: 'Web', canControl: false, isHost: false, isListening: false, joinedAt: Date.now() });
        conn.on('open', () => {
          rebuildPeerRosterAndBroadcast();
          conn.send({ type: 'room_state', payload: buildCompactRoomPayload({}, true) });
          conn.send({ type: 'roster', roster: onlineRoster });
        });
        conn.on('data', (pkt) => handlePeerPacket(pkt, conn));
        conn.on('close', () => {
          peerConns.delete(conn.peer);
          peerProfiles.delete(conn.peer);
          rebuildPeerRosterAndBroadcast();
        });
      });
      hostPeer.on('disconnected', () => {
        try { hostPeer.reconnect(); } catch {}
      });
      hostPeer.on('error', (err) => {
        if (err && err.type === 'unavailable-id') {
          try { hostPeer.destroy(); } catch {}
          connectAsClient();
        } else {
          isPeerConnected = false;
          peerStatus = 'offline';
          updateConnectionUI('offline', 'Переподкл…');
          scheduleRetry(3000);
        }
      });
    } else {
      connectAsClient();
    }
  }

  function computeRoomTopicBase(code, pin) {
    const str = `stagesync-v55:${code}:${pin || '0000'}`;
    let h1 = 0x811c9dc5;
    let h2 = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 ^= (c + i * 31);
      h2 = Math.imul(h2, 0x01000193);
    }
    return `sspro55/${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
  }

  function cleanupMqttSync() {
    if (mqttRetryTimer) { clearTimeout(mqttRetryTimer); mqttRetryTimer = null; }
    if (mqttInitialSyncTimer) { clearTimeout(mqttInitialSyncTimer); mqttInitialSyncTimer = null; }
    if (mqttHeartbeatTimer) { clearInterval(mqttHeartbeatTimer); mqttHeartbeatTimer = null; }
    mqttConnected = false;
    mqttConnecting = false;
    mqttInitialSynced = false;
    mqttPresenceMap.clear();
    if (mqttClient) {
      const PahoApi = getPahoApi();
      try {
        if (mqttClient.isConnected() && mqttTopicBase && PahoApi) {
          const byeEvt = new PahoApi.Message(JSON.stringify({ type: 'presence_bye', sender_cid: CLIENT_ID }));
          byeEvt.destinationName = `${mqttTopicBase}/evt`;
          byeEvt.retained = false;
          mqttClient.send(byeEvt);
          const bye = new PahoApi.Message('');
          bye.destinationName = `${mqttTopicBase}/p/${CLIENT_ID}`;
          bye.retained = true;
          mqttClient.send(bye);
        }
      } catch {}
      try { mqttClient.disconnect(); } catch {}
      mqttClient = null;
    }
  }

  window.addEventListener('pagehide', () => {
    flushPersistLocalSnapshot();
    flushShowLog();
    cleanupMqttSync();
  });

  let mqttOutbox = (() => {
    try { return JSON.parse(localStorage.getItem(LS_MQTT_OUTBOX_KEY) || '[]'); } catch { return []; }
  })();
  function saveMqttOutbox() {
    safeLsSet(LS_MQTT_OUTBOX_KEY, JSON.stringify(mqttOutbox.slice(-40)));
    const b = el('syncOutboxBadge');
    if (b) b.textContent = `В очереди: ${mqttOutbox.length}`;
  }
  let haState = canControlShow() ? (cfg.role === 'DIRECTOR' ? 'ACTIVE_MASTER' : 'HOT_STANDBY') : 'CREW_OBSERVER';
  function syncHaStateFromRole(preferMaster = false) {
    if (cfg.appMode === 'SOLO') { haState = 'ACTIVE_MASTER'; return; }
    if (!canControlShow()) { haState = 'CREW_OBSERVER'; return; }
    const otherMasterExists = Boolean(state.masterId && state.masterId !== DEVICE_ID);
    if (preferMaster && cfg.role === 'DIRECTOR' && !otherMasterExists) {
      haState = 'ACTIVE_MASTER';
    } else if (cfg.role === 'DIRECTOR' && !otherMasterExists && haState !== 'DEMOTED_OBSERVER') {
      haState = 'ACTIVE_MASTER';
    } else {
      haState = 'HOT_STANDBY';
    }
    if (typeof updateFailoverHealthUI === 'function') updateFailoverHealthUI();
  }
  let lastMasterHbPerfMs = performance.now();
  let missedMasterBeats = 0;
  let failoverDismissed = false;
  let lanWs = null;
  let lanWsConnected = false;
  let lanReconnectTimer = null;
  const seenMsgIds = new Map();

  function publishRoomEvent(type, payload = {}) {
    const msgId = payload.msg_id || safeUuid();
    const execAt = type === 'line_go' ? Math.round(Date.now() + clockOffsetMs + 80) : undefined;
    const pkt = { type, sender_cid: CLIENT_ID, msg_id: msgId, ...(execAt ? { execute_at: execAt } : {}), ...payload };
    const isMasterOnly = type === 'state_hb' || type === 'line_go' || type === 'show_hold' || type === 'master_promoted';
    if (mqttConnected && mqttTopicBase && (!isMasterOnly || haState !== 'DEMOTED_OBSERVER')) {
      mqttPublish(`${mqttTopicBase}/evt`, pkt, false);
    }
    if (lanWs && lanWs.readyState === WebSocket.OPEN && (!isMasterOnly || haState !== 'DEMOTED_OBSERVER')) {
      const rHash = computeRoomTopicBase(state.code, state.roomPin || '');
      encryptRoomEnvelope(pkt).then((encPkt) => {
        try {
          if (lanWs && lanWs.readyState === WebSocket.OPEN) {
            lanWs.send(JSON.stringify({
              type: 'pub',
              room_hash: rHash,
              topic: `${rHash}/evt`,
              epoch: state.masterEpoch || 1,
              payload: encPkt,
              retain: false,
              msg_id: msgId,
            }));
          }
        } catch {}
      });
    }
    if (supaChannel && isCloudOnline && (!isMasterOnly || haState !== 'DEMOTED_OBSERVER')) {
      supaChannel.send({ type: 'broadcast', event: type, payload: pkt }).catch(() => {});
    }
    if (bcChannel) {
      try { bcChannel.postMessage({ type, payload: pkt }); } catch {}
    }
  }

  function resolveLanSyncUrl() {
    if (location.port === '8765') {
      const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
      return `${proto}//${location.host}/sync?room=${encodeURIComponent(state.code)}`;
    }
    const raw = (cfg && cfg.bridgeUrl ? String(cfg.bridgeUrl).trim() : '');
    if (!raw) return '';
    try {
      const u = new URL(raw.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:'));
      u.pathname = '/sync';
      u.searchParams.set('room', state.code);
      return u.toString();
    } catch {
      return '';
    }
  }

  let lanClockSamples = [];
  let clockOffsetMs = 0;
  let lanRttMs = 0;
  let lanClockPingTimer = null;

  function recordClockSample(tSend, tServer, tRecv) {
    const rtt = Math.max(0, tRecv - tSend);
    const offset = tServer - (tSend + tRecv) / 2;
    lanClockSamples.push({ rtt, offset, ts: tRecv });
    if (lanClockSamples.length > 9) lanClockSamples.shift();
    const sortedOff = lanClockSamples.map((s) => s.offset).sort((a, b) => a - b);
    const mid = Math.floor(sortedOff.length / 2);
    clockOffsetMs = sortedOff.length % 2 ? sortedOff[mid] : (sortedOff[mid - 1] + sortedOff[mid]) / 2;
    const sortedRtt = lanClockSamples.map((s) => s.rtt).sort((a, b) => a - b);
    lanRttMs = Math.round(sortedRtt[Math.floor(sortedRtt.length / 2)]);
    const badge = el('rttCapsuleBadge');
    if (badge) badge.textContent = `${lanRttMs}ms`;
  }

  async function publishLanScriptAndRules() {
    if (!lanWs || lanWs.readyState !== WebSocket.OPEN || haState !== 'ACTIVE_MASTER') return;
    const rHash = computeRoomTopicBase(state.code, state.roomPin || '');
    const packed = await compressJsonToB64(serializeScriptClean(state.script));
    const scriptPkt = {
      type: 'room_script',
      sender_cid: CLIENT_ID,
      master_epoch: state.masterEpoch || 1,
      title: state.title,
      gz: packed.gz,
      data: packed.data,
      rules: automationRules || [],
    };
    const enc = await encryptRoomEnvelope(scriptPkt);
    try {
      if (lanWs && lanWs.readyState === WebSocket.OPEN) {
        lanWs.send(JSON.stringify({
          type: 'pub',
          room_hash: rHash,
          topic: `${rHash}/script`,
          epoch: state.masterEpoch || 1,
          payload: enc,
          retain: true,
          msg_id: safeUuid(),
        }));
      }
    } catch {}
  }

  function applyLanEnvelopeItem(data, topic = '') {
    if (!data) return;
    if (topic && topic.includes('/p/')) {
      const cid = topic.split('/p/')[1];
      if (!data || data === '') mqttPresenceMap.delete(cid);
      else if (data.cid) mqttPresenceMap.set(data.cid, { ...data, ts: data.ts || Date.now() });
      rebuildMqttRoster();
      return;
    }
    if (data.sender_cid === CLIENT_ID) return;
    if (data.msg_id && isMsgDuplicate(data.msg_id)) return;
    if (data.type === 'room_script') {
      const incEpoch = Number(data.master_epoch || state.masterEpoch || 1);
      if (incEpoch < (state.masterEpoch || 1)) return;
      decompressB64ToJson(data).then((incScript) => {
        if (Array.isArray(incScript) && incScript.length) {
          state.script = migrateScriptSchema(incScript, 15);
          if (data.title) state.title = data.title;
          if (Array.isArray(data.rules)) {
            automationRules = data.rules;
            saveAutomationRules(automationRules);
            renderAutomationRulesList();
          }
          rebuildWordWeights();
          persistLocalSnapshot();
          renderAll();
        }
      }).catch(() => {});
      return;
    }
    if (data.type === 'room_state' && data.payload) applyRemoteRoomState(data.payload, 'lan');
    else if (data.type === 'line_go') {
      const incEpoch = Number(data.master_epoch || state.masterEpoch || 1);
      const incSeq = Number(data.state_seq || 0);
      const ver = Number(data.state_version || 0);
      if (incEpoch < (state.masterEpoch || 1)) return;
      const ord = compareOrder(incEpoch, incSeq, state.masterEpoch || 1, state.stateSeq || 0);
      if (ord > 0 || (ord === 0 && Number(data.line_id) !== state.currentLineId)) {
        const applyGo = () => {
          state.currentLineId = Number(data.line_id ?? state.currentLineId);
          if (data.control_mode) state.controlMode = data.control_mode;
          state.masterEpoch = incEpoch;
          if (incSeq) state.stateSeq = incSeq;
          state.stateVersion = Math.max(state.stateVersion, ver || (incEpoch * 1e13 + incSeq));
          if (typeof data.block_elapsed_ms === 'number') state.blockStartedAt = Date.now() + clockOffsetMs - Number(data.block_elapsed_ms);
          else if (data.block_started_at) state.blockStartedAt = Number(data.block_started_at);
          persistLocalSnapshot();
          renderAll();
          checkAndTriggerCues(false);
          if (typeof evaluateAutomationRules === 'function') evaluateAutomationRules('line_uid', state.currentLineId);
        };
        const execAt = Number(data.execute_at || 0);
        const waitMs = execAt ? Math.max(0, Math.min(250, execAt - (Date.now() + clockOffsetMs))) : 0;
        if (waitMs > 5) setTimeout(applyGo, waitMs);
        else applyGo();
      }
    } else if (data.type === 'line_hot_edit' && data.line_id !== undefined) {
      if (typeof applyHotEditDelta === 'function') applyHotEditDelta(data, false);
    } else if (data.type === 'state_hb') {
      if (Number(data.master_epoch || state.masterEpoch || 1) < (state.masterEpoch || 1)) return;
      lastMasterHbPerfMs = performance.now();
      missedMasterBeats = 0;
    } else if (data.type === 'master_promoted') {
      lastMasterHbPerfMs = performance.now();
      missedMasterBeats = 0;
      const incEp = Number(data.master_epoch || 0);
      if (incEp > (state.masterEpoch || 1) && data.master_id !== DEVICE_ID) {
        if (haState === 'ACTIVE_MASTER') demoteToObserver(incEp, data.master_name || 'Резерв');
        else {
          state.masterEpoch = incEp;
          state.masterId = data.master_id || state.masterId;
          state.masterName = data.master_name || state.masterName;
          updateFailoverHealthUI();
        }
      }
    } else if (data.type === 'stage_prompt' && data.text) {
      activeStagePrompt = { text: String(data.text), ts: Number(data.ts || Date.now()) };
      updateStageMonitor();
      toast(`На сцену: ${data.text}`, 4000);
    } else if (data.type === 'dept_page' && data.dept) {
      handleIncomingDeptPage(data.dept, data.from || 'Режиссёр');
    } else if (data.type === 'show_hold') {
      applyShowHoldState(Boolean(data.hold), false);
    } else if (data.type === 'cue_flag' && data.cueId) {
      applyAtomicCueFlag(data.kind, data.cueId, Boolean(data.active), false);
    } else if (data.type === 'cue_patch' && data.patch) {
      applyAtomicCuePatch(data.patch, false);
    } else if (data.type === 'message' && data.payload) {
      receiveIncomingMessage(normalizeMsgRow(data.payload), true);
    } else if (data.type === 'msg_ack' && data.msgId && data.ackBy) {
      applyIncomingMsgAck(data.msgId, data.ackBy);
    }
  }

  function connectLanSync() {
    if (lanReconnectTimer) { clearTimeout(lanReconnectTimer); lanReconnectTimer = null; }
    if (lanWs) {
      try { lanWs.onclose = null; lanWs.close(); } catch {}
      lanWs = null;
    }
    lanWsConnected = false;
    if (cfg.appMode === 'SOLO') return;
    const url = resolveLanSyncUrl();
    if (!url) return;
    try {
      const ws = new WebSocket(url);
      lanWs = ws;
      ws.onopen = async () => {
        if (lanWs !== ws) return;
        lanWsConnected = true;
        lastMasterHbPerfMs = performance.now();
        updateConnectionUI('online', `LAN · ${onlinePeersCount}`);
        const rHash = computeRoomTopicBase(state.code, state.roomPin || '');
        const rTok = await getCurrentRoomToken();
        try {
          ws.send(JSON.stringify({ type: 'join', room_hash: rHash, cid: CLIENT_ID, room_token: rTok }));
          ws.send(JSON.stringify({ type: 'clock_ping', t_send: Date.now() }));
          // Publish LAN presence so autonomous LAN shows full roster & Hot Standby status
          const meProf = { ...getMyProfileEntry(), ts: Date.now() };
          mqttPresenceMap.set(CLIENT_ID, meProf);
          rebuildMqttRoster();
          const encProf = await encryptRoomEnvelope(meProf);
          ws.send(JSON.stringify({ type: 'pub', room_hash: rHash, topic: `${rHash}/p/${CLIENT_ID}`, epoch: state.masterEpoch || 1, payload: encProf, retain: true, msg_id: safeUuid() }));
          if (lanClockPingTimer) clearInterval(lanClockPingTimer);
          lanClockPingTimer = setInterval(() => {
            if (lanWs === ws && ws.readyState === WebSocket.OPEN) {
              try { ws.send(JSON.stringify({ type: 'clock_ping', t_send: Date.now() })); } catch {}
            }
          }, 4000);
          if (haState === 'ACTIVE_MASTER') {
            const encState = await encryptRoomEnvelope({ type: 'room_state', sender_cid: CLIENT_ID, payload: buildCompactRoomPayload({}, false) });
            ws.send(JSON.stringify({
              type: 'pub',
              room_hash: rHash,
              topic: `${rHash}/state`,
              epoch: state.masterEpoch || 1,
              payload: encState,
              retain: true,
              msg_id: safeUuid(),
            }));
            publishLanScriptAndRules();
          }
        } catch {}
      };
      ws.onmessage = async (ev) => {
        try {
          const raw = JSON.parse(ev.data || '{}');
          if (!raw) return;
          if (raw.type === 'clock_pong') {
            recordClockSample(Number(raw.t_send || Date.now()), Number(raw.t_server || Date.now()), Date.now());
            return;
          }
          if (raw.type === 'fenced') {
            const curEp = Number(raw.current_epoch || state.masterEpoch || 1);
            if (curEp > (state.masterEpoch || 1)) demoteToObserver(curEp, 'Мастер LAN');
            return;
          }
          if (raw.type === 'error' && (raw.detail === 'INVALID_ROOM_TOKEN' || raw.detail === 'ROOM_TOKEN_REQUIRED')) {
            toast('Отклонено LAN-мостом: неверный room_token (проверьте QR-ссылку #key=).', 5000);
            return;
          }
          if (raw.type === 'snapshot' && raw.retained) {
            const snapEpoch = Number(raw.epoch || 1);
            // Process retained items FIRST (with strict E2E decryption) BEFORE updating state.masterEpoch to prevent Split-Brain!
            for (const [rTopic, val] of Object.entries(raw.retained)) {
              if (val === '' || val === null) {
                applyLanEnvelopeItem('', rTopic);
                continue;
              }
              const decoded = await decryptRoomEnvelope(val);
              if (decoded) {
                if (decoded.type === 'room_state' && decoded.payload && haState === 'ACTIVE_MASTER') {
                  const remEp = Number(decoded.payload.master_epoch || snapEpoch);
                  const remId = decoded.payload.master_id || '';
                  if (remEp > (state.masterEpoch || 1) && remId && remId !== DEVICE_ID) {
                    demoteToObserver(remEp, decoded.payload.master_name || 'Резерв LAN');
                  }
                }
                applyLanEnvelopeItem(decoded, rTopic);
              }
            }
            if (snapEpoch > (state.masterEpoch || 1)) {
              if (haState === 'ACTIVE_MASTER') demoteToObserver(snapEpoch, 'Новый мастер LAN');
              else state.masterEpoch = snapEpoch;
            }
            return;
          }
          const topic = String(raw.topic || '');
          let inner = (raw.type === 'delta' || raw.type === 'msg') ? raw.payload : raw;
          if (inner === '' || inner === null) {
            applyLanEnvelopeItem('', topic);
            return;
          }
          inner = await decryptRoomEnvelope(inner);
          if (!inner) return;
          applyLanEnvelopeItem(inner, topic);
        } catch {}
      };
      ws.onclose = () => {
        if (lanWs !== ws) return;
        lanWsConnected = false;
        lanWs = null;
        if (lanClockPingTimer) { clearInterval(lanClockPingTimer); lanClockPingTimer = null; }
        if (cfg.appMode === 'TEAM' && resolveLanSyncUrl()) {
          lanReconnectTimer = setTimeout(connectLanSync, 4000);
        }
      };
    } catch {
      lanWsConnected = false;
    }
  }

  function compareOrder(aEpoch, aSeq, bEpoch, bSeq) {
    if (aEpoch !== bEpoch) return aEpoch - bEpoch;
    return aSeq - bSeq;
  }

  function bumpStateVersion() {
    state.stateSeq = (state.stateSeq || 0) + 1;
    state.stateVersion = (state.masterEpoch || 1) * 1e13 + state.stateSeq;
    return state.stateVersion;
  }

  function isMsgDuplicate(msgId) {
    if (!msgId) return false;
    const now = Date.now();
    if (seenMsgIds.has(msgId)) return true;
    seenMsgIds.set(msgId, now);
    if (seenMsgIds.size > 2048) {
      const oldest = seenMsgIds.keys().next().value;
      if (oldest) seenMsgIds.delete(oldest);
    }
    return false;
  }

  function demoteToObserver(newEpoch, newMasterName) {
    haState = 'DEMOTED_OBSERVER';
    if (newEpoch > (state.masterEpoch || 1)) state.masterEpoch = newEpoch;
    mqttOutbox = mqttOutbox.filter((x) => x.topic && !x.topic.endsWith('/state'));
    saveMqttOutbox();
    if (isListening) stopListening(false);
    if (typeof sendBridgeHaRole === 'function') sendBridgeHaRole('DEMOTED_OBSERVER', state.masterEpoch);
    if (el('failoverBanner')) el('failoverBanner').style.display = 'none';
    toast(`Управление перешло к «${newMasterName}» (Epoch #${state.masterEpoch}). Вы в режиме наблюдателя.`, 4500);
    updateFailoverHealthUI();
  }

  function promoteToMaster() {
    state.masterEpoch = (state.masterEpoch || 1) + 1;
    state.stateSeq = (state.stateSeq || 0) + 1;
    state.stateVersion = state.masterEpoch * 1e13 + state.stateSeq;
    state.masterId = DEVICE_ID;
    state.masterName = cfg.userName || 'Помреж';
    haState = 'ACTIVE_MASTER';
    missedMasterBeats = 0;
    failoverDismissed = false;
    (state.firedCues || []).forEach((cid) => locallyAlertedCues.add(`GO:${cid}`));
    if (el('failoverBanner')) el('failoverBanner').style.display = 'none';
    if (typeof sendBridgeHaRole === 'function') sendBridgeHaRole('ACTIVE_MASTER', state.masterEpoch);
    pushRoomState({}, true);
    publishRoomEvent('master_promoted', { master_epoch: state.masterEpoch, master_id: DEVICE_ID, master_name: state.masterName });
    if (mqttConnected && mqttTopicBase) {
      mqttPublish(`${mqttTopicBase}/master`, { master_epoch: state.masterEpoch, master_id: DEVICE_ID, master_name: state.masterName, promoted_at: Date.now() }, true);
    }
    updateFailoverHealthUI();
    renderAll();
    toast(`OK Вы — Главный пульт (Epoch #${state.masterEpoch}).`, 4000);
  }

  function updateFailoverHealthUI() {
    if (el('failoverMasterLabel')) el('failoverMasterLabel').textContent = state.masterName || 'Режиссёр';
    if (el('failoverEpochBadge')) el('failoverEpochBadge').textContent = `Epoch #${state.masterEpoch || 1}`;
    const backup = (onlineRoster || []).find((u) => u.cid !== CLIENT_ID && (u.role === 'ASSISTANT' || u.role === 'DIRECTOR' || u.canControl));
    if (el('failoverBackupLabel')) {
      el('failoverBackupLabel').textContent = backup ? `OK Готов · ${backup.name}` : '! Резерв не подключён';
      el('failoverBackupLabel').style.color = backup ? '#86efac' : '#fde68a';
    }
  }

  let lanHbTick = 0;
  setInterval(() => {
    lanHbTick++;
    if (cfg.appMode === 'TEAM' && haState === 'ACTIVE_MASTER' && lanWsConnected && !mqttConnected && lanHbTick % 3 === 0) {
      publishRoomEvent('state_hb', {
        state_version: state.stateVersion,
        master_epoch: state.masterEpoch || 1,
        state_seq: state.stateSeq || 1,
        line_id: state.currentLineId,
        live_wps: Number((liveWordsPerSec || 2.5).toFixed(2)),
        active_word_ratio: Number((activeLineCompletionRatio || 0).toFixed(2)),
      });
    }
    if (cfg.appMode !== 'TEAM' || haState === 'ACTIVE_MASTER' || (!mqttConnected && !lanWsConnected)) return;
    if (!canControlShow()) return;
    const silentSec = Math.floor((performance.now() - lastMasterHbPerfMs) / 1000);
    missedMasterBeats = Math.floor(silentSec / 3);
    if (missedMasterBeats === 2 && mqttConnected && mqttTopicBase) {
      mqttPublish(`${mqttTopicBase}/evt`, { type: 'master_probe', sender_cid: CLIENT_ID, master_epoch: state.masterEpoch }, false);
    }
    const banner = el('failoverBanner');
    if (banner) {
      if (silentSec >= 13 && !failoverDismissed) {
        banner.style.display = 'flex';
        banner.classList.toggle('urgent', silentSec >= 25);
        if (el('failoverText')) el('failoverText').textContent = `Главный пульт не отвечает ${silentSec}с · Epoch #${state.masterEpoch || 1} · строка Q${String(state.currentLineId).padStart(3, '0')}`;
      } else if (silentSec < 9) {
        banner.style.display = 'none';
        failoverDismissed = false;
      }
    }
  }, 1000);

  if (el('failoverTakeoverBtn')) {
    el('failoverTakeoverBtn').onclick = async () => {
      promoteToMaster();
      if (!isListening) await toggleListening(true);
    };
  }
  if (el('failoverDismissBtn')) {
    el('failoverDismissBtn').onclick = () => {
      failoverDismissed = true;
      if (el('failoverBanner')) el('failoverBanner').style.display = 'none';
    };
  }

  function flushMqttOutbox() {
    if (!mqttClient || !mqttConnected || !mqttOutbox.length) return;
    const queue = mqttOutbox.splice(0, mqttOutbox.length);
    saveMqttOutbox();
    queue.forEach((item) => mqttPublish(item.topic, item.payload, item.retained));
  }

  function mqttPublish(topic, payloadObj, retained = false) {
    const PahoApi = getPahoApi();
    if (!mqttClient || !mqttConnected || !PahoApi) {
      if (cfg.appMode === 'TEAM' && topic && !topic.includes('/p/')) {
        if (retained) mqttOutbox = mqttOutbox.filter((x) => !(x.topic === topic && x.retained));
        mqttOutbox.push({ topic, payload: payloadObj, retained: Boolean(retained) });
        if (mqttOutbox.length > 40) mqttOutbox = mqttOutbox.slice(-40);
        saveMqttOutbox();
      }
      return;
    }
    const doSend = (str) => {
      try {
        if (!mqttClient || !mqttConnected) return;
        const msg = new PahoApi.Message(str);
        msg.destinationName = topic;
        msg.qos = 0;
        msg.retained = Boolean(retained);
        mqttClient.send(msg);
      } catch {}
    };
    const isEmpty = payloadObj === '' || payloadObj === null || payloadObj === undefined;
    if (isEmpty) {
      doSend('');
      return;
    }
    encryptRoomEnvelope(payloadObj).then((env) => {
      const str = typeof env === 'string' ? env : JSON.stringify(env);
      doSend(str);
    }).catch(() => {
      // Never silently downgrade to plaintext when an E2E room key is configured
      const hasKey = Boolean(cfg.roomKeys && cfg.roomKeys[state.code] && window.crypto && crypto.subtle);
      if (!hasKey) doSend(typeof payloadObj === 'string' ? payloadObj : JSON.stringify(payloadObj));
    });
  }

  function rebuildMqttRoster() {
    const now = Date.now();
    const map = new Map();
    map.set(CLIENT_ID, { ...getMyProfileEntry(), ts: now });
    mqttPresenceMap.forEach((p, cid) => {
      if (!p || cid === CLIENT_ID) return;
      if (p.ts && now - Number(p.ts) > 95000) {
        mqttPresenceMap.delete(cid);
        return;
      }
      map.set(cid, p);
    });
    onlineRoster = Array.from(map.values());
    onlinePeersCount = Math.max(1, onlineRoster.length);
    if (mqttConnected) updateConnectionUI('online', `Онлайн · ${onlinePeersCount}`);
    updateCrewCountBadges();
    if (typeof updateFailoverHealthUI === 'function') updateFailoverHealthUI();
  }

  async function waitForMqttLib(maxMs = 4500) {
    const start = Date.now();
    while (!getPahoApi() && Date.now() - start < maxMs) {
      await new Promise((r) => setTimeout(r, 120));
    }
    return Boolean(getPahoApi());
  }

  function startMqttRelaySync() {
    cleanupMqttSync();
    const PahoApi = getPahoApi();
    if (cfg.appMode !== 'TEAM' || !PahoApi || !networkOnline) {
      applyAppModeUI();
      return;
    }
    const pin = (state.roomPin || cfg.roomPins[state.code] || '0000').replace(/[^a-zA-Z0-9_-]/g, '');
    mqttRoomSig = `${state.code}|${pin}`;
    mqttTopicBase = computeRoomTopicBase(state.code, pin);
    const broker = MQTT_BROKERS[mqttBrokerIdx % MQTT_BROKERS.length];
    // Детерминированный clientId: при F5 брокер чисто заменит старую сессию БЕЗ срабатывания LWT!
    const clientId = `ss_${CLIENT_ID}`;

    mqttConnecting = true;
    mqttInitialSynced = false;
    updateConnectionUI('connecting', 'Подключение…');

    const scheduleRetry = (rotateBroker = false) => {
      if (mqttRetryTimer) clearTimeout(mqttRetryTimer);
      if (rotateBroker) mqttBrokerIdx = (mqttBrokerIdx + 1) % MQTT_BROKERS.length;
      const delay = mqttBackoffMs;
      mqttBackoffMs = Math.min(15000, Math.round(mqttBackoffMs * 1.6));
      mqttRetryTimer = setTimeout(() => {
        if (cfg.appMode === 'TEAM' && !cfg.supabaseUrl && networkOnline) startMqttRelaySync();
      }, delay);
    };

    try {
      const client = new PahoApi.Client(broker.host, broker.port, broker.path, clientId);
      mqttClient = client;

      client.onConnectionLost = () => {
        if (mqttClient !== client) return;
        const aliveMs = mqttConnectedAt ? Date.now() - mqttConnectedAt : 0;
        mqttConnected = false;
        mqttConnecting = false;
        if (aliveMs > 0 && aliveMs < 3500) mqttFastDropCount += 1;
        else mqttFastDropCount = 0;
        updateConnectionUI('connecting', 'Переподкл…');
        logShowEvent('SYNC_LOST', `Обрыв WSS MQTT (${broker.label})`);
        renderBanners();
        scheduleRetry(mqttFastDropCount >= 3);
      };

      client.onMessageArrived = async (message) => {
        if (mqttClient !== client) return;
        const topic = message.destinationName || '';
        const raw = message.payloadString || '';

        if (topic.startsWith(`${mqttTopicBase}/p/`)) {
          const cid = topic.slice(`${mqttTopicBase}/p/`.length);
          if (!raw) {
            mqttPresenceMap.delete(cid);
          } else {
            try {
              const prof = await decryptRoomEnvelope(raw);
              if (prof && prof.cid) mqttPresenceMap.set(prof.cid, { ...prof, ts: prof.ts || Date.now() });
            } catch {}
          }
          rebuildMqttRoster();
          return;
        }

        if (!raw) return;
        let data = null;
        try { data = await decryptRoomEnvelope(raw); } catch { return; }
        if (!data || typeof data !== 'object') return;

        if (topic === `${mqttTopicBase}/master`) {
          const mEpoch = Number(data.master_epoch || 1);
          if (mEpoch > (state.masterEpoch || 1) && data.master_id && data.master_id !== DEVICE_ID) {
            if (haState === 'ACTIVE_MASTER') demoteToObserver(mEpoch, data.master_name || 'Резервный пульт');
            else {
              state.masterEpoch = mEpoch;
              state.masterId = data.master_id;
              if (data.master_name) state.masterName = data.master_name;
              updateFailoverHealthUI();
            }
          }
          return;
        }
        if (topic === `${mqttTopicBase}/state`) {
          const incomingVer = Number(data.state_version || 0);
          if (!mqttInitialSynced) {
            mqttInitialSynced = true;
            if (mqttInitialSyncTimer) { clearTimeout(mqttInitialSyncTimer); mqttInitialSyncTimer = null; }
            if (incomingVer >= state.stateVersion || haState !== 'ACTIVE_MASTER') {
              applyRemoteRoomState(data, 'cloud');
            } else if (haState === 'ACTIVE_MASTER') {
              mqttPublish(`${mqttTopicBase}/state`, buildCompactRoomPayload({}, false), true);
              publishMqttScriptIfNeeded(false);
            }
            if (typeof flushMqttOutbox === 'function') flushMqttOutbox();
          } else {
            applyRemoteRoomState(data, 'cloud');
          }
        } else if (topic === `${mqttTopicBase}/script`) {
          if (data.sender_cid && data.sender_cid === CLIENT_ID) return;
          const incEpoch = Number(data.master_epoch || state.masterEpoch || 1);
          if (incEpoch < (state.masterEpoch || 1)) return;
          if (data.script_hash && data.script_hash === computeScriptFingerprint(JSON.stringify(serializeScriptClean(state.script)))) {
            lastPublishedScriptHash = data.script_hash;
            return;
          }
          if (data.script_hash) lastPublishedScriptHash = data.script_hash;
          try {
            const incomingScript = Array.isArray(data.script_json)
              ? data.script_json
              : await decompressB64ToJson(data);
            if (Array.isArray(incomingScript) && incomingScript.length) {
              state.script = incomingScript;
              if (data.title) state.title = data.title;
              rebuildWordWeights();
              persistLocalSnapshot();
              renderAll();
            }
          } catch {}
        } else if (topic === `${mqttTopicBase}/chat`) {
          if (Array.isArray(data.messages)) {
            let changed = false;
            data.messages.forEach((m) => {
              if (!m || !m.id) return;
              const existing = state.messages.find((x) => x.id === m.id);
              if (!existing) {
                state.messages.push(normalizeMsgRow(m));
                changed = true;
              } else if (Array.isArray(m.acked_by)) {
                if (!Array.isArray(existing.acked_by)) existing.acked_by = [];
                m.acked_by.forEach((a) => {
                  if (a && a.cid && !existing.acked_by.some((ea) => ea.cid === a.cid)) {
                    existing.acked_by.push(a);
                    changed = true;
                  }
                });
              }
            });
            if (changed) {
              state.messages.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
              if (state.messages.length > 100) state.messages = state.messages.slice(-100);
              persistLocalSnapshot();
              renderSideFeed();
            }
          }
        } else if (topic === `${mqttTopicBase}/evt`) {
          if (data.sender_cid && data.sender_cid === CLIENT_ID) return;
          if (data.msg_id && isMsgDuplicate(data.msg_id)) return;
          if (data.type === 'message' && data.payload) receiveIncomingMessage(normalizeMsgRow(data.payload), true);
          else if (data.type === 'msg_ack' && data.msgId && data.ackBy) applyIncomingMsgAck(data.msgId, data.ackBy);
          else if (data.type === 'cue_flag' && data.cueId) {
            applyAtomicCueFlag(data.kind, data.cueId, Boolean(data.active), canControlShow());
          } else if (data.type === 'cue_patch' && data.patch) {
            applyAtomicCuePatch(data.patch, false);
          } else if (data.type === 'state_hb') {
            if (Number(data.master_epoch || state.masterEpoch || 1) < (state.masterEpoch || 1)) return;
            lastMasterHbPerfMs = performance.now();
            missedMasterBeats = 0;
            if (!canControlShow() && typeof data.live_wps === 'number') {
              liveWordsPerSec = Math.max(1.4, Math.min(4.5, data.live_wps));
              if (typeof data.active_word_ratio === 'number') activeLineCompletionRatio = Math.max(0, Math.min(1, data.active_word_ratio));
              renderCueHud();
            }
            if (!canControlShow() && (Number(data.state_version || 0) > state.stateVersion || Number(data.line_id) !== state.currentLineId)) {
              mqttPublish(`${mqttTopicBase}/evt`, { type: 'sync_req', sender_cid: CLIENT_ID, profile: { ...getMyProfileEntry(), ts: Date.now() }, state_version: state.stateVersion }, false);
            }
          } else if (data.type === 'master_probe' && haState === 'ACTIVE_MASTER') {
            mqttPublish(`${mqttTopicBase}/evt`, { type: 'state_hb', sender_cid: CLIENT_ID, state_version: state.stateVersion, master_epoch: state.masterEpoch, state_seq: state.stateSeq, line_id: state.currentLineId }, false);
          } else if (data.type === 'master_promoted') {
            lastMasterHbPerfMs = performance.now();
            missedMasterBeats = 0;
            const incEp = Number(data.master_epoch || 0);
            if (incEp > (state.masterEpoch || 1) && data.master_id !== DEVICE_ID) {
              if (haState === 'ACTIVE_MASTER') {
                demoteToObserver(incEp, data.master_name || 'Резерв');
              } else {
                state.masterEpoch = incEp;
                state.masterId = data.master_id || state.masterId;
                state.masterName = data.master_name || state.masterName;
                if (typeof updateFailoverHealthUI === 'function') updateFailoverHealthUI();
                persistLocalSnapshot();
              }
            }
          } else if (data.type === 'pace_sync') {
            if (!canControlShow() && typeof data.live_wps === 'number') {
              liveWordsPerSec = Math.max(1.4, Math.min(4.5, data.live_wps));
              if (typeof data.active_word_ratio === 'number') activeLineCompletionRatio = Math.max(0, Math.min(1, data.active_word_ratio));
              renderCueHud();
            }
          } else if (data.type === 'stage_prompt' && data.text) {
            if (typeof activeStagePrompt !== 'undefined') {
              activeStagePrompt = { text: String(data.text), ts: Number(data.ts || Date.now()) };
              if (typeof updateStageMonitor === 'function') updateStageMonitor();
              toast(` На сцену: ${data.text}`, 4000);
            }
          } else if (data.type === 'dept_page' && data.dept) {
            if (typeof handleIncomingDeptPage === 'function') handleIncomingDeptPage(data.dept, data.from || 'Режиссёр');
          } else if (data.type === 'show_hold') {
            if (typeof applyShowHoldState === 'function') applyShowHoldState(Boolean(data.hold), false);
          } else if (data.type === 'line_hot_edit' && data.line_id !== undefined) {
            if (typeof applyHotEditDelta === 'function') applyHotEditDelta(data, false);
          } else if (data.type === 'line_go') {
            const incEpoch = Number(data.master_epoch || state.masterEpoch || 1);
            const incSeq = Number(data.state_seq || 0);
            const ver = Number(data.state_version || 0);
            if (incEpoch < (state.masterEpoch || 1)) return;
            if (compareOrder(incEpoch, incSeq, state.masterEpoch || 1, state.stateSeq || 0) >= 0 || ver >= state.stateVersion) {
              const prevId = state.currentLineId;
              state.currentLineId = Number(data.line_id ?? state.currentLineId);
              if (data.control_mode) state.controlMode = data.control_mode;
              state.masterEpoch = incEpoch;
              if (incSeq) state.stateSeq = incSeq;
              state.stateVersion = Math.max(state.stateVersion, ver || (incEpoch * 1e13 + incSeq));
              if (data.block_started_at) state.blockStartedAt = Number(data.block_started_at);
              if (typeof data.live_wps === 'number') liveWordsPerSec = Math.max(1.4, Math.min(4.5, data.live_wps));
              if (typeof data.active_word_ratio === 'number' && !isListening) activeLineCompletionRatio = Math.max(0, Math.min(1, data.active_word_ratio));
              persistLocalSnapshot();
              renderAll();
              if (prevId !== state.currentLineId && autoScroll && Date.now() >= userBrowseUntil) scrollToActiveCue(true);
              checkAndTriggerCues(false);
            }
          } else if (data.type === 'sync_ping') {
            mqttPublish(`${mqttTopicBase}/evt`, {
              type: 'sync_pong',
              sender_cid: CLIENT_ID,
              ping_id: data.ping_id,
              sent_ts: data.sent_ts,
              line_id: state.currentLineId,
              role: cfg.role,
              name: cfg.userName || 'Участник',
            }, false);
          } else if (data.type === 'sync_pong') {
            const rtt = Math.max(1, Date.now() - Number(data.sent_ts || Date.now()));
            lastSyncPingResults.set(data.sender_cid, { rtt, lineId: data.line_id, name: data.name, role: data.role, ts: Date.now() });
            renderCrewRoster();
            const sumEl = el('syncPingSummary');
            if (sumEl) {
              const vals = Array.from(lastSyncPingResults.values());
              const avg = Math.round(vals.reduce((s, x) => s + x.rtt, 0) / Math.max(1, vals.length));
              sumEl.textContent = `Ответили ${vals.length} · ср. ${avg}мс OK`;
              sumEl.style.color = '#86efac';
            }
          } else if (data.type === 'talking' && data.payload) showTalkingIndicator(data.payload);
          else if (data.type === 'perm_update') applyIncomingPermUpdate(data);
          else if (data.type === 'lease' && data.payload) {
            state.listenerId = data.payload.listener_id || '';
            state.listenerName = data.payload.listener_name || '';
            state.listenerLeaseUntil = Number(data.payload.listener_lease_until || 0);
            renderLeaseBadge();
          } else if (data.type === 'presence_hi') {
            if (data.profile && data.profile.cid) {
              mqttPresenceMap.set(data.profile.cid, { ...data.profile, ts: Date.now() });
              rebuildMqttRoster();
            }
          } else if (data.type === 'presence_bye') {
            if (data.sender_cid) {
              mqttPresenceMap.delete(data.sender_cid);
              rebuildMqttRoster();
            }
          } else if (data.type === 'sync_req') {
            if (data.profile && data.profile.cid) {
              mqttPresenceMap.set(data.profile.cid, { ...data.profile, ts: Date.now() });
              rebuildMqttRoster();
            }
            mqttPublish(`${mqttTopicBase}/evt`, { type: 'presence_hi', sender_cid: CLIENT_ID, profile: { ...getMyProfileEntry(), ts: Date.now() } }, false);
            if (haState === 'ACTIVE_MASTER' && Date.now() - lastSyncReplyTs >= 1500) {
              lastSyncReplyTs = Date.now();
              mqttPublish(`${mqttTopicBase}/state`, buildCompactRoomPayload({}, false), true);
              publishMqttScriptIfNeeded(true);
              if (state.messages.length) publishMqttChatSnapshot();
            }
          }
        }
      };

      const willMsg = new PahoApi.Message('');
      willMsg.destinationName = `${mqttTopicBase}/p/${CLIENT_ID}`;
      willMsg.retained = true;

      client.connect({
        useSSL: broker.useSSL,
        timeout: 6,
        keepAliveInterval: 25,
        cleanSession: true,
        willMessage: willMsg,
        onSuccess: () => {
          if (mqttClient !== client) return;
          mqttConnected = true;
          mqttConnecting = false;
          mqttConnectedAt = Date.now();
          lastMasterHbPerfMs = performance.now();
          mqttBackoffMs = 2000;
          logShowEvent('SYNC_ONLINE', `WSS MQTT подключён (${broker.label})`);
          client.subscribe(`${mqttTopicBase}/#`, { qos: 0 });
          const me = { ...getMyProfileEntry(), ts: Date.now() };
          mqttPresenceMap.set(CLIENT_ID, me);
          mqttPublish(`${mqttTopicBase}/p/${CLIENT_ID}`, me, true);
          rebuildMqttRoster();
          mqttPublish(`${mqttTopicBase}/evt`, { type: 'sync_req', sender_cid: CLIENT_ID, profile: me, state_version: state.stateVersion }, false);
          if (mqttHeartbeatTimer) clearInterval(mqttHeartbeatTimer);
          let hbTick = 0;
          mqttHeartbeatTimer = setInterval(() => {
            if (!mqttConnected || !mqttTopicBase) return;
            hbTick++;
            if (haState === 'ACTIVE_MASTER') {
              mqttPublish(`${mqttTopicBase}/evt`, { type: 'state_hb', sender_cid: CLIENT_ID, state_version: state.stateVersion, master_epoch: state.masterEpoch || 1, state_seq: state.stateSeq || 1, line_id: state.currentLineId, live_wps: Number((liveWordsPerSec || 2.5).toFixed(2)), active_word_ratio: Number((activeLineCompletionRatio || 0).toFixed(2)) }, false);
            }
            if (hbTick % 4 === 1) {
              const hb = { ...getMyProfileEntry(), ts: Date.now() };
              mqttPresenceMap.set(CLIENT_ID, hb);
              mqttPublish(`${mqttTopicBase}/evt`, { type: 'presence_hi', sender_cid: CLIENT_ID, profile: hb }, false);
              mqttPublish(`${mqttTopicBase}/p/${CLIENT_ID}`, hb, true);
              rebuildMqttRoster();
            }
          }, 3000);

          // Ждём 1200мс retained /state перед тем как публиковать локальный state (исключаем откат!)
          if (mqttInitialSyncTimer) clearTimeout(mqttInitialSyncTimer);
          mqttInitialSyncTimer = setTimeout(() => {
            mqttInitialSyncTimer = null;
            if (!mqttConnected || mqttInitialSynced) return;
            mqttInitialSynced = true;
            if (haState === 'ACTIVE_MASTER') {
              mqttPublish(`${mqttTopicBase}/state`, buildCompactRoomPayload({}, false), true);
              publishMqttScriptIfNeeded(false);
            }
            if (typeof flushMqttOutbox === 'function') flushMqttOutbox();
          }, 1200);
          renderBanners();
        },
        onFailure: () => {
          if (mqttClient !== client) return;
          mqttConnected = false;
          mqttConnecting = false;
          updateConnectionUI('connecting', 'Переподкл…');
        logShowEvent('SYNC_LOST', `Обрыв WSS MQTT (${broker.label})`);
          renderBanners();
          scheduleRetry(true);
        },
      });
    } catch {
      mqttConnected = false;
      mqttConnecting = false;
      scheduleRetry(true);
    }
  }

  async function connectSync() {
    const mySeq = ++connectSeq;
    if (typeof reloadRoomScopedData === 'function') reloadRoomScopedData();
    cleanupPeerSync();
    cleanupMqttSync();
    if (bcChannel) bcChannel.close();
    if ('BroadcastChannel' in window) {
      bcChannel = new BroadcastChannel('stagesync-pro-v2-' + state.code);
      bcChannel.onmessage = (ev) => {
        const { type, payload } = ev.data || {};
        if (type === 'room_state') applyRemoteRoomState(payload, 'local');
        if (type === 'cue_flag' && payload) applyAtomicCueFlag(payload.kind, payload.cueId, Boolean(payload.active), false);
        if (type === 'cue_patch' && payload) applyAtomicCuePatch(payload, false);
        if (type === 'lease' && payload) {
          state.listenerId = payload.listener_id || '';
          state.listenerName = payload.listener_name || '';
          state.listenerLeaseUntil = Number(payload.listener_lease_until || 0);
          renderLeaseBadge();
        }
        if (type === 'message') receiveIncomingMessage(payload, true);
        if (type === 'msg_ack' && payload) applyIncomingMsgAck(payload.msgId, payload.ackBy);
        if (type === 'talking') showTalkingIndicator(payload);
        if (type === 'stage_prompt' && payload && payload.text) {
          activeStagePrompt = { text: String(payload.text), ts: Number(payload.ts || Date.now()) };
          updateStageMonitor();
        }
        if (type === 'dept_page' && payload && payload.dept) {
          handleIncomingDeptPage(payload.dept, payload.from || 'Режиссёр');
        }
        if (type === 'show_hold' && payload) {
          applyShowHoldState(Boolean(payload.hold), false);
        }
        if (type === 'line_hot_edit' && payload && payload.line_id !== undefined) {
          if (typeof applyHotEditDelta === 'function') applyHotEditDelta(payload, false);
        }
      };
    }

    const localMap = loadLocalEvents();
    if (typeof connectLanSync === 'function') connectLanSync();
    if (localMap[state.code]) {
      const cached = localMap[state.code];
      if (effectiveUrlPin && state.code === roomCode) cached.roomPin = effectiveUrlPin;
      applyRemoteRoomState(cached, 'init');
      state.messages = cached.messages || [];
    } else {
      // Fallback read from StageSyncStateDB (IndexedDB) when localStorage was cleared/pruned
      try {
        const idbSnap = await loadRoomStateFromIdb(state.code);
        if (idbSnap && Array.isArray(idbSnap.script) && idbSnap.script.length) {
          applyRemoteRoomState(idbSnap, 'init');
        } else {
          state.roomPin = effectiveUrlPin || cfg.roomPins[state.code] || '';
          rebuildWordWeights();
        }
      } catch {
        state.roomPin = effectiveUrlPin || cfg.roomPins[state.code] || '';
        rebuildWordWeights();
      }
    }
    if (effectiveUrlPin && state.code === roomCode) {
      state.roomPin = effectiveUrlPin;
      cfg.roomPins[state.code] = effectiveUrlPin;
    }

    if (supaChannel && supabaseClient) {
      await supabaseClient.removeChannel(supaChannel).catch(() => {});
      supaChannel = null;
    }

    if (cfg.appMode === 'SOLO') {
      isCloudOnline = false;
      applyAppModeUI();
      renderAll();
      return;
    }

    if (cfg.supabaseUrl && cfg.supabaseAnon && !window.supabase) {
      await new Promise((r) => setTimeout(r, 700));
    }

    if (cfg.supabaseUrl && cfg.supabaseAnon && window.supabase && networkOnline) {
      try {
        const client = getOrCreateSupabaseClient();
        const { data: existing, error } = await client
          .from('rooms')
          .select('*')
          .eq('code', state.code)
          .maybeSingle();

        if (error) throw error;
        if (existing) {
          const cloudVer = Number(existing.state_version || 0);
          if (cloudVer >= state.stateVersion || !canControlShow()) {
            applyRemoteRoomState(existing, 'init');
          } else {
            isCloudOnline = true;
            await pushRoomState();
          }
          // Подгружаем сценарий из отдельной не-Realtime таблицы room_scripts (с fallback на rooms.script_json)
          try {
            const { data: scrRow } = await client.from('room_scripts').select('script_json, title').eq('room_code', state.code).maybeSingle();
            if (scrRow && Array.isArray(scrRow.script_json) && scrRow.script_json.length) {
              state.script = scrRow.script_json;
              if (scrRow.title) state.title = scrRow.title;
              rebuildWordWeights();
            }
          } catch {}
        } else {
          const initPin = (state.roomPin || '').trim().length >= 4 ? state.roomPin.trim() : randomPin();
          state.roomPin = initPin;
          cfg.roomPins[state.code] = initPin;
          saveCfg();
          // Re-create Supabase client AFTER setting initPin so x-room-pin header passes RLS!
          const authedClient = getOrCreateSupabaseClient();
          const initPayload = {
            code: state.code,
            room_pin: initPin,
            title: state.title,
            current_line_id: state.currentLineId,
            control_mode: state.controlMode,
            state_version: state.stateVersion,
            ai_cooldown_until: state.aiCooldownUntil,
            block_started_at: state.blockStartedAt,
            active_suggestion: state.activeSuggestion,
            listener_id: state.listenerId,
            listener_name: state.listenerName,
            listener_lease_until: state.listenerLeaseUntil,
            skipped_lines: state.skippedLines,
            fired_cues: state.firedCues,
            acked_cues: state.ackedCues,
            standby_ready: state.standbyReady,
            updated_by: cfg.userName || cfg.role,
          };
          const { error: insErr } = await authedClient.from('rooms').insert(initPayload);
          if (insErr) {
            if (insErr.code === '23505') {
              toast('Неверный PIN комнаты! Укажите правильный PIN в «События».', 5500);
              throw new Error('Неверный PIN комнаты');
            }
            throw insErr;
          }
          await authedClient.from('room_scripts').upsert({
            room_code: state.code,
            schema_version: 15,
            title: state.title,
            script_json: serializeScriptClean(state.script),
          }, { onConflict: 'room_code' });
        }

        const activeClient = getOrCreateSupabaseClient();
        const { data: msgs } = await activeClient
          .from('messages')
          .select('*')
          .eq('room_code', state.code)
          .order('created_at', { ascending: true })
          .limit(80);
        if (Array.isArray(msgs)) {
          state.messages = msgs.map(normalizeMsgRow);
          // Batch refresh temporary Signed URLs for private walkie-audio bucket (1h TTL)
          const paths = state.messages.map((m) => m.audio_path).filter(Boolean);
          if (paths.length) {
            try {
              const { data: signedList } = await activeClient.storage.from('walkie-audio').createSignedUrls(paths, 3600);
              if (Array.isArray(signedList)) {
                const mapUrl = new Map(signedList.filter((x) => x && x.path && x.signedUrl).map((x) => [x.path, x.signedUrl]));
                state.messages.forEach((m) => { if (m.audio_path && mapUrl.has(m.audio_path)) m.audio_url = mapUrl.get(m.audio_path); });
              }
            } catch {}
          }
        }

        supaChannel = client
          .channel('room:' + state.code, { config: { broadcast: { self: false }, presence: { key: CLIENT_ID } } })
          .on('presence', { event: 'sync' }, () => {
            try {
              const pState = supaChannel.presenceState();
              const list = [];
              Object.values(pState || {}).forEach((arr) => {
                if (Array.isArray(arr) && arr[0]) list.push(arr[0]);
              });
              if (list.length) onlineRoster = list;
              supaPresenceCount = Math.max(1, onlineRoster.length || Object.keys(pState || {}).length);
              if (isCloudOnline) updateConnectionUI('online', `Облако · ${supaPresenceCount}`);
              updateCrewCountBadges();
            } catch {}
          })
          .on('broadcast', { event: 'room_state' }, ({ payload }) => applyRemoteRoomState(payload, 'cloud'))
          .on('broadcast', { event: 'line_hot_edit' }, ({ payload }) => { if (payload && typeof applyHotEditDelta === 'function') applyHotEditDelta(payload, false); })
          .on('broadcast', { event: 'cue_patch' }, ({ payload }) => applyAtomicCuePatch(payload, false))
          .on('broadcast', { event: 'perm_update' }, ({ payload }) => applyIncomingPermUpdate(payload))
          .on('broadcast', { event: 'msg_ack' }, ({ payload }) => {
            if (payload && payload.msgId && payload.ackBy) applyIncomingMsgAck(payload.msgId, payload.ackBy);
          })
          .on('broadcast', { event: 'lease' }, ({ payload }) => {
            if (!payload) return;
            if (isListening && payload.listener_id && payload.listener_id !== CLIENT_ID && Number(payload.listener_lease_until) > Date.now()) {
              stopListening(false);
              toast(`Микрофон перехвачен устройством «${payload.listener_name || 'Коллега'}».`, 4500);
            }
            state.listenerId = payload.listener_id || '';
            state.listenerName = payload.listener_name || '';
            state.listenerLeaseUntil = Number(payload.listener_lease_until || 0);
            renderLeaseBadge();
          })
          .on('broadcast', { event: 'talking' }, ({ payload }) => showTalkingIndicator(payload))
          .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'rooms', filter: `code=eq.${state.code}` },
            (payload) => applyRemoteRoomState(payload.new, 'cloud')
          )
          .on(
            'postgres_changes',
            { event: 'INSERT', schema: 'public', table: 'messages', filter: `room_code=eq.${state.code}` },
            (payload) => receiveIncomingMessage(normalizeMsgRow(payload.new), true)
          )
          .subscribe(async (status) => {
            if (status === 'SUBSCRIBED') {
              isCloudOnline = true;
              try { await supaChannel.track(getMyProfileEntry()); } catch {}
              updateConnectionUI('online', `Облако · ${Math.max(1, onlineRoster.length || supaPresenceCount)}`);
              updateCrewCountBadges();
              flushOfflineQueue();
              renderBanners();
            } else if (status === 'CLOSED' || status === 'TIMED_OUT' || status === 'CHANNEL_ERROR') {
              isCloudOnline = false;
              updateConnectionUI('offline', 'Переподкл…');
              renderBanners();
            }
          });

        applyAppModeUI();
        renderAll();
        return;
      } catch (e) {
        console.warn('Cloud fallback:', e);
        toast('Облако недоступно — локальный режим: ' + e.message, 4200);
      }
    }

    if (mySeq !== connectSeq) return;
    isCloudOnline = false;
    if (cfg.appMode === 'TEAM' && !cfg.supabaseUrl && networkOnline) {
      if (offlineQueue.length) { offlineQueue = []; saveOfflineQueue([]); }
      await waitForMqttLib(4500);
      if (mySeq !== connectSeq) return;
      startMqttRelaySync();
    }
    applyAppModeUI();
    renderAll();
  }

  function normalizeMsgRow(r) {
    return {
      id: r.id || safeUuid(),
      room_code: r.room_code || state.code,
      sender_name: r.sender_name || 'Участник',
      sender_role: r.sender_role || 'ALL',
      target_role: r.target_role || 'ALL',
      priority: r.priority || 'NORMAL',
      kind: r.kind || 'TEXT',
      text_content: r.text_content || '',
      audio_path: r.audio_path || '',
      audio_url: r.audio_url || '',
      audio_mime: r.audio_mime || '',
      duration_ms: r.duration_ms || 0,
      acked_by: Array.isArray(r.acked_by) ? r.acked_by : [],
      created_at: r.created_at || new Date().toISOString(),
    };
  }

  function isAnotherListenerActive() {
    return cfg.appMode === 'TEAM' && state.listenerId && state.listenerId !== CLIENT_ID && state.listenerLeaseUntil > Date.now();
  }

  function claimListenerLease() {
    state.listenerId = CLIENT_ID;
    state.listenerName = cfg.userName || cfg.role;
    state.listenerLeaseUntil = Date.now() + 20000;
    bumpStateVersion();
    pushRoomState();
    if (leaseTimerId) clearInterval(leaseTimerId);
    leaseTimerId = setInterval(() => {
      if (!isListening) return;
      renewListenerLeaseOnly();
      renderLeaseBadge();
    }, 7000);
    renderLeaseBadge();
  }

  function releaseListenerLease() {
    if (leaseTimerId) { clearInterval(leaseTimerId); leaseTimerId = null; }
    if (state.listenerId === CLIENT_ID) {
      state.listenerId = '';
      state.listenerName = '';
      state.listenerLeaseUntil = 0;
      bumpStateVersion();
      pushRoomState();
    }
    renderLeaseBadge();
  }

  function renderLeaseBadge() {
    const b = el('listenerLeaseBadge');
    if (state.listenerId && state.listenerLeaseUntil > Date.now()) {
      const isMe = state.listenerId === CLIENT_ID;
      b.textContent = isMe ? ' Слушатель: Вы (Master)' : ` Слушает: ${state.listenerName}`;
      b.style.color = isMe ? '#7ef098' : '#ffd58a';
    } else {
      b.textContent = 'Слушатель: нет';
      b.style.color = 'var(--text-dim)';
    }
  }

  function getLineIndexById(id) {
    const idx = state.script.findIndex((l) => l.id === id);
    return idx >= 0 ? idx : 0;
  }
  function getCurrentLine() {
    return state.script[getLineIndexById(state.currentLineId)] || null;
  }
  function getNextActiveLine(curIdx) {
    let idx = curIdx + 1;
    while (idx < state.script.length && state.skippedLines.includes(state.script[idx].id)) idx++;
    return state.script[idx] || null;
  }

  function jumpToLine(lineId, isManual = true, recordUndo = true) {
    if (isManual && !canControlShow()) {
      toast('Режим просмотра: нажмите [Упр.] сверху справа, чтобы включить управление строками.', 3200);
      return;
    }
    const idx = state.script.findIndex((l) => l.id === lineId);
    if (idx < 0) return;

    if (recordUndo && state.currentLineId !== lineId) {
      jumpHistory.push(state.currentLineId);
      if (jumpHistory.length > 15) jumpHistory.shift();
    }

    const changed = state.currentLineId !== lineId;
    const prevIdx = getLineIndexById(state.currentLineId);
    const prevLineObj = state.script[prevIdx];
    if (isManual && changed) lastManualPrevLineId = state.currentLineId;
    state.currentLineId = lineId;
    bumpStateVersion();
    state.activeSuggestion = null;
    pendingBigJump = null;
    lastMatchedTs = Date.now();
    if (isManual || (changed && (idx - prevIdx <= 1 || idx < prevIdx))) {
      surfacedMissedCues = [];
    }
    if (changed) {
      if (prevLineObj && typeof recordRehearsalLineDuration === 'function') {
        recordRehearsalLineDuration(prevLineObj, Date.now() - (state.blockStartedAt || Date.now()));
      }
      state.blockStartedAt = Date.now();
      blockWarnedId = '';
      lastHeardTokenSet.clear();
      activeLineReadWordIdx = -1;
      activeLineCompletionRatio = 0;
      const stInfo = getStageForIndex(idx);
      if (stInfo.headerLine && !stageTimings.has(stInfo.headerLine.id)) {
        stageTimings.set(stInfo.headerLine.id, { title: stInfo.headerLine.text, enteredAt: Date.now() });
      }
      if (isManual) {
        const isCorr = Boolean(lastAiAdvanceMeta && Date.now() - lastAiAdvanceMeta.ts <= 8000 && lastAiAdvanceMeta.lineId !== lineId);
        const targetObj = state.script[idx];
        logShowEvent('MANUAL_JUMP', `Переход вручную на Q${String(lineId).padStart(3, '0')}${isCorr ? ' (поправка ИИ)' : ''}`, {
          targetLineId: lineId,
          isAiCorrection: isCorr,
          whileListeningAndAuto: Boolean(isListening && state.controlMode === 'AI_AUTO'),
          isHeader: Boolean(targetObj && isSilentMetaLine(targetObj)),
          heard: isCorr ? lastAiAdvanceMeta.heard : String(lastRecognizedPhrase || '').slice(-120),
        });
        recordTrainingTelemetry({ aiDecision: 'MANUAL_JUMP', manualCorrection: isCorr, lineId });
      }
    }
    radarSuggestedLineId = null;
    if (el('radarJumpBtn')) el('radarJumpBtn').classList.remove('visible');
    if (el('matchRadarBadge')) {
      el('matchRadarBadge').className = 'match-radar-badge' + (isListening ? ' hit' : '');
      el('matchRadarBadge').textContent = isListening ? ' Слушаю речь…' : ' Готов к прослушиванию речи';
    }

    if (isManual) {
      finalTranscriptBuffer = [];
      liveInterim = '';
      lastRecognizedPhrase = '';
      state.aiCooldownUntil = Date.now() + (Number(cfg.cooldownSec) || 2) * 1000;
      if (state.controlMode === 'PAUSED') state.controlMode = 'MANUAL_LOCK';
    }
    if (changed && prevLineObj && prevLineObj.blockType === 'MUSIC' && state.script[idx] && state.script[idx].blockType !== 'MUSIC') {
      if (isListening && cfg.recognitionEngine !== 'DIRECT_WHISPER') {
        restartSpeechRecognitionFresh('post_music');
      }
    }

    if (autoContinueTimerId) { clearTimeout(autoContinueTimerId); autoContinueTimerId = null; }
    renderAll();
    checkAndTriggerCues(true, false);
    if (changed && haState === 'ACTIVE_MASTER') {
      publishRoomEvent('line_go', {
        line_id: state.currentLineId,
        master_epoch: state.masterEpoch || 1,
        state_seq: state.stateSeq || 1,
        state_version: state.stateVersion,
        control_mode: state.controlMode,
        block_started_at: state.blockStartedAt,
        block_elapsed_ms: 0,
      });
      if (typeof evaluateAutomationRules === 'function') evaluateAutomationRules('line_uid', state.currentLineId);
      const enteredLine = state.script[idx];
      if (enteredLine && enteredLine.followMode === 'AUTO_CONTINUE' && !(typeof showHold !== 'undefined' && showHold)) {
        const waitMs = Math.max(200, (Number(enteredLine.durationSec) || 1) * 1000);
        autoContinueTimerId = setTimeout(() => {
          autoContinueTimerId = null;
          if (state.currentLineId === enteredLine.id && !(typeof showHold !== 'undefined' && showHold)) {
            stepLine(1);
          }
        }, waitMs);
      }
    }
    pushRoomState();
  }

  function undoLastJump() {
    if (!canControlShow() || !jumpHistory.length) return;
    const prevId = jumpHistory.pop();
    const isCorr = Boolean(lastAiAdvanceMeta && Date.now() - lastAiAdvanceMeta.ts <= 10000);
    // Cancel pending delay_ms tasks on the bridge when rolling back
    if (studioBridgeWs && studioBridgeConnected) {
      try { studioBridgeWs.send(JSON.stringify({ type: 'CANCEL_PENDING' })); } catch {}
    }
    logShowEvent('UNDO', `Откат на Q${String(prevId).padStart(3, '0')}${isCorr ? ' (поправка ИИ)' : ''}`, {
      targetLineId: prevId,
      isAiCorrection: isCorr,
      heard: isCorr ? lastAiAdvanceMeta.heard : '',
    });
    jumpToLine(prevId, true, false);
    toast(`Откат на строку #${prevId}`);
  }

  let lastGoStepPerfMs = 0;
  function stepLine(delta) {
    if (!canControlShow()) return;
    if (delta > 0) {
      const nowPerf = performance.now();
      if (nowPerf - lastGoStepPerfMs < 300) return; // Debounce accidental double-GO / Space
      lastGoStepPerfMs = nowPerf;
    }
    let idx = getLineIndexById(state.currentLineId) + delta;
    while (idx >= 0 && idx < state.script.length && state.skippedLines.includes(state.script[idx].id)) {
      idx += delta;
    }
    idx = Math.max(0, Math.min(state.script.length - 1, idx));
    const target = state.script[idx];
    if (target) jumpToLine(target.id, true);
  }

  function toggleSkipLine(lineId) {
    if (!canControlShow()) { toast('Только режим управления может снимать/пропускать строки.'); return; }
    const idx = getLineIndexById(lineId);
    const line = state.script[idx];
    if (!line) return;

    const targets = [line.id];
    if (line.isHeader) {
      for (let i = idx + 1; i < state.script.length; i++) {
        if (state.script[i].isHeader) break;
        targets.push(state.script[i].id);
      }
    }
    const willSkip = !state.skippedLines.includes(lineId);
    if (willSkip) {
      targets.forEach((id) => { if (!state.skippedLines.includes(id)) state.skippedLines.push(id); });
      toast(line.isHeader ? `Блок «${line.text.slice(0, 30)}» снят (ИИ его пропустит).` : `Строка #${lineId} пропущена.`);
    } else {
      state.skippedLines = state.skippedLines.filter((id) => !targets.includes(id));
      toast(line.isHeader ? 'Блок возвращён в программу.' : `Строка #${lineId} возвращена.`);
    }
    bumpStateVersion();
    renderAll();
    pushRoomState();
  }

  function setControlMode(mode) {
    if (!canControlShow()) return;
    state.controlMode = mode;
    bumpStateVersion();
    if (mode !== 'AI_AUTO') { state.activeSuggestion = null; finalTranscriptBuffer = []; liveInterim = ''; }
    if (mode === 'PAUSED') toast('ИИ остановлен — жёсткая пауза.');
    else if (mode === 'MANUAL_LOCK') toast('Ручной режим (MANUAL_LOCK) — ИИ только подсказывает.');
    else { state.aiCooldownUntil = 0; lastMatchedTs = Date.now(); toast('Режим AI_AUTO активирован.'); }
    renderAll();
    pushRoomState();
  }

  let studioBridgeWs = null;
  let studioBridgeConnected = false;
  let hwSafetyMode = 'SAFE';
  let bridgeArmToken = '';
  let bridgeTargetHealth = {};
  let autoContinueTimerId = null;
  const bridgeLogs = [];

  function addBridgeLog(text) {
    const t = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    bridgeLogs.push(`[${t}] ${text}`);
    if (bridgeLogs.length > 30) bridgeLogs.shift();
    const box = el('bridgeLogList');
    if (box) box.innerHTML = bridgeLogs.slice().reverse().map((s) => `<div class="log-row">${escapeHtml(s)}</div>`).join('');
  }

  function updateHwSafetyUI() {
    const pill = el('hwSafetyPill');
    const lbl = el('hwSafetyLabel');
    const tb = document.querySelector('.topbar');
    if (pill) pill.className = `hw-safety-pill mode-${hwSafetyMode}`;
    if (lbl) lbl.textContent = hwSafetyMode === 'DRY_RUN' ? 'DRY-RUN' : hwSafetyMode;
    if (tb) tb.classList.toggle('hw-armed', hwSafetyMode === 'ARMED');
  }

  function validateScenarioForArmed() { return window.__StageSyncV16.safety.validateScenarioForArmed(state.script, state.skippedLines); }

  function approveAllDraftLines() {
    let n = 0;
    (state.script || []).forEach((l) => {
      if (l && l.approvalStatus === 'DRAFT_AI') {
        l.approvalStatus = 'APPROVED';
        n++;
      }
    });
    if (n > 0) {
      bumpStateVersion();
      persistLocalSnapshot();
      renderAll();
      toast(`Утверждено строк: ${n} (DRAFT_AI → APPROVED)`);
    }
    return n;
  }

  async function setBridgeMode(mode) {
    if (mode === 'ARMED') {
      const report = validateScenarioForArmed();
      if (!report.ok) {
        const lines = report.errors.slice(0, 6).map((x) => `• ${x.msg}`).join('\n');
        const forceApprove = report.draftCount > 0 && report.errors.length === 1;
        const ok = await uiConfirm(
          `Валидатор сценария нашёл проблемы перед ARMED:\n${lines}${report.warnings.length ? `\nПредупреждений: ${report.warnings.length}` : ''}\n\n${forceApprove ? 'Утвердить все DRAFT_AI строки и продолжить?' : 'Устраните ошибки в сценарии или перейдите в DRY-RUN.'}`,
          { title: 'Проверка перед ARMED', okText: forceApprove ? 'Утвердить и ARMED' : 'Всё равно ARMED', danger: true }
        );
        if (!ok) return;
        if (forceApprove) approveAllDraftLines();
      } else if (report.warnings.length > 0) {
        addBridgeLog(`Pre-ARMED warnings: ${report.warnings.length}`);
      }
    }
    hwSafetyMode = mode;
    updateHwSafetyUI();
    if (typeof updateMonolithNotchStatus === 'function') updateMonolithNotchStatus();
    if (studioBridgeWs && studioBridgeConnected) {
      studioBridgeWs.send(JSON.stringify({ type: 'SET_MODE', mode }));
    }
    logShowEvent('HW_MODE', `Режим оборудования: ${mode}`);
    toast(`Предохранитель оборудования: ${mode}`, 2200);
  }

  function sendBridgeHaRole(role, epoch) {
    if (studioBridgeWs && studioBridgeConnected) {
      studioBridgeWs.send(JSON.stringify({ type: 'ha_role', role, master_epoch: epoch, master_id: DEVICE_ID }));
    }
  }

  function parseHwCmdToAction(target, cmdText) {
    const raw = String(cmdText || '').trim();
    if (!target || target === 'NONE' || !raw) return null;
    const t = String(target).toUpperCase();
    if (t === 'RESOLUME') {
      const mCol = raw.match(/columns?\/(\d+)|^(?:col|колонка)\s*(\d+)/i);
      if (mCol) return { target: 'resolume_main', cmd: 'column_connect', params: { column: Number(mCol[1] || mCol[2]), allowRetrigger: false } };
      const mClip = raw.match(/layers?\/(\d+)\/clips?\/(\d+)/i);
      if (mClip) return { target: 'resolume_main', cmd: 'clip_connect', params: { layer: Number(mClip[1]), clip: Number(mClip[2]) } };
      const mBpm = raw.match(/^(?:bpm|tempo)\s+(\d+(?:\.\d+)?)/i);
      if (mBpm) return { target: 'resolume_main', cmd: 'tempo_bpm', params: { bpm: Number(mBpm[1]) } };
      return { target: 'resolume_main', cmd: 'raw_osc', params: { address: raw, args: [1] } };
    }
    if (t === 'LIGHT') {
      if (raw.startsWith('/')) return { target: 'lights_foh', cmd: 'raw_osc', params: { address: raw, args: [1] } };
      return { target: 'lights_foh', cmd: raw, params: { text: raw } };
    }
    if (t === 'MIXER') {
      const mMute = raw.match(/ch\s*(\d+)\s*(mute|unmute)/i);
      if (mMute) return { target: 'mixer_foh', cmd: 'channel_mute', params: { channel: Number(mMute[1]), mute: mMute[2].toLowerCase() === 'mute' } };
      const mScene = raw.match(/^(?:scene|сцена)\s+(\S+)/i);
      if (mScene) return { target: 'mixer_foh', cmd: 'scene_recall', params: { scene: mScene[1] } };
      return { target: 'mixer_foh', cmd: raw, params: {} };
    }
    if (t === 'COMPANION') {
      const mComp = raw.match(/(\d+)\s*[\/,]\s*(\d+)\s*[\/,]\s*(\d+)/);
      if (mComp) return { target: 'companion', cmd: 'press', params: { page: Number(mComp[1]), row: Number(mComp[2]), col: Number(mComp[3]) } };
      return { target: 'companion', cmd: raw, params: {} };
    }
    if (t === 'OBS') {
      const mScene = raw.match(/^(?:scene|сцена)\s+(.+)/i);
      if (mScene) return { target: 'obs_stream', cmd: 'scene', params: { sceneName: mScene[1].trim() } };
      const mMute = raw.match(/^mute\s+(.+)/i);
      if (mMute) return { target: 'obs_stream', cmd: 'mute', params: { inputName: mMute[1].trim(), mute: true } };
      return { target: 'obs_stream', cmd: raw.toLowerCase().replace(/\s+/g, '_'), params: {} };
    }
    if (t === 'VMIX') {
      const m = raw.match(/^([A-Za-z0-9]+)(?:\s+(\S+))?(?:\s+(\S+))?/);
      if (m) return { target: 'vmix_main', cmd: 'api', params: { function: m[1], input: m[2] || '1', value: m[3] } };
      return { target: 'vmix_main', cmd: 'api', params: { function: 'Fade', input: '1' } };
    }
    if (t === 'TRACK') {
      const mPlay = raw.match(/^(?:play|трек)\s+(.+)/i);
      if (mPlay) return { target: 'tracks_local', cmd: 'play', params: { track: mPlay[1].trim() } };
      if (/fade/i.test(raw)) return { target: 'tracks_local', cmd: 'fade_stop_all', params: { fade_ms: 1000 } };
      if (/stop|стоп/i.test(raw)) return { target: 'tracks_local', cmd: 'stop', params: {} };
      return { target: 'tracks_local', cmd: 'play', params: { track: raw } };
    }
    return { target, cmd: raw, params: {} };
  }

  function sendBridgeExecCue(cue, source = 'MANUAL_CONFIRM') {
    if (!cue || !cue.hwAction || !cue.hwAction.target || cue.hwAction.target === 'NONE') return;
    if (hwSafetyMode === 'SAFE') { addBridgeLog(`BLOCKED_SAFE: ${cue.hwAction.cmd}`); return; }
    const act = parseHwCmdToAction(cue.hwAction.target, cue.hwAction.cmd);
    if (!act) return;
    if (!studioBridgeWs || !studioBridgeConnected) {
      addBridgeLog(`OFFLINE: ${cue.hwAction.target} ${cue.hwAction.cmd}`);
      return;
    }
    if (source !== 'AUTO_AI' && typeof markManualOverrideLock === 'function') {
      markManualOverrideLock(cue.hwAction.target);
    }
    const execId = `${hwSafetyMode}:${state.code}:E${state.masterEpoch}:L${state.currentLineId}:${cue.id}:${state.blockStartedAt || 0}`;
    studioBridgeWs.send(JSON.stringify({
      v: 1,
      type: 'EXEC_CUE',
      exec_id: execId,
      arm_token: bridgeArmToken,
      room_code: state.code,
      line_id: state.currentLineId,
      cue_id: cue.id,
      source,
      manual_confirm: source !== 'AUTO_AI',
      manual_refire: source === 'MANUAL_TEST',
      issued_at_ms: Date.now(),
      ttl_ms: 2500,
      actions: [act],
    }));
  }

  async function sendBridgePanic(scope = ['light', 'sound', 'video']) {
    if (!isStageManagerOrDirector()) {
      toast('Safe Macros / PANIC доступны только ролям DIRECTOR и STAGE_MANAGER (Помреж).', 4200);
      return;
    }
    const ok = await uiConfirm(
      'Активировать безопасные макросы (Safe Macros)?\n• Свет: дежурный / зальный свет (House / Work Light)\n• Звук: убрать фонограмму (микрофон объявлений открыт)\n• Видео: безопасная статичная заставка (Safe Slide)',
      { title: 'PANIC — Safe Macros', okText: 'ВЫПОЛНИТЬ SAFE MACROS', cancelText: 'Отмена', danger: true }
    );
    if (!ok) return;
    hwSafetyMode = 'SAFE';
    bridgeArmToken = '';
    updateHwSafetyUI();
    if (typeof updateMonolithNotchStatus === 'function') updateMonolithNotchStatus();
    if (studioBridgeWs && studioBridgeConnected) {
      const callerRole = cfg.role === 'ASSISTANT' ? 'STAGE_MANAGER' : String(cfg.role || 'DIRECTOR').toUpperCase();
      studioBridgeWs.send(JSON.stringify({ type: 'SAFE_MACRO', targets: scope, caller_role: callerRole }));
    }
    logShowEvent('SAFE_MACRO', `PANIC Safe Macros выполнены (${scope.join(', ')})`);
    toast('PANIC Safe Macros активированы (Свет / Звук / Видео).', 3500);
  }

  let bridgePingTimer = null;
  let bridgeReconnectTimer = null;
  function connectStudioBridge() {
    if (bridgeReconnectTimer) { clearTimeout(bridgeReconnectTimer); bridgeReconnectTimer = null; }
    if (bridgePingTimer) { clearInterval(bridgePingTimer); bridgePingTimer = null; }
    const rawUrl = (el('rackBridgeUrl')?.value || cfg.bridgeUrl || 'ws://127.0.0.1:8765/bridge').trim();
    const tok = (el('rackBridgeToken')?.value || cfg.bridgeToken || '').trim();
    if (studioBridgeWs) { try { studioBridgeWs.onclose = null; studioBridgeWs.close(); } catch {} studioBridgeWs = null; }
    try {
      const ws = new WebSocket(rawUrl);
      studioBridgeWs = ws;
      ws.onopen = () => {
        studioBridgeConnected = true;
        if (el('bridgeStatusBadge')) { el('bridgeStatusBadge').textContent = 'Bridge: Подключён OK'; el('bridgeStatusBadge').style.color = '#86efac'; }
        if (tok) ws.send(JSON.stringify({ type: 'AUTH', token: tok }));
        ws.send(JSON.stringify({ type: 'PING', client_ms: Date.now() }));
        if (haState === 'ACTIVE_MASTER') sendBridgeHaRole(haState, state.masterEpoch || 1);
        bridgePingTimer = setInterval(() => {
          if (studioBridgeWs === ws && ws.readyState === WebSocket.OPEN) {
            try { ws.send(JSON.stringify({ type: 'PING', client_ms: Date.now() })); } catch {}
          }
        }, 15000);
        addBridgeLog(`Подключено к ${rawUrl}`);
      };
      ws.onclose = () => {
        if (studioBridgeWs !== ws) return;
        studioBridgeConnected = false;
        if (bridgePingTimer) { clearInterval(bridgePingTimer); bridgePingTimer = null; }
        if (el('bridgeStatusBadge')) { el('bridgeStatusBadge').textContent = 'Bridge: Отключён'; el('bridgeStatusBadge').style.color = '#fca5a5'; }
        if (cfg.bridgeUrl) {
          bridgeReconnectTimer = setTimeout(connectStudioBridge, 4500);
        }
      };
      ws.onmessage = (ev) => {
        let d = null;
        try { d = JSON.parse(ev.data); } catch { return; }
        if (d.type === 'HELLO_ACK') {
          hwSafetyMode = d.mode || 'SAFE';
          updateHwSafetyUI();
          if (!d.authed && !tok && el('bridgeStatusBadge')) {
            el('bridgeStatusBadge').textContent = 'Bridge: Требуется токен';
            el('bridgeStatusBadge').style.color = '#fde68a';
          }
        } else if (d.type === 'AUTH_RESULT') {
          if (!d.authed) {
            if (el('bridgeStatusBadge')) { el('bridgeStatusBadge').textContent = 'Bridge: Неверный токен'; el('bridgeStatusBadge').style.color = '#fca5a5'; }
            toast('Неверный токен Studio Bridge (см. bridge/.bridge_token)', 3500);
          } else if (el('bridgeStatusBadge')) {
            el('bridgeStatusBadge').textContent = 'Bridge: Авторизован OK';
            el('bridgeStatusBadge').style.color = '#86efac';
            refreshLocalBridgeSttInfo();
          }
        } else if (d.type === 'MODE_CHANGED' || d.type === 'PANIC_EXECUTED') {
          hwSafetyMode = d.mode || 'SAFE';
          bridgeArmToken = d.arm_token || '';
          updateHwSafetyUI();
          if (d.type === 'PANIC_EXECUTED') addBridgeLog('PANIC_ALL_SAFE выполнен');
        } else if (d.type === 'ERROR') {
          addBridgeLog(`ERR: ${d.detail || 'Ошибка моста'}`);
          toast(`Bridge: ${d.detail || 'Ошибка'}`, 3000);
        } else if (d.type === 'PRECHECK_RESULT') {
          bridgeTargetHealth = d.targets || {};
          if (typeof updateBridgeStatusStrip === 'function') updateBridgeStatusStrip();
          if (el('preflightModal')?.classList.contains('open') && typeof runPreflightChecksUI === 'function') runPreflightChecksUI();
        } else if (d.type === 'DELAYED_EXEC_RESULT') {
          const r = d.result || {};
          const st = r.status === 'SENT_NO_FEEDBACK' ? 'SENT (no feedback)' : (r.status || 'OK');
          addBridgeLog(`DELAYED ${d.exec_id || ''}: ${st}`);
        } else if (d.type === 'HW_TRIGGER_GO') {
          const act = String(d.action || 'GO').toUpperCase();
          if (act === 'GO') stepLine(1);
          else if (act === 'UNDO') undoLastJump();
          else if (act === 'HOLD' && el('holdShowBtn')) el('holdShowBtn').click();
          else if (act === 'PANIC') sendBridgePanic();
          else if (act === 'JUMP' && d.line_id != null) jumpToLine(Number(d.line_id), true);
          addBridgeLog(`HW_TRIGGER (${d.source || 'EXT'}): ${act}`);
        } else if (d.type === 'timecode' && d.tc) {
          if (typeof handleIncomingTimecode === 'function') handleIncomingTimecode(d.tc, Number(d.fps || 25));
        } else if (d.type === 'incoming_osc_midi' && d.key) {
          if (typeof evaluateAutomationRules === 'function') evaluateAutomationRules('incoming_osc_midi', d.key);
          addBridgeLog(`INCOMING ${d.key}`);
        } else if (d.type === 'EXEC_RESULT') {
          const r0 = d.results && d.results[0];
          const rawSt = d.status || (r0 && r0.status) || 'OK';
          const st = rawSt === 'SENT_NO_FEEDBACK' ? 'SENT (no feedback)' : rawSt;
          addBridgeLog(`EXEC ${d.exec_id || ''}: ${st}`);
          if (el('deptCueHwTestStatus')) el('deptCueHwTestStatus').textContent = `Статус: ${st}`;
        } else if (d.type === 'PENDING_CANCELLED') {
          addBridgeLog(`Отменено отложенных задач: ${d.count || 0}`);
        } else if (d.type === 'audio_meter') {
          updateLocalSttMeter(d);
        } else if (d.type === 'STT_MODEL_PROGRESS') {
          updateLocalSttModelProgress(d);
        } else if (d.type === 'STT_STARTED') {
          localSttActive = true;
          updateLocalSttStatusUI();
          addBridgeLog(`Local STT активен (${d.engine || 'HYBRID'})`);
        } else if (d.type === 'STT_STOPPED') {
          localSttActive = false;
          updateLocalSttStatusUI();
        } else if (d.type === 'stt_interim' || d.type === 'stt_final') {
          if ((isListening || localSttActive) && cfg.recognitionEngine === 'LOCAL_BRIDGE' && d.text) {
            const engTag = d.engine ? `[${d.engine}${d.latency_ms ? ' ' + Math.round(d.latency_ms) + 'ms' : ''}] ` : '';
            if (el('heardPill')) el('heardPill').textContent = `${engTag}«${d.text.slice(-58)}»`;
            if (window.__StageSyncV16 && window.__StageSyncV16.stallWatchdog) window.__StageSyncV16.stallWatchdog.markTranscript();
            highlightActiveLineWords(d.text);
            if (d.type === 'stt_final') { pushFinalTranscript(d.text); }
            else { liveInterim = d.text; }
            evaluateLocalMatch(d.text, d.type === 'stt_final', 0);
          }
        }
      };
    } catch {}
  }

  function checkAndTriggerCues(isOriginator = true, autoPush = true) {
    const curIdx = getLineIndexById(state.currentLineId);
    const curLine = state.script[curIdx];
    const nextLine = getNextActiveLine(curIdx);
    const lookahead = [];
    if (curLine && !state.skippedLines.includes(curLine.id)) lookahead.push({ line: curLine, type: 'GO' });
    if (nextLine) lookahead.push({ line: nextLine, type: 'STANDBY' });

    let firedChanged = false;
    const tgBatches = new Map();

    lookahead.forEach(({ line, type }) => {
      if (!Array.isArray(line.cues)) return;
      line.cues.forEach((cue) => {
        const fireKey = `${type}:${cue.id}`;
        const matchesMyRole = cfg.appMode === 'SOLO' || cfg.role === 'DIRECTOR' || cfg.role === 'ASSISTANT' || cfg.role === 'ALL' || cfg.role === cue.dept || deptFilter === cue.dept;

        if (!locallyAlertedCues.has(fireKey) && matchesMyRole) {
          locallyAlertedCues.add(fireKey);
          if (type === 'GO') {
            playTone('go');
            flashScreen('cue');
            toast(`ВЫПОЛНИТЬ [${DEPT_LABELS[cue.dept] || cue.dept}]: ${cue.text}`, 5000);
            if (isOriginator && haState === 'ACTIVE_MASTER' && cue.hwAction && cue.hwAction.mode === 'auto' && hwSafetyMode === 'ARMED') {
              sendBridgeExecCue(cue, 'AUTO_AI');
            }
          } else {
            playTone('standby');
          }
        }

        if (isOriginator && !state.firedCues.includes(fireKey)) {
          state.firedCues.push(fireKey);
          firedChanged = true;
          if (type === 'GO') {
            cueGoTimestamps.set(cue.id, Date.now());
            logShowEvent('CUE_GO', `[${DEPT_LABELS[cue.dept] || cue.dept}] ${cue.text}`, { cueId: cue.id, dept: cue.dept });
          }
          if (type === 'GO' && cfg.appMode === 'TEAM' && cfg.tgAlerts && cfg.workerUrl) {
            if (!tgBatches.has(cue.dept)) tgBatches.set(cue.dept, []);
            tgBatches.get(cue.dept).push(`• #${line.id}: ${cue.text}`);
          }
        }
      });
    });

    if (tgBatches.size > 0) {
      tgBatches.forEach((lines, dept) => {
        sendTelegramNotify({
          target_role: dept,
          priority: 'URGENT',
          title: `${state.title} · GO (${DEPT_LABELS[dept] || dept})`,
          text: lines.join('\n'),
        });
      });
    }

    if (firedChanged && autoPush) pushRoomState();
    renderBanners();
    updatePocketOverlayContent();
  }

  async function toggleCueFlag(kind, cueId) {
    const isStandby = kind === 'STANDBY';
    const arr = isStandby ? state.standbyReady : state.ackedCues;
    const isCurrentlyActive = arr.includes(cueId);
    const nextActive = !isCurrentlyActive;

    applyAtomicCueFlag(kind, cueId, nextActive, false);
    if (nextActive) {
      if (isStandby) {
        const stTs = cueGoTimestamps.get(`SB:${cueId}`);
        const reactionMs = stTs ? Math.max(0, Date.now() - stTs) : null;
        logShowEvent('CUE_STANDBY_READY', `Цех подтвердил готовность (${cueId})${reactionMs !== null ? ` за ${(reactionMs / 1000).toFixed(1)}с` : ''}`, { cueId, reactionMs });
      } else {
        const goTs = cueGoTimestamps.get(cueId);
        const reactionMs = goTs ? Math.max(0, Date.now() - goTs) : null;
        logShowEvent('CUE_ACK', `Метка выполнена (${cueId})${reactionMs !== null ? ` за ${(reactionMs / 1000).toFixed(1)}с` : ''}`, { cueId, reactionMs });
      }
    }

    if (cfg.appMode === 'TEAM' && supabaseClient && isCloudOnline && networkOnline) {
      try {
        const { data, error } = await supabaseClient.rpc('toggle_room_cue_flag', {
          p_code: state.code,
          p_kind: kind,
          p_key: cueId,
          p_active: nextActive,
        });
        if (!error && data) {
          state.stateVersion = Math.max(state.stateVersion, Number(data.state_version || state.stateVersion));
          if (Array.isArray(data.acked_cues)) state.ackedCues = data.acked_cues;
          if (Array.isArray(data.standby_ready)) state.standbyReady = data.standby_ready;
          persistLocalSnapshot();
          renderBanners();
          if (supaChannel) {
            supaChannel.send({
              type: 'broadcast',
              event: 'room_state',
              payload: {
                state_version: state.stateVersion,
                acked_cues: state.ackedCues,
                standby_ready: state.standbyReady,
              },
            }).catch(() => {});
          }
          return;
        }
      } catch {}
    }

    if (canControlShow()) {
      bumpStateVersion();
      pushRoomState({}, false);
    } else if (cfg.appMode === 'TEAM') {
      // Не-контролирующие цеха НИКОГДА не перезаписывают /state целиком!
      publishRoomEvent('cue_flag', { kind, cueId, active: nextActive });
    }
  }

  // ==================== AUDIO ENGINE (MULTI-CH USB + SPECTRAL VAD + PREROLL WORKLET) ====================

  const PREROLL_WORKLET_CODE = `
class StageSyncPreRollProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.ringLen = Math.floor(sampleRate * 0.42);
    this.ring = new Float32Array(this.ringLen);
    this.ringPos = 0;
    this.recording = false;
    this.chunks = [];
    this.recSamples = 0;
    this.maxSamples = Math.floor(sampleRate * 6.0);
    this.port.onmessage = (ev) => {
      const cmd = ev.data && ev.data.cmd;
      if (cmd === 'start' && !this.recording) {
        this.recording = true;
        this.chunks = [];
        const pre = new Float32Array(this.ringLen);
        const tail = this.ringLen - this.ringPos;
        pre.set(this.ring.subarray(this.ringPos), 0);
        pre.set(this.ring.subarray(0, this.ringPos), tail);
        this.chunks.push(pre);
        this.recSamples = pre.length;
      } else if (cmd === 'stop' && this.recording) {
        this.flush();
      } else if (cmd === 'cancel') {
        this.recording = false;
        this.chunks = [];
        this.recSamples = 0;
      }
    };
  }
  flush() {
    this.recording = false;
    const total = this.recSamples;
    const out = new Float32Array(total);
    let off = 0;
    for (const c of this.chunks) { out.set(c, off); off += c.length; }
    this.chunks = [];
    this.recSamples = 0;
    this.port.postMessage({ type: 'pcm', samples: out, sampleRate }, [out.buffer]);
  }
  process(inputs) {
    const chs = inputs[0];
    if (!chs || !chs.length || !chs[0]) return true;
    const len = chs[0].length;
    const nCh = chs.length;
    let frameBuf = null;
    if (this.recording) frameBuf = new Float32Array(len);
    for (let i = 0; i < len; i++) {
      let acc = 0;
      for (let c = 0; c < nCh; c++) acc += chs[c][i] || 0;
      const sample = nCh > 1 ? acc / nCh : acc;
      this.ring[this.ringPos] = sample;
      this.ringPos = (this.ringPos + 1) % this.ringLen;
      if (frameBuf) frameBuf[i] = sample;
    }
    if (this.recording && frameBuf) {
      this.chunks.push(frameBuf);
      this.recSamples += frameBuf.length;
      if (this.recSamples >= this.maxSamples) this.flush();
    }
    return true;
  }
}
registerProcessor('stagesync-preroll-processor', StageSyncPreRollProcessor);
`;

  function encodeWav16k(samples, srcRate) {
    const targetRate = 16000;
    const ratio = srcRate / targetRate;
    const outLen = Math.max(1, Math.floor(samples.length / ratio));
    const buf = new ArrayBuffer(44 + outLen * 2);
    const view = new DataView(buf);
    const writeStr = (off, s) => { for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i)); };
    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + outLen * 2, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, targetRate, true);
    view.setUint32(28, targetRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, outLen * 2, true);
    for (let i = 0; i < outLen; i++) {
      const start = Math.floor(i * ratio);
      const end = Math.max(start + 1, Math.min(samples.length, Math.floor((i + 1) * ratio)));
      let sum = 0;
      for (let j = start; j < end; j++) sum += samples[j] || 0;
      const s = Math.max(-1, Math.min(1, sum / (end - start)));
      view.setInt16(44 + i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }
    return new Blob([buf], { type: 'audio/wav' });
  }

  function updateChannelSelectOptions(chCount) {
    lastKnownChannelCount = Math.max(2, chCount || 2);
    const sel = el('rackChannel');
    const prev = cfg.audioChannel || 'SUM';
    sel.innerHTML = '';

    const addOpt = (val, text) => {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = text;
      sel.appendChild(o);
    };

    addOpt('SUM', 'Стерео / Сумма (все каналы)');
    for (let i = 0; i < lastKnownChannelCount; i++) {
      const tag = i === 0 ? ' (L)' : i === 1 ? ' (R)' : '';
      addOpt(`CH:${i}`, `Канал ${i + 1}${tag}`);
    }
    for (let i = 0; i + 1 < lastKnownChannelCount; i += 2) {
      addOpt(`PAIR:${i}`, `Стереопара ${i + 1}+${i + 2}`);
    }

    const normalized = prev === 'L' ? 'CH:0' : prev === 'R' ? 'CH:1' : prev;
    sel.value = Array.from(sel.options).some((o) => o.value === normalized) ? normalized : 'SUM';
  }

  async function toggleListening(forceTakeover = false) {
    if (isListening) { stopListening(true); return; }

    if (!forceTakeover && isAnotherListenerActive()) {
      const ok = await uiConfirm(
        `Сцену уже слушает «${state.listenerName}».\n\nЧтобы не было конфликта двух микрофонов, одновременно слушать может только 1 устройство.\n\nЗабрать микрофон себе?`,
        { title: 'Активный слушатель', okText: 'Забрать микрофон' }
      );
      if (!ok) return;
    }

    try {
      const isMixer = cfg.audioProfile === 'MIXER_LINE';
      const baseAudio = {
        deviceId: cfg.micDeviceId ? { exact: cfg.micDeviceId } : undefined,
        echoCancellation: !isMixer,
        noiseSuppression: cfg.audioProfile === 'HALL_MIC',
        autoGainControl: cfg.audioProfile === 'HALL_MIC',
      };

      try {
        micStream = await navigator.mediaDevices.getUserMedia({
          audio: { ...baseAudio, channelCount: isMixer ? { ideal: 16 } : { ideal: 1 } },
        });
      } catch {
        try {
          micStream = await navigator.mediaDevices.getUserMedia({ audio: baseAudio });
        } catch {
          micStream = await navigator.mediaDevices.getUserMedia({ audio: { ...baseAudio, deviceId: undefined } });
          if (cfg.micDeviceId) {
            cfg.micDeviceId = '';
            saveCfg();
            toast('Выбранный USB-пульт не найден — переключено на системный микрофон.', 3800);
          }
        }
      }

      await ensureAudioCtxRunning();
      activeAudioNodes = [];

      const track = micStream.getAudioTracks()[0];
      if (track) {
        track.onended = () => {
          if (isListening) {
            stopListening(true);
            toast('Потерян аудиовход (карта/микрофон отключены)! Проверьте подключение.', 5500);
          }
        };
      }
      const trackCh = (track && track.getSettings && track.getSettings().channelCount) || 2;
      const source = audioCtx.createMediaStreamSource(micStream);
      activeAudioNodes.push(source);

      const chCount = Math.max(1, Math.min(32, Math.max(trackCh || 0, source.channelCount || 2)));
      updateChannelSelectOptions(chCount);

      chAnalysers = [];
      const meterChCount = Math.min(8, chCount);
      if (meterChCount >= 2) {
        const meterSplitter = audioCtx.createChannelSplitter(chCount);
        source.connect(meterSplitter);
        activeAudioNodes.push(meterSplitter);
        for (let ci = 0; ci < meterChCount; ci++) {
          const an = audioCtx.createAnalyser();
          an.fftSize = 256;
          meterSplitter.connect(an, ci, 0);
          activeAudioNodes.push(an);
          chAnalysers.push({ idx: ci, analyser: an, buf: new Float32Array(an.fftSize) });
        }
      }

      let currentNode = source;
      const chSel = cfg.audioChannel === 'L' ? 'CH:0' : cfg.audioChannel === 'R' ? 'CH:1' : (cfg.audioChannel || 'SUM');
      if (chSel.startsWith('CH:') || chSel.startsWith('PAIR:')) {
        const splitter = audioCtx.createChannelSplitter(chCount);
        const merger = audioCtx.createChannelMerger(1);
        source.connect(splitter);
        activeAudioNodes.push(splitter, merger);
        if (chSel.startsWith('CH:')) {
          const idx = Math.min(chCount - 1, Math.max(0, parseInt(chSel.slice(3), 10) || 0));
          splitter.connect(merger, idx, 0);
        } else {
          const idx = Math.min(chCount - 2, Math.max(0, parseInt(chSel.slice(5), 10) || 0));
          splitter.connect(merger, idx, 0);
          splitter.connect(merger, idx + 1, 0);
        }
        currentNode = merger;
      }

      gainNode = audioCtx.createGain();
      gainNode.gain.value = Math.pow(10, (Number(cfg.inputGainDb) || 0) / 20);
      currentNode.connect(gainNode);
      activeAudioNodes.push(gainNode);

      // Ветка 1: честный CLIP! ДО фильтров и компрессора (fftSize 2048 ловит короткие пики)
      clipAnalyserNode = audioCtx.createAnalyser();
      clipAnalyserNode.fftSize = 2048;
      gainNode.connect(clipAnalyserNode);
      activeAudioNodes.push(clipAnalyserNode);

      // Ветка 2: спектральный VAD ДО полосовых фильтров (видит реальный бас и аплодисменты!)
      vadAnalyserNode = audioCtx.createAnalyser();
      vadAnalyserNode.fftSize = 1024;
      gainNode.connect(vadAnalyserNode);
      activeAudioNodes.push(vadAnalyserNode);

      // Ветка 3: концертный полосовой фильтр -> компрессор -> запись / Whisper
      let recIn = gainNode;
      if (cfg.audioProfile === 'HALL_MIC') {
        const hp1 = audioCtx.createBiquadFilter();
        hp1.type = 'highpass';
        hp1.frequency.value = Number(cfg.hpfHz) || 220;
        const hp2 = audioCtx.createBiquadFilter();
        hp2.type = 'highpass';
        hp2.frequency.value = Number(cfg.hpfHz) || 220;
        const presence = audioCtx.createBiquadFilter();
        presence.type = 'peaking';
        presence.frequency.value = 2400;
        presence.gain.value = cfg.presenceDb != null ? Number(cfg.presenceDb) : 5;
        presence.Q.value = 1.2;
        const lp = audioCtx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 4200;
        gainNode.connect(hp1);
        hp1.connect(hp2);
        hp2.connect(presence);
        presence.connect(lp);
        activeAudioNodes.push(hp1, hp2, presence, lp);
        recIn = lp;
      } else {
        const hp = audioCtx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = isMixer ? 90 : 110;
        const lp = audioCtx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = isMixer ? 5200 : 4500;
        gainNode.connect(hp);
        hp.connect(lp);
        activeAudioNodes.push(hp, lp);
        recIn = lp;
      }

      let outNode = recIn;
      if (cfg.compressorEnabled) {
        const comp = audioCtx.createDynamicsCompressor();
        comp.threshold.value = -24;
        comp.knee.value = 18;
        comp.ratio.value = 4;
        comp.attack.value = 0.005;
        comp.release.value = 0.18;
        outNode.connect(comp);
        activeAudioNodes.push(comp);
        outNode = comp;
      }

      const dest = audioCtx.createMediaStreamDestination();
      outNode.connect(dest);
      activeAudioNodes.push(dest);
      processedStream = dest.stream;

      // Инициализация AudioWorklet pre-roll для Direct Whisper (загружаем модуль 1 раз на AudioContext!)
      workletReady = false;
      if (cfg.recognitionEngine === 'DIRECT_WHISPER' && audioCtx.audioWorklet) {
        try {
          if (workletModuleLoadedCtx !== audioCtx) {
            const wBlob = new Blob([PREROLL_WORKLET_CODE], { type: 'application/javascript' });
            const wUrl = URL.createObjectURL(wBlob);
            await audioCtx.audioWorklet.addModule(wUrl);
            URL.revokeObjectURL(wUrl);
            workletModuleLoadedCtx = audioCtx;
          }
          workletNode = new AudioWorkletNode(audioCtx, 'stagesync-preroll-processor');
          workletNode.port.onmessage = async (ev) => {
            if (!isListening || !ev.data || ev.data.type !== 'pcm') return;
            const wavBlob = encodeWav16k(ev.data.samples, ev.data.sampleRate);
            if (wavBlob.size < 6000) return;
            directBusy = true;
            try {
              const audioBase64 = await blobToBase64(wavBlob);
              const res = await workerPost('/api/transcribe', { audioBase64, language: 'ru', prompt: getWhisperContextPrompt() }, 10000);
              if (res && res.text && res.text.trim().length >= 3) {
                const phrase = res.text.trim();
                el('heardPill').textContent = ` «${phrase.slice(-58)}»`;
                pushFinalTranscript(phrase);
                evaluateLocalMatch(phrase, true);
              }
            } catch (err) {
              console.warn('Pre-roll Whisper err:', err);
            } finally {
              directBusy = false;
            }
          };
          outNode.connect(workletNode);
          activeAudioNodes.push(workletNode);
          workletReady = true;
        } catch (wErr) {
          console.warn('AudioWorklet fallback to MediaRecorder:', wErr);
        }
      }

      isListening = true;
      wakeLockWanted = true;
      if (!wakeLock) requestWakeLockSafe().then((wl) => { if (wl) wakeLock = wl; });
      document.body.classList.add('is-listening');
      srFailCount = 0;
      lastMatchedTs = Date.now();
      if (state.controlMode === 'PAUSED' && canControlShow()) {
        state.controlMode = 'AI_AUTO';
        state.aiCooldownUntil = 0;
        renderAll();
      }
      if (cfg.appMode === 'TEAM') {
        claimListenerLease();
        broadcastMyHello();
      }

      el('listenBtn').className = 'listen-hw-btn listening';
      el('listenBtn').innerHTML = '<span class="listen-led"></span><span><svg class="ic"><use href="#ic-mic"/></svg> <span class="listen-label">Слушаю</span></span><span class="listen-mini-vu"><i id="listenMiniVuFill"></i></span>';
      updateMicSourceChip();
      logShowEvent('MIC_START', `Профиль: ${cfg.audioProfile}, канал: ${chSel}`);
      const profileName = PROFILE_LABELS[cfg.audioProfile] || ' Зал';
      el('heardPill').textContent = `${profileName} (${chSel}) · активен`;
      if (el('matchRadarBadge')) {
        el('matchRadarBadge').className = 'match-radar-badge hit';
        el('matchRadarBadge').textContent = ' Слушаю речь…';
      }

      startVadEngine();
      startTrainingRecorder(processedStream || micStream);

      if (cfg.recognitionEngine === 'LOCAL_BRIDGE') {
        if (studioBridgeWs && studioBridgeConnected) {
          try { studioBridgeWs.send(JSON.stringify({ type: 'START_STT', device: cfg.micDeviceId || '', channel: cfg.audioChannel || 'SUM' })); } catch {}
          toast('Распознавание через Local Studio Bridge запущено.', 3500);
        } else {
          toast('Подключите Studio Bridge в настройках (Пульт → Bridge & OSC).', 4000);
        }
      } else if (cfg.recognitionEngine === 'DIRECT_WHISPER' && cfg.workerUrl) {
        toast(workletReady
          ? 'Прямой тракт карты → Whisper VAD (400мс Pre-Roll WAV) активен.'
          : 'Прямой тракт карты → Whisper VAD активен.', 4200);
      } else {
        startSpeechRecognition();
        if (isMixer) {
          toast('Профиль Пульт/Карта активен (DSP отключён). Для Chrome Web Speech выберите карту системной по умолчанию либо переключите движок на Whisper VAD.', 5500);
        } else {
          toast('Микрофон активен (dBFS + спектральный фильтр).');
        }
      }
    } catch (e) {
      toast('Ошибка аудиовхода: ' + e.message, 4800);
    }
  }

  function stopListening(releaseLease = true) {
    if (isListening) logShowEvent('MIC_STOP', 'Микрофон остановлен');
    isListening = false;
    document.body.classList.remove('is-listening');
    lastVadIsMusic = false;
    if (vadIntervalId) { clearInterval(vadIntervalId); vadIntervalId = null; }
    stopTrainingRecorder();
    if (vuRafId) { cancelAnimationFrame(vuRafId); vuRafId = null; }
    if (recognition) { try { recognition.stop(); } catch {} recognition = null; }
    if (cfg.recognitionEngine === 'LOCAL_BRIDGE' && studioBridgeWs && studioBridgeConnected) {
      try { studioBridgeWs.send(JSON.stringify({ type: 'STOP_STT' })); } catch {}
    }
    if (directRec && directRec.state === 'recording') { try { directRec.stop(); } catch {} }
    directRec = null;
    directStopping = false;
    workletRecording = false;
    if (workletNode) { try { workletNode.disconnect(); } catch {} workletNode = null; }
    workletReady = false;
    activeAudioNodes.forEach((n) => { try { n.disconnect(); } catch {} });
    activeAudioNodes = [];
    clipAnalyserNode = null;
    vadAnalyserNode = null;
    chAnalysers = [];
    gainNode = null;
    if (micStream) { micStream.getTracks().forEach((t) => t.stop()); micStream = null; }
    if (processedStream) { processedStream.getTracks().forEach((t) => t.stop()); processedStream = null; }
    if (releaseLease && cfg.appMode === 'TEAM') releaseListenerLease();
    if (cfg.appMode === 'TEAM') broadcastMyHello();
    currentVuPct = 0;
    currentDbVal = -60;
    updateMicSourceChip();
    el('listenBtn').className = 'listen-hw-btn';
    el('listenBtn').innerHTML = '<span class="listen-led"></span><span><svg class="ic"><use href="#ic-mic"/></svg> <span class="listen-label">Слушать</span></span><span class="listen-mini-vu"><i id="listenMiniVuFill"></i></span>';
    el('vuFill').style.width = '0%';
    if (el('listenMiniVuFill')) el('listenMiniVuFill').style.width = '0%';
    if (el('vuDbVal')) el('vuDbVal').textContent = '-60 dB';
    document.querySelectorAll('#vuLeds .vu-led').forEach((led) => { led.className = 'vu-led'; });
    if (el('matchRadarBadge')) {
      el('matchRadarBadge').className = 'match-radar-badge';
      el('matchRadarBadge').textContent = ' Готов к прослушиванию речи';
    }
    if (el('radarJumpBtn')) el('radarJumpBtn').classList.remove('visible');
    el('vadStatus').textContent = 'VAD: —';
    el('heardPill').textContent = 'Микрофон выключен';
    el('clipBadge').style.display = 'none';
  }

  function startNoiseCalibration() {
    if (!isListening || !vadAnalyserNode) {
      toast('Сначала нажмите « Слушать», чтобы замерить шум с выбранного входа.');
      return;
    }
    isCalibrating = true;
    calibSamples = [];
    toast('Калибрую фоновый шум 3 секунды — пусть сцена помолчит…', 3000);
    setTimeout(() => {
      isCalibrating = false;
      if (!calibSamples.length) return;
      const sorted = [...calibSamples].sort((a, b) => a - b);
      const p85 = sorted[Math.floor(sorted.length * 0.85)] || sorted[sorted.length - 1];
      const recommended = Math.max(15, Math.min(80, Math.round(p85 + 13)));
      cfg.vadThreshold = recommended;
      saveCfg();
      el('vuThresh').style.left = recommended + '%';
      el('rackVad').value = recommended;
      el('rackVadVal').textContent = recommended + '%';
      toast(`Готово! Шум P85: ${Math.round(p85)}% → порог VAD установлен на ${recommended}% (+8 дБ).`, 4200);
    }, 3000);
  }

  function computeSpeechMetrics(clipAn, vadAn, clipBuf, timeBuf, freqBuf, sampleRate) {
    let peak = 0;
    if (clipAn) {
      clipAn.getFloatTimeDomainData(clipBuf);
      for (let i = 0; i < clipBuf.length; i++) {
        const a = Math.abs(clipBuf[i]);
        if (a > peak) peak = a;
      }
    }

    vadAn.getFloatTimeDomainData(timeBuf);
    vadAn.getFloatFrequencyData(freqBuf);

    let sum = 0;
    for (let i = 0; i < timeBuf.length; i++) sum += timeBuf[i] * timeBuf[i];
    const rms = Math.sqrt(sum / timeBuf.length);
    const dbfs = 20 * Math.log10(rms + 1e-6);
    const levelPct = Math.max(0, Math.min(100, Math.round(((dbfs + 60) / 60) * 100)));

    const binHz = sampleRate / vadAn.fftSize;
    let lowE = 0, voiceE = 0, highE = 0, geoSum = 0, ariSum = 0, vCount = 0;
    for (let i = 1; i < freqBuf.length; i++) {
      const hz = i * binHz;
      const p = Math.pow(10, freqBuf[i] / 10);
      if (hz < 180) lowE += p;
      else if (hz <= 3400) {
        voiceE += p;
        geoSum += Math.log(p + 1e-12);
        ariSum += p;
        vCount++;
      } else if (hz <= 7500) {
        highE += p;
      }
    }
    const voiceRatio = voiceE / (lowE + voiceE + highE + 1e-12);
    const flatness = vCount ? Math.exp(geoSum / vCount) / ((ariSum / vCount) + 1e-12) : 1;
    return { peak, levelPct, dbfs, voiceRatio, flatness };
  }

  let vadEnvHistory = [];
  let vadAudioClass = 'SILENCE';
  let clipEventTimestamps = [];
  let songBlockLineId = null;
  let songMusicActiveMs = 0;
  let songPlayingConfirmed = false;
  let songSilenceSince = 0;

  function startVadEngine() {
    const clipBuf = new Float32Array(clipAnalyserNode ? clipAnalyserNode.fftSize : 512);
    const timeBuf = new Float32Array(vadAnalyserNode.fftSize);
    const freqBuf = new Float32Array(vadAnalyserNode.frequencyBinCount);
    vadEnvHistory = [];
    clipEventTimestamps = [];

    vadIntervalId = setInterval(() => {
      if (!isListening || !vadAnalyserNode || isIntercomDictating) return;
      const m = computeSpeechMetrics(clipAnalyserNode, vadAnalyserNode, clipBuf, timeBuf, freqBuf, audioCtx.sampleRate);
      currentVuPct = m.levelPct;
      currentDbVal = Math.max(-60, Math.min(0, Math.round(m.dbfs)));
      if (isCalibrating) calibSamples.push(m.levelPct);

      const now = Date.now();
      const isMixer = cfg.audioProfile === 'MIXER_LINE';

      if (m.peak >= 0.96) {
        el('clipBadge').style.display = 'inline-flex';
        clearTimeout(clipTimeout);
        clipTimeout = setTimeout(() => { el('clipBadge').style.display = 'none'; }, 1200);
        if (now - lastClipLogTs > 5000) {
          lastClipLogTs = now;
          logShowEvent('CLIP', `Перегрузка входа (${currentDbVal} dB)`);
        }
        if (isMixer && gainNode) {
          clipEventTimestamps.push(now);
          clipEventTimestamps = clipEventTimestamps.filter((t) => now - t <= 4000);
          if (clipEventTimestamps.length >= 3) {
            clipEventTimestamps = [];
            const nextGain = Math.max(-18, (Number(cfg.inputGainDb) || 0) - 3);
            if (nextGain !== cfg.inputGainDb) {
              cfg.inputGainDb = nextGain;
              gainNode.gain.value = Math.pow(10, nextGain / 20);
              if (el('rackGain')) el('rackGain').value = nextGain;
              if (el('rackGainVal')) el('rackGainVal').textContent = `${nextGain > 0 ? '+' : ''}${nextGain} дБ`;
              saveCfg();
              toast(`Авто-трим пульта: ${nextGain} дБ (защита от CLIP)`, 2600);
            }
          }
        }
      }

      // Скользящая адаптация порога шума зала (12 сек, 25-й перцентиль)
      if (!isMixer && now - lastHallSampleTs >= 400) {
        lastHallSampleTs = now;
        hallFloorSamples.push(m.levelPct);
        if (hallFloorSamples.length > 30) hallFloorSamples.shift();
        if (hallFloorSamples.length >= 8) {
          const sorted = [...hallFloorSamples].sort((a, b) => a - b);
          ambientFloorPct = sorted[Math.floor(sorted.length * 0.25)] || 0;
          if (Math.abs(ambientFloorPct - lastLoggedHallFloor) >= 8) {
            lastLoggedHallFloor = ambientFloorPct;
            logShowEvent('HALL_ADAPT', `Фон зала: ${Math.round(ambientFloorPct)}% (порог ${Math.max(18, Math.min(78, Math.round(ambientFloorPct + 11)))}%)`, { floor: Math.round(ambientFloorPct) });
          }
        }
      }
      const autoThresh = (cfg.autoAdaptHall !== false && !isMixer && !isCalibrating && hallFloorSamples.length >= 8)
        ? Math.max(18, Math.min(78, Math.round(ambientFloorPct + 11)))
        : (Number(cfg.vadThreshold) || 45);
      const thresh = autoThresh;
      const looksLikeSpeech = isMixer
        ? (m.voiceRatio >= 0.35 && m.flatness <= 0.44)
        : (m.voiceRatio >= 0.42 && m.flatness <= 0.36);

      // 2.4с огибающая для распознавания «Песня/Фонограмма vs Речь ведущего»
      vadEnvHistory.push({ dbfs: m.dbfs, voiceRatio: m.voiceRatio });
      if (vadEnvHistory.length > 24) vadEnvHistory.shift();
      let envStdDb = 3.5;
      let pauseRatio = 0.25;
      if (vadEnvHistory.length >= 10) {
        const dbs = vadEnvHistory.map((x) => x.dbfs);
        const mean = dbs.reduce((a, b) => a + b, 0) / dbs.length;
        const peakDb = Math.max(...dbs);
        envStdDb = Math.sqrt(dbs.reduce((a, d) => a + Math.pow(d - mean, 2), 0) / dbs.length);
        pauseRatio = dbs.filter((d) => d <= peakDb - 8).length / dbs.length;
      }

      const isLoud = m.levelPct >= thresh;
      const isMusicSignature = isLoud && ((pauseRatio < 0.14 && envStdDb < 2.8) || !looksLikeSpeech);
      const isVoice = isLoud && looksLikeSpeech && !isMusicSignature && !isPlayingWalkie;
      lastVadIsMusic = isLoud && isMusicSignature;
      vadAudioClass = isPlayingWalkie ? 'WALKIE' : (isVoice ? 'SPEECH' : (lastVadIsMusic ? 'SONG_MUSIC' : 'SILENCE'));

      el('vadStatus').textContent = isPlayingWalkie
        ? 'VAD: рация'
        : isVoice ? 'VAD: РЕЧЬ' : (lastVadIsMusic ? 'VAD: ПЕСНЯ / МУЗ.' : `VAD: фон ${Math.round(ambientFloorPct)}%`);

      // v16.0: periodic live telemetry sample every 5s while listening (fixes BU4377S3L -60 SILENCE gaps)
      if (isListening && now - lastTelemetrySampleTs >= 5000) {
        lastTelemetrySampleTs = now;
        recordTrainingTelemetry({ aiDecision: 'SAMPLE', sttEngine: cfg.recognitionEngine || 'HYBRID' });
      }
      // v16.0: SpeechStallWatchdog (fixes STG101 Web Speech silent stall on active mixer audio)
      if (window.__StageSyncV16 && window.__StageSyncV16.stallWatchdog && cfg.recognitionEngine !== 'DIRECT_WHISPER' && cfg.recognitionEngine !== 'LOCAL_BRIDGE' && !isPlayingWalkie) {
        const wdAct = window.__StageSyncV16.stallWatchdog.tick(isListening, currentDbVal, vadAudioClass, now);
        if (wdAct === 'RESTART_WEB_SPEECH' && cfg.watchdogEnabled !== false) {
          restartSpeechRecognitionFresh('v16_stall_watchdog');
        } else if (wdAct === 'SWITCH_LOCAL_STT' && studioBridgeConnected && localSttAvailable) {
          cfg.recognitionEngine = 'LOCAL_BRIDGE';
          saveCfg();
          startLocalBridgeSttSession();
          toast('Web Speech завис на активном звуке — авто-переключение на Local Offline STT.', 4200);
        }
      }
      // Watchdog против «замершего» Chrome SpeechRecognition: если VAD слышит речь 3.5с+, а SR молчит >4.5с
      if (cfg.recognitionEngine !== 'DIRECT_WHISPER' && cfg.recognitionEngine !== 'LOCAL_BRIDGE' && !isPlayingWalkie) {
        if (isVoice && now - lastSrResultTs > 4500) {
          if (!voiceWithoutSrSince) voiceWithoutSrSince = now;
          else if (cfg.watchdogEnabled !== false && now - voiceWithoutSrSince >= 3500 && now - lastSrWatchdogRestartTs > 6000) {
            lastSrWatchdogRestartTs = now;
            voiceWithoutSrSince = 0;
            restartSpeechRecognitionFresh('zombie_vad_voice');
          }
        } else if (!isVoice && now - lastSrResultTs <= 4500) {
          voiceWithoutSrSince = 0;
        }
      }

      if (cfg.recognitionEngine === 'DIRECT_WHISPER' && cfg.workerUrl && !directBusy && !isPlayingWalkie) {
        if (workletReady && workletNode) handleWorkletWhisperVad(isVoice, now);
        else if (processedStream) handleDirectWhisperVad(isVoice, now);
      }

      el('vuFill').style.width = currentVuPct + '%';
      el('vuThresh').style.left = thresh + '%';
      if (el('listenMiniVuFill')) el('listenMiniVuFill').style.width = currentVuPct + '%';
      if (el('vuDbVal')) el('vuDbVal').textContent = `${currentDbVal} dB`;
      const curLine = getCurrentLine();
      if (curLine && curLine.blockType === 'MUSIC' && state.controlMode === 'AI_AUTO' && !(typeof showHold !== 'undefined' && showHold) && cfg.songAutoAdvance !== false) {
        if (songBlockLineId !== curLine.id) {
          songBlockLineId = curLine.id;
          songMusicActiveMs = 0;
          songPlayingConfirmed = false;
          songSilenceSince = 0;
        }
        const elapsedSongSec = (now - state.blockStartedAt) / 1000;
        if (lastVadIsMusic || isLoud) {
          songMusicActiveMs += 80;
          songSilenceSince = 0;
          if (songMusicActiveMs >= 4000) songPlayingConfirmed = true;
        } else if (songPlayingConfirmed && (elapsedSongSec >= 18 || (curLine.durationSec && elapsedSongSec >= curLine.durationSec * 0.4))) {
          if (!songSilenceSince) songSilenceSince = now;
          else if (now - songSilenceSince >= 2800) {
            const curIdx = getLineIndexById(curLine.id);
            const nxt = getNextActiveLine(curIdx);
            songPlayingConfirmed = false;
            songSilenceSince = 0;
            if (nxt) {
              applyAiDecision(nxt.id, 0.88, 'Песня завершена — автопереход');
              if (cfg.recognitionEngine !== 'DIRECT_WHISPER') restartSpeechRecognitionFresh('post_song_auto');
            }
          }
        }
      } else {
        songBlockLineId = null;
        songPlayingConfirmed = false;
        songSilenceSince = 0;
      }

      const recoverMs = (Number(cfg.recoverSec) || 45) * 1000;
      if (
        curLine &&
        curLine.blockType === 'DIALOGUE' &&
        state.controlMode === 'AI_AUTO' &&
        now >= state.aiCooldownUntil &&
        cfg.workerUrl &&
        ((now - lastMatchedTs > recoverMs && now - lastRecoverTs > 22000) ||
         (isVoice && now - lastMatchedTs > 12000 && now - lastRecoverTs > 14000))
      ) {
        lastRecoverTs = now;
        runTier2AiCheck(true);
      }
    }, 80);
  }

  function handleWorkletWhisperVad(isVoice, now) {
    if (isVoice) {
      workletSilenceStart = 0;
      if (!workletRecording) {
        workletRecording = true;
        workletSpeechStart = now;
        workletNode.port.postMessage({ cmd: 'start' });
      } else if (now - workletSpeechStart > 5500) {
        workletRecording = false;
        workletNode.port.postMessage({ cmd: 'stop' });
      }
    } else if (workletRecording) {
      if (!workletSilenceStart) workletSilenceStart = now;
      else if (now - workletSilenceStart > 700) {
        workletRecording = false;
        workletNode.port.postMessage({ cmd: 'stop' });
      }
    }
  }

  function handleDirectWhisperVad(isVoice, now) {
    if (directBusy || directStopping) return;
    if (isVoice) {
      directSilenceStart = 0;
      if (!directRec || directRec.state !== 'recording') {
        try {
          const mime = pickSupportedAudioMime();
          const chunks = [];
          const speechStart = now;
          const rec = mime
            ? new MediaRecorder(processedStream, { mimeType: mime, audioBitsPerSecond: 24000 })
            : new MediaRecorder(processedStream);

          rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
          rec.onstop = async () => {
            directStopping = false;
            if (directRec === rec) directRec = null;
            const dur = Date.now() - speechStart;
            if (!isListening || dur < 900 || !chunks.length) return;
            const cleanMime = (rec.mimeType || mime || 'audio/webm').split(';')[0];
            const blob = new Blob(chunks, { type: cleanMime });
            directBusy = true;
            try {
              const audioBase64 = await blobToBase64(blob);
              const res = await workerPost('/api/transcribe', { audioBase64, language: 'ru', prompt: getWhisperContextPrompt() }, 10000);
              if (res && res.text && res.text.trim().length >= 3) {
                const phrase = res.text.trim();
                el('heardPill').textContent = ` «${phrase.slice(-58)}»`;
                pushFinalTranscript(phrase);
                evaluateLocalMatch(phrase, true);
              }
            } catch (err) { console.warn('Direct Whisper err:', err); }
            finally { directBusy = false; }
          };
          directRec = rec;
          directSpeechStart = speechStart;
          rec.start();
        } catch {}
      } else if (now - directSpeechStart > 5500) {
        directStopping = true;
        directRec.stop();
      }
    } else if (directRec && directRec.state === 'recording') {
      if (!directSilenceStart) directSilenceStart = now;
      else if (now - directSilenceStart > 700) {
        directStopping = true;
        directRec.stop();
      }
    }
  }

  function pushFinalTranscript(phrase) {
    const now = Date.now();
    lastRecognizedPhrase = phrase;
    if (el('scSpeechStatus')) el('scSpeechStatus').textContent = `OK Услышано: «${phrase.slice(-60)}»`;
    finalTranscriptBuffer.push({ text: phrase, ts: now });
    finalTranscriptBuffer = finalTranscriptBuffer.filter((item) => now - item.ts < 45000);
    liveInterim = '';
    tokenize(phrase).forEach((t) => lastHeardTokenSet.add(t));
    highlightActiveLineWords();
  }

  function collapseStutters(str) {
    const words = String(str || '').trim().split(/\s+/).filter(Boolean);
    const out = [];
    for (const w of words) {
      const nw = normalizeText(w);
      if (out.length && nw && normalizeText(out[out.length - 1]) === nw) continue;
      out.push(w);
    }
    return out.join(' ');
  }

  function getRoomContextAliases() {
    if (!cfg.contextAliases || typeof cfg.contextAliases !== 'object') cfg.contextAliases = {};
    return cfg.contextAliases[state.code] || {};
  }

  function restartSpeechRecognitionFresh(reason = 'watchdog') {
    if (!isListening || isIntercomDictating || cfg.recognitionEngine === 'DIRECT_WHISPER') return;
    const oldRec = recognition;
    recognition = null;
    if (oldRec) {
      try { oldRec.onresult = null; oldRec.onerror = null; oldRec.onend = null; oldRec.abort(); } catch {}
    }
    logShowEvent('SR_WATCHDOG_RESTART', `Авто-перезапуск STT (${reason})`);
    if (el('heardPill')) el('heardPill').textContent = ' Перезапуск распознавания…';
    setTimeout(() => {
      if (isListening && !isIntercomDictating && cfg.recognitionEngine !== 'DIRECT_WHISPER') {
        startSpeechRecognition();
      }
    }, 150);
  }

  function startSpeechRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      el('heardPill').textContent = 'Web Speech API недоступен — выберите Direct Whisper';
      return;
    }
    recognition = new SR();
    recognition.lang = 'ru-RU';
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    recognition.onstart = () => {
      srFailCount = 0;
    };

    recognition.onresult = (event) => {
      if (isPlayingWalkie || isIntercomDictating) return;
      srFailCount = 0;
      lastSrResultTs = Date.now(); if (window.__StageSyncV16 && window.__StageSyncV16.stallWatchdog) window.__StageSyncV16.stallWatchdog.markTranscript();
      voiceWithoutSrSince = 0;
      const altTexts = ['', '', ''];
      let isFinal = false;
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        if (res.isFinal) isFinal = true;
        for (let a = 0; a < 3; a++) {
          const item = res[a] || res[0];
          const chunk = item && item.transcript ? item.transcript.trim() : '';
          if (chunk) altTexts[a] += (altTexts[a] ? ' ' : '') + chunk;
        }
      }
      const cleanedAlts = altTexts.map((t) => collapseStutters(t)).filter(Boolean);
      if (!cleanedAlts.length) return;

      // Выбираем лучшую из 3 гипотез относительно текущей + 4 следующих строк сценария
      const curIdx = getLineIndexById(state.currentLineId);
      const localSlice = state.script.slice(curIdx, Math.min(state.script.length, curIdx + 5));
      let winningPhrase = cleanedAlts[0];
      let bestAltIdx = 0;
      let bestAltSc = -1;
      for (let a = 0; a < cleanedAlts.length; a++) {
        const toks = tokenize(cleanedAlts[a]);
        if (!toks.length) continue;
        let maxLineSc = 0;
        for (const l of localSlice) {
          const lt = l._tokens || tokenize(l.text);
          if (!lt.length) continue;
          const sc = scoreOverlapWeighted(toks, lt);
          if (sc > maxLineSc) maxLineSc = sc;
        }
        if (maxLineSc > bestAltSc + 0.01) {
          bestAltSc = maxLineSc;
          winningPhrase = cleanedAlts[a];
          bestAltIdx = a;
        }
      }

      el('heardPill').textContent = `«${winningPhrase.slice(-58)}»`;
      tokenize(winningPhrase).forEach((t) => lastHeardTokenSet.add(t));
      highlightActiveLineWords(winningPhrase);
      if (isFinal) pushFinalTranscript(winningPhrase);
      else liveInterim = winningPhrase;
      evaluateLocalMatch(winningPhrase, isFinal, bestAltIdx);
    };

    recognition.onerror = (ev) => {
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        stopListening(true);
        toast('Доступ к микрофону запрещён.', 4000);
      } else if (ev.error === 'audio-capture' || ev.error === 'aborted') {
        srFailCount += 1;
      }
    };

    recognition.onend = () => {
      if (isIntercomDictating) return;
      if (isListening && cfg.recognitionEngine !== 'DIRECT_WHISPER') {
        if (Date.now() - srLastStartTs < 1500) srFailCount += 1;
        else srFailCount = Math.max(0, srFailCount - 1);

        if (srFailCount >= 5) {
          el('heardPill').textContent = 'Web Speech конфликт — переключите на Direct Whisper';
          toast('Мобильный браузер блокирует Web Speech при активном аудио. В « Пульт» выберите движок Direct Whisper.', 6000);
          return;
        }
        const delay = srFailCount === 0 ? 180 : Math.min(2500, 300 * Math.pow(2, srFailCount));
        setTimeout(() => {
          if (isListening && recognition) {
            srLastStartTs = Date.now();
            try { recognition.start(); } catch {}
          }
        }, delay);
      }
    };

    srLastStartTs = Date.now();
    try { recognition.start(); } catch {}
  }

  function getRollingTranscript(windowMs = 16000) {
    const now = Date.now();
    const finals = finalTranscriptBuffer.filter((x) => now - x.ts <= windowMs).map((x) => x.text);
    if (liveInterim) finals.push(liveInterim);
    return finals.join(' ').trim();
  }

  function phoneticRu(word) {
    let s = String(word || '').toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/([а-яa-z])\1+/g, '$1')
      .replace(/б/g, 'п')
      .replace(/в/g, 'ф')
      .replace(/г/g, 'к')
      .replace(/д/g, 'т')
      .replace(/ж/g, 'ш')
      .replace(/з/g, 'с')
      .replace(/о/g, 'а')
      .replace(/[ея]/g, 'и');
    return s;
  }

  function levenshteinSmall(a, b) {
    if (a === b) return 0;
    const al = a.length, bl = b.length;
    if (Math.abs(al - bl) > 2) return 99;
    const dp = Array.from({ length: al + 1 }, (_, i) => i);
    for (let j = 1; j <= bl; j++) {
      let prev = dp[0];
      dp[0] = j;
      for (let i = 1; i <= al; i++) {
        const tmp = dp[i];
        dp[i] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[i], dp[i - 1]);
        prev = tmp;
      }
    }
    return dp[al];
  }

  function matchTokenStrength(tok, heardTokens, heardPhons) {
    if (heardTokens.includes(tok)) return 1;
    const pTok = phoneticRu(tok);
    if (pTok.length >= 3 && heardPhons.includes(pTok)) return 0.9;
    const maxDist = tok.length >= 7 ? 2 : tok.length >= 4 ? 1 : 0;
    if (maxDist > 0) {
      for (let i = 0; i < heardTokens.length; i++) {
        const h = heardTokens[i];
        const hp = heardPhons[i];
        if (levenshteinSmall(tok, h) <= maxDist || levenshteinSmall(pTok, hp) <= maxDist) return 0.82;
        if (tok.length >= 5 && h.length >= 5 && (h.startsWith(tok.slice(0, 4)) || tok.startsWith(h.slice(0, 4)))) return 0.75;
      }
    }
    return 0;
  }

  function countMatchedTokens(heardTokens, lineTokens) {
    if (!heardTokens.length || !lineTokens.length) return 0;
    const expTokens = typeof expandHeardTokens === 'function' ? expandHeardTokens(heardTokens) : heardTokens;
    const heardPhons = expTokens.map(phoneticRu);
    let hits = 0;
    for (const tok of lineTokens) {
      if (matchTokenStrength(tok, expTokens, heardPhons) >= 0.75) hits++;
    }
    return hits;
  }

  function scoreWindowOverlap(heardTokens, winTokens) {
    const expTokens = typeof expandHeardTokens === 'function' ? expandHeardTokens(heardTokens) : heardTokens;
    const heardPhons = expTokens.map(phoneticRu);
    let weightedHits = 0, totalLineWeight = 0, rareHit = false;
    for (const tok of winTokens) {
      const w = wordWeight(tok);
      totalLineWeight += w;
      const strength = matchTokenStrength(tok, expTokens, heardPhons);
      if (strength > 0) {
        weightedHits += w * strength;
        if (w >= 1.55 && strength >= 0.8) rareHit = true;
      }
    }
    let bigramBonus = 0;
    if (winTokens.length >= 2 && heardTokens.length >= 2) {
      const heardStr = ' ' + heardTokens.join(' ') + ' ';
      let bgHits = 0;
      for (let i = 0; i < winTokens.length - 1; i++) {
        if (heardStr.includes(` ${winTokens[i]} ${winTokens[i + 1]} `)) bgHits++;
      }
      bigramBonus = Math.min(0.14, (bgHits / (winTokens.length - 1)) * 0.16);
    }
    const recall = weightedHits / Math.max(0.01, totalLineWeight);
    const rareBoost = rareHit ? 0.10 : 0;
    return Math.min(1, recall * 0.84 + bigramBonus + rareBoost);
  }

  function getWhisperContextPrompt() {
    const curIdx = getLineIndexById(state.currentLineId);
    const slice = state.script.slice(curIdx, curIdx + 6);
    const speakers = [...new Set(slice.map((l) => l.speaker).filter(Boolean))].join(', ');
    const lines = slice.map((l) => (l.text || '').slice(0, 70)).join(' ');
    const aliases = getRoomContextAliases();
    const aliasHint = slice.flatMap((l) => (aliases[l.id] || []).slice(0, 3)).slice(0, 8).join(', ');
    return `${speakers ? speakers + ': ' : ''}${lines}${aliasHint ? ' (' + aliasHint + ')' : ''}`.slice(0, 240);
  }

  function scoreOverlapWeighted(heardTokens, lineTokens) {
    if (!heardTokens.length || !lineTokens.length) return 0;
    const slices = [heardTokens];
    if (heardTokens.length > 12) slices.push(heardTokens.slice(-12));
    if (heardTokens.length > 6) slices.push(heardTokens.slice(-6));
    let best = 0;
    for (const h of slices) {
      const fullSc = scoreWindowOverlap(h, lineTokens);
      if (fullSc > best) best = fullSc;
      const winSize = Math.max(3, Math.min(lineTokens.length, h.length + 2));
      if (lineTokens.length > winSize) {
        for (let off = 0; off <= lineTokens.length - winSize; off++) {
          const sc = scoreWindowOverlap(h, lineTokens.slice(off, off + winSize));
          if (sc > best) best = sc;
        }
      }
    }
    return best;
  }

  function isSilentMetaLine(cand) {
    if (!cand) return false;
    if (cand.isAction === true) return true;
    if (cand.isHeader && !cand.speaker) return true;
    if (cand.speaker === 'Ремарка' || /^ремарка:/i.test(cand.text || '')) return true;
    return false;
  }

  function getStageForIndex(idx) {
    const headers = [];
    state.script.forEach((l, i) => {
      if (l.isHeader) headers.push({ line: l, idx: i });
    });
    if (!headers.length) {
      return { stageNum: 1, totalStages: 1, headerLine: state.script[0] || null, nextHeaderLine: null };
    }
    let currentPos = 0;
    for (let j = 0; j < headers.length; j++) {
      if (headers[j].idx <= idx) currentPos = j;
      else break;
    }
    return {
      stageNum: currentPos + 1,
      totalStages: headers.length,
      headerLine: headers[currentPos].line,
      nextHeaderLine: headers[currentPos + 1] ? headers[currentPos + 1].line : null,
    };
  }

  function loadShowLogForRoom() {
    try {
      const all = JSON.parse(localStorage.getItem(LS_SHOWLOG_KEY) || '{}');
      showLogEvents = Array.isArray(all[state.code]) ? all[state.code] : [];
    } catch { showLogEvents = []; }
  }
  function flushShowLog() {
    if (logPersistTimerId) { clearTimeout(logPersistTimerId); logPersistTimerId = null; }
    saveShowLogToIdb(state.code, showLogEvents);
    try {
      const all = JSON.parse(localStorage.getItem(LS_SHOWLOG_KEY) || '{}');
      all[state.code] = showLogEvents.slice(-150);
      safeLsSet(LS_SHOWLOG_KEY, JSON.stringify(all));
    } catch {}
  }
  function logShowEvent(type, detail = '', meta = {}) {
    if (!showLogEnabled) return;
    const now = Date.now();
    const curIdx = getLineIndexById(state.currentLineId);
    const st = getStageForIndex(curIdx);
    const stageShort = st.headerLine ? String(st.headerLine.text || '').split('\n')[0].slice(0, 32) : '';
    const relSec = showRunning ? Math.floor((showElapsedCarry + (now - showStartedAt)) / 1000) : Math.floor(showElapsedCarry / 1000);
    showLogEvents.push({
      ts: now,
      iso: new Date(now).toISOString(),
      relSec,
      session_mode: state.sessionMode || 'REHEARSAL',
      type,
      actor: cfg.userName || 'Оператор',
      role: cfg.role || 'ALL',
      lineId: state.currentLineId,
      stage: stageShort,
      detail: String(detail || '').slice(0, 180),
      meta: meta || {},
    });
    if (showLogEvents.length > 1500) showLogEvents = showLogEvents.slice(-1500);
    if (!logPersistTimerId) logPersistTimerId = setTimeout(flushShowLog, 1500);
  }

  function scoreOpeningOnset(tailTokens, line) {
    if (!tailTokens || !tailTokens.length || !line) return { onsetHits: 0, bigramHits: 0, highIdfOnset: false };
    const tail = tailTokens.slice(-6);
    const tailPh = tail.map(phoneticRu);
    const tailStems = tail.map((w) => w.slice(0, 4));
    const openPh = line._openingPhons || (line._phons ? line._phons.slice(0, 5) : []);
    const openStems = line._stems ? line._stems.slice(0, 5) : [];
    const openToks = line._tokens ? line._tokens.slice(0, 5) : [];
    let onsetHits = 0;
    let highIdfOnset = false;
    for (let j = 0; j < openPh.length; j++) {
      const op = openPh[j];
      const os = openStems[j] || '';
      const matched = tailPh.some((tp, idx) => tp === op || (os.length >= 4 && tailStems[idx] === os));
      if (matched) {
        onsetHits++;
        if (openToks[j] && openToks[j].length >= 6 && wordWeight(openToks[j]) >= 1.45) highIdfOnset = true;
      }
    }
    let bigramHits = 0;
    if (line._bigrams && line._bigrams.size) {
      for (let i = 0; i < tailPh.length - 1; i++) {
        if (line._bigrams.has(`${tailPh[i]}_${tailPh[i + 1]}`)) bigramHits++;
      }
    }
    return { onsetHits, bigramHits, highIdfOnset };
  }

  function evaluateLocalMatch(latestPhrase, isFinal, altIdx = 0) {
    if (isIntercomDictating) return;
    const now = Date.now();
    if (state.controlMode === 'PAUSED') return;
    if (typeof showHold !== 'undefined' && showHold) return;
    const inCooldown = now < state.aiCooldownUntil;
    if (cfg.appMode === 'TEAM' && state.listenerId && state.listenerId !== CLIENT_ID) return;

    const curIdx = getLineIndexById(state.currentLineId);
    const curLine = state.script[curIdx];
    if (!curLine) return;
    if (curLine.sceneAiMode === 'manual') return;

    const latestTokens = tokenize(latestPhrase);
    const tail6Tokens = latestTokens.length > 6 ? latestTokens.slice(-6) : [];
    const recent8sTokens = tokenize(getRollingTranscript(8000));
    const rolling20sTokens = tokenize(getRollingTranscript(20000));
    const horizons = [latestTokens, tail6Tokens, recent8sTokens, rolling20sTokens].filter((arr) => arr.length > 0);
    if (!horizons.length) return;
    const primaryTokens = rolling20sTokens.length ? rolling20sTokens : latestTokens;

    if (curLine.blockType === 'MUSIC' || curLine.blockType === 'GAME') {
      const elapsedSec = (now - state.blockStartedAt) / 1000;
      const minMusicReady = curLine.blockType !== 'MUSIC' || !curLine.durationSec || elapsedSec >= curLine.durationSec * 0.7;
      const nextCand = getNextActiveLine(curIdx);

      if (curLine.exitPhrase && nextCand) {
        const exitScore = scoreOverlapWeighted(latestTokens, tokenize(curLine.exitPhrase));
        if (exitScore >= 0.62 && minMusicReady && state.controlMode === 'AI_AUTO') {
          jumpToLine(nextCand.id, false);
          pushSystemMsg(`Якорь выхода совпал → строка #${nextCand.id}`);
          return;
        }
      }

      if (curLine.blockType === 'MUSIC' && !minMusicReady && vadAudioClass === 'SONG_MUSIC') return;
      if (nextCand) {
        const nextToks = nextCand._tokens || tokenize(nextCand.text);
        const s = Math.max(...horizons.map((h) => scoreOverlapWeighted(h, nextToks)));
        const nextOnset = scoreOpeningOnset(latestTokens, nextCand);
        const vocalExitReady = (vadAudioClass !== 'SONG_MUSIC' && nextOnset.onsetHits >= 2) || (minMusicReady && s >= 0.72);
        if (vocalExitReady && state.controlMode === 'AI_AUTO') {
          applyAiDecision(nextCand.id, Math.max(s, 0.76), 'Выход из номера по началу реплики');
        }
      }
      return;
    }

    const bestMultiHorizon = (lineToks) => {
      let maxSc = 0, maxHits = 0;
      for (const h of horizons) {
        const sc = scoreOverlapWeighted(h, lineToks);
        if (sc > maxSc) {
          maxSc = sc;
          maxHits = countMatchedTokens(h, lineToks);
        }
      }
      return { sc: maxSc, hits: maxHits };
    };

    // Контур 1: локальное следование (учитывает contextAliases, forwardOnlyAi, autoThreshold и конец строки)
    const aliasesMap = getRoomContextAliases();
    const allowBackLocal = !cfg.forwardOnlyAi || cfg.smartBidirectional !== false;
    const start = allowBackLocal ? Math.max(0, curIdx - 5) : curIdx;
    const end = Math.min(state.script.length - 1, curIdx + 16);
    const handoffRatio = Math.max(0.45, Math.min(0.85, (Number(cfg.handoffPct) || 65) / 100));

    // Находим первую реальную озвученную строку (пропуская немые ремарки/заголовки isAction!)
    let nextSpokenIdx = -1;
    for (let k = curIdx + 1; k < state.script.length; k++) {
      const cand = state.script[k];
      if (!cand || state.skippedLines.includes(cand.id)) continue;
      if (!isSilentMetaLine(cand)) { nextSpokenIdx = k; break; }
    }
    const nextLineObj = nextSpokenIdx >= 0 ? state.script[nextSpokenIdx] : null;
    const nextOnsetInfo = nextLineObj ? scoreOpeningOnset(latestTokens, nextLineObj) : { onsetHits: 0, bigramHits: 0, highIdfOnset: false };

    // Мгновенный переход на следующую озвученную строку по её началу (без вето от 20с старого буфера!)
    if (nextLineObj && state.controlMode === 'AI_AUTO' && (!inCooldown || nextOnsetInfo.onsetHits >= 2)) {
      const instantOnset = nextOnsetInfo.onsetHits >= 2 || nextOnsetInfo.bigramHits >= 1 || (nextOnsetInfo.onsetHits === 1 && nextOnsetInfo.highIdfOnset && activeLineCompletionRatio >= 0.40);
      if (instantOnset) {
        for (let k = curIdx + 1; k < nextSpokenIdx; k++) {
          const skippedMid = state.script[k];
          if (skippedMid && Array.isArray(skippedMid.cues) && skippedMid.cues.length && !state.skippedLines.includes(skippedMid.id)) {
            skippedMid.cues.forEach((c) => {
              if (!state.ackedCues.includes(c.id) && !surfacedMissedCues.some((x) => x.id === c.id)) {
                surfacedMissedCues.push({ ...c, fromLineId: skippedMid.id });
              }
            });
          }
        }
        const fastSc = Math.max(0.74, nextOnsetInfo.bigramHits >= 1 ? 0.86 : 0.78);
        if (el('matchRadarBadge')) {
          el('matchRadarBadge').className = 'match-radar-badge hit';
          el('matchRadarBadge').textContent = `→ Q${String(nextLineObj.id).padStart(3, '0')} (старт фразы)`;
        }
        applyAiDecision(nextLineObj.id, fastSc, 'Старт следующей реплики', altIdx, latestPhrase);
        return;
      }
    }

    // Проверяем exitPhrase (якорь выхода) для MUSIC/GAME и для DIALOGUE с заданным якорем
    if (curLine && curLine.exitPhrase && curLine.exitPhrase.trim().length >= 3) {
      const epToks = tokenize(curLine.exitPhrase);
      if (epToks.length >= 2) {
        const epHit = scoreOverlapWeighted(latestTokens, epToks);
        if (epHit >= 0.72) {
          if (typeof evaluateAutomationRules === 'function') evaluateAutomationRules('VOICE_ANCHOR', curLine.exitPhrase);
          if (curLine.blockType === 'DIALOGUE' && nextSpokenObj) {
            applyAiDecision(nextSpokenObj.id, 0.88, 'Сработал голосовой якорь выхода', altIdx, latestPhrase);
            return;
          }
        }
      }
    }

    // Текущую строку оцениваем ТОЛЬКО по живому потоку (latest/tail6), чтобы старый буфер не держал её!
    const curToks = curLine._tokens || tokenize(curLine.text);
    const curLiveSc = curToks.length ? Math.max(scoreOverlapWeighted(latestTokens, curToks), tail6Tokens.length ? scoreOverlapWeighted(tail6Tokens, curToks) : 0) : 0;
    const curLiveHits = curToks.length ? countMatchedTokens(latestTokens, curToks) : 0;
    let best = { id: curLine.id, idx: curIdx, score: curLiveSc, hits: curLiveHits };

    for (let i = start; i <= end; i++) {
      if (i === curIdx) continue;
      const cand = state.script[i];
      if (!cand || state.skippedLines.includes(cand.id)) continue;
      if (i > curIdx && isSilentMetaLine(cand) && cand.blockType !== 'MUSIC') continue;
      const baseToks = cand._tokens || tokenize(cand.text);
      const aliasToks = Array.isArray(aliasesMap[cand.id]) ? aliasesMap[cand.id] : [];
      const lineToks = aliasToks.length ? baseToks.concat(aliasToks) : baseToks;
      const isImmediateNext = i === nextSpokenIdx;
      const allowSingle = lineToks.length === 1 && ((isImmediateNext && lineToks[0].length >= 4) || (lineToks[0].length >= 6 && wordWeight(lineToks[0]) >= 1.55));
      if (lineToks.length < 2 && !allowSingle) continue;
      const ev = bestMultiHorizon(lineToks);
      let sc = ev.sc;
      if (isImmediateNext) {
        sc += 0.06;
        if (activeLineCompletionRatio >= handoffRatio) sc += 0.16;
      }
      if (sc > best.score) best = { id: cand.id, idx: i, score: sc, hits: ev.hits };
    }

    if (best.score >= 0.48) lastMatchedTs = now;

    // Во время короткого cooldown не откатываем назад, но разрешаем уверенный шаг вперёд
    if (inCooldown && (best.idx <= curIdx || best.id === lastManualPrevLineId || best.score < 0.58 || best.hits < 2)) {
      return;
    }

    const threshOffset = ((Number(cfg.autoThreshold) || 0.72) - 0.72);
    const musicPenalty = lastVadIsMusic ? 0.07 : 0;
    const sceneModeDelta = curLine.sceneAiMode === 'strict' ? 0.08 : (curLine.sceneAiMode === 'improv' ? -0.04 : 0);
    const strictAdd = (cfg.strictHallMode ? 0.06 : 0) + threshOffset * 0.6 + musicPenalty + sceneModeDelta;
    const dist = best.idx - curIdx;
    // Считаем «эффективную» дистанцию: немые ремарки и заголовки между curIdx и best.idx не штрафуются
    let effectiveDist = dist;
    if (dist > 1) {
      let spokenBetween = 0;
      for (let k = curIdx + 1; k < best.idx; k++) {
        const mid = state.script[k];
        if (mid && !state.skippedLines.includes(mid.id) && !isSilentMetaLine(mid)) spokenBetween++;
      }
      effectiveDist = spokenBetween + 1;
    }
    const bestLineObj = state.script[best.idx];
    const bestOnsetInfo = bestLineObj ? scoreOpeningOnset(latestTokens, bestLineObj) : { onsetHits: 0, bigramHits: 0, highIdfOnset: false };

    let isQualified = false;
    if (effectiveDist === 1) {
      const instantOnsetOk = nextOnsetInfo.onsetHits >= 2 || nextOnsetInfo.bigramHits >= 1 || (nextOnsetInfo.onsetHits >= 1 && nextOnsetInfo.highIdfOnset && activeLineCompletionRatio >= 0.45);
      const handoffOk = activeLineCompletionRatio >= handoffRatio && best.hits >= 1 && best.score >= 0.44 + musicPenalty;
      isQualified = instantOnsetOk || handoffOk || (best.score >= Math.max(0.44, 0.48 + strictAdd) && (best.hits >= 2 || (!lastVadIsMusic && best.hits === 1 && best.score >= 0.72)));
    } else if (effectiveDist >= 2 && effectiveDist <= 6) {
      const allowSkip = cfg.improvMode !== false || curLine.sceneAiMode === 'improv';
      isQualified = allowSkip && ((bestOnsetInfo.bigramHits >= 1 && best.score >= 0.48) ||
                    (best.score >= Math.max(0.48, 0.54 + strictAdd) && best.hits >= 2) ||
                    (best.score >= Math.max(0.46, 0.50 + strictAdd) && best.hits >= 3));
    } else if (effectiveDist >= 7) {
      isQualified = isFinal && ((best.score >= Math.max(0.58, 0.66 + strictAdd) && best.hits >= 3) ||
                    (best.score >= 0.74 && best.hits >= 2));
    } else if (dist < 0 && dist >= -5 && (!cfg.forwardOnlyAi || cfg.smartBidirectional !== false) && !inCooldown) {
      isQualified = best.score >= Math.max(0.68, 0.72 + threshOffset * 0.5 + musicPenalty) && best.hits >= 3 && (isFinal || bestOnsetInfo.bigramHits >= 2);
    }

    if (best.id !== state.currentLineId && isQualified) {
      if (state.controlMode === 'AI_AUTO') {
        if (!isFinal && cfg.audioProfile === 'HALL_MIC' && dist > 1) {
          const fastDebounceMs = (bestOnsetInfo.onsetHits >= 2 && best.score >= 0.56) ? 120 : 280;
          if (interimHitState.lineId === best.id && now - interimHitState.ts >= fastDebounceMs) {
            interimHitState = { lineId: null, ts: 0 };
          } else {
            interimHitState = { lineId: best.id, ts: now };
            return;
          }
        }
        // Автоматически выводим пропущенные ремарочные GO-метки прямо в Cue-HUD «ВКЛЮЧИТЬ СЕЙЧАС»
        if (dist > 1) {
          for (let k = curIdx + 1; k < best.idx; k++) {
            const skippedMid = state.script[k];
            if (skippedMid && Array.isArray(skippedMid.cues) && skippedMid.cues.length && !state.skippedLines.includes(skippedMid.id)) {
              skippedMid.cues.forEach((c) => {
                if (!state.ackedCues.includes(c.id) && !surfacedMissedCues.some((x) => x.id === c.id)) {
                  surfacedMissedCues.push({ ...c, fromLineId: skippedMid.id });
                }
                const key = `GO:${c.id}`;
                if (!locallyAlertedCues.has(key)) {
                  locallyAlertedCues.add(key);
                }
              });
            }
          }
        }
        const reason = dist < 0 ? 'Авто-откат' : (dist > 1 ? 'Автопереход после импровизации' : 'Совпадение реплики');
        if (el('matchRadarBadge')) {
          el('matchRadarBadge').className = 'match-radar-badge hit';
          el('matchRadarBadge').textContent = `→ Q${String(best.id).padStart(3, '0')} (${Math.round(best.score * 100)}%)`;
        }
        applyAiDecision(best.id, best.score, reason, altIdx, latestPhrase);
      } else {
        state.activeSuggestion = { lineId: best.id, confidence: best.score, reason: 'MANUAL_LOCK', ts: now };
        renderBanners();
      }
      return;
    }

    // Контур 2: глобальный поиск этапа (вперёд и назад по всему концерту при перескоках)
    if (now - lastGlobalScanTs >= 900 && best.score < 0.50 && (latestTokens.length >= 3 || recent8sTokens.length >= 3)) {
      lastGlobalScanTs = now;
      let bestGlobal = null;
      const gStart = (cfg.forwardOnlyAi && cfg.smartBidirectional === false) ? curIdx : 0;
      for (let i = gStart; i < state.script.length; i++) {
        if (i >= start && i <= end) continue;
        const cand = state.script[i];
        if (!cand || state.skippedLines.includes(cand.id) || isSilentMetaLine(cand)) continue;
        const lineToks = cand._tokens || tokenize(cand.text);
        if (lineToks.length < 3) continue;
        const ev = bestMultiHorizon(lineToks);
        const gOnset = scoreOpeningOnset(latestTokens, cand);
        if (ev.sc >= 0.76 && ev.hits >= 4 && (gOnset.bigramHits >= 2 || isFinal)) {
          if (!bestGlobal || ev.sc > bestGlobal.score) {
            bestGlobal = { id: cand.id, idx: i, score: ev.sc, hits: ev.hits };
          }
        }
      }
      if (bestGlobal) {
        const stInfo = getStageForIndex(bestGlobal.idx);
        const stName = stInfo.headerLine ? String(stInfo.headerLine.text || '').split('\n')[0].slice(0, 34) : `#${bestGlobal.id}`;
        if (state.controlMode === 'AI_AUTO') {
          applyAiDecision(bestGlobal.id, bestGlobal.score, `Вероятность ${Math.round(bestGlobal.score * 100)}% · «${stName}»`, altIdx, latestPhrase);
          return;
        }
        radarSuggestedLineId = bestGlobal.id;
        if (el('matchRadarBadge')) {
          el('matchRadarBadge').className = 'match-radar-badge stage-found';
          el('matchRadarBadge').textContent = `Вероятность ${Math.round(bestGlobal.score * 100)}% · Q${String(bestGlobal.id).padStart(3, '0')}`;
        }
        if (el('radarJumpBtn')) el('radarJumpBtn').classList.add('visible');
        state.activeSuggestion = { lineId: bestGlobal.id, confidence: bestGlobal.score, reason: `Этап: ${stName}`, ts: now };
        renderBanners();
        return;
      }
    }

    if (latestTokens.length >= 2 && best.score < 0.48) {
      if (el('heardPill')) el('heardPill').textContent = ` «${latestPhrase.slice(-46)}» · импровизация, жду ключевую фразу`;
      if (isFinal && now - lastImprovLogTs > 8000) {
        lastImprovLogTs = now;
        logShowEvent('IMPROV_HOLD', `Импровизация: «${latestPhrase.slice(-80)}»`, { floor: Math.round(ambientFloorPct) });
      }
    }

    if (best.score < 0.45 && isFinal && cfg.workerUrl && now - lastMatchedTs > 15000 && now - lastTier2Ts > 12000 && primaryTokens.length >= 2) {
      lastTier2Ts = now;
      runTier2AiCheck(false);
    }
  }

  function applyAiDecision(lineId, confidence, reason, altIdx = 0, heard = '') {
    if (typeof showHold !== 'undefined' && showHold) return;
    if (state.controlMode !== 'AI_AUTO' || lineId === state.currentLineId) return;
    if (Date.now() < state.aiCooldownUntil && lineId === lastManualPrevLineId) return;
    const fromId = state.currentLineId;
    // Оставляем только свежие 2 сек буфера, чтобы исключить пинг-понг назад
    const cutTs = Date.now() - 2000;
    finalTranscriptBuffer = finalTranscriptBuffer.filter((item) => item.ts >= cutTs);
    jumpToLine(lineId, false);
    lastAiAdvanceMeta = { ts: Date.now(), lineId, fromLineId: fromId, heard: String(heard || lastRecognizedPhrase || '').slice(-120) };
    logShowEvent('AI_ADVANCE', `Q${String(fromId).padStart(3, '0')} → Q${String(lineId).padStart(3, '0')} (${Math.round(confidence * 100)}%, ${reason})`, {
      fromLineId: fromId,
      toLineId: lineId,
      score: Math.round(confidence * 100) / 100,
      altIdx,
      heard: String(heard || lastRecognizedPhrase || '').slice(-120),
      hallFloor: Math.round(ambientFloorPct),
    });
    recordTrainingTelemetry({ aiDecision: 'AI_ADVANCE', lineId, score: Math.round(confidence * 100) / 100 });
    toast(`ИИ → #${lineId} (${Math.round(confidence * 100)}%): ${reason}`, 2200);
  }

  async function workerPost(path, bodyObj, timeoutMs = 12000) {
    const base = (cfg.workerUrl || '').replace(/\/+$/, '');
    if (!base) throw new Error('Не задан URL Cloudflare Worker');
    const headers = { 'Content-Type': 'application/json' };
    if (cfg.accessKey) headers['X-StageSync-Key'] = cfg.accessKey;
    if (state.code) headers['X-StageSync-Room'] = state.code;
    const resp = await fetchWithTimeout(base + path, {
      method: 'POST',
      headers,
      body: JSON.stringify(bodyObj),
    }, timeoutMs);
    const data = await resp.json().catch(() => ({}));
    if (resp.status === 401) {
      toast('Worker 401: неверный или пустой ACCESS_KEY в  Облако.', 5000);
    } else if (resp.status === 429) {
      toast('Лимит ИИ (429): временная пауза, работает локальный трекер.', 4000);
    }
    if (!resp.ok) throw new Error(data.error || `HTTP ${resp.status}`);
    return data;
  }

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onloadend = () => resolve(String(r.result || '').split(',')[1] || '');
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }

  function captureShortAudioSnippet(ms = 3500) {
    return new Promise((resolve) => {
      const srcStream = processedStream || micStream;
      if (!srcStream) return resolve(null);
      const mime = pickSupportedAudioMime();
      try {
        const rec = mime ? new MediaRecorder(srcStream, { mimeType: mime }) : new MediaRecorder(srcStream);
        const chunks = [];
        rec.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };
        rec.onstop = () => {
          const cleanMime = (rec.mimeType || mime || 'audio/webm').split(';')[0];
          const blob = new Blob(chunks, { type: cleanMime });
          resolve({ blob, mime: cleanMime });
        };
        rec.start();
        setTimeout(() => { if (rec.state === 'recording') rec.stop(); }, ms);
      } catch { resolve(null); }
    });
  }

  async function runTier2AiCheck(isRecover = false) {
    if (tier2InFlight || (typeof showHold !== 'undefined' && showHold)) return;
    if (!cfg.workerUrl) { toast('Укажите URL Worker в  Облако для ИИ-анализа.'); return; }
    tier2InFlight = true;
    try {
      const reqVersion = state.stateVersion;
    const curIdx = getLineIndexById(state.currentLineId);
    const curLine = state.script[curIdx];
    const start = isRecover ? curIdx : (cfg.forwardOnlyAi ? curIdx : Math.max(0, curIdx - 2));
    const end = isRecover ? Math.min(state.script.length - 1, curIdx + 35) : Math.min(state.script.length - 1, curIdx + 15);
    const candidates = state.script
      .slice(start, end + 1)
      .filter((l) => !state.skippedLines.includes(l.id))
      .map((l) => ({ id: l.id, blockType: l.blockType, speaker: l.speaker, text: l.text, exitPhrase: l.exitPhrase }));

    el('heardPill').textContent = isRecover ? 'AUTO-RECOVER: сверяю ИИ…' : 'ИИ-арбитр проверяет…';
    let transcript = getRollingTranscript(isRecover ? 45000 : 18000);
    let audioBase64 = '', audioMime = '';

    if ((!transcript || transcript.length < 15) && (processedStream || micStream)) {
      const snip = await captureShortAudioSnippet(3500);
      if (snip && snip.blob.size > 1000) {
        audioBase64 = await blobToBase64(snip.blob);
        audioMime = snip.mime;
        try {
          const stt = await workerPost('/api/transcribe', { audioBase64, language: 'ru', prompt: getWhisperContextPrompt() }, 10000);
          if (stt.text) transcript = stt.text;
        } catch {}
      }
    } else if (isRecover && (processedStream || micStream)) {
      const snip = await captureShortAudioSnippet(3500);
      if (snip && snip.blob.size > 1000) {
        audioBase64 = await blobToBase64(snip.blob);
        audioMime = snip.mime;
      }
    }

      const result = await workerPost('/api/analyze', {
        transcript,
        current_line_id: state.currentLineId,
        block_type: curLine ? curLine.blockType : 'DIALOGUE',
        candidates,
        audioBase64: audioBase64 || undefined,
        audioMime: audioMime || undefined,
      }, 14000);

      if (reqVersion !== state.stateVersion || Date.now() < state.aiCooldownUntil) return;

      const isLockedBlock = curLine && (curLine.blockType === 'MUSIC' || curLine.blockType === 'GAME');
      if (result.confidence >= 0.75 && state.controlMode === 'AI_AUTO' && !isLockedBlock) {
        lastMatchedTs = Date.now();
        applyAiDecision(result.line_id, result.confidence, result.reason || 'Gemini ИИ');
        if (isRecover) pushSystemMsg(`AUTO-RECOVER → #${result.line_id} (${Math.round(result.confidence * 100)}%)`);
      } else if (result.confidence >= 0.45) {
        state.activeSuggestion = { lineId: result.line_id, confidence: result.confidence, reason: `${result.reason || result.scene_state} (ИИ)`, ts: Date.now() };
        renderBanners();
      } else {
        el('heardPill').textContent = `Шум / музыка (${Math.round(result.confidence * 100)}%) — держу`;
      }
    } catch (e) {
      el('heardPill').textContent = 'Worker ИИ: ' + e.message.slice(0, 40);
    } finally {
      tier2InFlight = false;
    }
  }

  // ==================== ТИХАЯ РАЦИЯ (ГОЛОС -> ТЕКСТ + БЫСТРЫЕ КОМАНДЫ) ====================

  function pickSupportedAudioMime() {
    if (typeof MediaRecorder === 'undefined') return '';
    for (const c of ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus']) {
      if (MediaRecorder.isTypeSupported(c)) return c;
    }
    return '';
  }

  function broadcastTalking(active) {
    const payload = { active, name: cfg.userName || cfg.role, cid: CLIENT_ID };
    if (bcChannel) bcChannel.postMessage({ type: 'talking', payload });
    if (mqttConnected && mqttTopicBase) mqttPublish(`${mqttTopicBase}/evt`, { type: 'talking', sender_cid: CLIENT_ID, payload }, false);
    if (isPeerConnected) broadcastPeerPacket({ type: 'talking', payload });
    if (supaChannel && isCloudOnline) supaChannel.send({ type: 'broadcast', event: 'talking', payload }).catch(() => {});
  }

  function showTalkingIndicator(p) {
    if (!p || p.cid === CLIENT_ID) return;
    const b = el('talkingNowBadge');
    if (!b) return;
    clearTimeout(talkingTimer);
    if (p.active) {
      b.style.display = 'inline-flex';
      b.textContent = ` Печатает/диктует: ${p.name}`;
      talkingTimer = setTimeout(() => { b.style.display = 'none'; }, 22000);
    } else {
      b.style.display = 'none';
    }
  }

  function enqueueVoicePlayback(msg) {
    if (!msg || !msg.audio_url || cfg.silentMode) return;
    if (msg.priority === 'URGENT') voiceQueue.unshift(msg);
    else voiceQueue.push(msg);
    drainVoiceQueue();
  }

  function sanitizeAudioUrl(u) {
    if (!u) return '';
    const s = String(u).trim();
    if (/^data:audio\/(webm|mp4|ogg|mpeg|wav);base64,/i.test(s) && s.length < 850000) return s;
    try {
      const parsed = new URL(s);
      if (parsed.protocol !== 'https:') return '';
      const h = parsed.hostname.toLowerCase();
      if (h === 'localhost' || h === '::1' || /^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) return '';
      return parsed.toString();
    } catch {
      return '';
    }
  }

  async function drainVoiceQueue() {
    if (cfg.silentMode || voicePlaying || !voiceQueue.length) return;
    const next = voiceQueue.shift();
    const safeUrl = sanitizeAudioUrl(next && next.audio_url);
    if (!safeUrl) { drainVoiceQueue(); return; }
    voicePlaying = true;
    isPlayingWalkie = true;
    const done = () => {
      voicePlaying = false;
      isPlayingWalkie = false;
      drainVoiceQueue();
    };
    try {
      if (audioCtx) {
        await ensureAudioCtxRunning();
        const resp = await fetchWithTimeout(safeUrl, {}, 7000);
        const ab = await resp.arrayBuffer();
        const buf = await audioCtx.decodeAudioData(ab);
        const src = audioCtx.createBufferSource();
        src.buffer = buf;
        src.connect(audioCtx.destination);
        src.onended = done;
        src.start(0);
        return;
      }
    } catch {}
    try {
      walkiePlayer.src = safeUrl;
      walkiePlayer.onended = done;
      walkiePlayer.onerror = done;
      await walkiePlayer.play();
    } catch {
      done();
    }
  }

  function setPttLabel(text) {
    const lbl = el('pttLabel');
    if (lbl) lbl.textContent = text;
    else if (el('pttBtn')) el('pttBtn').textContent = text;
  }

  function muteStageMicForIntercom(mute) {
    if (unmuteTimerId) { clearTimeout(unmuteTimerId); unmuteTimerId = null; }
    isIntercomDictating = Boolean(mute);
    if (mute) {
      if (isListening) {
        if (gainNode && audioCtx) {
          try { gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.01); } catch { gainNode.gain.value = 0; }
        }
        if (recognition) {
          dictationPausedStageSr = true;
          try { recognition.abort(); } catch {}
        }
        if (workletRecording && workletNode) {
          workletRecording = false;
          try { workletNode.port.postMessage({ cmd: 'cancel' }); } catch {}
        }
        if (directRec && directRec.state === 'recording') {
          try { directRec.stop(); } catch {}
        }
        if (el('heardPill')) el('heardPill').textContent = ' Основной микрофон заглушен (идёт рация)…';
        if (el('vadStatus')) el('vadStatus').textContent = 'VAD: mute';
      }
      return;
    }

    unmuteTimerId = setTimeout(() => {
      unmuteTimerId = null;
      if (isIntercomDictating) return;
      if (isListening) {
        if (gainNode && audioCtx) {
          const targetGain = Math.pow(10, (Number(cfg.inputGainDb) || 0) / 20);
          try { gainNode.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.02); } catch { gainNode.gain.value = targetGain; }
        }
        const profileName = PROFILE_LABELS[cfg.audioProfile] || ' Зал';
        if (el('heardPill')) el('heardPill').textContent = `${profileName} · слушаю сцену`;
        if (dictationPausedStageSr) {
          dictationPausedStageSr = false;
          if (cfg.recognitionEngine !== 'DIRECT_WHISPER' && recognition) {
            try {
              srLastStartTs = Date.now();
              recognition.start();
            } catch {}
          }
        }
      }
    }, 260);
  }

  function startPttHold() {
    if (pttHolding || (pttRecorder && pttRecorder.state === 'recording')) return;
    if (pttStopFlushTimer) { clearTimeout(pttStopFlushTimer); pttStopFlushTimer = null; }

    pttHolding = true;
    pttHoldStartTs = Date.now();
    pttAccumulatedFinal = '';
    pttLastInterim = '';
    const baseText = el('quickMsgInput').value.trim();

    muteStageMicForIntercom(true);
    broadcastTalking(true);
    el('pttBtn').classList.add('recording');
    setPttLabel('Говорите… отпустите для отправки');

    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SR) {
      let srRetries = 0;
      const launchSr = () => {
        if (!pttHolding) return;
        try {
          const rec = new SR();
          rec.lang = 'ru-RU';
          rec.continuous = true;
          rec.interimResults = true;
          dictationActive = true;
          dictationRec = rec;

          rec.onresult = (ev) => {
            srRetries = 0;
            let interim = '';
            let fin = '';
            for (let i = ev.resultIndex; i < ev.results.length; i++) {
              const t = (ev.results[i][0] && ev.results[i][0].transcript) || '';
              if (ev.results[i].isFinal) fin += (fin ? ' ' : '') + t.trim();
              else interim += (interim ? ' ' : '') + t.trim();
            }
            if (fin) pttAccumulatedFinal = (pttAccumulatedFinal ? pttAccumulatedFinal + ' ' : '') + fin;
            pttLastInterim = interim;
            el('quickMsgInput').value = [baseText, pttAccumulatedFinal, pttLastInterim].filter(Boolean).join(' ').trim();
          };

          rec.onerror = (ev) => {
            if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
              pttHolding = false;
              dictationActive = false;
              el('pttBtn').classList.remove('recording');
              setPttLabel('Удерживайте, чтобы продиктовать');
              muteStageMicForIntercom(false);
              toast('Нет доступа к микрофону для рации.', 3500);
            } else if (ev.error === 'network') {
              if (pttHolding && cfg.workerUrl && networkOnline) {
                try { rec.abort(); } catch {}
                dictationRec = null;
                startWorkerWhisperDictation();
              } else {
                toast('Браузер блокирует облачное распознавание (например Brave) — введите текст или укажите Worker.', 4200);
              }
            }
          };

          rec.onend = () => {
            if (pttHolding && dictationRec === rec) {
              if (srRetries < 3) {
                srRetries++;
                setTimeout(() => { if (pttHolding && dictationRec === rec) try { rec.start(); } catch {} }, 300);
                return;
              }
            }
            dictationActive = false;
            if (dictationRec === rec) {
              dictationRec = null;
              if (pttStopFlushTimer) {
                clearTimeout(pttStopFlushTimer);
                pttStopFlushTimer = null;
                const msgText = el('quickMsgInput').value.trim();
                if (msgText) queuePttPreviewSend(msgText);
                muteStageMicForIntercom(false);
              }
            }
          };

          rec.start();
        } catch {}
      };
      // Короткая пауза 80мс после abort() сценического SR, чтобы избежать конфликта
      setTimeout(launchSr, isListening ? 80 : 0);
      return;
    }

    if (cfg.workerUrl && networkOnline) {
      startWorkerWhisperDictation();
      return;
    }

    pttHolding = false;
    el('pttBtn').classList.remove('recording');
    setPttLabel('Удерживайте, чтобы продиктовать');
    muteStageMicForIntercom(false);
    broadcastTalking(false);
    el('quickMsgInput').focus();
    toast('Диктовка недоступна в этом браузере — введите текст или используйте микрофон клавиатуры.', 3800);
  }

  function releasePttHold() {
    if (pttRecorder && pttRecorder.state === 'recording') {
      pttHolding = false;
      try { pttRecorder.stop(); } catch {}
      return;
    }
    if (!pttHolding) return;
    pttHolding = false;
    const heldMs = Date.now() - pttHoldStartTs;

    broadcastTalking(false);
    el('pttBtn').classList.remove('recording');
    setPttLabel('Удерживайте, чтобы продиктовать');

    if (heldMs < 250) {
      if (dictationRec) { try { dictationRec.abort(); } catch {} dictationRec = null; }
      dictationActive = false;
      muteStageMicForIntercom(false);
      toast('Удерживайте кнопку, пока говорите, и отпустите для отправки.', 2600);
      return;
    }

    if (dictationRec) {
      try { dictationRec.stop(); } catch {}
    }
    // Показываем 1.5с предпросмотр расшифровки с кнопкой «Отменить» до рассылки по залу
    if (pttStopFlushTimer) clearTimeout(pttStopFlushTimer);
    pttStopFlushTimer = setTimeout(async () => {
      pttStopFlushTimer = null;
      const msgText = el('quickMsgInput').value.trim();
      if (msgText) queuePttPreviewSend(msgText);
      muteStageMicForIntercom(false);
    }, 900);
  }

  async function startWorkerWhisperDictation() {
    if (pttRecorder && pttRecorder.state === 'recording') return;
    try {
      const stream = (micStream && cfg.audioProfile !== 'MIXER_LINE')
        ? micStream
        : await navigator.mediaDevices.getUserMedia({ audio: true });
      const ownStream = stream !== micStream;
      if (!pttHolding) {
        if (ownStream) stream.getTracks().forEach((t) => t.stop());
        muteStageMicForIntercom(false);
        return;
      }
      pttMime = pickSupportedAudioMime();
      pttChunks = [];
      pttStartTs = Date.now();
      pttRecorder = pttMime ? new MediaRecorder(stream, { mimeType: pttMime }) : new MediaRecorder(stream);
      pttRecorder.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) pttChunks.push(ev.data); };
      pttRecorder.onstop = async () => {
        clearInterval(pttTimerId);
        pttTimerId = null;
        broadcastTalking(false);
        const dur = Date.now() - pttStartTs;
        el('pttBtn').classList.remove('recording');
        setPttLabel('Удерживайте, чтобы продиктовать');
        if (ownStream) stream.getTracks().forEach((t) => t.stop());
        if (dur < 300 || !pttChunks.length) {
          muteStageMicForIntercom(false);
          return;
        }
        const cleanMime = (pttRecorder.mimeType || pttMime || 'audio/webm').split(';')[0];
        const blob = new Blob(pttChunks, { type: cleanMime });
        try {
          setPttLabel('Расшифровка…');
          const stt = await workerPost('/api/transcribe', { audioBase64: await blobToBase64(blob), language: 'ru' }, 10000);
          setPttLabel('Удерживайте, чтобы продиктовать');
          if (stt && stt.text && stt.text.trim()) {
            el('quickMsgInput').value = stt.text.trim();
            await sendTextMessage();
          } else {
            toast('Речь не распознана — попробуйте текстом.', 3000);
          }
        } catch (err) {
          setPttLabel('Удерживайте, чтобы продиктовать');
          toast('Ошибка расшифровки: ' + err.message, 3200);
        } finally {
          muteStageMicForIntercom(false);
        }
      };
      pttRecorder.start();
      pttTimerId = setInterval(() => {
        const sec = Math.floor((Date.now() - pttStartTs) / 1000);
        setPttLabel(`0:${String(sec).padStart(2, '0')} · отпустите для отправки`);
        if (sec >= 20) releasePttHold();
      }, 250);
    } catch (e) {
      muteStageMicForIntercom(false);
      toast('Ошибка микрофона: ' + e.message);
    }
  }

  function startPttRecording() { startPttHold(); }
  function stopPttRecording() { releasePttHold(); }

  function updateWalkieUnreadBadges() {
    const label = unreadWalkieCount > 99 ? '99+' : String(unreadWalkieCount);
    const vis = unreadWalkieCount > 0;
    if (el('walkieUnreadBadge')) {
      el('walkieUnreadBadge').textContent = label;
      el('walkieUnreadBadge').classList.toggle('visible', vis);
    }
    if (el('tabWalkieBadge')) {
      el('tabWalkieBadge').textContent = label;
      el('tabWalkieBadge').classList.toggle('visible', vis);
    }
  }

  function showIncomingMsgAlert(msg) {
    const box = el('incomingMsgAlert');
    if (!box) return;
    clearTimeout(incomingAlertTimer);
    activeIncomingMsgId = msg.id || '';
    const targetLabel = DEPT_LABELS[msg.target_role] || msg.target_role;
    const senderRoleLabel = DEPT_LABELS[msg.sender_role] || msg.sender_role;
    el('incomingMsgHead').textContent = `${msg.priority === 'URGENT' ? '[СРОЧНО] СРОЧНО · ' : ''}${msg.sender_name} (${senderRoleLabel}) → ${targetLabel}`;
    el('incomingMsgText').textContent = msg.text_content || '';
    box.className = 'incoming-msg-alert open' + (msg.priority === 'URGENT' ? ' urgent' : '');
    if (msg.priority !== 'URGENT') {
      incomingAlertTimer = setTimeout(() => {
        box.classList.remove('open');
      }, 9000);
    }
  }

  function hideIncomingMsgAlert() {
    clearTimeout(incomingAlertTimer);
    activeIncomingMsgId = '';
    if (el('incomingMsgAlert')) el('incomingMsgAlert').classList.remove('open');
  }

  function applyIncomingMsgAck(msgId, ackBy) {
    if (!msgId || !ackBy || !ackBy.cid) return;
    const msg = state.messages.find((m) => m.id === msgId);
    if (!msg) return;
    if (!Array.isArray(msg.acked_by)) msg.acked_by = [];
    if (msg.acked_by.some((a) => a.cid === ackBy.cid)) return;
    msg.acked_by.push(ackBy);
    persistLocalSnapshot();
    renderSideFeed();
  }

  function acknowledgeMessage(msgId) {
    if (!msgId) return;
    const ackBy = {
      cid: CLIENT_ID,
      name: (cfg.userName || 'Участник').trim(),
      role: cfg.role || 'ALL',
      ts: Date.now(),
    };
    applyIncomingMsgAck(msgId, ackBy);
    if (bcChannel) bcChannel.postMessage({ type: 'msg_ack', payload: { msgId, ackBy } });
    logShowEvent('INTERCOM_ACK', `Подтверждено сообщение (${msgId.slice(0, 6)})`);
    if (cfg.appMode === 'TEAM') {
      publishRoomEvent('msg_ack', { msgId, ackBy });
      if (mqttConnected && mqttTopicBase) publishMqttChatSnapshot();
      if (isPeerConnected) broadcastPeerPacket({ type: 'msg_ack', msgId, ackBy });
    }
  }

  async function sendVoiceMessage(blob, durationMs) {
    const targetRole = el('pttTargetSelect').value;
    const priority = urgentNext ? 'URGENT' : 'NORMAL';
    urgentNext = false;
    el('urgentToggleBtn').className = '';

    let audioUrl = '', audioPath = '', transcript = '';
    const cleanMime = (blob.type || 'audio/webm').split(';')[0];

    if (supabaseClient && isCloudOnline && networkOnline) {
      try {
        const ext = cleanMime.includes('mp4') ? 'm4a' : cleanMime.includes('ogg') ? 'ogg' : 'webm';
        audioPath = `${state.code}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const { error } = await supabaseClient.storage.from('walkie-audio').upload(audioPath, blob, { contentType: cleanMime });
        if (error) {
          toast('Ошибка загрузки аудио в Storage: ' + error.message);
          audioPath = '';
        } else {
          const { data: signedData, error: signErr } = await supabaseClient.storage.from('walkie-audio').createSignedUrl(audioPath, 3600);
          if (signErr || !signedData || !signedData.signedUrl) {
            toast('Не удалось создать временную Signed URL ссылку: ' + (signErr ? signErr.message : 'ошибка'));
            audioUrl = '';
          } else {
            audioUrl = signedData.signedUrl;
          }
        }
      } catch (e) {
        toast('Сбой загрузки аудио: ' + e.message);
      }
    } else if (blob.size < 450 * 1024) {
      audioUrl = `data:${cleanMime};base64,${await blobToBase64(blob)}`;
    }

    if (cfg.workerUrl && networkOnline) {
      try {
        const stt = await workerPost('/api/transcribe', { audioBase64: await blobToBase64(blob), language: 'ru' }, 10000);
        transcript = stt.text || '';
      } catch {}
    }

    await dispatchMessage({
      id: safeUuid(),
      room_code: state.code,
      sender_name: cfg.userName || cfg.role,
      sender_role: cfg.role,
      target_role: targetRole,
      priority,
      kind: 'VOICE',
      text_content: transcript || 'Голосовое сообщение',
      audio_path: audioPath || null,
      audio_url: audioUrl,
      audio_mime: cleanMime,
      duration_ms: durationMs,
      created_at: new Date().toISOString(),
    });
  }

  let pttPreviewTimer = null;
  let pttPreviewTick = null;
  let pttPendingText = '';

  function detectPttDeptMismatch(text, selectedDept) {
    const low = String(text || '').toLowerCase();
    const hints = [
      { dept: 'LIGHT', label: 'Свет', re: /свет|софит|пушк|луч|dmx|стробоскоп|затемн/ },
      { dept: 'SOUND', label: 'Звук', re: /звук|микрофон|громч|тише|фонограмм|трек|музык|колонк/ },
      { dept: 'VIDEO', label: 'Видео / LED', re: /видео|экран|лед|led|проекц|слайд|футаж|resolume/ },
      { dept: 'BACKSTAGE', label: 'Закулисье', re: /занавес|кулис|выход|реквизит|акт[её]р/ },
    ];
    if (!selectedDept || selectedDept === 'ALL' || selectedDept === 'DIRECTOR') return null;
    for (const h of hints) {
      if (h.re.test(low) && h.dept !== selectedDept) {
        return h;
      }
    }
    return null;
  }

  function cancelPttPreview(keepText = true) {
    if (pttPreviewTimer) { clearTimeout(pttPreviewTimer); pttPreviewTimer = null; }
    if (pttPreviewTick) { clearInterval(pttPreviewTick); pttPreviewTick = null; }
    const bar = el('pttPreviewBar');
    if (bar) bar.style.display = 'none';
    if (keepText && pttPendingText && el('quickMsgInput')) {
      el('quickMsgInput').value = pttPendingText;
    }
    pttPendingText = '';
  }

  function queuePttPreviewSend(text, overrideTarget = '') {
    const clean = String(text || '').trim();
    if (!clean) return;
    cancelPttPreview(false);
    pttPendingText = clean;
    if (el('quickMsgInput')) el('quickMsgInput').value = '';
    const bar = el('pttPreviewBar');
    if (!bar) { sendTextMessage(clean); return; }
    const sel = el('pttTargetSelect');
    const target = overrideTarget || (sel ? sel.value : 'ALL');
    const mismatch = detectPttDeptMismatch(clean, target);
    const totalMs = mismatch ? 2600 : 1600;
    const endTs = Date.now() + totalMs;

    if (el('pttPreviewMeta')) el('pttPreviewMeta').textContent = `Отправка → ${DEPT_LABELS[target] || target}`;
    if (el('pttPreviewText')) el('pttPreviewText').textContent = clean;
    const warnEl = el('pttMismatchWarn');
    if (warnEl) {
      if (mismatch) {
        warnEl.style.display = 'flex';
        if (el('pttMismatchText')) el('pttMismatchText').textContent = `Похоже на команду для «${mismatch.label}», но выбран «${DEPT_LABELS[target] || target}»`;
        if (el('pttMismatchFixBtn')) {
          el('pttMismatchFixBtn').textContent = `→ ${mismatch.label}`;
          el('pttMismatchFixBtn').onclick = () => {
            if (sel) sel.value = mismatch.dept;
            queuePttPreviewSend(clean, mismatch.dept);
          };
        }
      } else {
        warnEl.style.display = 'none';
      }
    }
    bar.style.display = 'flex';
    const sendNow = async () => {
      const toSend = pttPendingText;
      cancelPttPreview(false);
      if (toSend) await sendTextMessage(toSend);
    };
    if (el('pttPreviewCancelBtn')) el('pttPreviewCancelBtn').onclick = () => { cancelPttPreview(true); toast('Отправка рации отменена.', 2000); };
    if (el('pttPreviewSendNowBtn')) el('pttPreviewSendNowBtn').onclick = sendNow;
    pttPreviewTick = setInterval(() => {
      const rem = Math.max(0, endTs - Date.now());
      if (el('pttPreviewCountdown')) el('pttPreviewCountdown').textContent = `${(rem / 1000).toFixed(1)}s`;
      if (el('pttPreviewFill')) el('pttPreviewFill').style.width = `${Math.round((rem / totalMs) * 100)}%`;
    }, 80);
    pttPreviewTimer = setTimeout(sendNow, totalMs);
  }

  async function sendTextMessage(overrideText = '') {
    const inp = el('quickMsgInput');
    const text = (overrideText || inp.value).trim();
    if (!text) return;
    if (!overrideText) inp.value = '';
    const priority = urgentNext ? 'URGENT' : 'NORMAL';
    urgentNext = false;
    el('urgentToggleBtn').className = '';

    await dispatchMessage({
      id: safeUuid(),
      room_code: state.code,
      sender_name: cfg.userName || cfg.role,
      sender_role: cfg.role,
      target_role: el('pttTargetSelect').value,
      priority,
      kind: 'TEXT',
      text_content: text,
      audio_url: '',
      created_at: new Date().toISOString(),
    });
  }

  function pushSystemMsg(text) {
    dispatchMessage({
      id: safeUuid(),
      room_code: state.code,
      sender_name: 'Система / ИИ',
      sender_role: 'DIRECTOR',
      target_role: 'ALL',
      priority: 'NORMAL',
      kind: 'SYSTEM',
      text_content: text,
      created_at: new Date().toISOString(),
    }, false);
  }

  async function dispatchMessage(msg, forwardTelegram = true) {
    if (!Array.isArray(msg.acked_by)) msg.acked_by = [];
    receiveIncomingMessage(msg, false);
    if (msg.kind !== 'SYSTEM') logShowEvent('INTERCOM_MSG', `→ ${DEPT_LABELS[msg.target_role] || msg.target_role}: ${String(msg.text_content || '').slice(0, 60)}`);
    if (bcChannel) bcChannel.postMessage({ type: 'message', payload: msg });
    if (cfg.appMode === 'SOLO') return;
    publishRoomEvent('message', { payload: msg });
    if (mqttConnected && mqttTopicBase && msg.kind !== 'SYSTEM') publishMqttChatSnapshot();
    if (isPeerConnected) broadcastPeerPacket({ type: 'message', payload: msg });

    if (supabaseClient && isCloudOnline && networkOnline) {
      try {
        const { error } = await supabaseClient.from('messages').insert({
          id: msg.id,
          room_code: state.code,
          sender_name: msg.sender_name,
          sender_role: msg.sender_role,
          target_role: msg.target_role,
          priority: msg.priority,
          kind: msg.kind,
          text_content: msg.text_content,
          audio_path: msg.audio_path || null,
          audio_url: msg.audio_url || null,
          audio_mime: msg.audio_mime || null,
          duration_ms: msg.duration_ms || 0,
        });
        if (error) throw error;
      } catch {
        if (msg.kind === 'TEXT' && cfg.supabaseUrl) { offlineQueue.push(msg); saveOfflineQueue(offlineQueue); }
      }
    } else if (msg.kind === 'TEXT' && cfg.supabaseUrl) {
      offlineQueue.push(msg);
      saveOfflineQueue(offlineQueue);
    }

    if (forwardTelegram && cfg.tgAlerts && cfg.workerUrl && networkOnline && (msg.priority === 'URGENT' || msg.kind === 'VOICE')) {
      sendTelegramNotify({
        target_role: msg.target_role,
        priority: msg.priority,
        title: `${msg.sender_name} → ${DEPT_LABELS[msg.target_role] || msg.target_role}`,
        text: msg.text_content,
        audio_url: msg.audio_url && msg.audio_url.startsWith('https://') ? msg.audio_url : '',
      });
    }
  }

  async function sendTelegramNotify(payload) {
    try { await workerPost('/api/notify', payload, 8000); } catch {}
  }

  function receiveIncomingMessage(msg, isRemote = true) {
    if (state.messages.some((m) => m.id === msg.id)) return;
    state.messages.push(msg);
    if (state.messages.length > 100) state.messages = state.messages.slice(-100);
    persistLocalSnapshot();

    if (isRemote && msg.kind !== 'SYSTEM') {
      const relevant = msg.target_role === 'ALL' || msg.target_role === cfg.role || cfg.role === 'DIRECTOR';
      if (relevant) {
        if (msg.priority === 'URGENT') { playTone('urgent'); flashScreen('urgent'); }
        else playTone('standby');
        if (!cfg.silentMode && msg.kind === 'VOICE' && msg.audio_url) enqueueVoicePlayback(msg);
        showIncomingMsgAlert(msg);

        const isMobile = window.innerWidth <= 980;
        const viewingWalkie = isMobile ? (mobileView === 'WALKIE') : (sideTab === 'WALKIE');
        if (!viewingWalkie) {
          unreadWalkieCount += 1;
          updateWalkieUnreadBadges();
        }
      }
    }
    renderSideFeed();
  }

  function parseRawScriptText(raw) {
    const lines = String(raw || '').split(/\r?\n/);
    const result = [];
    let pendingCues = [];
    let idCounter = 0;

    const tagMap = {
      'СВЕТ': 'LIGHT', 'LIGHT': 'LIGHT',
      'ЗВУК': 'SOUND', 'SOUND': 'SOUND',
      'ВИДЕО': 'VIDEO', 'ЭКРАН': 'VIDEO', 'LED': 'VIDEO', 'VIDEO': 'VIDEO',
      'ЗАКУЛИСЬЕ': 'BACKSTAGE', 'СЦЕНА': 'BACKSTAGE', 'BACKSTAGE': 'BACKSTAGE',
      'РЕЖИССЁР': 'DIRECTOR', 'РЕЖИССЕР': 'DIRECTOR', 'DIRECTOR': 'DIRECTOR',
    };

    for (let rawLine of lines) {
      let line = rawLine.trim();
      if (!line) continue;
      let blockType = 'DIALOGUE', durationSec = 0, exitPhrase = '';
      const cuesHere = [];

      line = line.replace(/\[([^:\]]+)(?::\s*([^\]]+))?\]/g, (_, kRaw, vRaw) => {
        const key = kRaw.trim().toUpperCase();
        const val = (vRaw || '').trim();
        if (key === 'МУЗЫКА' || key === 'MUSIC') {
          blockType = 'MUSIC';
          const num = parseInt(val, 10);
          if (num > 0) durationSec = num;
        } else if (key === 'ИГРА' || key === 'GAME') {
          blockType = 'GAME';
        } else if (key === 'EXIT' || key === 'ВЫХОД') {
          exitPhrase = val.replace(/^["«]|["»]$/g, '');
        } else if (tagMap[key]) {
          cuesHere.push({ id: `c${idCounter}-${cuesHere.length}-${Math.random().toString(36).slice(2,5)}`, dept: tagMap[key], text: val || key });
        }
        return '';
      }).trim();

      if (!line) {
        if (cuesHere.length) pendingCues.push(...cuesHere);
        if (blockType !== 'DIALOGUE' && result.length) {
          result[result.length - 1].blockType = blockType;
          if (durationSec) result[result.length - 1].durationSec = durationSec;
          if (exitPhrase) result[result.length - 1].exitPhrase = exitPhrase;
        }
        continue;
      }

      const isHeader = line.startsWith('#') || /^номер\s+\d+/i.test(line) || /^блок\s+\d+/i.test(line);
      if (isHeader) line = line.replace(/^#+\s*/, '').trim();

      let speaker = '';
      const spMatch = line.match(/^(?:\*\*)?([А-ЯA-ZЁ][а-яa-zёА-ЯA-ZЁ0-9\s-]{1,28})(?::\*\*|\*\*:|:)\s+(.+)$/);
      if (!isHeader && spMatch) {
        speaker = spMatch[1].trim();
        line = spMatch[2].trim();
      }

      const combinedCues = [...pendingCues, ...cuesHere];
      pendingCues = [];
      result.push({
        id: idCounter++, isHeader, blockType, durationSec, exitPhrase, speaker,
        text: line.replace(/\*\*/g, ''), cues: combinedCues,
      });
    }

    if (pendingCues.length && result.length) result[result.length - 1].cues.push(...pendingCues);
    return result;
  }

  function smartParseShowScript(raw) {
    // Преобразуем круглые/квадратные ремарки (Звук: ...), (Свет: ...), (Видео: ...), (Закулисье: ...) в стандартные теги
    const normalized = String(raw || '').split(/\r?\n/).map((ln) => {
      let s = ln.trim();
      if (!s) return '';
      if (/^(?:этап|сцена|часть|акт)\s+\d+/i.test(s) && !s.startsWith('#')) {
        s = '# ' + s;
      }
      s = s.replace(/\((Звук|Свет|Видео|Экран|LED|Закулисье|Сцена|Режисс[её]р)\s*:\s*([^)]+)\)/gi, (_, dept, txt) => `[${dept.toUpperCase()}: ${txt.trim()}]`);
      return s;
    }).join('\n');

    const parsed = parseRawScriptText(normalized);
    parsed.forEach((l) => {
      const txt = `${l.text || ''} ${l.speaker || ''}`;
      if (l.blockType === 'DIALOGUE') {
        if (/(?:фонограмм|выступление коллектива|танец|вокальный номер|песня\s+«)/i.test(txt)) {
          l.blockType = 'MUSIC';
          const mmss = txt.match(/(\d{1,2}):(\d{2})/);
          if (mmss) l.durationSec = Number(mmss[1]) * 60 + Number(mmss[2]);
          else if (!l.durationSec) l.durationSec = 180;
        } else if (/(?:^|\s)(?:игра\s+\d+|интерактив|конкурс со зрителями)/i.test(txt)) {
          l.blockType = 'GAME';
        }
      }
    });
    const { added } = autoTagParsedLinesLocally(parsed);
    const scenesCount = parsed.filter((l) => l.isHeader).length;
    const cuesCount = parsed.reduce((acc, l) => acc + (l.cues ? l.cues.length : 0), 0);
    return { lines: parsed, added, scenesCount, cuesCount };
  }

  async function importFromGoogleDocsUrl(urlStr) {
    const m = String(urlStr || '').match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
    if (!m) {
      toast('Неверная ссылка. Вставьте URL вида docs.google.com/document/d/...', 3800);
      return;
    }
    const docId = m[1];
    const exportUrl = `https://docs.google.com/document/d/${docId}/export?format=txt`;
    toast('Загружаю документ из Google Docs…', 2500);
    try {
      const res = await fetch(exportUrl, { mode: 'cors' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const txt = await res.text();
      if (!txt || txt.trim().startsWith('<!DOCTYPE html')) {
        throw new Error('Документ закрыт для публичного чтения');
      }
      el('scriptPasteArea').value = txt.trim();
      const info = smartParseShowScript(txt);
      toast(`Загружено из Google Docs: ${info.lines.length} стр., ${info.scenesCount} этапов, ${info.cuesCount} меток. Нажмите «Применить».`, 5200);
    } catch (err) {
      toast(`Не удалось скачать напрямую (${err.message}). Откройте доступ «По ссылке» или скачайте .docx и загрузите кнопкой выше.`, 5500);
    }
  }

  function autoTagParsedLinesLocally(lines) {
    if (!Array.isArray(lines)) return lines;
    const rules = [
      { re: /(?:затемнени|гаснет свет|свет\s+выкл|выруб|прожектор|светов|стробоскоп|подсветк|залив|вспышк)/i, dept: 'LIGHT', label: 'Световая метка' },
      { re: /(?:фонограмм|звучит музык|включ\w*\s+музык|трек|минус|песн|фанфар|отбивк|звуковой эффект|sfx|аплодисмент)/i, dept: 'SOUND', label: 'Звук / фонограмма' },
      { re: /(?:на экран|видео|футаж|ролик|заставк|проекц|led|слайд)/i, dept: 'VIDEO', label: 'Видео / экран' },
      { re: /(?:выходит|выход\s+[а-яё]|занавес|уходит со сцены|за кулис|реквизит|коллектив\s+выход)/i, dept: 'BACKSTAGE', label: 'Выход / закулисье' },
    ];
    let added = 0;
    lines.forEach((l) => {
      if (!Array.isArray(l.cues)) l.cues = [];
      const txt = `${l.text || ''} ${l.speaker || ''}`;
      if (l.blockType === 'DIALOGUE') {
        if (/(?:звучит\s+(?:музыка|песня|фонограмма)|танцевальный\s+номер|^номер\s+\d+)/i.test(txt) && l.isHeader) {
          l.blockType = 'MUSIC';
          if (!l.durationSec) l.durationSec = 150;
        } else if (/(?:интерактив|игра\s+с\s+залом|конкурс)/i.test(txt) && l.isHeader) {
          l.blockType = 'GAME';
        }
      }
      rules.forEach((r) => {
        if (r.re.test(l.text || '') && !l.cues.some((c) => c.dept === r.dept)) {
          const snippet = (l.text || '').replace(/\s+/g, ' ').trim().slice(0, 48);
          l.cues.push({
            id: `loc-${l.id}-${r.dept}-${Math.random().toString(36).slice(2, 5)}`,
            dept: r.dept,
            text: snippet ? `${r.label}: ${snippet}` : r.label,
          });
          added++;
        }
      });
    });
    return { lines, added };
  }

  function renderStageRadar() {
    const curIdx = getLineIndexById(state.currentLineId);
    const st = getStageForIndex(curIdx);
    const numStr = `${String(st.stageNum).padStart(2, '0')}/${String(st.totalStages).padStart(2, '0')}`;
    const titleStr = st.headerLine ? st.headerLine.text : state.title;
    if (el('stagePhaseTitle')) el('stagePhaseTitle').textContent = `${numStr} · ${titleStr}`;
  }

  const VALID_DEPTS = new Set(['ALL', 'SOUND', 'LIGHT', 'VIDEO', 'BACKSTAGE', 'DIRECTOR']);
  function safeDept(d) {
    const k = String(d || '').toUpperCase();
    return VALID_DEPTS.has(k) ? k : 'ALL';
  }
  function setStagesRailOpen(open) {
    const rail = el('stagesRail');
    const backdrop = el('railBackdrop');
    if (rail) rail.classList.toggle('open', Boolean(open));
    if (backdrop) backdrop.classList.toggle('open', Boolean(open));
  }

  function renderStagesRail() {
      const list = el('stagesRailList');
    if (!list) return;
    list.innerHTML = '';
    const curIdx = getLineIndexById(state.currentLineId);
    const stInfo = getStageForIndex(curIdx);
    const frag = document.createDocumentFragment();
    let stageCounter = 0;
    const canReorder = canControlShow();
    state.script.forEach((l, idx) => {
      if (!l.isHeader) return;
      stageCounter++;
      const isCurrent = stInfo.headerLine && stInfo.headerLine.id === l.id;
      const isDone = !isCurrent && idx < curIdx;
      const isSkipped = state.skippedLines.includes(l.id);
      const row = document.createElement('div');
      row.className = 'stage-item-row';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-item' + (isCurrent ? ' active' : '') + (isDone ? ' done' : '') + (isSkipped ? ' skipped' : '');
      const numLabel = String(stageCounter).padStart(2, '0');
      const bt = escapeHtml(l.blockType || '');
      const badge = l.blockType && l.blockType !== 'DIALOGUE'
        ? `<span class="stage-badge ${bt}">${bt}</span>`
        : (isDone ? '<span class="stage-badge">OK</span>' : '');
      const shortTitle = String(l.text || '').split('\n')[0].trim();
      btn.innerHTML = `<span class="stage-num">${numLabel}</span><span class="stage-name" title="${escapeHtml(shortTitle)}">${escapeHtml(shortTitle)}</span>${badge}`;
      btn.onclick = () => {
        jumpToLine(l.id, true);
        setStagesRailOpen(false);
      };
      row.appendChild(btn);
      if (canReorder) {
        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.className = 'stage-move-btn';
        upBtn.textContent = '↑';
        upBtn.title = 'Поднять этап выше';
        upBtn.onclick = (e) => { e.stopPropagation(); moveStageBlock(l.id, -1); };
        const dnBtn = document.createElement('button');
        dnBtn.type = 'button';
        dnBtn.className = 'stage-move-btn';
        dnBtn.textContent = '↓';
        dnBtn.title = 'Опустить этап ниже';
        dnBtn.onclick = (e) => { e.stopPropagation(); moveStageBlock(l.id, 1); };
        row.appendChild(upBtn);
        row.appendChild(dnBtn);
      }
      frag.appendChild(row);
    });
    list.appendChild(frag);
    if (typeof renderStandbyMatrix === 'function') renderStandbyMatrix();
  }

  function cancelTeleprompterScroll() {
    if (scrollAnimRaf) {
      cancelAnimationFrame(scrollAnimRaf);
      scrollAnimRaf = null;
    }
  }

  function animateTeleprompterScroll(container, targetTop, durationMs = 460) {
    cancelTeleprompterScroll();
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || durationMs <= 0) {
      container.scrollTop = targetTop;
      return;
    }
    const startTop = container.scrollTop;
    const diff = targetTop - startTop;
    if (Math.abs(diff) < 2) {
      container.scrollTop = targetTop;
      return;
    }
    const startTime = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      container.scrollTop = startTop + diff * eased;
      if (t < 1) scrollAnimRaf = requestAnimationFrame(step);
      else scrollAnimRaf = null;
    };
    scrollAnimRaf = requestAnimationFrame(step);
  }

  function scrollToActiveCue(smooth = true, force = false) {
    if (!force && Date.now() < userBrowseUntil) return;
    const container = el('scriptContainer');
    if (!container) return;
    const activeEl = container.querySelector('.line-card.active');
    if (!activeEl) return;
    const activeRect = activeEl.getBoundingClientRect();
    const contRect = container.getBoundingClientRect();
    const targetTop = Math.max(0, container.scrollTop + (activeRect.top - contRect.top) - container.clientHeight * 0.26);
    if (smooth) animateTeleprompterScroll(container, targetTop, 460);
    else { cancelTeleprompterScroll(); container.scrollTop = targetTop; }
    if (el('jumpBackActiveBtn')) el('jumpBackActiveBtn').classList.remove('visible');
  }

  function wrapLineWordsHtml(text) {
    const tokens = String(text || '').split(/(\([^)]+\)|\s+)/);
    let wi = 0;
    return tokens.map((part) => {
      if (!part || /^\s+$/.test(part)) return part;
      if (part.startsWith('(') && part.endsWith(')')) {
        return `<span class="stage-dir">${escapeHtml(part)}</span>`;
      }
      const idx = wi++;
      const cls = idx < activeLineReadWordIdx ? 'w word-spoken' : (idx === activeLineReadWordIdx ? 'w word-cursor' : 'w');
      return `<span class="${cls}" data-wi="${idx}">${escapeHtml(part)}</span>`;
    }).join('');
  }

  function formatHighlightedLineHtml(text) {
    return wrapLineWordsHtml(text);
  }

  function highlightActiveLineWords(livePhrase = '') {
    const activeCard = document.querySelector('#scriptContainer .line-card.active');
    const activeTextEl = activeCard ? activeCard.querySelector('.line-text') : null;
    if (!activeTextEl) return;
    let spans = activeTextEl.querySelectorAll('span.w[data-wi]');
    if (!spans.length) {
      const curLine = getCurrentLine();
      if (!curLine) return;
      activeTextEl.innerHTML = wrapLineWordsHtml(curLine.text);
      spans = activeTextEl.querySelectorAll('span.w[data-wi]');
    }
    if (!spans.length) return;

    // Сопоставляем ВСЕ слова строки (включая короткие и предлоги), перешагивая до 3 запинаний
    const orderedWords = normalizeText(livePhrase || getRollingTranscript(5000)).split(' ').filter(Boolean);
    if (!orderedWords.length && !lastHeardTokenSet.size) return;

    const tailWords = orderedWords.slice(-10);
    const tailPhons = tailWords.map(phoneticRu);
    const matchWord = (norm) => {
      if (!norm) return false;
      const pNorm = phoneticRu(norm);
      if (tailWords.includes(norm) || (pNorm.length >= 3 && tailPhons.includes(pNorm))) return true;
      if (lastHeardTokenSet.has(norm)) return true;
      if (norm.length >= 4) {
        const maxD = norm.length >= 7 ? 2 : 1;
        for (let k = 0; k < tailWords.length; k++) {
          const tw = tailWords[k];
          if (tw.length >= 4 && (levenshteinSmall(norm, tw) <= maxD || levenshteinSmall(pNorm, tailPhons[k]) <= maxD)) return true;
          if (norm.length >= 5 && tw.length >= 5 && (tw.startsWith(norm.slice(0, 4)) || norm.startsWith(tw.slice(0, 4)))) return true;
        }
      }
      return false;
    };

    const startIdx = Math.max(0, activeLineReadWordIdx);
    const maxLookahead = Math.min(spans.length - 1, startIdx + 5);
    let nextCursor = activeLineReadWordIdx;
    for (let i = startIdx; i <= maxLookahead; i++) {
      const norm = normalizeText(spans[i].textContent);
      if (matchWord(norm) && i >= nextCursor) {
        nextCursor = i;
      }
    }
    // Если впереди длинный блок (Q108/Q049) и +5 слов не совпали — ищем пару подряд совпавших слов в окне +6..+24
    if (nextCursor === activeLineReadWordIdx && spans.length > startIdx + 6) {
      const recEnd = Math.min(spans.length - 2, startIdx + 24);
      for (let i = startIdx + 6; i <= recEnd; i++) {
        const w1 = normalizeText(spans[i].textContent);
        const w2 = normalizeText(spans[i + 1].textContent);
        if (w1.length >= 3 && w2.length >= 3 && matchWord(w1) && matchWord(w2)) {
          nextCursor = i + 1;
          break;
        }
      }
    }

    if (nextCursor > activeLineReadWordIdx) {
      updateLiveSpeakingRate(nextCursor - activeLineReadWordIdx);
      activeLineReadWordIdx = nextCursor;
      activeLineCompletionRatio = (activeLineReadWordIdx + 1) / Math.max(1, spans.length);
      for (let i = 0; i < spans.length; i++) {
        spans[i].classList.toggle('word-spoken', i < activeLineReadWordIdx);
        spans[i].classList.toggle('word-cursor', i === activeLineReadWordIdx);
      }
      const fillEl = activeCard.querySelector('.line-read-fill');
      if (fillEl) fillEl.style.width = `${Math.round(activeLineCompletionRatio * 100)}%`;

      // Плавная подкрутка внутри очень длинной карточки (например, 13 загадок / песня)
      const container = el('scriptContainer');
      const curSpan = spans[activeLineReadWordIdx];
      if (container && curSpan && autoScroll && Date.now() >= userBrowseUntil) {
        const sRect = curSpan.getBoundingClientRect();
        const cRect = container.getBoundingClientRect();
        const progMilestones = spans.length > 20 && (Math.abs(activeLineCompletionRatio - 0.35) < 0.05 || Math.abs(activeLineCompletionRatio - 0.65) < 0.05);
        if ((activeCard.offsetHeight > container.clientHeight * 0.65 && (sRect.bottom > cRect.bottom - 70 || sRect.top < cRect.top + 36)) || progMilestones) {
          const targetTop = Math.max(0, container.scrollTop + (sRect.top - cRect.top) - container.clientHeight * 0.36);
          animateTeleprompterScroll(container, targetTop, 320);
        }
      }
    }
  }

  function renderAll() {
    if (typeof updateMonolithNotchStatus === 'function') updateMonolithNotchStatus();
    if (typeof updateBridgeStatusStrip === 'function') updateBridgeStatusStrip();
    if (typeof syncQuickInspectorToCurrentLine === 'function') syncQuickInspectorToCurrentLine();
    el('modeBadge').className = `mode-badge mode-${state.controlMode}`;
    el('modeBadge').textContent = `● ${state.controlMode}`;
    el('versionBadge').textContent = `v${state.stateVersion}`;

    const totalLines = Math.max(1, state.script.length);
    const curIdx = getLineIndexById(state.currentLineId);
    const pct = Math.round(((curIdx + 1) / totalLines) * 100);
    const progText = `Q${String(curIdx + 1).padStart(3, '0')} / ${totalLines} · ${pct}%`;
    el('showProgressPill').textContent = progText;
    if (el('mobileProgressPill')) el('mobileProgressPill').textContent = progText;
    updateShowEtaDisplay();

    renderLeaseBadge();
    updatePermUI();

    const modeBtn = el('modeToggleBtn');
    if (state.controlMode === 'AI_AUTO') { modeBtn.className = 'success'; modeBtn.textContent = 'Авто ИИ'; }
    else if (state.controlMode === 'MANUAL_LOCK') { modeBtn.className = 'warn'; modeBtn.textContent = 'Вручную'; }
    else { modeBtn.className = 'danger'; modeBtn.textContent = 'Пауза'; }

    renderStageRadar();
    renderStagesRail();
    renderBanners();
    renderScript();
    renderSideFeed();
    updatePocketOverlayContent();
    if (typeof updateTallyOverlay === 'function') updateTallyOverlay();
    if (typeof updateStageMonitor === 'function') updateStageMonitor();
  }

  // === v14.0 REHEARSAL TIMING, HARD-OUT, TALLY OLED & STAGE MONITOR ===
  function getRehearsalKey() { return 'stagesync_v14_rehearsal_' + (state.code || 'ROOM'); }
  function getHardOutKey() { return 'stagesync_v14_hardout_' + (state.code || 'ROOM'); }
  let rehearsalMode = false;
  let rehearsalDurations = (() => {
    try { return JSON.parse(localStorage.getItem(getRehearsalKey()) || '{}') || {}; } catch { return {}; }
  })();
  let hardOutTime = localStorage.getItem(getHardOutKey()) || '';
  let liveTempoRatio = 1.0;
  let activeStagePrompt = { text: '', ts: 0 };

  function getMedianDurationSec(lineId) {
    const arr = rehearsalDurations[String(lineId)];
    if (!Array.isArray(arr) || !arr.length) return 0;
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
  }

  function recordRehearsalLineDuration(lineObj, elapsedMs) {
    if (!rehearsalMode || !lineObj || lineObj.id == null) return;
    const sec = Math.round(Number(elapsedMs || 0) / 1000);
    if (sec < 1 || sec > 1800) return;
    const k = String(lineObj.id);
    const arr = Array.isArray(rehearsalDurations[k]) ? rehearsalDurations[k] : [];
    arr.push(sec);
    if (arr.length > 5) arr.shift();
    rehearsalDurations[k] = arr;
    safeLsSet(getRehearsalKey(), JSON.stringify(rehearsalDurations));
  }

  function updateShowEtaDisplay() {
    const curIdx = getLineIndexById(state.currentLineId);
    let remSec = 0;
    let plannedPassed = 0;
    let actualPassed = Math.floor((showElapsedCarry + (showRunning ? Date.now() - showStartedAt : 0)) / 1000);
    for (let i = 0; i < curIdx; i++) {
      const l = state.script[i];
      if (!l || state.skippedLines.includes(l.id)) continue;
      const med = getMedianDurationSec(l.id);
      plannedPassed += med || ((l.blockType === 'MUSIC' || l.blockType === 'GAME') && l.durationSec ? l.durationSec : 6);
    }
    if (showRunning && plannedPassed > 20 && actualPassed > 10) {
      liveTempoRatio = Math.max(0.65, Math.min(1.6, actualPassed / plannedPassed));
    } else {
      liveTempoRatio = 1.0;
    }
    for (let i = curIdx; i < state.script.length; i++) {
      const l = state.script[i];
      if (!l || state.skippedLines.includes(l.id)) continue;
      const med = getMedianDurationSec(l.id);
      const baseDur = med || ((l.blockType === 'MUSIC' || l.blockType === 'GAME') && l.durationSec ? l.durationSec : 6);
      if (i === curIdx) {
        const elapsed = Math.max(0, Math.floor((Date.now() - state.blockStartedAt) / 1000));
        remSec += Math.max(0, Math.round(baseDur * liveTempoRatio) - elapsed);
      } else {
        remSec += Math.round(baseDur * liveTempoRatio);
      }
    }
    const etaDate = new Date(Date.now() + remSec * 1000);
    const etaStr = `Финал ~ ${etaDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`;
    if (el('showEtaPill')) el('showEtaPill').textContent = etaStr;
    if (el('mobileEtaInline')) el('mobileEtaInline').textContent = etaStr;
    if (el('tempoDeltaPill')) {
      el('tempoDeltaPill').textContent = `Темп ${liveTempoRatio.toFixed(2)}×`;
    }
    if (el('mobileTempoInline')) {
      el('mobileTempoInline').textContent = `Темп ${liveTempoRatio.toFixed(2)}×`;
    }
    const updateHoPill = (hoPill) => {
      if (!hoPill) return;
      hoPill.classList.remove('ok', 'warn', 'late');
      if (!hardOutTime || !/^\d{2}:\d{2}$/.test(hardOutTime)) {
        hoPill.textContent = 'Hard-Out —';
      } else {
        const [hh, mm] = hardOutTime.split(':').map(Number);
        const target = new Date();
        target.setHours(hh, mm, 0, 0);
        if (target.getTime() < Date.now() - 12 * 3600000) target.setDate(target.getDate() + 1);
        const diffMin = Math.round((target.getTime() - etaDate.getTime()) / 60000);
        if (diffMin >= 5) {
          hoPill.classList.add('ok');
          hoPill.textContent = `Hard-Out ${hardOutTime} (+${diffMin}м)`;
        } else if (diffMin >= 0) {
          hoPill.classList.add('warn');
          hoPill.textContent = `Hard-Out ${hardOutTime} (${diffMin}м)`;
        } else {
          hoPill.classList.add('late');
          hoPill.textContent = `ОПЕРЕДИТЬ ${Math.abs(diffMin)}м!`;
        }
      }
    };
    updateHoPill(el('hardOutPill'));
    updateHoPill(el('mobileHardOutInline'));
  }

  function updateTallyOverlay() {
    const ov = el('tallyOverlay');
    if (!ov || !ov.classList.contains('open')) return;
    const dept = deptFilter || 'ALL';
    if (el('tallyDeptSelect')) el('tallyDeptSelect').value = dept;
    const cur = getCurrentLine();
    const matchCue = (c) => dept === 'ALL' || String(c.dept || '').toUpperCase() === String(dept).toUpperCase();
    const curCues = (cur && Array.isArray(cur.cues) ? cur.cues : []).filter((c) => !state.ackedCues.includes(c.id) && matchCue(c));
    let nextCues = [];
    const curIdx = getLineIndexById(state.currentLineId);
    for (let i = curIdx + 1; i < Math.min(state.script.length, curIdx + 5); i++) {
      const l = state.script[i];
      if (!l || state.skippedLines.includes(l.id)) continue;
      const found = (l.cues || []).filter((c) => !state.ackedCues.includes(c.id) && matchCue(c));
      if (found.length) { nextCues = found; break; }
    }
    if (el('tallyStatusSub')) {
      if (typeof showHold !== 'undefined' && showHold) el('tallyStatusSub').textContent = 'ШОУ НА ПАУЗЕ (HOLD)';
      else if (curCues.length) el('tallyStatusSub').textContent = 'ВКЛЮЧАТЬ СЕЙЧАС';
      else if (nextCues.length) el('tallyStatusSub').textContent = 'ПРИГОТОВИТЬСЯ';
      else el('tallyStatusSub').textContent = 'СПОКОЙНЫЙ РЕЖИМ';
    }
    ov.classList.remove('state-calm', 'state-standby', 'state-go');
    if (curCues.length) {
      ov.classList.add('state-go');
      if (el('tallyStatusWord')) el('tallyStatusWord').textContent = 'GO';
      if (el('tallyAckLabel')) el('tallyAckLabel').textContent = 'ПОДТВЕРДИТЬ ВЫПОЛНЕНИЕ';
      if (el('tallyCueTitle')) el('tallyCueTitle').textContent = curCues.map((c) => `[${c.dept}] ${c.text}`).join(' • ');
      if (el('tallyCueMeta')) el('tallyCueMeta').textContent = `Текущая реплика: Q${String(cur.id).padStart(3, '0')}`;
    } else if (nextCues.length) {
      ov.classList.add('state-standby');
      if (el('tallyStatusWord')) el('tallyStatusWord').textContent = 'STANDBY';
      if (el('tallyAckLabel')) el('tallyAckLabel').textContent = 'ГОТОВ К ВКЛЮЧЕНИЮ';
      if (el('tallyCueTitle')) el('tallyCueTitle').textContent = nextCues.map((c) => `[${c.dept}] ${c.text}`).join(' • ');
      if (el('tallyCueMeta')) el('tallyCueMeta').textContent = 'Следующий сигнал — держите палец на кнопке';
    } else {
      ov.classList.add('state-calm');
      if (el('tallyStatusWord')) el('tallyStatusWord').textContent = 'ОЖИДАНИЕ';
      if (el('tallyCueTitle')) el('tallyCueTitle').textContent = 'Нет ближайших меток для вашего цеха';
      if (el('tallyCueMeta')) el('tallyCueMeta').textContent = cur ? `Идёт: Q${String(cur.id).padStart(3, '0')} ${cur.speaker || ''}` : '';
    }
  }

  function updateStageMonitor() {
    const ov = el('stageMonitorOverlay');
    if (!ov || !ov.classList.contains('open')) return;
    const cur = getCurrentLine();
    const curIdx = getLineIndexById(state.currentLineId);
    const next = state.script.slice(curIdx + 1).find((l) => l && !state.skippedLines.includes(l.id));
    if (el('stageMonitorPos')) el('stageMonitorPos').textContent = cur ? `Q${String(cur.id).padStart(3, '0')} / ${state.script.length}` : '—';
    if (el('stageMonitorSpeaker')) el('stageMonitorSpeaker').textContent = cur && cur.speaker ? cur.speaker : 'РЕМАРКА / ЭТАП';
    if (el('stageMonitorCurrent')) el('stageMonitorCurrent').textContent = cur ? cur.text : 'Ожидание сценария…';
    if (el('stageMonitorNext')) el('stageMonitorNext').textContent = next ? `Далее (${next.speaker || 'Действие'}): ${next.text}` : 'Финал сценария';
    const b = el('stagePromptBanner');
    if (b) {
      if (activeStagePrompt.text && Date.now() - activeStagePrompt.ts < 45000) {
        b.textContent = ` ${activeStagePrompt.text}`;
        b.classList.add('visible');
      } else {
        b.classList.remove('visible');
      }
    }
  }

  function formatBlockTimerStr(curLine) {
    const elapsed = Math.floor((Date.now() - state.blockStartedAt) / 1000);
    const dur = curLine.durationSec || 0;
    const remain = Math.max(0, dur - elapsed);
    const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    return `${fmt(elapsed)}${dur ? ` / ${fmt(dur)} (ост. ${fmt(remain)})` : ''}`;
  }

  function updateBlockProgressDom(curLine) {
    const timerEl = el('blockTimerVal');
    const fillEl = el('blockProgressFill');
    const warnEl = el('blockWarnTag');
    const inlineTextEl = el('inlineBlockTimerText');
    const inlineFillEl = el('inlineBlockProgressFill');
    if (!curLine || (curLine.blockType !== 'MUSIC' && curLine.blockType !== 'GAME')) return;

    const timerText = formatBlockTimerStr(curLine);
    if (timerEl) timerEl.textContent = timerText;
    if (inlineTextEl) inlineTextEl.textContent = `${curLine.blockType === 'MUSIC' ? 'МУЗЫКА' : 'ИГРА'} · ${timerText}`;
    const elapsed = Math.max(0, (Date.now() - state.blockStartedAt) / 1000);
    const dur = curLine.durationSec || 0;
    const pct = dur > 0 ? Math.min(100, Math.round((elapsed / dur) * 100)) : 100;
    const remain = dur > 0 ? Math.max(0, dur - elapsed) : 0;
    const isWarn = dur > 0 && curLine.blockType === 'MUSIC' && remain < 20;

    if (fillEl) {
      fillEl.style.width = pct + '%';
      fillEl.classList.toggle('warn-exit', isWarn);
      if (warnEl) warnEl.classList.toggle('visible', isWarn);
    }
    if (inlineFillEl) {
      inlineFillEl.style.width = pct + '%';
      inlineFillEl.classList.toggle('warn-exit', isWarn);
    }
    if (dur > 0 && curLine.blockType === 'MUSIC' && remain <= 15 && remain > 0) {
      const warnKey = `${curLine.id}:${state.blockStartedAt}`;
      if (blockWarnedId !== warnKey) {
        blockWarnedId = warnKey;
        playTone('standby');
      }
    }
  }

  let liveWordsPerSec = 2.5;
  let lastWordAdvanceTs = 0;
  let lastPaceSyncEmitTs = 0;

  function updateLiveSpeakingRate(wordsAdvanced) {
    const now = Date.now();
    if (lastWordAdvanceTs && wordsAdvanced > 0) {
      const dt = (now - lastWordAdvanceTs) / 1000;
      if (dt >= 0.15 && dt <= 5.0) {
        const inst = Math.max(1.4, Math.min(4.5, wordsAdvanced / dt));
        liveWordsPerSec = Math.max(1.6, Math.min(4.2, liveWordsPerSec * 0.72 + inst * 0.28));
      }
    }
    lastWordAdvanceTs = now;
    if (cfg.appMode === 'TEAM' && canControlShow() && mqttConnected && mqttTopicBase && now - lastPaceSyncEmitTs >= 2500) {
      lastPaceSyncEmitTs = now;
      mqttPublish(`${mqttTopicBase}/evt`, { type: 'pace_sync', sender_cid: CLIENT_ID, live_wps: Number(liveWordsPerSec.toFixed(2)), active_word_ratio: Number(activeLineCompletionRatio.toFixed(2)) }, false);
    }
  }

  function estimateLeadSecondsPrecise(fromIdx, toIdx) {
    let sec = 0;
    const wps = Math.max(1.6, Math.min(4.2, liveWordsPerSec || 2.5));
    for (let i = fromIdx; i < toIdx; i++) {
      const l = state.script[i];
      if (!l || state.skippedLines.includes(l.id)) continue;
      if ((l.blockType === 'MUSIC' || l.blockType === 'GAME') && l.durationSec) {
        if (i === fromIdx) sec += Math.max(0, l.durationSec - (Date.now() - state.blockStartedAt) / 1000);
        else sec += l.durationSec;
      } else if (!isSilentMetaLine(l)) {
        const wc = Math.max(3, l._wordCount || String(l.text || '').trim().split(/\s+/).filter(Boolean).length || 8);
        const lineDur = Math.max(1.8, wc / wps);
        sec += i === fromIdx ? Math.max(0.6, lineDur * (1 - Math.min(0.92, activeLineCompletionRatio))) : lineDur;
      }
    }
    return Math.max(0.5, sec);
  }

  function estimateLeadSeconds(fromIdx, toIdx) {
    return Math.max(1, Math.round(estimateLeadSecondsPrecise(fromIdx, toIdx)));
  }

  function findSpokenTriggerForLine(lineIdx) {
    const cur = state.script[lineIdx];
    const extractTail = (txt) => {
      const clean = String(txt || '').replace(/\s+/g, ' ').trim();
      if (!clean) return '';
      if (clean.length <= 58) return clean;
      return '…' + clean.slice(-56).trim();
    };
    if (cur && cur.speaker && !cur.isHeader && !isSilentMetaLine(cur) && cur.text) {
      return { sameLine: true, speaker: cur.speaker, phrase: String(cur.text).replace(/\s+/g, ' ').trim().slice(0, 56) };
    }
    for (let j = lineIdx - 1; j >= Math.max(0, lineIdx - 6); j--) {
      const l = state.script[j];
      if (!l || state.skippedLines.includes(l.id)) continue;
      if (l.speaker && !l.isHeader && !isSilentMetaLine(l) && l.text) {
        return { sameLine: false, speaker: l.speaker, phrase: extractTail(l.text) };
      }
    }
    return null;
  }

  let hudCompactMode = 'now';
  let cueCountdownState = { cueId: null, totalSec: 0, liveSec: 0, hasUpcoming: false, showCompactNext: false };

  function tickInteractiveCountdown() {
    const curIdx = getLineIndexById(state.currentLineId);
    const nextLineEtaEl = el('nextLineEtaPill');
    if (nextLineEtaEl) {
      const nxtIdx = curIdx + 1 < state.script.length ? curIdx + 1 : -1;
      if (nxtIdx >= 0) {
        const rem = estimateLeadSecondsPrecise(curIdx, nxtIdx);
        nextLineEtaEl.textContent = rem <= 1.0 ? 'След. · СЕЙЧАС' : `След. ~${rem.toFixed(1)}с`;
      } else {
        nextLineEtaEl.textContent = 'Финал';
      }
    }

    const etaValEl = el('cueNextEtaVal');
    const fillEl = el('cueNextEtaFill');
    const cFillEl = el('cueCompactEtaFill');
    if (!cueCountdownState.hasUpcoming) {
      if (fillEl) fillEl.style.width = '0%';
      if (cFillEl) cFillEl.style.width = '0%';
      return;
    }
    cueCountdownState.liveSec = Math.max(0, cueCountdownState.liveSec - 0.25);
    const rem = cueCountdownState.liveSec;
    const total = Math.max(1, cueCountdownState.totalSec);
    const pct = Math.max(0, Math.min(100, Math.round(((total - rem) / total) * 100)));
    const urgent = rem <= 2.0;

    if (etaValEl) etaValEl.textContent = rem <= 0.3 ? 'GO!' : `~${rem.toFixed(1)}с`;
    if (fillEl) {
      fillEl.style.width = pct + '%';
      fillEl.classList.toggle('now-pulse', urgent);
    }
    if (cFillEl) {
      cFillEl.style.width = (cueCountdownState.showCompactNext ? pct : 0) + '%';
      cFillEl.classList.toggle('now-pulse', urgent);
    }
    const pillEl = el('cueModeFlipBtn');
    if (pillEl && cueCountdownState.showCompactNext) {
      pillEl.textContent = rem <= 0.3 ? 'GO!' : `~${rem.toFixed(1)}с`;
    }
  }
  setInterval(tickInteractiveCountdown, 250);

  function renderCueHud() {
    const nowCard = el('cueHudNow');
    const nowKicker = el('cueHudNowKicker');
    const nowList = el('cueHudNowList');
    const nextCard = el('cueHudNext');
    const nextKicker = el('cueHudNextKicker');
    const nextList = el('cueHudNextList');
    if (!nowCard || !nextCard || !nowList || !nextList) return;

    const curIdx = getLineIndexById(state.currentLineId);
    const curLine = state.script[curIdx];
    const matchDept = (c) => deptFilter === 'ALL' || c.dept === deptFilter;

    // 1. ВКЛЮЧИТЬ СЕЙЧАС (макс. 2 строки + бейдж +N при большем числе)
    const nowCues = [];
    surfacedMissedCues.filter((c) => matchDept(c) && !state.ackedCues.includes(c.id)).forEach((c) => {
      nowCues.push({ ...c, missed: true });
    });
    if (curLine && Array.isArray(curLine.cues)) {
      curLine.cues.filter((c) => matchDept(c) && !state.ackedCues.includes(c.id)).forEach((c) => {
        if (!nowCues.some((x) => x.id === c.id)) nowCues.push({ ...c, fromLineId: curLine.id, missed: false });
      });
    }

    nowList.innerHTML = '';
    if (nowCues.length) {
      nowCard.className = 'cue-card now';
      const extraNow = nowCues.length > 2 ? ` (+${nowCues.length - 2})` : '';
      nowKicker.textContent = `● ВКЛЮЧИТЬ СЕЙЧАС · Q${String(state.currentLineId).padStart(3, '0')}${extraNow}`;
      nowCues.slice(0, 2).forEach((c) => {
        if (!cueGoTimestamps.has(c.id)) cueGoTimestamps.set(c.id, Date.now());
        const dKey = safeDept(c.dept);
        const row = document.createElement('div');
        row.className = 'cue-card-item';
        const prefix = c.missed ? `[Q${String(c.fromLineId).padStart(3, '0')}] ` : '';
        row.innerHTML = `<span class="cue-item-txt"><span class="cue-chip cue-${dKey}" style="margin-right:6px;padding:1px 6px;">${escapeHtml(DEPT_LABELS[dKey] || dKey)}</span>${escapeHtml(prefix + c.text)}</span><button type="button" class="success">OK</button>`;
        row.querySelector('button').onclick = () => toggleCueFlag('ACK', c.id);
        nowList.appendChild(row);
      });
    } else {
      nowCard.className = 'cue-card empty';
      nowKicker.textContent = `● СЕЙЧАС · Q${String(state.currentLineId).padStart(3, '0')}`;
      const idle = document.createElement('div');
      idle.className = 'cue-card-item';
      idle.style.cssText = 'color:var(--text-dim);font-weight:500;font-size:13px;';
      idle.textContent = deptFilter === 'ALL' ? 'Нет активных команд оборудования' : `Для цеха «${DEPT_LABELS[deptFilter] || deptFilter}» команд нет`;
      nowList.appendChild(idle);
    }

    // 2. ЗАБЛАГОВРЕМЕННОЕ ПРЕДУПРЕЖДЕНИЕ (макс. 2 строки + единая фраза-триггер снизу)
    const upcomingItems = [];
    const seenDepts = new Set();
    let totalUpcoming = 0;
    let firstSteps = 0;
    let firstLineIdx = -1;
    for (let k = curIdx + 1, steps = 0; k < state.script.length && steps < 15; k++) {
      const cand = state.script[k];
      if (!cand || state.skippedLines.includes(cand.id)) continue;
      steps++;
      const matched = (cand.cues || []).filter(matchDept);
      totalUpcoming += matched.length;
      for (const cue of matched) {
        if (deptFilter === 'ALL' && seenDepts.has(cue.dept)) continue;
        seenDepts.add(cue.dept);
        if (!upcomingItems.length) {
          firstSteps = steps;
          firstLineIdx = k;
        }
        if (upcomingItems.length < 2) {
          upcomingItems.push({ cue, line: cand, lineIdx: k, steps });
        }
      }
    }

    nextList.innerHTML = '';
    const etaTrackEl = el('cueNextEtaTrack');
    if (upcomingItems.length) {
      const etaPrecise = estimateLeadSecondsPrecise(curIdx, firstLineIdx);
      const etaSec = Math.max(1, Math.round(etaPrecise));
      const firstCueId = upcomingItems[0].cue.id;
      if (cueCountdownState.cueId !== firstCueId || Math.abs(cueCountdownState.liveSec - etaPrecise) > 2.2) {
        cueCountdownState = {
          cueId: firstCueId,
          totalSec: Math.max(etaPrecise, cueCountdownState.cueId === firstCueId ? cueCountdownState.totalSec : etaPrecise),
          liveSec: etaPrecise,
          hasUpcoming: true,
          showCompactNext: hudCompactMode === 'next' || !nowCues.length
        };
      } else {
        cueCountdownState.hasUpcoming = true;
        cueCountdownState.showCompactNext = hudCompactMode === 'next' || !nowCues.length;
      }
      if (etaTrackEl) etaTrackEl.style.display = 'block';
      const stInfo = getStageForIndex(firstLineIdx);
      const stageShort = stInfo.headerLine ? String(stInfo.headerLine.text || '').split('\n')[0].slice(0, 24) : '';
      const leadWarnLimit = (upcomingItems[0].line && Number(upcomingItems[0].line.preWarnSec) > 0) ? Number(upcomingItems[0].line.preWarnSec) : 18;
      const isImminent = firstSteps <= 3 || etaSec <= leadWarnLimit;
      const extraNext = totalUpcoming > upcomingItems.length ? ` (+${totalUpcoming - upcomingItems.length})` : '';
      nextCard.className = isImminent ? 'cue-card next' : 'cue-card empty';
      nextKicker.innerHTML = isImminent
        ? `<span class="cue-dot-amber"></span>ПРИГОТОВИТЬСЯ · <span id="cueNextEtaVal">~${etaPrecise.toFixed(1)}с</span>${stageShort ? ' · ' + escapeHtml(stageShort) : ''}${extraNext}`
        : `СКОРО · <span id="cueNextEtaVal">~${etaPrecise.toFixed(1)}с</span> (${firstSteps} стр.)${stageShort ? ' · ' + escapeHtml(stageShort) : ''}${extraNext}`;
      nextKicker.style.color = isImminent ? '' : 'var(--text-dim)';

      upcomingItems.forEach(({ cue, line, steps }) => {
        if (!cueGoTimestamps.has(`SB:${cue.id}`)) cueGoTimestamps.set(`SB:${cue.id}`, Date.now());
        const dKey = safeDept(cue.dept);
        const ready = state.standbyReady.includes(cue.id);
        const row = document.createElement('div');
        row.className = 'cue-card-item';
        row.innerHTML = `
          <span class="cue-item-txt"><span class="cue-chip cue-${dKey}" style="margin-right:6px;padding:1px 6px;">${escapeHtml(DEPT_LABELS[dKey] || dKey)}</span>${escapeHtml(cue.text)}${steps > firstSteps ? ` <span style="color:var(--text-muted);font-size:11px;">(Q${String(line.id).padStart(3, '0')})</span>` : ''}</span>
          <button type="button" class="${ready ? 'success' : ''}">${ready ? 'OK Готов' : 'Готов'}</button>
        `;
        row.querySelector('button').onclick = () => toggleCueFlag('STANDBY', cue.id);
        nextList.appendChild(row);
      });

      const trig = findSpokenTriggerForLine(firstLineIdx);
      if (trig && trig.phrase) {
        const hintDiv = document.createElement('div');
        hintDiv.className = 'cue-trigger-hint';
        hintDiv.textContent = `${trig.sameLine ? 'На словах' : 'После слов'} ${trig.speaker}: «${trig.phrase}»`;
        nextList.appendChild(hintDiv);
      }
    } else {
      cueCountdownState.hasUpcoming = false;
      if (etaTrackEl) etaTrackEl.style.display = 'none';
      nextCard.className = 'cue-card empty';
      nextKicker.style.color = '';
      nextKicker.textContent = 'ПРИГОТОВИТЬСЯ';
      const idle = document.createElement('div');
      idle.className = 'cue-card-item';
      idle.style.cssText = 'color:var(--text-muted);font-weight:500;font-size:13px;';
      idle.textContent = 'В ближайших 15 строках меток нет';
      nextList.appendChild(idle);
    }

    // 3. Компактный 54px бар для мобильных (< 980px)
    const pillEl = el('cueModeFlipBtn');
    const cTextEl = el('cueCompactText');
    const cAckEl = el('cueCompactAckBtn');
    if (pillEl && cTextEl && cAckEl) {
      const showNext = hudCompactMode === 'next' || (!nowCues.length && upcomingItems.length);
      if (!showNext && nowCues.length) {
        const firstNow = nowCues[0];
        const dKey = safeDept(firstNow.dept);
        pillEl.className = 'cue-compact-pill mode-now';
        pillEl.textContent = `● СЕЙЧАС${nowCues.length > 1 ? ' +' + (nowCues.length - 1) : ''}`;
        cTextEl.textContent = `${DEPT_LABELS[dKey] || dKey}: ${firstNow.text}`;
        cAckEl.style.display = 'inline-flex';
        cAckEl.textContent = 'OK';
        cAckEl.className = 'cue-compact-btn success';
        cAckEl.onclick = () => toggleCueFlag('ACK', firstNow.id);
      } else if (upcomingItems.length) {
        const firstUp = upcomingItems[0];
        const dKey = safeDept(firstUp.cue.dept);
        const etaSec = estimateLeadSeconds(curIdx, firstLineIdx);
        const ready = state.standbyReady.includes(firstUp.cue.id);
        pillEl.className = 'cue-compact-pill mode-next';
        pillEl.textContent = `~${etaSec}с`;
        cTextEl.textContent = `${DEPT_LABELS[dKey] || dKey}: ${firstUp.cue.text}`;
        cAckEl.style.display = 'inline-flex';
        cAckEl.textContent = ready ? 'OK' : 'Готов';
        cAckEl.className = ready ? 'cue-compact-btn success' : 'cue-compact-btn';
        cAckEl.onclick = () => toggleCueFlag('STANDBY', firstUp.cue.id);
      } else {
        pillEl.className = 'cue-compact-pill mode-idle';
        pillEl.textContent = `Q${String(state.currentLineId).padStart(3, '0')}`;
        cTextEl.textContent = deptFilter === 'ALL' ? 'Нет активных команд' : `Нет команд (${DEPT_LABELS[deptFilter] || deptFilter})`;
        cAckEl.style.display = 'none';
      }
    }
  }

  function renderBanners() {
    renderCueHud();
    const area = el('bannersArea');
    area.innerHTML = '';
    const curIdx = getLineIndexById(state.currentLineId);
    const curLine = state.script[curIdx];

    if (state.activeSuggestion && state.controlMode !== 'AI_AUTO' && state.activeSuggestion.lineId !== state.currentLineId) {
      const sLine = state.script.find((l) => l.id === state.activeSuggestion.lineId);
      if (sLine) {
        const div = document.createElement('div');
        div.className = 'banner suggest';
        div.innerHTML = `
          <span>Подсказка <b>Q${String(sLine.id).padStart(3, '0')}</b>: «${escapeHtml(sLine.text.slice(0, 62))}…»</span>
          <span style="display:flex;gap:6px;"><button class="warn" id="acceptSugBtn">Перейти</button><button id="dismissSugBtn">x</button></span>
        `;
        area.appendChild(div);
        div.querySelector('#acceptSugBtn').onclick = () => jumpToLine(sLine.id, true);
        div.querySelector('#dismissSugBtn').onclick = () => { state.activeSuggestion = null; renderBanners(); };
      }
    }

    const inlineTimerEl = el('inlineBlockTimer');
    const isBlockTimer = Boolean(curLine && (curLine.blockType === 'MUSIC' || curLine.blockType === 'GAME'));
    if (inlineTimerEl) inlineTimerEl.classList.toggle('visible', isBlockTimer);

    if (isBlockTimer) {
      const div = document.createElement('div');
      div.className = 'banner block-timer';
      div.innerHTML = `
        <span>${curLine.blockType === 'MUSIC' ? 'MUSIC' : 'GAME'} <b id="blockTimerVal">${formatBlockTimerStr(curLine)}</b> <span class="block-warn-tag" id="blockWarnTag">Скоро выход!</span></span>
        <div class="block-progress-track"><div class="block-progress-fill" id="blockProgressFill"></div></div>
        <button class="primary" id="nextBlockQuickBtn">След. →</button>
      `;
      area.appendChild(div);
      div.querySelector('#nextBlockQuickBtn').onclick = () => stepLine(1);
      updateBlockProgressDom(curLine);
    }
  }

  function updateActiveScriptCardsInPlace(curIdx, curLineId) {
    const container = el('scriptContainer');
    if (!container) return false;
    const cards = container.querySelectorAll('.line-card[data-line-idx]');
    if (!cards.length) return false;
    const isLock = state.controlMode !== 'AI_AUTO';
    cards.forEach((card) => {
      const idx = Number(card.dataset.lineIdx);
      const id = Number(card.dataset.lineId);
      const skipped = state.skippedLines.includes(id);
      const wasActive = card.classList.contains('active');
      const isNowActive = idx === curIdx;
      card.classList.toggle('past', idx < curIdx);
      card.classList.toggle('active', isNowActive);
      card.classList.toggle('mode-lock', isNowActive && isLock);
      card.classList.toggle('next-preview', idx === curIdx + 1 && !skipped);
      if (wasActive && !isNowActive) {
        const line = state.script[idx];
        const textEl = card.querySelector('.line-text');
        if (line && textEl) textEl.textContent = line.text || '';
        const fill = card.querySelector('.line-read-fill');
        if (fill) fill.style.width = '0%';
      } else if (!wasActive && isNowActive) {
        const line = state.script[idx];
        const textEl = card.querySelector('.line-text');
        if (line && textEl) textEl.innerHTML = wrapLineWordsHtml(line.text);
      } else if (isNowActive) {
        highlightActiveLineWords();
      }
    });
    return true;
  }

  function renderScript() {
    const container = el('scriptContainer');
    const curIdx = getLineIndexById(state.currentLineId);
    const q = scriptSearchQuery.trim().toLowerCase();
    const sig = `${state.script.length}|${state.script.map((l) => l.id + ':' + (l.cues ? l.cues.length : 0)).join(',')}|${deptFilter}|${q}|${state.skippedLines.join(',')}|${state.ackedCues.join(',')}`;

    if (sig === renderedScriptSig && updateActiveScriptCardsInPlace(curIdx, state.currentLineId)) {
      if (autoScroll && !q && Date.now() >= userBrowseUntil) scrollToActiveCue(true);
      return;
    }
    renderedScriptSig = sig;
    container.innerHTML = '';
    const frag = document.createDocumentFragment();

    let renderedCount = 0;
    state.script.forEach((line, idx) => {
      if (q) {
        const inText = (line.text || '').toLowerCase().includes(q);
        const inSpeaker = (line.speaker || '').toLowerCase().includes(q);
        const inCues = (line.cues || []).some((c) => (c.text || '').toLowerCase().includes(q) || (DEPT_LABELS[c.dept] || '').toLowerCase().includes(q));
        if (!inText && !inSpeaker && !inCues) return;
      }
      renderedCount++;

      const skipped = state.skippedLines.includes(line.id);
      const card = document.createElement('div');
      card.tabIndex = 0;
      card.dataset.lineIdx = String(idx);
      card.dataset.lineId = String(line.id);
      const classes = ['line-card'];
      if (line.isHeader) classes.push('section-header');
      if (line.isAction) classes.push('action-only');
      if (line.blockType === 'MUSIC') classes.push('section-MUSIC');
      if (line.blockType === 'GAME') classes.push('section-GAME');
      if (skipped) classes.push('skipped');
      if (idx < curIdx) classes.push('past');
      if (idx === curIdx) {
        classes.push('active');
        if (state.controlMode !== 'AI_AUTO') classes.push('mode-lock');
      }
      if (idx === curIdx + 1 && !skipped) classes.push('next-preview');
      card.className = classes.join(' ');

      const filteredCues = (line.cues || []).filter((c) => deptFilter === 'ALL' || c.dept === deptFilter);
      const cuesHtml = filteredCues.map((c) => {
        const acked = state.ackedCues.includes(c.id);
        const dKey = safeDept(c.dept);
        const own = canEditDeptCue(dKey);
        const techHtml = c.techNote ? `<span class="cue-tech-note">${escapeHtml(c.techNote)}</span>` : '';
        const editBtnHtml = own ? `<button type="button" class="cue-edit-inline" data-edit-cue-id="${escapeHtml(c.id)}" title="Изменить метку цеха">Изм.</button>` : '';
        return `<span class="cue-chip cue-${dKey} ${acked ? 'acked' : ''} ${own ? 'cue-own' : ''}" data-ack-id="${escapeHtml(c.id)}">${escapeHtml(DEPT_LABELS[dKey] || dKey)}: ${escapeHtml(c.text)}${techHtml}${editBtnHtml}</span>`;
      }).join('');
      const myEditDept = canControlShow() ? (deptFilter !== 'ALL' ? deptFilter : 'SOUND') : (cfg.role !== 'ALL' ? cfg.role : '');
      const addDeptBtnHtml = myEditDept && canEditDeptCue(myEditDept)
        ? `<button type="button" class="dept-add-cue-btn" data-add-cue-dept="${escapeHtml(myEditDept)}">+ ${escapeHtml(DEPT_LABELS[myEditDept] || myEditDept)}</button>`
        : '';
      const bt = escapeHtml(line.blockType || '');

      card.innerHTML = `
        <div class="line-meta">
          <div class="line-left-meta">
            <span class="line-num">Q${String(line.id).padStart(3, '0')}</span>
            <span class="now-live-pill">СЕЙЧАС</span>
            ${line.speaker ? `<span class="speaker-tag">${escapeHtml(line.speaker)}</span>` : ''}
            ${line.blockType && line.blockType !== 'DIALOGUE' ? `<span class="type-badge type-${bt}">${bt}${line.durationSec ? ' · ' + Number(line.durationSec) + 'с' : ''}</span>` : ''}
            ${line.followMode === 'VAMP' ? `<span class="type-badge type-GAME">VAMP LOOP</span>` : ''}
            ${line.followMode === 'AUTO_FOLLOW' ? `<span class="type-badge type-ACT">AUTO-FOLLOW</span>` : ''}
            ${line.followMode === 'AUTO_CONTINUE' ? `<span class="type-badge type-ACT">AUTO-CONT</span>` : ''}
            ${line.isAction ? `<span class="type-badge type-ACT">ДЕЙСТВИЕ</span>` : ''}
            ${skipped ? `<span class="type-badge type-SKIP">СНЯТО</span>` : ''}
          </div>
          <div class="line-actions">
            <button class="mini-btn" data-hotedit-id="${escapeHtml(line.id)}" title="Live Hot-Edit (правка текста в эфире без сброса таймера)">Hot</button>
            <button class="mini-btn" data-skip-id="${escapeHtml(line.id)}" title="${skipped ? 'Вернуть в программу' : 'Пропустить / снять блок'}">${skipped ? '↺' : '⊘'}</button>
            <button class="mini-btn" data-edit-id="${escapeHtml(line.id)}" title="Редактировать строку и метки">Изм.</button>
          </div>
        </div>
        <div class="line-text">${idx === curIdx ? wrapLineWordsHtml(line.text) : escapeHtml(line.text).replace(/(\([^)]+\))/g, '<span class="stage-dir">$1</span>')}</div>
        ${line.exitPhrase ? `<div class="exit-hint">Якорь выхода: «${escapeHtml(line.exitPhrase)}»</div>` : ''}
        ${line.sceneNote ? `<div class="scene-note-badge">Изм. ${escapeHtml(line.sceneNote)}</div>` : ''}
        ${(cuesHtml || addDeptBtnHtml) ? `<div class="cues-row">${cuesHtml}${addDeptBtnHtml}</div>` : ''}
        <div class="line-read-bar"><div class="line-read-fill"></div></div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-edit-cue-id]')) { e.stopPropagation(); openDeptCueModal(line.id, e.target.closest('[data-edit-cue-id]').dataset.editCueId); return; }
        if (e.target.closest('[data-add-cue-dept]')) { e.stopPropagation(); openDeptCueModal(line.id, null, e.target.closest('[data-add-cue-dept]').dataset.addCueDept); return; }
        if (e.target.closest('[data-hotedit-id]')) { e.stopPropagation(); openLiveHotEditById(line.id); return; }
        if (e.target.closest('[data-edit-id]')) { e.stopPropagation(); openLineEditor(line.id); return; }
        if (e.target.closest('[data-skip-id]')) { e.stopPropagation(); toggleSkipLine(line.id); return; }
        if (e.target.closest('[data-ack-id]')) { e.stopPropagation(); toggleCueFlag('ACK', e.target.closest('[data-ack-id]').dataset.ackId); return; }
        jumpToLine(line.id, true);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target === card) { e.preventDefault(); jumpToLine(line.id, true); }
      });

      frag.appendChild(card);
    });

    if (!renderedCount) {
      container.innerHTML = `<div class="hint" style="text-align:center;padding:32px 12px;">По запросу «${escapeHtml(scriptSearchQuery)}» ничего не найдено.</div>`;
    } else {
      container.appendChild(frag);
    }

    if (autoScroll && !q && Date.now() >= userBrowseUntil) {
      scrollToActiveCue(true);
    }
  }

  function formatDurationBadge(ms) {
    const sec = Math.max(0, Math.round((Number(ms) || 0) / 1000));
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
  }

  function renderSideFeed() {
    const feed = el('sideFeed');
    const composer = el('intercomComposer');
    if (composer) composer.classList.toggle('hidden', sideTab !== 'WALKIE');
    feed.innerHTML = '';

    if (sideTab === 'WALKIE') {
      if (!state.messages.length) {
        feed.innerHTML = `<div class="hint" style="text-align:center;padding:24px 10px;">Канал рации пуст. <b>«Удерживайте, чтобы продиктовать»</b> или выберите быструю команду ниже — сообщение придёт цеху <b>текстом и без звука</b>.</div>`;
        return;
      }
      state.messages.slice(-50).reverse().forEach((m) => {
        const div = document.createElement('div');
        div.className = 'msg-card' + (m.priority === 'URGENT' ? ' urgent' : '') + (m.kind === 'SYSTEM' ? ' system' : '');
        const t = new Date(m.created_at).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const durBadge = m.kind === 'VOICE' ? `<span class="voice-dur-badge"> ${formatDurationBadge(m.duration_ms)}</span>` : '';
        const acks = Array.isArray(m.acked_by) ? m.acked_by : [];
        const ackChipsHtml = acks.length
          ? `<div class="ack-chips-row">${acks.map((a) => `<span class="ack-chip">OK ${escapeHtml(DEPT_LABELS[safeDept(a.role)] || a.role)} (${escapeHtml(a.name)})</span>`).join('')}</div>`
          : '';
        const iAcked = acks.some((a) => a.cid === CLIENT_ID);
        const canAckBtn = m.kind !== 'SYSTEM' && !iAcked;
        const targetText = escapeHtml(DEPT_LABELS[safeDept(m.target_role)] || m.target_role);
        div.innerHTML = `
          <div class="msg-head">
            <span><b>${escapeHtml(m.sender_name)}</b> → ${targetText}${durBadge}</span>
            <span>${t}</span>
          </div>
          <div>${m.priority === 'URGENT' ? '[СРОЧНО] ' : ''}${escapeHtml(m.text_content)}</div>
          ${sanitizeAudioUrl(m.audio_url) ? `<audio controls preload="none" src="${escapeHtml(sanitizeAudioUrl(m.audio_url))}" data-audio-path="${escapeHtml(m.audio_path || '')}"></audio>` : ''}
          ${ackChipsHtml}
          ${canAckBtn ? `<div class="msg-actions-row"><span></span><button type="button" class="mini-btn" data-msg-ack="${escapeHtml(m.id)}">OK Принял</button></div>` : ''}
        `;
        const audioEl = div.querySelector('audio');
        if (audioEl && m.audio_path && supabaseClient) {
          audioEl.onerror = async () => {
            if (audioEl.dataset.refreshed) return;
            audioEl.dataset.refreshed = '1';
            try {
              const { data } = await supabaseClient.storage.from('walkie-audio').createSignedUrl(m.audio_path, 3600);
              if (data && data.signedUrl) { m.audio_url = data.signedUrl; audioEl.src = data.signedUrl; }
            } catch {}
          };
        }
        const ackBtn = div.querySelector('[data-msg-ack]');
        if (ackBtn) ackBtn.onclick = () => acknowledgeMessage(m.id);
        feed.appendChild(div);
      });
    } else {
      const curIdx = getLineIndexById(state.currentLineId);
      const list = [];
      state.script.forEach((l, idx) => {
        if (state.skippedLines.includes(l.id)) return;
        (l.cues || []).forEach((c) => {
          if (deptFilter === 'ALL' || c.dept === deptFilter) list.push({ line: l, cue: c, idx });
        });
      });
      if (!list.length) {
        feed.innerHTML = `<div class="hint" style="text-align:center;padding:24px 10px;">Для выбранного цеха меток нет.</div>`;
        return;
      }
      list.forEach(({ line, cue, idx }) => {
        const acked = state.ackedCues.includes(cue.id);
        const div = document.createElement('div');
        div.className = 'msg-card';
        div.style.opacity = idx < curIdx ? '0.62' : '1';
        div.style.cursor = 'pointer';
        const dKey = safeDept(cue.dept);
        const cid = escapeHtml(cue.id);
        div.innerHTML = `
          <div class="msg-head"><span class="cue-chip cue-${dKey}">${escapeHtml(DEPT_LABELS[dKey] || dKey)}</span><span>#${escapeHtml(line.id)} ${idx === curIdx ? '· СЕЙЧАС' : ''}</span></div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span style="${acked ? 'text-decoration:line-through;opacity:0.7;' : ''}">${escapeHtml(cue.text)}</span>
            <button style="padding:4px 9px;font-size:11.5px;" data-a="${cid}">${acked ? 'Снять' : 'OK'}</button>
          </div>
        `;
        div.onclick = (e) => {
          if (e.target.closest('[data-a]')) { e.stopPropagation(); toggleCueFlag('ACK', cue.id); }
          else jumpToLine(line.id, true);
        };
        feed.appendChild(div);
      });
    }
  }

  let chAnalysers = [];
  let mixerMeterTimer = null;

  function updateMicSourceChip() {
    const chip = el('micSourceChip');
    if (!chip) return;
    const pName = cfg.audioProfile === 'MIXER_LINE' ? 'Пульт' : (cfg.audioProfile === 'HEADSET' ? 'Гарнитура' : 'Зал');
    const ch = cfg.audioChannel && cfg.audioChannel !== 'SUM' ? ` · ${cfg.audioChannel.replace('CH:', 'CH')}` : '';
    chip.textContent = `${isListening ? '● ' : ''}${pName}${ch}`;
  }

  function updateMixerSpeechHint() {
    const hint = el('mixerSpeechHint');
    if (!hint) return;
    const prof = el('rackProfile') ? el('rackProfile').value : cfg.audioProfile;
    const eng = el('rackEngine') ? el('rackEngine').value : cfg.recognitionEngine;
    const ch = el('rackChannel') ? el('rackChannel').value : cfg.audioChannel;
    if (prof === 'MIXER_LINE' && ch && ch !== 'SUM' && eng === 'HYBRID') {
      hint.style.display = 'block';
      hint.textContent = 'Совет: в браузерном Web Speech (HYBRID) ОС слушает вход по умолчанию целиком. Чтобы распознавать строго выбранный канал пульта (' + ch + '), выберите движок Direct Whisper или подайте на пульт только голос ведущих (Aux Pre-Fader).';
    } else {
      hint.style.display = 'none';
    }
  }

  function renderMixerChMeters() {
    const wrap = el('mixerChMetersWrap');
    const grid = el('mixerChMeters');
    if (!wrap || !grid) return;
    if (!isListening || !chAnalysers.length) {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'block';
    if (grid.children.length !== chAnalysers.length) {
      grid.innerHTML = '';
      chAnalysers.forEach(({ idx }) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ch-meter-btn' + (cfg.audioChannel === `CH:${idx}` ? ' active' : '');
        btn.innerHTML = `<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;"><span>CH ${idx + 1}</span><span id="chMeterDb${idx}" style="font-family:var(--mono);color:var(--text-dim);">-60</span></div><div class="ch-meter-bar"><div class="ch-meter-fill" id="chMeterFill${idx}"></div></div>`;
        btn.onclick = async () => {
          cfg.audioChannel = `CH:${idx}`;
          if (el('rackChannel')) el('rackChannel').value = cfg.audioChannel;
          saveCfg();
          updateMicSourceChip();
          updateMixerSpeechHint();
          grid.querySelectorAll('.ch-meter-btn').forEach((b, bi) => b.classList.toggle('active', bi === idx));
          if (isListening) { stopListening(false); await toggleListening(true); }
        };
        grid.appendChild(btn);
      });
    }
    chAnalysers.forEach(({ idx, analyser, buf }) => {
      analyser.getFloatTimeDomainData(buf);
      let s = 0;
      for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
      const rms = Math.sqrt(s / buf.length);
      const db = Math.max(-60, Math.min(0, Math.round(20 * Math.log10(rms + 1e-6))));
      const pct = Math.max(0, Math.min(100, Math.round(((db + 60) / 60) * 100)));
      const fill = el(`chMeterFill${idx}`);
      const dbEl = el(`chMeterDb${idx}`);
      if (fill) fill.style.width = pct + '%';
      if (dbEl) dbEl.textContent = `${db}dB`;
    });
  }

  async function populateAudioDevices(requestPermission = false) {
    try {
      let devices = await navigator.mediaDevices.enumerateDevices();
      const hasLabels = devices.some((d) => d.kind === 'audioinput' && d.label);
      if (requestPermission && !hasLabels && navigator.mediaDevices.getUserMedia) {
        try {
          const tmp = await navigator.mediaDevices.getUserMedia({ audio: true });
          tmp.getTracks().forEach((t) => t.stop());
          devices = await navigator.mediaDevices.enumerateDevices();
        } catch {}
      }
      const sel = el('rackDevice');
      sel.innerHTML = '<option value="">Системное по умолчанию</option>';
      devices.filter((d) => d.kind === 'audioinput').forEach((d) => {
        const opt = document.createElement('option');
        opt.value = d.deviceId;
        opt.textContent = d.label || `Вход #${sel.options.length}`;
        if (d.deviceId === cfg.micDeviceId) opt.selected = true;
        sel.appendChild(opt);
      });
    } catch {}
  }

  function openAudioRackModal() {
    el('rackProfile').value = cfg.audioProfile || 'HALL_MIC';
    updateChannelSelectOptions(lastKnownChannelCount);
    el('rackGain').value = cfg.inputGainDb || 0;
    el('rackGainVal').textContent = `${cfg.inputGainDb > 0 ? '+' : ''}${cfg.inputGainDb} дБ`;
    el('rackVad').value = cfg.vadThreshold || 45;
    el('rackVadVal').textContent = `${cfg.vadThreshold}%`;
    if (el('rackHpfHz')) {
      el('rackHpfHz').value = cfg.hpfHz || 220;
      el('rackHpfVal').textContent = `${cfg.hpfHz || 220} Гц`;
    }
    if (el('rackPresenceDb')) {
      const pdb = cfg.presenceDb != null ? cfg.presenceDb : 5;
      el('rackPresenceDb').value = pdb;
      el('rackPresenceVal').textContent = `+${pdb} дБ`;
    }
    if (el('rackAutoAdaptHall')) el('rackAutoAdaptHall').checked = cfg.autoAdaptHall !== false;
    el('rackEngine').value = cfg.recognitionEngine || 'HYBRID';
    el('rackStrictMode').checked = Boolean(cfg.strictHallMode);
    el('rackCompressor').checked = cfg.compressorEnabled !== false;
    if (el('rackAutoThreshold')) {
      el('rackAutoThreshold').value = cfg.autoThreshold || 0.72;
      el('rackThreshVal').textContent = Number(cfg.autoThreshold || 0.72).toFixed(2);
    }
    if (el('rackCooldownSec')) el('rackCooldownSec').value = cfg.cooldownSec != null ? cfg.cooldownSec : 2;
    if (el('rackHandoffPct')) {
      el('rackHandoffPct').value = cfg.handoffPct || 65;
      el('rackHandoffVal').textContent = `${cfg.handoffPct || 65}%`;
    }
    if (el('rackImprovMode')) el('rackImprovMode').checked = cfg.improvMode !== false;
    if (el('rackWatchdog')) el('rackWatchdog').checked = cfg.watchdogEnabled !== false;
    if (el('syncBrokerSelect')) el('syncBrokerSelect').value = String(cfg.preferredBrokerIdx || 0);
    if (el('syncOutboxBadge')) el('syncOutboxBadge').textContent = `В очереди: ${mqttOutbox.length}`;
    if (el('rackBridgeUrl')) el('rackBridgeUrl').value = cfg.bridgeUrl || 'ws://127.0.0.1:8765/bridge';
    if (el('rackBridgeToken')) el('rackBridgeToken').value = cfg.bridgeToken || '';
    if (el('activeListenerDeviceText')) {
      el('activeListenerDeviceText').textContent = isListening
        ? 'Слушатель: ЭТО устройство (активно)'
        : (state.listenerName ? `Сейчас слушает: ${state.listenerName}` : 'Слушатель: не запущен');
    }
    if (el('devicePlatformHint')) {
      const isMob = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
      el('devicePlatformHint').textContent = `Текущее устройство: ${isMob ? 'Телефон / Планшет' : 'ПК / Ноутбук'} (${cfg.userName || 'Оператор'})`;
    }
    updateMixerSpeechHint();
    populateAudioDevices(false);
    openModal('audioRackModal');
    if (mixerMeterTimer) clearInterval(mixerMeterTimer);
    mixerMeterTimer = setInterval(() => {
      if (!el('audioRackModal').classList.contains('open')) {
        clearInterval(mixerMeterTimer); mixerMeterTimer = null; stopLiveMonitor(); return;
      }
      renderMixerChMeters();
    }, 85);
    populateOutputDevices();
  }

  const DEPT_CUE_PRESETS = {
    SOUND: ['Трек / Подложка', 'Микрофон ON', 'Mute / Заглушить', 'Стоп звук'],
    LIGHT: ['Blackout (Затемнение)', 'Спот на ведущего', 'Строб / Эффект', 'Выход в зал'],
    VIDEO: ['Запуск ролика', 'Заставка / Фон', 'Камера LIVE', 'Blackout LED'],
    BACKSTAGE: ['Выход на точку', 'Реквизит готов', 'Смена декораций', 'Занавес'],
    DIRECTOR: ['Внимание всех цехов', 'Пауза 10 сек', 'Финал блока']
  };
  let editingDeptCue = { lineId: null, cueId: null };

  function renderDeptCuePresets(dept) {
    const row = el('deptCuePresetsRow');
    if (!row) return;
    row.innerHTML = '';
    const list = DEPT_CUE_PRESETS[safeDept(dept)] || DEPT_CUE_PRESETS.SOUND;
    list.forEach((label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-chip-btn';
      btn.textContent = label;
      btn.onclick = () => { el('deptCueActionInput').value = label; el('deptCueActionInput').focus(); };
      row.appendChild(btn);
    });
  }

  function openDeptCueModal(lineId, cueId = null, defaultDept = '') {
    const line = state.script.find((l) => l.id === lineId);
    if (!line) return;
    const existing = cueId ? (line.cues || []).find((c) => c.id === cueId) : null;
    const dept = existing ? safeDept(existing.dept) : safeDept(defaultDept || (cfg.role !== 'ALL' ? cfg.role : 'SOUND'));
    if (!canEditDeptCue(dept)) {
      toast('Можно редактировать только метки своего цеха.', 2600);
      return;
    }
    editingDeptCue = { lineId, cueId: existing ? existing.id : null };
    el('deptCueModalTitle').textContent = `${existing ? 'Правка метки' : 'Новая метка'} · Q${String(line.id).padStart(3, '0')}`;
    const deptSel = el('deptCueDeptSelect');
    deptSel.value = dept;
    deptSel.disabled = !canControlShow() && cfg.appMode === 'TEAM';
    el('deptCueActionInput').value = existing ? existing.text : '';
    el('deptCueTechNoteInput').value = existing ? (existing.techNote || '') : '';
    if (el('deptCueHwTarget')) {
      const hw = existing && existing.hwAction ? existing.hwAction : { target: 'NONE', cmd: '', mode: 'confirm' };
      el('deptCueHwTarget').value = hw.target || 'NONE';
      if (el('deptCueHwCmd')) el('deptCueHwCmd').value = hw.cmd || '';
      if (el('deptCueHwModeSelect')) el('deptCueHwModeSelect').value = hw.mode || 'confirm';
      if (el('deptCueHwDetails')) el('deptCueHwDetails').open = Boolean(hw.target && hw.target !== 'NONE');
      if (el('deptCueHwTestStatus')) el('deptCueHwTestStatus').textContent = '';
    }
    el('deptCueDeleteBtn').style.display = existing ? 'inline-flex' : 'none';
    renderDeptCuePresets(dept);
    openModal('deptCueModal');
  }

  if (el('deptCueDeptSelect')) {
    el('deptCueDeptSelect').onchange = () => renderDeptCuePresets(el('deptCueDeptSelect').value);
  }
  if (el('deptCueSaveBtn')) {
    el('deptCueSaveBtn').onclick = () => {
      const text = (el('deptCueActionInput').value || '').trim();
      if (!text) { toast('Введите команду для цеха.'); return; }
      const dept = safeDept(el('deptCueDeptSelect').value);
      const techNote = (el('deptCueTechNoteInput').value || '').trim();
      const hwTarget = el('deptCueHwTarget') ? el('deptCueHwTarget').value : 'NONE';
      const hwCmd = el('deptCueHwCmd') ? el('deptCueHwCmd').value.trim() : '';
      const hwMode = el('deptCueHwModeSelect') ? el('deptCueHwModeSelect').value : 'confirm';
      const hwAction = (hwTarget && hwTarget !== 'NONE' && hwCmd) ? { target: hwTarget, cmd: hwCmd, mode: hwMode } : undefined;
      const op = editingDeptCue.cueId ? 'update' : 'add';
      applyAtomicCuePatch({
        op,
        lineId: editingDeptCue.lineId,
        cue: {
          id: editingDeptCue.cueId || `c_${editingDeptCue.lineId}_${Date.now().toString(36)}`,
          dept,
          text,
          techNote,
          ...(hwAction ? { hwAction } : {})
        }
      }, true);
      closeModal('deptCueModal');
      toast('Метка цеха сохранена и синхронизирована.');
    };
  }
  if (el('deptCueDeleteBtn')) {
    el('deptCueDeleteBtn').onclick = () => {
      if (!editingDeptCue.cueId) return;
      applyAtomicCuePatch({
        op: 'delete',
        lineId: editingDeptCue.lineId,
        cue: { id: editingDeptCue.cueId, dept: safeDept(el('deptCueDeptSelect').value) }
      }, true);
      closeModal('deptCueModal');
      toast('Метка удалена.');
    };
  }

  function openLineEditor(lineId) {
    if (!canControlShow()) { toast('Редактирование доступно только в режиме управления ([Упр.]).'); return; }
    const line = state.script.find((l) => l.id === lineId);
    if (!line) return;
    editingLineId = lineId;
    editCuesDraft = JSON.parse(JSON.stringify(line.cues || []));
    el('lineEditorTitle').textContent = `Строка #${lineId}`;
    el('editLineSpeaker').value = line.speaker || '';
    el('editLineText').value = line.text || '';
    el('editLineBlockType').value = line.blockType || 'DIALOGUE';
    el('editLineDuration').value = line.durationSec || 0;
    el('editLineExit').value = line.exitPhrase || '';
    if (el('editSceneAiMode')) el('editSceneAiMode').value = line.sceneAiMode || 'default';
    if (el('editScenePreWarnSec')) el('editScenePreWarnSec').value = line.preWarnSec || 0;
    if (el('editSceneNote')) el('editSceneNote').value = line.sceneNote || '';
    el('deleteLineBtn').disabled = state.script.length <= 1;
    renderEditCuesDraft();
    openModal('lineEditorModal');
  }

  function insertNewLineAfter(afterLineId) {
    if (!canControlShow()) { toast('Только в режиме управления ([Упр.]).'); return null; }
    const maxId = state.script.reduce((m, l) => Math.max(m, Number(l.id) || 0), 0);
    const newId = maxId + 1;
    const newLine = {
      id: newId,
      isHeader: false,
      blockType: 'DIALOGUE',
      durationSec: 0,
      exitPhrase: '',
      speaker: '',
      text: 'Новая реплика сценария',
      cues: [],
    };
    const idx = state.script.findIndex((l) => l.id === afterLineId);
    if (idx >= 0) state.script.splice(idx + 1, 0, newLine);
    else state.script.push(newLine);
    bumpStateVersion();
    rebuildWordWeights();
    renderAll();
    pushRoomState({}, true);
    return newLine;
  }

  function renderEditCuesDraft() {
    const wrap = el('editCuesList');
    wrap.innerHTML = '';
    editCuesDraft.forEach((c, idx) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:var(--surface-2);border:1px solid var(--border);border-radius:8px;font-size:12.5px;';
      const dKey = safeDept(c.dept);
      row.innerHTML = `<span><b class="cue-chip cue-${dKey}">${escapeHtml(DEPT_LABELS[dKey] || dKey)}</b> ${escapeHtml(c.text)}</span><button class="danger" style="padding:3px 8px;font-size:11.5px;">x</button>`;
      row.querySelector('button').onclick = () => { editCuesDraft.splice(idx, 1); renderEditCuesDraft(); };
      wrap.appendChild(row);
    });
  }

  function openEventsModal() {
    el('inputUserName').value = cfg.userName || '';
    el('inputRoomCode').value = state.code;
    el('inputRoomPin').value = state.roomPin || cfg.roomPins[state.code] || '';
    el('inputEventTitle').value = state.title;
    if (el('inputDirectorPin')) {
      const canSeeDirPin = canControlShow();
      const wrap = el('inputDirectorPin').closest('.field');
      if (wrap) wrap.style.display = canSeeDirPin ? 'block' : 'none';
      el('inputDirectorPin').value = canSeeDirPin ? (state.directorPin || (cfg.directorPins && cfg.directorPins[state.code]) || '') : '';
    }
    renderSavedEventsList();
    openModal('eventsModal');
  }

  function renderSavedEventsList() {
    const listWrap = el('savedEventsList');
    listWrap.innerHTML = '';
    Object.values(loadLocalEvents())
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .forEach((ev) => {
        const row = document.createElement('div');
        row.className = 'saved-ev-row';
        const scenesCnt = (ev.script || []).filter((l) => l.isHeader).length;
        const b = document.createElement('button');
        b.className = 'saved-ev-open';
        b.innerHTML = `<span><b>${escapeHtml(ev.code)}</b> · ${escapeHtml(ev.title || 'Мероприятие')}</span><span style="color:var(--text-muted);font-size:11.5px;">${(ev.script || []).length} стр. · ${scenesCnt} эт.</span>`;
        b.onclick = async () => {
          roomCode = ev.code; state.code = ev.code;
          history.replaceState(null, '', `?room=${encodeURIComponent(state.code)}`);
          closeModal('eventsModal');
          await connectSync();
        };
        row.appendChild(b);

        const dup = document.createElement('button');
        dup.title = 'Дублировать проект в новую комнату';
        dup.textContent = 'Копия';
        dup.style.cssText = 'font-size:11.5px;padding:4px 8px;';
        dup.onclick = async () => {
          const newCode = 'PRJ' + Math.floor(100 + Math.random() * 900);
          const newPin = String(Math.floor(1000 + Math.random() * 9000));
          const map = loadLocalEvents();
          const clone = JSON.parse(JSON.stringify(ev));
          clone.code = newCode;
          clone.roomPin = newPin;
          clone.title = `${ev.title || 'Проект'} (копия)`;
          clone.currentLineId = (clone.script && clone.script[0]) ? clone.script[0].id : 0;
          clone.updatedAt = Date.now();
          map[newCode] = clone;
          saveLocalEvents(map);
          cfg.roomPins[newCode] = newPin;
          saveCfg();
          renderSavedEventsList();
          toast(`Создана копия проекта: ${newCode} (PIN ${newPin}).`, 4000);
        };
        row.appendChild(dup);

        if (ev.code !== state.code) {
          const del = document.createElement('button');
          del.className = 'danger';
          del.title = 'Удалить сохранённое мероприятие';
          del.textContent = 'Удалить';
          del.onclick = async () => {
            if (!(await uiConfirm(`Удалить локальную копию мероприятия ${ev.code}?`, { title: 'Удаление комнаты', okText: 'Удалить', danger: true }))) return;
            const map = loadLocalEvents();
            delete map[ev.code];
            saveLocalEvents(map);
            renderSavedEventsList();
            toast(`Комната ${ev.code} удалена из локального списка.`);
          };
          row.appendChild(del);
        }
        listWrap.appendChild(row);
      });
  }

  function openSettingsModal() {
    el('cfgSupabaseUrl').value = cfg.supabaseUrl || '';
    el('cfgSupabaseAnon').value = cfg.supabaseAnon || '';
    el('cfgWorkerUrl').value = cfg.workerUrl || '';
    el('cfgAccessKey').value = cfg.accessKey || '';
    el('cfgCooldownSec').value = cfg.cooldownSec || 8;
    el('cfgRecoverSec').value = cfg.recoverSec || 45;
    el('cfgAutoThreshold').value = cfg.autoThreshold || 0.72;
    el('cfgTgAlerts').checked = cfg.tgAlerts !== false;
    el('healthResult').textContent = '';
    openModal('settingsModal');
  }

  function openSoundcheckModal() {
    el('scAudioStatus').textContent = audioCtx ? `AudioContext: ${audioCtx.state}` : 'Не инициализирован';
    el('scWakeStatus').textContent = wakeLock ? 'Активен (экран не гаснет)' : ('wakeLock' in navigator ? 'Отключён' : 'Не поддерживается браузером');
    el('scMicStatus').textContent = isListening
      ? `Активен · ${PROFILE_LABELS[cfg.audioProfile] || 'Зал'} · каналы: ${lastKnownChannelCount} · уровень: ${currentVuPct}%`
      : 'Выключен (нажмите « Слушать» для замера)';
    el('scCloudStatus').textContent = cfg.appMode === 'SOLO'
      ? 'Режим Solo (облако не требуется)'
      : `Supabase: ${isCloudOnline ? 'Онлайн' : 'Офлайн'} · Worker: ${cfg.workerUrl ? 'задан' : 'не задан'}`;
    if (el('scSpeechStatus')) {
      el('scSpeechStatus').textContent = lastRecognizedPhrase
        ? `OK Последняя фраза: «${lastRecognizedPhrase.slice(-60)}»`
        : 'Включите « Слушать» и произнесите фразу из сценария';
    }
    openModal('soundcheckModal');
  }

  async function runSoundcheckAudio() {
    if (cfg.silentMode) {
      el('scAudioStatus').textContent = 'Тихий режим включён — звук отключён (можно включить в Меню)';
      el('scAudioStatus').style.color = '#ffc566';
      return;
    }
    try {
      await ensureAudioCtxRunning();
      playTone('standby');
      setTimeout(() => playTone('go'), 240);
      el('scAudioStatus').textContent = `OK Работает (${audioCtx.state})`;
      el('scAudioStatus').style.color = '#7ef098';
    } catch (e) {
      el('scAudioStatus').textContent = `X Ошибка: ${e.message}`;
      el('scAudioStatus').style.color = '#ff8a82';
    }
  }

  async function runSoundcheckWake() {
    if (!('wakeLock' in navigator)) {
      el('scWakeStatus').textContent = 'Не поддерживается этим браузером';
      return;
    }
    if (!wakeLock) wakeLock = await requestWakeLockSafe();
    el('scWakeStatus').textContent = wakeLock ? 'OK Активен (экран удерживается)' : 'X Отклонён системой';
    el('scWakeStatus').style.color = wakeLock ? '#7ef098' : '#ffc566';
  }

  async function runSoundcheckCloud() {
    if (!cfg.workerUrl) {
      el('scCloudStatus').textContent = `Supabase: ${isCloudOnline ? 'OK Онлайн' : 'Офлайн'} · Worker URL не задан`;
      return;
    }
    el('scCloudStatus').textContent = 'Проверяю /api/health…';
    try {
      const base = cfg.workerUrl.trim().replace(/\/+$/, '');
      const d = await (await fetchWithTimeout(base + '/api/health', {}, 7000)).json();
      el('scCloudStatus').textContent = `Supabase: ${isCloudOnline ? 'OK' : '—'} · Worker OK (v${d.version || '2'}) · Whisper: ${d.whisper_bound ? 'OK' : 'X'} · Gemini: ${d.gemini_configured ? 'OK' : 'X'}`;
      el('scCloudStatus').style.color = '#7ef098';
    } catch (e) {
      el('scCloudStatus').textContent = `Supabase: ${isCloudOnline ? 'OK' : 'Офлайн'} · Worker ошибка: ${e.message}`;
      el('scCloudStatus').style.color = '#ff8a82';
    }
  }

  function buildShareUrl() {
    const pin = state.roomPin || cfg.roomPins[state.code] || '';
    const rKey = ensureRoomKey(state.code);
    const brokerParam = `&b=${mqttBrokerIdx}`;
    // PIN and E2E key stay strictly in URL fragment (#key=...&pin=...), NEVER in HTTP query string!
    let url = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(state.code)}${brokerParam}`;
    const pub = {};
    if (cfg.supabaseUrl && cfg.supabaseAnon) {
      pub.supabaseUrl = cfg.supabaseUrl;
      pub.supabaseAnon = cfg.supabaseAnon;
    }
    if (cfg.workerUrl) pub.workerUrl = cfg.workerUrl;
    if (el('shareIncludeAccessKey') && el('shareIncludeAccessKey').checked && cfg.accessKey) {
      pub.accessKey = cfg.accessKey;
    }
    const hashParts = [`key=${encodeURIComponent(rKey)}`];
    if (pin) hashParts.push(`pin=${encodeURIComponent(pin)}`);
    if (Object.keys(pub).length > 0) {
      hashParts.push(`cfg=${encodeURIComponent(encodeB64Utf8(JSON.stringify(pub)))}`);
    }
    url += `#${hashParts.join('&')}`;
    return url;
  }

  function updateShareQr(url) {
    const svgBox = el('shareQrSvg');
    const img = el('shareQrImg');
    const fb = el('shareQrFallback');
    if (!fb) return;

    if (typeof window.qrcode === 'function' && svgBox) {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(url, 'Byte');
        qr.make();
        svgBox.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
        const svgEl = svgBox.querySelector('svg');
        if (svgEl) {
          svgEl.setAttribute('width', '190');
          svgEl.setAttribute('height', '190');
          svgEl.style.display = 'block';
        }
        svgBox.style.display = 'inline-flex';
        if (img) img.style.display = 'none';
        fb.style.display = 'none';
        return;
      } catch {}
    }

    // Never send URLs containing E2E keys / PINs to third-party qrserver.com
    if (svgBox) svgBox.style.display = 'none';
    if (img) img.style.display = 'none';
    fb.style.display = 'block';
  }

  const lastSyncPingResults = new Map();
  if (el('syncPingAllBtn')) {
    el('syncPingAllBtn').onclick = () => {
      if (cfg.appMode !== 'TEAM' || !mqttConnected || !mqttTopicBase) {
        toast('Подключитесь к командной комнате (Team), чтобы проверить устройства.');
        return;
      }
      lastSyncPingResults.clear();
      const sumEl = el('syncPingSummary');
      if (sumEl) { sumEl.textContent = 'Опрос устройств…'; sumEl.style.color = 'var(--text-dim)'; }
      renderCrewRoster();
      mqttPublish(`${mqttTopicBase}/evt`, { type: 'sync_ping', sender_cid: CLIENT_ID, ping_id: Date.now(), sent_ts: Date.now() }, false);
      setTimeout(() => {
        if (!lastSyncPingResults.size && sumEl) {
          sumEl.textContent = 'Другие устройства не ответили';
          sumEl.style.color = '#fde68a';
        }
      }, 2500);
    };
  }

  function renderCrewRoster() {
    const list = el('crewRosterList');
    if (!list) return;
    const roster = onlineRoster.length ? onlineRoster : [getMyProfileEntry()];
    if (el('rosterCountLabel')) el('rosterCountLabel').textContent = String(roster.length);
    list.innerHTML = '';

    const amDirector = canControlShow();
    roster.forEach((u) => {
      const isMe = u.cid === CLIENT_ID;
      const item = document.createElement('div');
      item.className = 'roster-item';

      const info = document.createElement('div');
      info.className = 'roster-info';
      const roleLabel = DEPT_LABELS[u.role] || u.role || 'Участник';
      const pingInfo = lastSyncPingResults.get(u.cid);
      const safeLine = Number(pingInfo?.lineId) || 0;
      const safeRtt = Number(pingInfo?.rtt) || 0;
      const safeEpoch = Number(u.masterEpoch) || 1;
      const pingBadge = pingInfo ? `<span class="roster-tag" style="background:rgba(47,208,142,0.14);color:#86efac;border:1px solid rgba(47,208,142,0.35);">Q${String(safeLine).padStart(3, '0')} · ${safeRtt}мс OK</span>` : '';
      const masterTag = u.haState === 'ACTIVE_MASTER' ? `<span class="roster-tag" style="background:rgba(47,208,142,0.18);color:#86efac;">* MASTER · E#${safeEpoch}</span>` : (u.haState === 'HOT_STANDBY' ? '<span class="roster-tag">STANDBY</span>' : '');
      const batTag = typeof u.batteryPct === 'number' ? ` · ${u.batteryPct}%` : '';
      const netTag = u.netType ? ` · ${escapeHtml(u.netType)}` : '';
      info.innerHTML = `
        <div class="roster-name">
          <span>${escapeHtml(u.name || 'Участник')}${isMe ? ' (Вы)' : ''}</span>
          ${masterTag}
          ${u.isListening ? '<span class="roster-tag mic"> Микрофон</span>' : ''}
          ${pingBadge}
        </div>
        <div class="roster-sub">${escapeHtml(roleLabel)} · ${escapeHtml(u.device || 'Web')}${batTag}${netTag}${u.isHost ? ' · Главный пульт' : ''}</div>
      `;

      const right = document.createElement('div');
      if (amDirector && !isMe) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = u.canControl ? 'success' : '';
        btn.style.cssText = 'min-height:34px;padding:4px 9px;font-size:11.5px;';
        btn.textContent = u.canControl ? '[Упр.] Упр.' : ' Чтен.';
        btn.title = u.canControl ? 'Нажмите, чтобы перевести в режим просмотра' : 'Нажмите, чтобы разрешить управление сценарием';
        btn.onclick = () => toggleRemoteControlPerm(u.cid, !u.canControl);
        right.appendChild(btn);
      } else {
        const badge = document.createElement('span');
        badge.className = 'roster-tag';
        badge.textContent = u.canControl ? '[Упр.] Упр.' : ' Просмотр';
        right.appendChild(badge);
      }

      item.appendChild(info);
      item.appendChild(right);
      list.appendChild(item);
    });
  }

  function openShareModal() {
    el('shareRoomDisplay').value = state.code;
    el('sharePinDisplay').value = state.roomPin || cfg.roomPins[state.code] || '(без PIN)';
    if (el('shareDirectorPinRow') && el('shareDirectorPinDisplay')) {
      const showDirPin = canControlShow() && Boolean(state.directorPin);
      el('shareDirectorPinRow').style.display = showDirPin ? 'block' : 'none';
      el('shareDirectorPinDisplay').value = state.directorPin || '';
    }
    el('shareIncludeAccessKey').checked = false;
    if (el('shareKeyToggleWrap')) el('shareKeyToggleWrap').style.display = cfg.accessKey ? 'flex' : 'none';
    if (el('syncStatusInfo')) {
      if (isCloudOnline) {
        el('syncStatusInfo').innerHTML = '<b>Облако Supabase Realtime:</b> все устройства синхронизируются в реальном времени через облако.';
      } else if (mqttConnected) {
        el('syncStatusInfo').innerHTML = '<b>Онлайн-синхронизация (WSS Relay, 0 ₽):</b> главный пульт передаёт текст, этап, метки и рацию всем телефонам и ПК через Wi-Fi и 4G/5G в реальном времени.';
      } else if (isPeerConnected) {
        el('syncStatusInfo').innerHTML = '<b>Прямая P2P-синхронизация (0 ₽):</b> главный пульт передаёт текст, этап и команды всем подключённым телефонам и ПК в реальном времени.';
      } else {
        el('syncStatusInfo').innerHTML = '<b>Подключение к серверу синхронизации…</b> Покажите QR-код или отправьте ссылку — участники войдут в режиме просмотра.';
      }
    }
    renderCrewRoster();
    if (typeof updateFailoverHealthUI === 'function') updateFailoverHealthUI();
    const url = buildShareUrl();
    el('shareUrlBox').value = url;
    updateShareQr(url);
    openModal('shareModal');
  }
  el('shareIncludeAccessKey').onchange = () => {
    const url = buildShareUrl();
    el('shareUrlBox').value = url;
    updateShareQr(url);
  };
  if (el('roomAuthStrictToggle')) {
    el('roomAuthStrictToggle').checked = cfg.roomAuthStrict !== false;
    el('roomAuthStrictToggle').onchange = () => {
      cfg.roomAuthStrict = el('roomAuthStrictToggle').checked;
      saveCfg();
      toast(cfg.roomAuthStrict ? 'Включена защита комнаты по QR/PIN.' : 'Защита PIN ослаблена.', 2400);
    };
  }
  if (el('rotateRoomPinBtn')) {
    el('rotateRoomPinBtn').onclick = async () => {
      if (cfg.role !== 'DIRECTOR' && cfg.appMode !== 'SOLO') { toast('Сменить PIN может только главный Режиссёр.'); return; }
      const freshPin = String(Math.floor(1000 + Math.random() * 9000));
      state.roomPin = freshPin;
      cfg.roomPins[state.code] = freshPin;
      saveCfg();
      if (el('sharePinDisplay')) el('sharePinDisplay').value = freshPin;
      const url = buildShareUrl();
      if (el('shareUrlBox')) el('shareUrlBox').value = url;
      updateShareQr(url);
      if (cfg.appMode === 'TEAM') {
        await connectSync();
        pushRoomState({}, true);
      }
      toast(`Новый PIN комнаты: ${freshPin}. QR-код обновлён!`, 4200);
    };
  }
  if (el('authGateUnlockBtn')) {
    el('authGateUnlockBtn').onclick = async () => {
      const pin = (el('authGatePinInput')?.value || '').trim();
      if (!pin) { toast('Введите PIN комнаты или отсканируйте QR-код.'); return; }
      cfg.roomPins[state.code] = pin;
      state.roomPin = pin;
      saveCfg();
      document.body.classList.remove('auth-locked');
      closeModal('authGateModal');
      pendingShowOnb = maybeShowOnboarding();
      if (!pendingShowOnb) await connectSync();
      toast('Доступ открыт, подключаемся к комнате…', 2500);
    };
  }
  el('copyShareUrlBtn').onclick = async () => {
    const url = el('shareUrlBox').value;
    try {
      await navigator.clipboard.writeText(url);
      toast('Ссылка для команды скопирована!', 3500);
      closeModal('shareModal');
    } catch { await uiPrompt('Скопируйте ссылку вручную:', url, { title: 'Ссылка для команды', okText: 'Готово' }); }
  };

  function maybeShowOnboarding() {
    if (cfg.appMode !== 'TEAM' || (!joinedViaShareLink && !hadRoomParam)) return false;
    if (cfg.onboardedRooms[state.code]) return false;
    el('onbRoomBanner').innerHTML = `Вы подключаетесь к комнате <b>${escapeHtml(state.code)}</b>. Укажите ваше имя и цех — сценарий автоматически отфильтруется под ваши задачи.`;
    el('onbUserName').value = cfg.userName === 'Оператор' ? '' : (cfg.userName || '');
    el('onbRole').value = cfg.role || 'ALL';
    el('onbRoomPin').value = sharedPinFromHash || cfg.roomPins[state.code] || '';
    el('onbPinField').style.display = sharedPinFromHash ? 'none' : 'block';
    el('onbKeyField').style.display = cfg.accessKey ? 'none' : 'block';
    openModal('onboardingModal');
    return true;
  }

  el('onbConfirmBtn').onclick = async () => {
    const name = el('onbUserName').value.trim() || 'Участник';
    let role = el('onbRole').value || 'ALL';
    if (role === 'DIRECTOR' && !(await verifyDirectorPinIfNeeded('вход в роли Режиссёра'))) {
      role = 'ALL';
    }
    const pin = el('onbRoomPin').value.trim();
    const key = el('onbAccessKey').value.trim();
    cfg.userName = name;
    cfg.role = role;
    cfg.allowControlOverride = role === 'DIRECTOR';
    cfg.welcomed = true;
    if (pin) { cfg.roomPins[state.code] = pin; state.roomPin = pin; }
    if (key) cfg.accessKey = key;
    cfg.onboardedRooms[state.code] = true;
    saveCfg();
    setDeptFilter(role !== 'DIRECTOR' && role !== 'ASSISTANT' && role !== 'ALL' ? role : 'ALL');
    syncHaStateFromRole(false);
    closeModal('onboardingModal');
    const targetSig = `${state.code}|${(state.roomPin || cfg.roomPins[state.code] || '0000').replace(/[^a-zA-Z0-9_-]/g, '')}`;
    if (mqttConnected && mqttRoomSig === targetSig) {
      broadcastMyHello();
      updatePermUI();
      renderAll();
    } else {
      await connectSync();
      broadcastMyHello();
    }
    toast(`Вы в эфире как «${name}» (${DEPT_LABELS[role] || role}).`);
  };

  function openProfileModal() {
    el('profUserName').value = cfg.userName || '';
    el('profRole').value = cfg.role || 'ALL';
    el('profRoomPin').value = state.roomPin || cfg.roomPins[state.code] || '';
    openModal('profileModal');
  }
  if (el('profileChipBtn')) el('profileChipBtn').onclick = openProfileModal;
  if (el('profileToolsBtn')) el('profileToolsBtn').onclick = () => { el('toolsDrawer').classList.remove('open'); openProfileModal(); };
  if (el('openProfileFromShareBtn')) el('openProfileFromShareBtn').onclick = () => { closeModal('shareModal'); openProfileModal(); };
  el('saveProfileBtn').onclick = async () => {
    const name = el('profUserName').value.trim() || 'Оператор';
    const role = el('profRole').value || 'ALL';
    if (role === 'DIRECTOR' && cfg.role !== 'DIRECTOR' && !(await verifyDirectorPinIfNeeded('роль Режиссёра'))) {
      el('profRole').value = cfg.role || 'ALL';
      return;
    }
    const pin = el('profRoomPin').value.trim();
    const pinChanged = pin !== (state.roomPin || cfg.roomPins[state.code] || '');
    cfg.userName = name;
    cfg.role = role;
    cfg.allowControlOverride = role === 'DIRECTOR';
    if (pin) { cfg.roomPins[state.code] = pin; state.roomPin = pin; }
    else { delete cfg.roomPins[state.code]; state.roomPin = ''; }
    saveCfg();
    setDeptFilter(role !== 'DIRECTOR' && role !== 'ASSISTANT' && role !== 'ALL' ? role : 'ALL');
    syncHaStateFromRole(false);
    closeModal('profileModal');
    updatePermUI();
    renderAll();
    if (pinChanged && cfg.appMode === 'TEAM') await connectSync();
    else broadcastMyHello();
    toast(`Профиль: ${name} (${DEPT_LABELS[role] || role})`);
  };

  // Мобильные вкладки и меню
  function setMobileView(view) {
    mobileView = view;
    if (view === 'SCRIPT') {
      document.body.classList.remove('mobile-view-side');
      el('mobTabScript').className = 'active-pill';
      el('mobTabCues').className = '';
      el('mobTabWalkie').className = '';
    } else {
      document.body.classList.add('mobile-view-side');
      sideTab = view === 'CUES' ? 'CUES' : 'WALKIE';
      if (sideTab === 'WALKIE') {
        unreadWalkieCount = 0;
        updateWalkieUnreadBadges();
      }
      el('tabWalkieBtn').className = sideTab === 'WALKIE' ? 'active-pill' : '';
      el('tabCuesBtn').className = sideTab === 'CUES' ? 'active-pill' : '';
      el('mobTabScript').className = '';
      el('mobTabCues').className = view === 'CUES' ? 'active-pill' : '';
      el('mobTabWalkie').className = view === 'WALKIE' ? 'active-pill' : '';
      renderSideFeed();
    }
  }
  el('mobTabScript').onclick = () => setMobileView('SCRIPT');
  el('mobTabCues').onclick = () => setMobileView('CUES');
  el('mobTabWalkie').onclick = () => setMobileView('WALKIE');
  if (el('mobTabCrew')) el('mobTabCrew').onclick = () => openShareModal();

  if (el('cueModeFlipBtn')) {
    el('cueModeFlipBtn').onclick = (e) => {
      e.stopPropagation();
      hudCompactMode = hudCompactMode === 'now' ? 'next' : 'now';
      renderCueHud();
    };
  }
  if (el('cueExpandBtn')) {
    el('cueExpandBtn').onclick = (e) => {
      e.stopPropagation();
      const strip = el('liveCueStrip');
      if (!strip) return;
      const expanded = strip.classList.toggle('hud-expanded');
      el('cueExpandBtn').innerHTML = expanded ? '<svg class="ic"><use href="#ic-chevron-up"/></svg>' : '<svg class="ic"><use href="#ic-chevron-down"/></svg>';
    };
  }
  if (el('inlineNextBlockBtn')) {
    el('inlineNextBlockBtn').onclick = () => stepLine(1);
  }
  el('toolsDrawerBtn').onclick = (e) => {
    e.stopPropagation();
    const open = el('toolsDrawer').classList.toggle('open');
    el('toolsDrawerBtn').classList.toggle('active-pill', open);
  };
  document.addEventListener('click', (e) => {
    const dr = el('toolsDrawer');
    if (dr && dr.classList.contains('open') && !dr.contains(e.target) && !el('toolsDrawerBtn').contains(e.target)) {
      dr.classList.remove('open');
      el('toolsDrawerBtn').classList.remove('active-pill');
    }
    const strip = el('liveCueStrip');
    if (strip && strip.classList.contains('hud-expanded') && !strip.contains(e.target)) {
      strip.classList.remove('hud-expanded');
      if (el('cueExpandBtn')) el('cueExpandBtn').innerHTML = '<svg class="ic"><use href="#ic-chevron-down"/></svg>';
    }
  });
  if (el('stagePhaseCard')) {
    el('stagePhaseCard').onclick = () => setStagesRailOpen(!el('stagesRail').classList.contains('open'));
  }
  if (el('soundcheckToolsBtn')) {
    el('soundcheckToolsBtn').onclick = () => { el('toolsDrawer').classList.remove('open'); openSoundcheckModal(); };
  }
  if (el('shareToolsBtn')) {
    el('shareToolsBtn').onclick = () => { el('toolsDrawer').classList.remove('open'); openShareModal(); };
  }
  // === v14.1 STANDBY MATRIX, LIVE REORDER, HOLD & PRODUCTION HUB ===
  function getHubStorageKey() { return 'stagesync_v14_hub_' + (state.code || 'ROOM'); }
  let showHold = false;
  let hubData = (() => {
    try {
      const raw = JSON.parse(localStorage.getItem(getHubStorageKey()) || '{}') || {};
      return {
        rfPatch: Array.isArray(raw.rfPatch) ? raw.rfPatch : [],
        checklist: Array.isArray(raw.checklist) ? raw.checklist : [],
        glossary: Array.isArray(raw.glossary) ? raw.glossary : [],
      };
    } catch { return { rfPatch: [], checklist: [], glossary: [] }; }
  })();
  let customGlossarySet = new Set();
  let glossaryAliasMap = new Map();
  function syncGlossarySet() {
    customGlossarySet = new Set();
    glossaryAliasMap = new Map();
    hubData.glossary.forEach((g) => {
      const canon = g && g.word ? String(g.word).trim().toLowerCase() : '';
      if (canon) customGlossarySet.add(canon);
      if (g && g.aliases) {
        String(g.aliases).split(',').forEach((a) => {
          const t = a.trim().toLowerCase();
          if (t) {
            customGlossarySet.add(t);
            if (canon) glossaryAliasMap.set(t, canon);
          }
        });
      }
    });
  }
  syncGlossarySet();
  function expandHeardTokens(tokens) {
    if (!glossaryAliasMap.size || !Array.isArray(tokens)) return tokens;
    const out = [...tokens];
    tokens.forEach((tok) => {
      const mapped = glossaryAliasMap.get(String(tok || '').toLowerCase());
      if (mapped && !out.includes(mapped)) out.push(mapped);
    });
    return out;
  }
  function reloadRoomScopedData() {
    try { rehearsalDurations = JSON.parse(localStorage.getItem(getRehearsalKey()) || '{}') || {}; } catch { rehearsalDurations = {}; }
    hardOutTime = localStorage.getItem(getHardOutKey()) || '';
    if (el('hardOutInput')) el('hardOutInput').value = hardOutTime;
    try {
      const raw = JSON.parse(localStorage.getItem(getHubStorageKey()) || '{}') || {};
      hubData = {
        rfPatch: Array.isArray(raw.rfPatch) ? raw.rfPatch : [],
        checklist: Array.isArray(raw.checklist) ? raw.checklist : [],
        glossary: Array.isArray(raw.glossary) ? raw.glossary : [],
      };
    } catch { hubData = { rfPatch: [], checklist: [], glossary: [] }; }
    syncGlossarySet();
    if (typeof loadAutomationRules === 'function') {
      automationRules = loadAutomationRules();
      if (typeof renderAutomationRulesList === 'function') renderAutomationRulesList();
    }
    if (typeof loadShowLogForRoom === 'function') loadShowLogForRoom();
    if (typeof renderProductionHub === 'function') renderProductionHub();
  }
  function saveHubData() {
    safeLsSet(getHubStorageKey(), JSON.stringify(hubData));
    syncGlossarySet();
  }

  function applyShowHoldState(nextHold, broadcast = true) {
    showHold = Boolean(nextHold);
    if (showHold && typeof autoContinueTimerId !== 'undefined' && autoContinueTimerId) {
      clearTimeout(autoContinueTimerId);
      autoContinueTimerId = null;
    }
    if (el('showHoldBanner')) el('showHoldBanner').classList.toggle('visible', showHold);
    if (el('holdShowBtn')) {
      el('holdShowBtn').classList.toggle('danger-solid', showHold);
      el('holdShowBtn').innerHTML = showHold ? '<svg class="ic"><use href="#ic-play"/></svg> HOLD ON' : '<svg class="ic"><use href="#ic-pause"/></svg> HOLD';
    }
    if (typeof updateMonolithNotchStatus === 'function') updateMonolithNotchStatus();
    if (broadcast) {
      publishRoomEvent('show_hold', { hold: showHold, ts: Date.now() });
    }
    renderStandbyMatrix();
  }
  if (el('holdShowBtn')) {
    el('holdShowBtn').onclick = () => {
      if (!canControlShow()) { toast('Только ведущий может поставить шоу на HOLD.'); return; }
      applyShowHoldState(!showHold, true);
      toast(showHold ? 'HOLD включён: автопереходы заморожены.' : 'HOLD снят: шоу продолжается.');
    };
  }

  function handleIncomingDeptPage(dept, fromName) {
    const myRole = String(cfg.role || 'ALL').toUpperCase();
    if (myRole === 'ALL' || myRole === String(dept).toUpperCase() || myRole === 'DIRECTOR') {
      try { if (navigator.vibrate) navigator.vibrate([180, 70, 180]); } catch {}
      toast(` Вызов цеха [${dept}] от ${fromName}!`, 4500);
    }
  }

  function pageDepartment(dept) {
    if (!canControlShow()) { toast('Вызов цехов доступен ведущему.'); return; }
    publishRoomEvent('dept_page', { dept, from: cfg.userName || 'Режиссёр', ts: Date.now() });
    toast(` Послан вызов цеху: ${dept}`);
  }

  function renderStandbyMatrix() {
    const bar = el('standbyMatrixBar');
    if (!bar) return;
    const depts = [
      { id: 'SOUND', label: 'Звук' },
      { id: 'LIGHT', label: 'Свет' },
      { id: 'VIDEO', label: 'Видео' },
      { id: 'BACKSTAGE', label: 'Сцена' },
    ];
    const cur = getCurrentLine();
    const curIdx = getLineIndexById(state.currentLineId);
    const nextLines = state.script.slice(curIdx + 1, curIdx + 5);
    bar.innerHTML = '';
    depts.forEach((d) => {
      const hasNow = cur && Array.isArray(cur.cues) && cur.cues.some((c) => !state.ackedCues.includes(c.id) && String(c.dept || '').toUpperCase() === d.id);
      const hasNext = nextLines.some((l) => l && !state.skippedLines.includes(l.id) && (l.cues || []).some((c) => !state.ackedCues.includes(c.id) && String(c.dept || '').toUpperCase() === d.id));
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'standby-chip' + (hasNow ? ' st-go' : (hasNext ? ' st-standby' : ''));
      chip.title = `Клик — фильтр цеха «${d.label}», удержание 0.5с — вызов цеха`;
      chip.innerHTML = `<span class="led-dot"></span> ${escapeHtml(d.label)}`;
      let pressTimer = null;
      let longFired = false;
      chip.addEventListener('pointerdown', () => {
        longFired = false;
        if (canControlShow()) {
          pressTimer = setTimeout(() => { longFired = true; pageDepartment(d.id); }, 550);
        }
      });
      const cancelPress = () => { if (pressTimer) { clearTimeout(pressTimer); pressTimer = null; } };
      chip.addEventListener('pointerup', cancelPress);
      chip.addEventListener('pointerleave', cancelPress);
      chip.addEventListener('pointercancel', cancelPress);
      chip.onclick = () => {
        if (longFired) return;
        setDeptFilter(deptFilter === d.id ? 'ALL' : d.id);
        renderAll();
      };
      bar.appendChild(chip);
    });
  }

  function moveStageBlock(headerId, dir) {
    if (!canControlShow()) return;
    const headers = [];
    state.script.forEach((l, i) => { if (l.isHeader) headers.push({ id: l.id, start: i }); });
    const pos = headers.findIndex((h) => h.id === headerId);
    if (pos < 0 || pos + dir < 0 || pos + dir >= headers.length) return;
    const ranges = headers.map((h, i) => ({
      start: h.start,
      end: i + 1 < headers.length ? headers[i + 1].start : state.script.length,
    }));
    const blocks = ranges.map((r) => state.script.slice(r.start, r.end));
    const prefix = state.script.slice(0, ranges[0].start);
    const tmp = blocks[pos];
    blocks[pos] = blocks[pos + dir];
    blocks[pos + dir] = tmp;
    state.script = prefix.concat(...blocks);
    bumpStateVersion();
    rebuildWordWeights();
    persistLocalSnapshot();
    pushRoomState({}, true);
    renderAll();
    toast('Порядок этапов обновлён в реальном времени.');
  }

  function renderProductionHub() {
    const rfEl = el('rfPatchList');
    if (rfEl) {
      rfEl.innerHTML = hubData.rfPatch.length ? '' : '<div style="color:var(--text-dim);font-size:12px;">Список пуст</div>';
      hubData.rfPatch.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'hub-row';
        row.innerHTML = `<span><b>${escapeHtml(item.actor)}</b> · <code>${escapeHtml(item.ch)}</code></span><button type="button" class="hub-del-btn">x</button>`;
        row.querySelector('button').onclick = () => { hubData.rfPatch.splice(idx, 1); saveHubData(); renderProductionHub(); };
        rfEl.appendChild(row);
      });
    }
    const chkEl = el('propsChecklist');
    if (chkEl) {
      chkEl.innerHTML = hubData.checklist.length ? '' : '<div style="color:var(--text-dim);font-size:12px;">Чеклист пуст</div>';
      hubData.checklist.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'hub-row';
        row.innerHTML = `<label style="display:flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" ${item.done ? 'checked' : ''} style="width:auto;" /> <span style="${item.done ? 'text-decoration:line-through;opacity:0.6;' : ''}">${escapeHtml(item.text)}</span></label><button type="button" class="hub-del-btn">x</button>`;
        row.querySelector('input').onchange = (e) => { item.done = e.target.checked; saveHubData(); renderProductionHub(); };
        row.querySelector('button').onclick = () => { hubData.checklist.splice(idx, 1); saveHubData(); renderProductionHub(); };
        chkEl.appendChild(row);
      });
    }
    const glEl = el('glossaryList');
    if (glEl) {
      glEl.innerHTML = hubData.glossary.length ? '' : '<div style="color:var(--text-dim);font-size:12px;">Словарь пуст</div>';
      hubData.glossary.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'hub-row';
        row.innerHTML = `<span><b>${escapeHtml(item.word)}</b>${item.aliases ? ` <span style="color:var(--text-dim);">(${escapeHtml(item.aliases)})</span>` : ''}</span><button type="button" class="hub-del-btn">x</button>`;
        row.querySelector('button').onclick = () => { hubData.glossary.splice(idx, 1); saveHubData(); rebuildWordWeights(); renderProductionHub(); };
        glEl.appendChild(row);
      });
    }
  }

  function printDepartmentCueSheet() {
    const dept = el('printDeptSelect') ? el('printDeptSelect').value : 'ALL';
    const rows = [];
    state.script.forEach((l) => {
      const cues = (l.cues || []).filter((c) => dept === 'ALL' || String(c.dept || '').toUpperCase() === dept);
      if (!cues.length && !l.isHeader) return;
      if (l.isHeader) {
        rows.push(`<tr><td colspan="4" style="background:#eee;font-weight:bold;">${escapeHtml(l.text)}</td></tr>`);
      } else {
        cues.forEach((c) => {
          rows.push(`<tr><td>Q${String(l.id).padStart(3, '0')}</td><td>${escapeHtml(c.dept)}</td><td><b>${escapeHtml(c.text)}</b></td><td>${escapeHtml((l.text || '').slice(0, 70))}</td></tr>`);
        });
      }
    });
    const safeDept = escapeHtml(dept);
    const htmlDoc = `<!doctype html><html><head><meta charset="utf-8"><title>Cue Sheet — ${safeDept}</title><style>body{font-family:Arial,sans-serif;padding:20px;}table{width:100%;border-collapse:collapse;font-size:12px;}th,td{border:1px solid #999;padding:6px 8px;text-align:left;}</style></head><body><h2>StageSync Pro — Cue Sheet (${safeDept})</h2><table><thead><tr><th>Cue</th><th>Цех</th><th>Команда</th><th>Контекст</th></tr></thead><tbody>${rows.join('')}</tbody></table></body></html>`;
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.srcdoc = htmlDoc;
    document.body.appendChild(iframe);
    iframe.onload = () => {
      try { iframe.contentWindow.focus(); iframe.contentWindow.print(); } catch {}
      setTimeout(() => iframe.remove(), 2000);
    };
  }

  function exportTimingCsv() {
    const safeCell = (val) => {
      let s = String(val || '').replace(/"/g, '""').replace(/\r?\n/g, ' ');
      if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
      return `"${s}"`;
    };
    const lines = ['LineID,Speaker,BlockType,MedianSec,Text'];
    state.script.forEach((l) => {
      const med = typeof getMedianDurationSec === 'function' ? getMedianDurationSec(l.id) : 0;
      lines.push(`${safeCell('Q' + String(l.id).padStart(3, '0'))},${safeCell(l.speaker || '')},${safeCell(l.blockType || '')},${med},${safeCell(l.text || '')}`);
    });
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = `stagesync_timing_${state.code || 'show'}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  if (el('prodHubToolsBtn')) {
    el('prodHubToolsBtn').onclick = () => {
      el('toolsDrawer').classList.remove('open');
      renderProductionHub();
      openModal('productionHubModal');
    };
  }
  document.querySelectorAll('[data-hub-tab]').forEach((btn) => {
    btn.onclick = () => {
      const tab = btn.getAttribute('data-hub-tab');
      document.querySelectorAll('[data-hub-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      if (el('hubPanePatch')) el('hubPanePatch').classList.toggle('active', tab === 'patch');
      if (el('hubPaneGlossary')) el('hubPaneGlossary').classList.toggle('active', tab === 'glossary');
      if (el('hubPanePrint')) el('hubPanePrint').classList.toggle('active', tab === 'print');
    };
  });
  if (el('addPatchBtn')) {
    el('addPatchBtn').onclick = () => {
      const actor = (el('patchActorInput') ? el('patchActorInput').value : '').trim();
      const ch = (el('patchChInput') ? el('patchChInput').value : '').trim();
      if (!actor || !ch) return;
      hubData.rfPatch.push({ actor, ch });
      if (el('patchActorInput')) el('patchActorInput').value = '';
      if (el('patchChInput')) el('patchChInput').value = '';
      saveHubData();
      renderProductionHub();
    };
  }
  if (el('addCheckItemBtn')) {
    el('addCheckItemBtn').onclick = () => {
      const text = (el('checkItemInput') ? el('checkItemInput').value : '').trim();
      if (!text) return;
      hubData.checklist.push({ text, done: false });
      if (el('checkItemInput')) el('checkItemInput').value = '';
      saveHubData();
      renderProductionHub();
    };
  }
  if (el('addGlossaryBtn')) {
    el('addGlossaryBtn').onclick = () => {
      const word = (el('glossaryWordInput') ? el('glossaryWordInput').value : '').trim();
      const aliases = (el('glossaryAliasesInput') ? el('glossaryAliasesInput').value : '').trim();
      if (!word) return;
      hubData.glossary.push({ word, aliases });
      if (el('glossaryWordInput')) el('glossaryWordInput').value = '';
      if (el('glossaryAliasesInput')) el('glossaryAliasesInput').value = '';
      saveHubData();
      rebuildWordWeights();
      renderProductionHub();
    };
  }
  if (el('printCueSheetBtn')) el('printCueSheetBtn').onclick = printDepartmentCueSheet;
  if (el('exportTimingCsvBtn')) el('exportTimingCsvBtn').onclick = exportTimingCsv;
  renderStandbyMatrix();
  if (el('tallyBtn')) {
    el('tallyBtn').onclick = () => {
      el('toolsDrawer').classList.remove('open');
      if (el('tallyOverlay')) el('tallyOverlay').classList.add('open');
      updateTallyOverlay();
    };
  }
  if (el('tallyCloseBtn')) {
    el('tallyCloseBtn').onclick = () => { if (el('tallyOverlay')) el('tallyOverlay').classList.remove('open'); };
  }
  if (el('tallyDeptSelect')) {
    el('tallyDeptSelect').onchange = () => {
      setDeptFilter(el('tallyDeptSelect').value || 'ALL');
      renderAll();
    };
  }
  if (el('tallyDimBtn')) {
    el('tallyDimBtn').onclick = () => {
      const ov = el('tallyOverlay');
      if (ov) el('tallyDimBtn').classList.toggle('active-pill', ov.classList.toggle('dimmed'));
    };
  }
  if (el('tallyAckBtn')) {
    el('tallyAckBtn').onclick = () => {
      const dept = deptFilter || 'ALL';
      const matchCue = (c) => dept === 'ALL' || String(c.dept || '').toUpperCase() === String(dept).toUpperCase();
      const cur = getCurrentLine();
      const curCues = (cur && Array.isArray(cur.cues) ? cur.cues : []).filter((c) => !state.ackedCues.includes(c.id) && matchCue(c));
      if (curCues.length) {
        curCues.forEach((c) => toggleCueFlag('ACK', c.id));
        toast('Выполнение подтверждено OK');
      } else {
        const curIdx = getLineIndexById(state.currentLineId);
        for (let i = curIdx + 1; i < Math.min(state.script.length, curIdx + 5); i++) {
          const l = state.script[i];
          if (!l || state.skippedLines.includes(l.id)) continue;
          const found = (l.cues || []).filter((c) => !state.ackedCues.includes(c.id) && matchCue(c));
          if (found.length) {
            found.forEach((c) => toggleCueFlag('STANDBY', c.id));
            toast('Готовность цеха подтверждена OK');
            break;
          }
        }
      }
      updateTallyOverlay();
    };
  }
  if (el('pocketLockToolsBtn')) {
    el('pocketLockToolsBtn').onclick = () => {
      el('toolsDrawer').classList.remove('open');
      if (el('pocketLockBtn')) el('pocketLockBtn').click();
    };
  }
  if (el('stopAiToolsBtn')) {
    el('stopAiToolsBtn').onclick = () => {
      el('toolsDrawer').classList.remove('open');
      setControlMode('PAUSED');
    };
  }
  let stageMonitorScale = 1.0;
  if (el('stageFontDecBtn')) {
    el('stageFontDecBtn').onclick = () => {
      stageMonitorScale = Math.max(0.7, Number((stageMonitorScale - 0.1).toFixed(2)));
      if (el('stageMonitorCurrent')) el('stageMonitorCurrent').style.fontSize = `calc(clamp(28px, 4.8vw, 62px) * ${stageMonitorScale})`;
    };
  }
  if (el('stageFontIncBtn')) {
    el('stageFontIncBtn').onclick = () => {
      stageMonitorScale = Math.min(1.6, Number((stageMonitorScale + 0.1).toFixed(2)));
      if (el('stageMonitorCurrent')) el('stageMonitorCurrent').style.fontSize = `calc(clamp(28px, 4.8vw, 62px) * ${stageMonitorScale})`;
    };
  }
  if (el('stageMirrorBtn')) {
    el('stageMirrorBtn').onclick = () => {
      const ov = el('stageMonitorOverlay');
      if (ov) el('stageMirrorBtn').classList.toggle('active-pill', ov.classList.toggle('mirrored'));
    };
  }
  if (el('stageMonitorBtn')) {
    el('stageMonitorBtn').onclick = () => {
      el('toolsDrawer').classList.remove('open');
      if (el('stageMonitorOverlay')) el('stageMonitorOverlay').classList.add('open');
      updateStageMonitor();
    };
  }
  if (el('stageMonitorCloseBtn')) {
    el('stageMonitorCloseBtn').onclick = () => { if (el('stageMonitorOverlay')) el('stageMonitorOverlay').classList.remove('open'); };
  }
  if (el('rehearsalToggleBtn')) {
    el('rehearsalToggleBtn').onclick = () => {
      rehearsalMode = !rehearsalMode;
      el('rehearsalToggleBtn').innerHTML = rehearsalMode
        ? '<svg class="ic"><use href="#ic-clock"/></svg> Репетиция: ЗАПИСЬ'
        : '<svg class="ic"><use href="#ic-clock"/></svg> Репетиция: ВЫКЛ';
      el('rehearsalToggleBtn').classList.toggle('active-pill', rehearsalMode);
      toast(rehearsalMode ? 'Режим репетиции включён: длительность реплик сохраняется.' : 'Режим репетиции выключен.');
    };
  }
  if (el('newShowRunBtn')) {
    el('newShowRunBtn').onclick = () => {
      if (!canControlShow()) { toast('Только ведущий может сбросить прогон.'); return; }
      showRunning = false;
      showElapsedCarry = 0;
      showStartedAt = 0;
      state.ackedCues = [];
      state.standbyReady = [];
      state.firedCues = [];
      locallyAlertedCues.clear();
      if (state.script.length) jumpToLine(state.script[0].id, true, false);
      toast('Новый прогон: таймер и метки сброшены на старт.');
    };
  }
  if (el('hardOutInput')) {
    el('hardOutInput').value = hardOutTime || '';
    el('hardOutInput').onchange = () => {
      hardOutTime = el('hardOutInput').value || '';
      safeLsSet(getHardOutKey(), hardOutTime);
      updateShowEtaDisplay();
    };
  }
  if (el('hardOutClearBtn')) {
    el('hardOutClearBtn').onclick = () => {
      hardOutTime = '';
      if (el('hardOutInput')) el('hardOutInput').value = '';
      localStorage.removeItem(getHardOutKey());
      updateShowEtaDisplay();
    };
  }
  if (el('sendStagePromptBtn')) {
    el('sendStagePromptBtn').onclick = () => {
      const txt = (el('stagePromptInput') ? el('stagePromptInput').value : '').trim();
      if (!txt) return;
      activeStagePrompt = { text: txt, ts: Date.now() };
      updateStageMonitor();
      publishRoomEvent('stage_prompt', { text: txt, ts: Date.now(), from: cfg.userName || 'Режиссёр' });
      toast(`На монитор сцены: ${txt}`);
    };
  }

  // Часы шоу
  el('showClocksBtn').onclick = () => {
    if (!canControlShow()) return;
    if (!showRunning) {
      showRunning = true;
      showStartedAt = Date.now();
      toast('Таймер шоу запущен.');
    } else {
      showElapsedCarry += Date.now() - showStartedAt;
      showRunning = false;
      toast('Таймер шоу на паузе (двойной клик для сброса).');
    }
  };
  el('showClocksBtn').ondblclick = () => {
    if (!canControlShow()) return;
    showRunning = false; showStartedAt = 0; showElapsedCarry = 0;
    el('showElapsed').textContent = '+00:00';
    toast('Таймер шоу сброшен.');
  };

  el('btnModeSolo').onclick = () => { cfg.appMode = 'SOLO'; saveCfg(); applyAppModeUI(); connectSync(); toast('Режим «1 устройство (Solo)» — всё локально.'); };
  el('btnModeTeam').onclick = () => { cfg.appMode = 'TEAM'; saveCfg(); applyAppModeUI(); connectSync(); toast('Режим «Команда» — синхронизация, рация и роли активны.'); };

  el('unlockAudioBtn').onclick = unlockAudioAndWake;
  el('listenBtn').onclick = () => toggleListening(false);
  el('audioRackBtn').onclick = openAudioRackModal;
  el('calibrateNoiseBtn').onclick = startNoiseCalibration;
  el('rackCalibrateBtn').onclick = () => { closeModal('audioRackModal'); startNoiseCalibration(); };
  el('checkAiNowBtn').onclick = () => runTier2AiCheck(false);
  el('eventsBtn').onclick = openEventsModal;
  el('settingsBtn').onclick = openSettingsModal;

  el('soundcheckRackBtn').onclick = () => { closeModal('audioRackModal'); openSoundcheckModal(); };
  el('soundcheckSettingsBtn').onclick = () => { closeModal('settingsModal'); openSoundcheckModal(); };
  el('scAudioBtn').onclick = runSoundcheckAudio;
  el('scWakeBtn').onclick = runSoundcheckWake;
  el('scCloudBtn').onclick = runSoundcheckCloud;
  el('scSimGoBtn').onclick = () => {
    playTone('go');
    flashScreen('cue');
    toast(' СИМУЛЯЦИЯ GO [Свет]: Тестовый световой переход', 4000);
  };
  el('scRunAllBtn').onclick = async () => {
    await runSoundcheckAudio();
    await runSoundcheckWake();
    await runSoundcheckCloud();
  };

  el('rackGain').oninput = (e) => {
    const v = Number(e.target.value);
    el('rackGainVal').textContent = `${v > 0 ? '+' : ''}${v} дБ`;
    if (gainNode) gainNode.gain.value = Math.pow(10, v / 20);
  };
  el('rackVad').oninput = (e) => {
    const v = Number(e.target.value);
    el('rackVadVal').textContent = `${v}%`;
    el('vuThresh').style.left = `${v}%`;
  };
  if (el('rackStudioTabs')) {
    el('rackStudioTabs').onclick = (e) => {
      const btn = e.target.closest('[data-rack-tab]');
      if (!btn) return;
      const tab = btn.dataset.rackTab;
      document.querySelectorAll('#rackStudioTabs .studio-tab').forEach((t) => t.classList.toggle('active', t.dataset.rackTab === tab));
      document.querySelectorAll('#audioRackModal .studio-pane').forEach((p) => p.classList.toggle('active', p.dataset.rackPane === tab));
    };
  }
  if (el('rackHpfHz')) el('rackHpfHz').oninput = (e) => { el('rackHpfVal').textContent = `${e.target.value} Гц`; };
  if (el('rackPresenceDb')) el('rackPresenceDb').oninput = (e) => { el('rackPresenceVal').textContent = `+${e.target.value} дБ`; };
  if (el('rackAutoThreshold')) el('rackAutoThreshold').oninput = (e) => { el('rackThreshVal').textContent = Number(e.target.value).toFixed(2); };
  if (el('rackHandoffPct')) el('rackHandoffPct').oninput = (e) => { el('rackHandoffVal').textContent = `${e.target.value}%`; };
  if (el('syncNowBtn')) {
    el('syncNowBtn').onclick = () => {
      flushMqttOutbox();
      if (cfg.appMode === 'TEAM' && !cfg.supabaseUrl) startMqttRelaySync();
      toast('Синхронизация запущена.', 2200);
    };
  }
  el('rackRefreshDevsBtn').onclick = () => populateAudioDevices(true);
  if (el('micSourceChip')) el('micSourceChip').onclick = openAudioRackModal;
  if (el('rackProfile')) el('rackProfile').onchange = updateMixerSpeechHint;
  if (el('rackChannel')) el('rackChannel').onchange = updateMixerSpeechHint;
  if (el('rackEngine')) el('rackEngine').onchange = updateMixerSpeechHint;
  if (el('takeoverMicDeviceBtn')) {
    el('takeoverMicDeviceBtn').onclick = async () => {
      closeModal('audioRackModal');
      if (!isListening) await toggleListening(true);
      else toast('Это устройство уже принимает звук.', 2400);
    };
  }
  if (el('scOpenMicTestBtn')) {
    el('scOpenMicTestBtn').onclick = () => { closeModal('soundcheckModal'); openAudioRackModal(); };
  }

  let micTestUrl = '';
  let micTestRunning = false;
  let liveMonitorCtx = null;
  let liveMonitorStream = null;
  let liveMonitorOn = false;
  let liveMonitorStarting = false;

  function stopLiveMonitor() {
    liveMonitorOn = false;
    if (liveMonitorStream) { liveMonitorStream.getTracks().forEach((t) => t.stop()); liveMonitorStream = null; }
    if (liveMonitorCtx) { try { liveMonitorCtx.close(); } catch {} liveMonitorCtx = null; }
    if (el('micLiveMonitorBtn')) {
      el('micLiveMonitorBtn').textContent = ' Мониторинг: ВЫКЛ';
      el('micLiveMonitorBtn').className = '';
    }
  }

  async function populateOutputDevices() {
    const sel = el('micTestOutputSelect');
    if (!sel || !navigator.mediaDevices?.enumerateDevices) return;
    try {
      const devs = await navigator.mediaDevices.enumerateDevices();
      const prev = sel.value;
      sel.innerHTML = '<option value="">Вывод звука: системный по умолчанию</option>';
      devs.filter((d) => d.kind === 'audiooutput').forEach((d) => {
        const opt = document.createElement('option');
        opt.value = d.deviceId;
        opt.textContent = `Вывод: ${d.label || 'Динамик / Наушники #' + sel.options.length}`;
        sel.appendChild(opt);
      });
      if (prev && Array.from(sel.options).some((o) => o.value === prev)) sel.value = prev;
    } catch {}
  }

  if (el('micTestOutputSelect')) {
    el('micTestOutputSelect').onchange = async () => {
      const aud = el('micTestAudio');
      if (aud && typeof aud.setSinkId === 'function') {
        try { await aud.setSinkId(el('micTestOutputSelect').value || ''); } catch {}
      }
    };
  }

  if (el('micTestRecBtn')) {
    el('micTestRecBtn').onclick = async () => {
      if (micTestRunning) return;
      micTestRunning = true;
      const btn = el('micTestRecBtn');
      const st = el('micTestStatus');
      const aud = el('micTestAudio');
      const playBtn = el('micTestPlayBtn');
      btn.disabled = true;
      st.textContent = 'Запись теста (5 сек)… говорите в микрофон/пульт';
      let tempStream = null;
      let tempCtx = null;
      try {
        await populateOutputDevices();
        const devId = el('rackDevice') ? el('rackDevice').value : cfg.micDeviceId;
        const prof = el('rackProfile') ? el('rackProfile').value : cfg.audioProfile;
        const isMix = prof === 'MIXER_LINE';
        const chVal = el('rackChannel') ? el('rackChannel').value : cfg.audioChannel;
        const trimDb = el('rackGain') ? Number(el('rackGain').value) : (Number(cfg.inputGainDb) || 0);
        tempStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            deviceId: devId ? { exact: devId } : undefined,
            echoCancellation: !isMix,
            noiseSuppression: prof === 'HALL_MIC',
            autoGainControl: prof === 'HALL_MIC',
            channelCount: isMix ? { ideal: 16 } : { ideal: 1 }
          }
        });
        tempCtx = new (window.AudioContext || window.webkitAudioContext)();
        const src = tempCtx.createMediaStreamSource(tempStream);
        let node = src;
        if (chVal && (chVal.startsWith('CH:') || chVal.startsWith('PAIR:'))) {
          const chCount = Math.max(2, src.channelCount || 2);
          const spl = tempCtx.createChannelSplitter(chCount);
          const mrg = tempCtx.createChannelMerger(1);
          src.connect(spl);
          const idx = Math.min(chCount - 1, Math.max(0, parseInt(chVal.replace(/^(CH:|PAIR:)/, ''), 10) || 0));
          spl.connect(mrg, idx, 0);
          node = mrg;
        }
        const g = tempCtx.createGain();
        g.gain.value = Math.pow(10, trimDb / 20);
        node.connect(g);
        const dest = tempCtx.createMediaStreamDestination();
        g.connect(dest);

        const chunks = [];
        const mr = new MediaRecorder(dest.stream);
        mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) chunks.push(ev.data); };
        mr.onstop = async () => {
          if (micTestUrl) URL.revokeObjectURL(micTestUrl);
          const blob = new Blob(chunks, { type: mr.mimeType || 'audio/webm' });
          micTestUrl = URL.createObjectURL(blob);
          if (aud) {
            aud.src = micTestUrl;
            aud.style.display = 'block';
            if (el('micTestOutputSelect')?.value && typeof aud.setSinkId === 'function') {
              try { await aud.setSinkId(el('micTestOutputSelect').value); } catch {}
            }
          }
          if (playBtn) playBtn.disabled = false;
          st.textContent = `OK Записано (${(blob.size / 1024).toFixed(0)} КБ) — нажмите «Прослушать»`;
          if (tempStream) tempStream.getTracks().forEach((t) => t.stop());
          if (tempCtx) { try { tempCtx.close(); } catch {} }
          micTestRunning = false;
          btn.disabled = false;
        };
        mr.start();
        setTimeout(() => { if (mr.state !== 'inactive') mr.stop(); }, 5000);
      } catch (e) {
        st.textContent = 'Ошибка записи: ' + e.message;
        if (tempStream) tempStream.getTracks().forEach((t) => t.stop());
        if (tempCtx) { try { tempCtx.close(); } catch {} }
        micTestRunning = false;
        btn.disabled = false;
      }
    };
  }

  if (el('micTestPlayBtn')) {
    el('micTestPlayBtn').onclick = () => {
      const aud = el('micTestAudio');
      if (aud && micTestUrl) { aud.currentTime = 0; aud.play().catch(() => {}); }
    };
  }

  if (el('micLiveMonitorBtn')) {
    el('micLiveMonitorBtn').onclick = async () => {
      if (liveMonitorOn) { stopLiveMonitor(); return; }
      if (liveMonitorStarting) return;
      liveMonitorStarting = true;
      try {
        const devId = el('rackDevice') ? el('rackDevice').value : cfg.micDeviceId;
        const prof = el('rackProfile') ? el('rackProfile').value : cfg.audioProfile;
        const isMix = prof === 'MIXER_LINE';
        const chVal = el('rackChannel') ? el('rackChannel').value : cfg.audioChannel;
        liveMonitorStream = await navigator.mediaDevices.getUserMedia({
          audio: { deviceId: devId ? { exact: devId } : undefined, echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: isMix ? { ideal: 16 } : { ideal: 1 } }
        });
        if (!el('audioRackModal')?.classList.contains('open')) {
          stopLiveMonitor();
          return;
        }
        liveMonitorCtx = new (window.AudioContext || window.webkitAudioContext)();
        const outSink = el('micTestOutputSelect') ? el('micTestOutputSelect').value : '';
        if (outSink && typeof liveMonitorCtx.setSinkId === 'function') {
          try { await liveMonitorCtx.setSinkId(outSink); } catch {}
        }
        if (liveMonitorCtx.state === 'suspended') {
          try { await liveMonitorCtx.resume(); } catch {}
        }
        const src = liveMonitorCtx.createMediaStreamSource(liveMonitorStream);
        let node = src;
        if (chVal && chVal.startsWith('CH:')) {
          const chCount = Math.max(2, src.channelCount || 2);
          const spl = liveMonitorCtx.createChannelSplitter(chCount);
          const mrg = liveMonitorCtx.createChannelMerger(1);
          src.connect(spl);
          spl.connect(mrg, Math.min(chCount - 1, Math.max(0, parseInt(chVal.slice(3), 10) || 0)), 0);
          node = mrg;
        }
        const lim = liveMonitorCtx.createDynamicsCompressor();
        lim.threshold.value = -12; lim.ratio.value = 12;
        node.connect(lim);
        lim.connect(liveMonitorCtx.destination);
        liveMonitorOn = true;
        el('micLiveMonitorBtn').textContent = ' Мониторинг: ВКЛ (наушники!)';
        el('micLiveMonitorBtn').className = 'warn';
      } catch (e) {
        stopLiveMonitor();
        toast('Не удалось включить мониторинг: ' + e.message);
      } finally {
        liveMonitorStarting = false;
      }
    };
  }
  el('saveAudioRackBtn').onclick = async () => {
    const prevBroker = Number(cfg.preferredBrokerIdx || 0);
    cfg.audioProfile = el('rackProfile').value;
    cfg.micDeviceId = el('rackDevice').value;
    cfg.audioChannel = el('rackChannel').value;
    cfg.inputGainDb = Number(el('rackGain').value) || 0;
    cfg.vadThreshold = Number(el('rackVad').value) || 45;
    if (el('rackHpfHz')) cfg.hpfHz = Number(el('rackHpfHz').value) || 220;
    if (el('rackPresenceDb')) cfg.presenceDb = Number(el('rackPresenceDb').value) || 0;
    if (el('rackAutoAdaptHall')) cfg.autoAdaptHall = el('rackAutoAdaptHall').checked;
    cfg.recognitionEngine = el('rackEngine').value;
    cfg.strictHallMode = el('rackStrictMode').checked;
    cfg.compressorEnabled = el('rackCompressor').checked;
    if (el('rackAutoThreshold')) cfg.autoThreshold = Number(el('rackAutoThreshold').value) || 0.72;
    if (el('rackCooldownSec')) cfg.cooldownSec = Math.max(0, Number(el('rackCooldownSec').value) || 0);
    if (el('rackHandoffPct')) cfg.handoffPct = Number(el('rackHandoffPct').value) || 65;
    if (el('rackImprovMode')) cfg.improvMode = el('rackImprovMode').checked;
    if (el('rackWatchdog')) cfg.watchdogEnabled = el('rackWatchdog').checked;
    if (el('syncBrokerSelect')) cfg.preferredBrokerIdx = Number(el('syncBrokerSelect').value) || 0;
    saveCfg();
    if (el('audioProfilePill')) el('audioProfilePill').textContent = PROFILE_LABELS[cfg.audioProfile] || ' Зал';
    updateMicSourceChip();
    closeModal('audioRackModal');
    if (cfg.preferredBrokerIdx !== prevBroker && cfg.appMode === 'TEAM' && !cfg.supabaseUrl) {
      mqttBrokerIdx = cfg.preferredBrokerIdx;
      startMqttRelaySync();
    }
    if (isListening) {
      stopListening(false);
      await toggleListening(true);
    } else {
      toast('Студийные настройки сохранены.');
    }
  };

  el('scriptBtn').onclick = () => {
    el('scriptPasteArea').value = state.script.map((l) => {
      const prefix = l.isHeader ? '# ' : (l.speaker ? `**${l.speaker}:** ` : '');
      const bTag = l.blockType && l.blockType !== 'DIALOGUE' ? ` [${l.blockType}${l.durationSec ? ': ' + l.durationSec : ''}]` : '';
      const eTag = l.exitPhrase ? ` [EXIT: "${l.exitPhrase}"]` : '';
      const cTags = (l.cues || []).map((c) => `[${DEPT_LABELS[c.dept] === 'Видео / LED' ? 'ВИДЕО' : DEPT_LABELS[c.dept].toUpperCase()}: ${c.text}]`).join(' ');
      return (cTags ? cTags + '\n' : '') + prefix + l.text + bTag + eTag;
    }).join('\n\n');
    openModal('scriptModal');
  };

  el('insertTemplateBtn').onclick = () => {
    el('scriptPasteArea').value = TEMPLATE_SCRIPT_TEXT;
    toast('Шаблон концерта вставлен — отредактируйте и нажмите «Применить сценарий».');
  };

  function updateSilentBtnUI() {
    el('silentToggleBtn').innerHTML = cfg.silentMode ? '<svg class="ic"><use href="#ic-bell-off"/></svg> Тихий' : '<svg class="ic"><use href="#ic-bell"/></svg> Звук';
    el('silentToggleBtn').className = cfg.silentMode ? 'active-pill' : 'warn';
  }
  el('silentToggleBtn').onclick = () => {
    cfg.silentMode = !cfg.silentMode;
    saveCfg();
    updateSilentBtnUI();
    toast(cfg.silentMode ? 'Тихий режим включён — все звуки отключены.' : 'Звуковые сигналы включены.');
  };
  updateSilentBtnUI();

  function syncLayoutModalUI() {
    const lay = { ...DEFAULT_CFG.layout, ...(cfg.layout || {}) };
    if (el('layLeftWidth')) {
      el('layLeftWidth').value = lay.leftWidth;
      el('layLeftWidthVal').textContent = `${lay.leftWidth}px`;
      el('layShowLeft').checked = lay.showLeft !== false;
      el('layRightWidth').value = lay.rightWidth;
      el('layRightWidthVal').textContent = `${lay.rightWidth}px`;
      el('layShowRight').checked = lay.showRight !== false;
      if (el('layTopHeight')) {
        const th = Number(lay.topHeight) || 0;
        el('layTopHeight').value = th;
        el('layTopHeightVal').textContent = th >= 72 ? `${th}px` : 'Авто';
      }
      el('layScriptMaxW').value = lay.scriptMaxW || 1400;
      el('layScriptMaxWVal').textContent = (lay.scriptMaxW || 1400) >= 1360 ? 'Во всю ширину' : `${lay.scriptMaxW}px`;
      el('layFontScale').value = cfg.fontScale || 15.5;
      el('layFontScaleVal').textContent = `${cfg.fontScale || 15.5}px`;
      el('layDensity').value = lay.density || 'normal';
      el('layShowInlineCues').checked = lay.showInlineCues !== false;
      el('layTabletSplit').checked = Boolean(lay.tabletSplit);
    }
  }

  function openLayoutModal() {
    syncLayoutModalUI();
    openModal('layoutModal');
  }

  if (el('hwSafetyPill')) {
    el('hwSafetyPill').onclick = (e) => {
      e.stopPropagation();
      if (e.shiftKey && hwSafetyMode === 'ARMED') { setBridgeMode('SAFE'); return; }
      el('hwSafetyPopover')?.classList.toggle('open');
    };
  }
  document.addEventListener('click', (e) => {
    const pop = el('hwSafetyPopover');
    if (pop && pop.classList.contains('open') && !pop.contains(e.target) && e.target !== el('hwSafetyPill') && !el('hwSafetyPill')?.contains(e.target)) {
      pop.classList.remove('open');
    }
  });
  if (el('hwModeSafeBtn')) el('hwModeSafeBtn').onclick = () => { setBridgeMode('SAFE'); el('hwSafetyPopover')?.classList.remove('open'); };
  if (el('hwModeDryBtn')) el('hwModeDryBtn').onclick = () => { setBridgeMode('DRY_RUN'); el('hwSafetyPopover')?.classList.remove('open'); };
  if (el('hwPanicBtn')) el('hwPanicBtn').onclick = () => { sendBridgePanic(); el('hwSafetyPopover')?.classList.remove('open'); };
  if (el('hwArmHoldBtn')) {
    let armTimer = null;
    const startHold = (e) => {
      e.preventDefault();
      el('hwArmHoldBtn').classList.add('holding');
      armTimer = setTimeout(() => {
        el('hwArmHoldBtn').classList.remove('holding');
        setBridgeMode('ARMED');
        el('hwSafetyPopover')?.classList.remove('open');
      }, 1200);
    };
    const cancelHold = () => {
      if (armTimer) { clearTimeout(armTimer); armTimer = null; }
      el('hwArmHoldBtn').classList.remove('holding');
    };
    el('hwArmHoldBtn').addEventListener('pointerdown', startHold);
    el('hwArmHoldBtn').addEventListener('pointerup', cancelHold);
    el('hwArmHoldBtn').addEventListener('pointerleave', cancelHold);
    el('hwArmHoldBtn').addEventListener('pointercancel', cancelHold);
  }
  if (el('bridgeConnectBtn')) {
    el('bridgeConnectBtn').onclick = () => {
      if (el('rackBridgeUrl')) cfg.bridgeUrl = el('rackBridgeUrl').value.trim() || 'ws://127.0.0.1:8765/bridge';
      if (el('rackBridgeToken')) cfg.bridgeToken = el('rackBridgeToken').value.trim();
      saveCfg();
      connectStudioBridge();
    };
  }
  if (el('deptCueHwTestBtn')) {
    el('deptCueHwTestBtn').onclick = () => {
      const target = el('deptCueHwTarget')?.value || 'NONE';
      const cmd = el('deptCueHwCmd')?.value.trim() || '';
      if (target === 'NONE' || !cmd) { toast('Выберите систему и введите команду.'); return; }
      if (hwSafetyMode === 'SAFE') {
        if (el('deptCueHwTestStatus')) el('deptCueHwTestStatus').textContent = 'SAFE: команда валидна (не отправлена)';
        return;
      }
      sendBridgeExecCue({ id: 'test', hwAction: { target, cmd, mode: 'confirm' } }, 'MANUAL_TEST');
    };
  }

  if (el('layoutBtn')) el('layoutBtn').onclick = openLayoutModal;
  if (el('layoutToolsBtn')) el('layoutToolsBtn').onclick = () => { el('toolsDrawer').classList.remove('open'); openLayoutModal(); };

  if (el('layLeftWidth')) {
    const updateLay = (mutator) => {
      cfg.layout = { ...DEFAULT_CFG.layout, ...(cfg.layout || {}) };
      mutator(cfg.layout);
      saveCfg();
      applyLayoutPrefs();
      syncLayoutModalUI();
    };
    el('layLeftWidth').oninput = (e) => updateLay((l) => { l.leftWidth = Number(e.target.value) || 250; });
    el('layShowLeft').onchange = (e) => updateLay((l) => { l.showLeft = e.target.checked; });
    el('layRightWidth').oninput = (e) => updateLay((l) => { l.rightWidth = Number(e.target.value) || 340; });
    el('layShowRight').onchange = (e) => updateLay((l) => { l.showRight = e.target.checked; });
    el('layScriptMaxW').oninput = (e) => updateLay((l) => { l.scriptMaxW = Number(e.target.value) || 1400; });
    if (el('layTopHeight')) el('layTopHeight').oninput = (e) => updateLay((l) => { l.topHeight = Number(e.target.value) || 0; });
    el('layFontScale').oninput = (e) => {
      cfg.fontScale = Number(e.target.value) || 15.5;
      saveCfg();
      applyFontScale();
      syncLayoutModalUI();
    };
    el('layDensity').onchange = (e) => updateLay((l) => { l.density = e.target.value; });
    el('layShowInlineCues').onchange = (e) => updateLay((l) => { l.showInlineCues = e.target.checked; });
    el('layTabletSplit').onchange = (e) => updateLay((l) => { l.tabletSplit = e.target.checked; });
    el('layResetBtn').onclick = () => {
      cfg.layout = { ...DEFAULT_CFG.layout };
      cfg.fontScale = 15.5;
      saveCfg();
      applyFontScale();
      applyLayoutPrefs();
      syncLayoutModalUI();
      toast('Настройки ширины и вида сброшены.');
    };
    document.querySelectorAll('[data-layout-preset]').forEach((btn) => {
      btn.onclick = () => {
        const p = btn.dataset.layoutPreset;
        updateLay((l) => {
          if (p === 'standard') Object.assign(l, DEFAULT_CFG.layout);
          else if (p === 'max_script') Object.assign(l, { showLeft: false, showRight: false, scriptMaxW: 1120, density: 'normal' });
          else if (p === 'walkie_focus') Object.assign(l, { showLeft: false, showRight: true, rightWidth: 460, scriptMaxW: 1400, density: 'compact' });
        });
      };
    });
  }

  function exportShowReport() {
    const totalMs = showElapsedCarry + (showRunning ? Date.now() - showStartedAt : 0);
    const totalMin = Math.floor(totalMs / 60000);
    const totalSec = Math.floor((totalMs % 60000) / 1000);
    const lines = [
      `StageSync Pro v${APP_VERSION} — Отчёт мероприятия`,
      `Мероприятие: ${state.title} (комната ${state.code})`,
      `Дата формирования: ${new Date().toLocaleString('ru-RU')}`,
      `Длительность по таймеру шоу: ${String(totalMin).padStart(2, '0')}:${String(totalSec).padStart(2, '0')}`,
      `Текущая строка: Q${String(getLineIndexById(state.currentLineId) + 1).padStart(3, '0')} / ${state.script.length}`,
      `Снятые строки: ${state.skippedLines.length ? state.skippedLines.join(', ') : 'нет'}`,
      ``,
      `--- Фактическое время прохождения этапов ---`,
    ];
    if (stageTimings.size) {
      stageTimings.forEach((v, id) => {
        lines.push(`${new Date(v.enteredAt).toLocaleTimeString('ru-RU')} — #${id} ${v.title}`);
      });
    } else {
      lines.push('(Переходов по этапам ещё не зафиксировано)');
    }
    lines.push('', `--- Лог сообщений рации (${state.messages.length}) ---`);
    state.messages.forEach((m) => {
      const acks = (m.acked_by || []).map((a) => `${DEPT_LABELS[a.role] || a.role}:${a.name}`).join(', ');
      lines.push(`[${new Date(m.created_at).toLocaleTimeString('ru-RU')}] ${m.sender_name} -> ${DEPT_LABELS[m.target_role] || m.target_role}: ${m.text_content}${acks ? ` [Приняли: ${acks}]` : ''}`);
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stagesync-report-${state.code}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Отчёт мероприятия скачан.');
  }
  function downloadJsonLog() {
    const payload = {
      app: `StageSync Pro v${APP_VERSION}`,
      room: state.code,
      title: state.title,
      exportedAt: new Date().toISOString(),
      audioProfile: cfg.audioProfile,
      contextAliases: getRoomContextAliases(),
      events: showLogEvents,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stagesync-log-${state.code}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('JSON-лог для улучшения ИИ скачан.');
  }

  const DRIVE_TRAINING_FOLDER_URL = 'https://drive.google.com/drive/folders/1N4OtsFhzYif-psfDD9SW-vCbdkGKeanR';
  let trainingDbPromise = null;
  let trainingMediaRec = null;
  let linkedTrainingDirHandle = null;

  function openTrainingDb() {
    if (trainingDbPromise) return trainingDbPromise;
    trainingDbPromise = new Promise((resolve, reject) => {
      if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
      const req = indexedDB.open('StageSyncTrainingDB', 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains('audio_chunks')) db.createObjectStore('audio_chunks', { keyPath: 'id', autoIncrement: true });
        if (!db.objectStoreNames.contains('telemetry')) db.createObjectStore('telemetry', { keyPath: 'id', autoIncrement: true });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return trainingDbPromise;
  }

  const TRAINING_MAX_CHUNKS = 60;
  const TRAINING_MAX_BYTES = 40 * 1024 * 1024;
  const TRAINING_MAX_TELEMETRY = 4000;

  async function pruneTrainingStoreFifo(db, storeName, maxCount, maxBytes = 0) {
    return new Promise((res) => {
      try {
        const tx = db.transaction(storeName, 'readwrite');
        const store = tx.objectStore(storeName);
        const allReq = store.getAll();
        allReq.onsuccess = () => {
          const rows = allReq.result || [];
          let totalBytes = maxBytes > 0 ? rows.reduce((s, r) => s + (r.size || 0), 0) : 0;
          let count = rows.length;
          let idx = 0;
          while (idx < rows.length && (count > maxCount || (maxBytes > 0 && totalBytes > maxBytes))) {
            const victim = rows[idx++];
            if (victim && victim.id !== undefined) {
              store.delete(victim.id);
              count--;
              if (maxBytes > 0) totalBytes -= (victim.size || 0);
            }
          }
        };
        tx.oncomplete = res;
        tx.onerror = res;
      } catch { res(); }
    });
  }

  async function saveTrainingAudioChunk(blob, mime) {
    if (!blob || blob.size < 512) return;
    const ts = Date.now();
    const rec = { ts, room: state.code, mime: mime || blob.type || 'audio/webm', size: blob.size, blob };
    try {
      const db = await openTrainingDb();
      await new Promise((res, rej) => {
        const tx = db.transaction('audio_chunks', 'readwrite');
        tx.objectStore('audio_chunks').add(rec);
        tx.oncomplete = res;
        tx.onerror = () => rej(tx.error);
      });
      await pruneTrainingStoreFifo(db, 'audio_chunks', TRAINING_MAX_CHUNKS, TRAINING_MAX_BYTES);
    } catch {}
    if (linkedTrainingDirHandle) {
      try {
        const ext = (rec.mime || '').includes('mp4') ? 'm4a' : 'webm';
        const fh = await linkedTrainingDirHandle.getFileHandle(`stagesync_${state.code}_${ts}.${ext}`, { create: true });
        const wr = await fh.createWritable();
        await wr.write(blob);
        await wr.close();
      } catch {}
    }
    refreshTrainingStatsBadge();
  }

  async function recordTrainingTelemetry(extra = {}) {
    if (cfg.recordTrainingData === false) return;
    const curLine = getCurrentLine();
    const entry = {
      ts: Date.now(),
      room: state.code,
      lineId: extra.lineId != null ? extra.lineId : state.currentLineId,
      expectedText: curLine ? curLine.text : '',
      heardInterim: liveInterim || '',
      heardFinal: lastRecognizedPhrase || '',
      vadClass: vadAudioClass,
      dbfs: currentDbVal,
      liveWps: Number(liveWordsPerSec.toFixed(2)),
      ...extra
    };
    try {
      const db = await openTrainingDb();
      await new Promise((res) => {
        const tx = db.transaction('telemetry', 'readwrite');
        tx.objectStore('telemetry').add(entry);
        tx.oncomplete = res;
        tx.onerror = res;
      });
      await pruneTrainingStoreFifo(db, 'telemetry', TRAINING_MAX_TELEMETRY, 0);
    } catch {}
    if (linkedTrainingDirHandle && (extra.aiDecision || extra.manualCorrection)) {
      try {
        const fh = await linkedTrainingDirHandle.getFileHandle(`stagesync_telemetry_${state.code}.jsonl`, { create: true });
        const file = await fh.getFile();
        const wr = await fh.createWritable({ keepExistingData: true });
        await wr.seek(file.size);
        await wr.write(JSON.stringify(entry) + '\n');
        await wr.close();
      } catch {}
    }
  }

  function startTrainingRecorder(stream) {
    stopTrainingRecorder();
    if (cfg.recordTrainingData === false || !stream || typeof MediaRecorder === 'undefined') return;
    const mimes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
    const mimeType = mimes.find((m) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
    try {
      trainingMediaRec = new MediaRecorder(stream, mimeType ? { mimeType, audioBitsPerSecond: 32000 } : { audioBitsPerSecond: 32000 });
      trainingMediaRec.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 512) saveTrainingAudioChunk(ev.data, trainingMediaRec ? trainingMediaRec.mimeType : mimeType);
      };
      trainingMediaRec.start(60000);
    } catch { trainingMediaRec = null; }
  }

  function stopTrainingRecorder() {
    if (trainingMediaRec) {
      try { if (trainingMediaRec.state !== 'inactive') trainingMediaRec.stop(); } catch {}
      trainingMediaRec = null;
    }
  }

  async function refreshTrainingStatsBadge() {
    const badge = el('trainingStatsBadge');
    if (!badge) return;
    try {
      const db = await openTrainingDb();
      const chunks = await new Promise((res) => {
        const tx = db.transaction('audio_chunks', 'readonly');
        const req = tx.objectStore('audio_chunks').getAll();
        req.onsuccess = () => res(req.result || []);
        req.onerror = () => res([]);
      });
      const roomChunks = window.__StageSyncV16.safety.filterTrainingRecordsByRoom(chunks, state.code);
      const roomBytes = roomChunks.reduce((s, c) => s + (c.size || 0), 0);
      const totalBytes = chunks.reduce((s, c) => s + (c.size || 0), 0);
      badge.textContent = `Комната ${state.code}: ${roomChunks.length} сегм. (${(roomBytes / (1024 * 1024)).toFixed(1)} МБ) · всего ${(totalBytes / (1024 * 1024)).toFixed(1)} МБ`;
    } catch {}
  }

  function learnContextFromLogs() {
    const corrections = showLogEvents.filter((e) => e.meta && e.meta.isAiCorrection && e.meta.heard && e.meta.targetLineId !== undefined);
    if (!corrections.length) {
      toast('Пока нет поправок ИИ с записанной речью для обучения.', 3200);
      return;
    }
    if (!cfg.contextAliases || typeof cfg.contextAliases !== 'object') cfg.contextAliases = {};
    if (!cfg.contextAliases[state.code]) cfg.contextAliases[state.code] = {};
    const roomAliases = cfg.contextAliases[state.code];
    let added = 0;
    corrections.forEach((ev) => {
      const lid = ev.meta.targetLineId;
      const line = state.script.find((l) => l.id === lid);
      const existingLineSet = new Set(tokenize(line ? line.text : ''));
      if (!Array.isArray(roomAliases[lid])) roomAliases[lid] = [];
      const curSet = new Set(roomAliases[lid]);
      tokenize(ev.meta.heard).slice(-8).forEach((tok) => {
        if (tok.length >= 3 && !existingLineSet.has(tok) && !curSet.has(tok) && roomAliases[lid].length < 18) {
          roomAliases[lid].push(tok);
          curSet.add(tok);
          added++;
        }
      });
    });
    saveCfg();
    logShowEvent('CONTEXT_LEARNED', `Выучено новых фраз контекста: ${added}`);
    renderAnalyticsModal();
    toast(added ? `Контекст комнаты обновлён (+${added} фраз для следующих показов).` : 'Все фразы из поправок уже изучены.', 3800);
  }

  function renderAnalyticsModal() {
    const aiAdv = showLogEvents.filter((e) => e.type === 'AI_ADVANCE');
    const manJmp = showLogEvents.filter((e) => e.type === 'MANUAL_JUMP' && e.meta && e.meta.whileListeningAndAuto && !e.meta.isHeader);
    const corrs = showLogEvents.filter((e) => e.meta && e.meta.isAiCorrection);
    const acks = showLogEvents.filter((e) => (e.type === 'CUE_ACK' || e.type === 'CUE_STANDBY_READY') && typeof e.meta?.reactionMs === 'number');
    const clips = showLogEvents.filter((e) => e.type === 'CLIP').length;
    const improvs = showLogEvents.filter((e) => e.type === 'IMPROV_HOLD').length;

    const acc = aiAdv.length ? Math.max(0, Math.round(((aiAdv.length - Math.min(aiAdv.length, corrs.length)) / aiAdv.length) * 100)) : null;
    const totalSteps = aiAdv.length + manJmp.length;
    const autoPct = totalSteps ? Math.round((aiAdv.length / totalSteps) * 100) : null;
    const avgReact = acks.length ? (acks.reduce((s, e) => s + e.meta.reactionMs, 0) / acks.length / 1000).toFixed(1) : null;

    if (el('kpiAiAcc')) el('kpiAiAcc').textContent = acc !== null ? `${acc}%` : '—';
    if (el('kpiAutonomy')) el('kpiAutonomy').textContent = autoPct !== null ? `${autoPct}%` : '—';
    if (el('kpiCrewReact')) el('kpiCrewReact').textContent = avgReact !== null ? `${avgReact}с` : '—';
    if (el('kpiHallStats')) el('kpiHallStats').textContent = `${Math.round(ambientFloorPct)}% / ${improvs} / ${clips}`;
    if (el('trainingRecToggle')) el('trainingRecToggle').checked = cfg.recordTrainingData !== false;
    refreshTrainingStatsBadge();

    const issuesBox = el('analyticsIssuesBox');
    if (issuesBox) {
      if (corrs.length) {
        issuesBox.innerHTML = corrs.slice(-6).reverse().map((c) => {
          const lid = c.meta?.targetLineId ?? c.lineId;
          const h = c.meta?.heard ? ` — «${escapeHtml(c.meta.heard.slice(-52))}»` : '';
          return `<div>• <b>Q${String(lid).padStart(3, '0')}</b>${h}</div>`;
        }).join('');
      } else {
        issuesBox.textContent = 'Пока поправок нет — ИИ идёт точно по сценарию.';
      }
    }
    const aliases = getRoomContextAliases();
    const aliasCount = Object.values(aliases).reduce((s, arr) => s + (Array.isArray(arr) ? arr.length : 0), 0);
    if (el('analyticsAliasCount')) el('analyticsAliasCount').textContent = `Выученных фраз контекста: ${aliasCount}`;

    const tl = el('analyticsTimeline');
    if (tl) {
      tl.innerHTML = '';
      if (!showLogEvents.length) {
        tl.innerHTML = '<div class="hint" style="padding:10px;text-align:center;">Событий пока нет — начните концерт или включите микрофон.</div>';
      } else {
        showLogEvents.slice(-40).reverse().forEach((ev) => {
          const row = document.createElement('div');
          const cls = ev.type === 'CLIP' || ev.type === 'SYNC_LOST' ? ' err' : (ev.type === 'IMPROV_HOLD' || ev.meta?.isAiCorrection ? ' warn' : '');
          row.className = 'log-row' + cls;
          const t = new Date(ev.ts).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
          row.innerHTML = `<span class="log-ts">${t}</span><span class="log-type">${escapeHtml(ev.type)}</span><span>${escapeHtml(ev.actor)}: ${escapeHtml(ev.detail)}</span>`;
          tl.appendChild(row);
        });
      }
    }
    if (el('logRecToggleBtn')) {
      el('logRecToggleBtn').className = showLogEnabled ? 'success' : '';
      el('logRecToggleBtn').textContent = showLogEnabled ? '● REC Запись лога' : '○ Запись на паузе';
    }
  }

  function openAnalyticsModal() {
    renderAnalyticsModal();
    openModal('analyticsModal');
  }
  if (el('exportReportBtn')) el('exportReportBtn').onclick = () => { el('toolsDrawer').classList.remove('open'); el('toolsDrawerBtn').classList.remove('active-pill'); openAnalyticsModal(); };
  if (el('downloadTxtReportBtn')) el('downloadTxtReportBtn').onclick = exportShowReport;
  if (el('downloadJsonLogBtn')) el('downloadJsonLogBtn').onclick = downloadJsonLog;
  if (el('learnContextBtn')) el('learnContextBtn').onclick = learnContextFromLogs;
  if (el('logRecToggleBtn')) el('logRecToggleBtn').onclick = () => { showLogEnabled = !showLogEnabled; renderAnalyticsModal(); };
  async function openQuickStartModal() {
    if (el('qsRoomBadge')) el('qsRoomBadge').textContent = `Комната: ${state.code} · PIN ${state.roomPin || '—'}`;
    if (el('qsCrewCount')) el('qsCrewCount').textContent = `Участников в сети: ${onlinePeersCount}`;
    if (el('qsProfileSelect')) el('qsProfileSelect').value = cfg.audioProfile || 'HALL_MIC';
    if (el('qsAutoAiToggle')) el('qsAutoAiToggle').checked = state.controlMode === 'AI_AUTO';
    if (el('qsBidirToggle')) el('qsBidirToggle').checked = cfg.smartBidirectional !== false;
    if (el('qsSongAutoToggle')) el('qsSongAutoToggle').checked = cfg.songAutoAdvance !== false;
    if (el('qsTrainRecToggle')) el('qsTrainRecToggle').checked = cfg.recordTrainingData !== false;
    await populateAudioDevices(false);
    if (el('qsDeviceSelect') && el('rackDevice')) {
      el('qsDeviceSelect').innerHTML = el('rackDevice').innerHTML;
      el('qsDeviceSelect').value = cfg.micDeviceId || '';
    }
    openModal('quickStartModal');
  }
  if (el('quickStartBtn')) el('quickStartBtn').onclick = openQuickStartModal;
  if (el('quickStartToolsBtn')) el('quickStartToolsBtn').onclick = () => { el('toolsDrawer').classList.remove('open'); openQuickStartModal(); };
  if (el('welcQuickStartBtn')) el('welcQuickStartBtn').onclick = () => {
    cfg.welcomed = true; cfg.role = 'DIRECTOR'; cfg.allowControlOverride = true; saveCfg();
    syncHaStateFromRole(true);
    closeModal('welcomeModal'); updatePermUI(); renderAll(); openQuickStartModal();
  };
  if (el('qsOpenQrBtn')) el('qsOpenQrBtn').onclick = () => { closeModal('quickStartModal'); openShareModal(); };
  if (el('qsOpenScriptBtn')) el('qsOpenScriptBtn').onclick = () => { closeModal('quickStartModal'); el('scriptBtn').click(); };
  if (el('qsMicTestBtn')) el('qsMicTestBtn').onclick = () => { closeModal('quickStartModal'); openAudioRackModal(); };
  if (el('qsCalibBtn')) el('qsCalibBtn').onclick = () => { closeModal('quickStartModal'); startNoiseCalibration(); };
  if (el('quickStartLaunchBtn')) {
    el('quickStartLaunchBtn').onclick = async () => {
      if (el('qsProfileSelect')) cfg.audioProfile = el('qsProfileSelect').value;
      if (el('qsDeviceSelect')) cfg.micDeviceId = el('qsDeviceSelect').value;
      if (el('qsBidirToggle')) cfg.smartBidirectional = el('qsBidirToggle').checked;
      if (el('qsSongAutoToggle')) cfg.songAutoAdvance = el('qsSongAutoToggle').checked;
      if (el('qsTrainRecToggle')) cfg.recordTrainingData = el('qsTrainRecToggle').checked;
      if (el('qsAutoAiToggle')) state.controlMode = el('qsAutoAiToggle').checked ? 'AI_AUTO' : 'MANUAL_LOCK';
      saveCfg();
      updateMicSourceChip();
      closeModal('quickStartModal');
      if (!showRunning) { showRunning = true; showStartedAt = Date.now(); }
      wakeLockWanted = true;
      if (!wakeLock) wakeLock = await requestWakeLockSafe();
      if (!isListening) await toggleListening(true);
      pushRoomState({}, false);
      renderAll();
      toast('Эфир запущен! ИИ слушает сцену.', 3200);
    };
  }

  if (el('clearLogBtn')) el('clearLogBtn').onclick = async () => {
    if (!(await uiConfirm('Очистить записанный лог текущей комнаты?', { title: 'Очистка лога', okText: 'Очистить', danger: true }))) return;
    showLogEvents = [];
    flushShowLog();
    renderAnalyticsModal();
  };
  if (el('trainingRecToggle')) {
    el('trainingRecToggle').onchange = () => {
      cfg.recordTrainingData = el('trainingRecToggle').checked;
      saveCfg();
      if (!cfg.recordTrainingData) stopTrainingRecorder();
      else if (isListening) startTrainingRecorder(processedStream || micStream);
    };
  }
  if (el('linkTrainingDirBtn')) {
    el('linkTrainingDirBtn').onclick = async () => {
      if (!window.showDirectoryPicker) {
        toast('Выбор папки поддерживается в Chrome / Edge на ПК. На телефоне используйте «Скачать датасет».', 4500);
        return;
      }
      try {
        linkedTrainingDirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
        if (el('trainingDirStatusHint')) el('trainingDirStatusHint').textContent = `OK Папка «${linkedTrainingDirHandle.name}» привязана — аудио и лог сохраняются автоматически.`;
        toast(`Папка «${linkedTrainingDirHandle.name}» привязана!`, 3200);
      } catch {}
    };
  }
  if (el('openDriveTrainingBtn')) {
    el('openDriveTrainingBtn').onclick = () => window.open(DRIVE_TRAINING_FOLDER_URL, '_blank', 'noopener');
  }
  if (el('downloadTrainingDatasetBtn')) {
    el('downloadTrainingDatasetBtn').onclick = async () => {
      try {
        const db = await openTrainingDb();
        const allTele = await new Promise((res) => {
          const tx = db.transaction('telemetry', 'readonly');
          const req = tx.objectStore('telemetry').getAll();
          req.onsuccess = () => res(req.result || []);
          req.onerror = () => res([]);
        });
        const allChunks = await new Promise((res) => {
          const tx = db.transaction('audio_chunks', 'readonly');
          const req = tx.objectStore('audio_chunks').getAll();
          req.onsuccess = () => res(req.result || []);
          req.onerror = () => res([]);
        });
        const tele = window.__StageSyncV16.safety.filterTrainingRecordsByRoom(allTele, state.code);
        const chunks = window.__StageSyncV16.safety.filterTrainingRecordsByRoom(allChunks, state.code).slice(-12);
        const entries = [
          {
            name: `stagesync-report-${state.code}.txt`,
            content: [
              `StageSync Pro v${APP_VERSION} — Обучающий датасет комнаты ${state.code}`,
              `Дата экспорта: ${new Date().toLocaleString('ru-RU')}`,
              `Записей телеметрии (только ${state.code}): ${tele.length} (отфильтровано чужих: ${Math.max(0, allTele.length - tele.length)})`,
              `Аудио-сегментов (только ${state.code}): ${chunks.length}`,
            ].join('\n'),
          },
          {
            name: `stagesync_telemetry_${state.code}.jsonl`,
            content: tele.map((r) => JSON.stringify(r)).join('\n'),
          },
        ];
        const webmParts = [];
        const otherChunks = [];
        for (let i = 0; i < chunks.length; i++) {
          const ch = chunks[i];
          if (!ch || !ch.blob) continue;
          const isMp4 = String(ch.mime || '').includes('mp4');
          if (isMp4) otherChunks.push(ch);
          else webmParts.push(new Uint8Array(await ch.blob.arrayBuffer()));
        }
        if (webmParts.length) {
          const totalLen = webmParts.reduce((s, p) => s + p.byteLength, 0);
          const merged = new Uint8Array(totalLen);
          let off = 0;
          for (const p of webmParts) { merged.set(p, off); off += p.byteLength; }
          entries.push({
            name: `stagesync_audio_${state.code}_full.webm`,
            content: merged,
          });
        }
        for (let i = 0; i < otherChunks.length; i++) {
          const ab = await otherChunks[i].blob.arrayBuffer();
          entries.push({
            name: `stagesync_audio_${state.code}_${i + 1}.m4a`,
            content: new Uint8Array(ab),
          });
        }
        const zipBlob = window.__StageSyncV16.safety.buildStoreZipBlob(entries);
        const zUrl = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = zUrl;
        a.download = `stagesync_training_${state.code}_${Date.now()}.zip`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(zUrl), 2500);
        toast(`ZIP-датасет ${state.code}: ${tele.length} строк телеметрии, ${chunks.length} аудио-сегм. (чужих отсечено: ${Math.max(0, allTele.length - tele.length)}).`, 4500);
      } catch (e) { toast('Ошибка экспорта датасета: ' + e.message); }
    };
  }
  if (el('clearTrainingDataBtn')) {
    el('clearTrainingDataBtn').onclick = async () => {
      if (!(await uiConfirm('Удалить локально накопленные аудиозаписи и телеметрию для обучения?', { title: 'Очистка датасета', okText: 'Удалить', danger: true }))) return;
      try {
        const db = await openTrainingDb();
        await new Promise((res) => {
          const tx = db.transaction(['audio_chunks', 'telemetry'], 'readwrite');
          tx.objectStore('audio_chunks').clear();
          tx.objectStore('telemetry').clear();
          tx.oncomplete = res;
          tx.onerror = res;
        });
        refreshTrainingStatsBadge();
        toast('Локальный датасет очищен.');
      } catch {}
    };
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (el('installPwaBtn')) el('installPwaBtn').classList.add('primary');
  });
  if (el('installPwaBtn')) {
    el('installPwaBtn').onclick = async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice.catch(() => {});
        deferredInstallPrompt = null;
        el('installPwaBtn').classList.remove('primary');
      } else {
        const isIos = /iPhone|iPad|iPod/i.test(navigator.userAgent || '');
        toast(isIos
          ? 'На iPhone/iPad: нажмите «Поделиться» (квадрат со стрелкой) → «На экран Домой».'
          : 'Нажмите в меню браузера «Установить приложение» / «Добавить на главный экран».', 5500);
      }
    };
  }

  function maybeShowWelcome() {
    if (cfg.welcomed || joinedViaShareLink || hadRoomParam) return;
    if (el('welcRoomCode')) el('welcRoomCode').value = state.code || '';
    if (el('welcUserName')) el('welcUserName').value = cfg.userName === 'Оператор' ? '' : (cfg.userName || '');
    openModal('welcomeModal');
  }
  if (el('welcDirectorBtn')) {
    el('welcDirectorBtn').onclick = () => {
      cfg.welcomed = true;
      cfg.role = 'DIRECTOR';
      cfg.allowControlOverride = true;
      saveCfg();
      syncHaStateFromRole(true);
      closeModal('welcomeModal');
      updatePermUI();
      renderAll();
      toast('Режим режиссёра активен. Можете нажать « Слушать» или загрузить сценарий.');
    };
  }
  if (el('welcJoinBtn')) {
    el('welcJoinBtn').onclick = async () => {
      const code = (el('welcRoomCode').value.trim() || generateSecureRoomCode(9)).toUpperCase().replace(/[^A-Z0-9_-]/g, '');
      const pin = el('welcRoomPin') ? el('welcRoomPin').value.trim() : '';
      const name = el('welcUserName').value.trim() || 'Участник';
      const role = el('welcRole').value || 'ALL';
      cfg.welcomed = true;
      cfg.appMode = 'TEAM';
      cfg.userName = name;
      cfg.role = role;
      cfg.allowControlOverride = false;
      if (pin) { cfg.roomPins[code] = pin; state.roomPin = pin; }
      else { delete cfg.roomPins[code]; state.roomPin = ''; }
      saveCfg();
      roomCode = code;
      state.code = code;
      history.replaceState(null, '', `?room=${encodeURIComponent(code)}`);
      setDeptFilter(role !== 'DIRECTOR' && role !== 'ASSISTANT' && role !== 'ALL' ? role : 'ALL');
      syncHaStateFromRole(false);
      closeModal('welcomeModal');
      await connectSync();
      broadcastMyHello();
      toast(`Подключение к комнате ${code} как «${name}».`);
    };
  }

  el('myRoleSelect').value = cfg.role;
  el('myRoleSelect').onchange = async (e) => {
    const nextRole = e.target.value;
    if (nextRole === 'DIRECTOR' && cfg.role !== 'DIRECTOR' && !(await verifyDirectorPinIfNeeded('роль Режиссёра'))) {
      el('myRoleSelect').value = cfg.role;
      return;
    }
    cfg.role = nextRole;
    if (cfg.role !== 'DIRECTOR') cfg.allowControlOverride = false;
    saveCfg();
    setDeptFilter(cfg.role !== 'DIRECTOR' && cfg.role !== 'ASSISTANT' && cfg.role !== 'ALL' ? cfg.role : 'ALL');
    syncHaStateFromRole(false);
    updatePermUI();
    renderAll();
    broadcastMyHello();
    toast(`Роль: ${DEPT_LABELS[cfg.role] || cfg.role}`);
  };
  el('overridePermBtn').onclick = async () => {
    if (cfg.role === 'DIRECTOR') { toast('У роли Режиссёр управление включено всегда.'); return; }
    if (!cfg.allowControlOverride && !(await verifyDirectorPinIfNeeded('ручное управление строками'))) return;
    cfg.allowControlOverride = !cfg.allowControlOverride;
    saveCfg();
    updatePermUI();
    broadcastMyHello();
    toast(cfg.allowControlOverride ? 'Управление строками РАЗРЕШЕНО с этого телефона.' : 'Включён безопасный режим просмотра.');
  };

  el('deptFilterTabs').onclick = (e) => {
    const tab = e.target.closest('.dept-tab');
    if (!tab) return;
    setDeptFilter(tab.dataset.dept);
    renderAll();
  };

  el('scriptSearchToggleBtn').onclick = () => {
    const bar = el('scriptSearchBar');
    const isOpen = bar.classList.toggle('open');
    el('scriptSearchToggleBtn').classList.toggle('active-pill', isOpen);
    if (isOpen) el('scriptSearchInput').focus();
    else if (scriptSearchQuery) {
      scriptSearchQuery = '';
      el('scriptSearchInput').value = '';
      renderScript();
    }
  };
  el('scriptSearchInput').oninput = (e) => {
    scriptSearchQuery = e.target.value;
    renderScript();
  };
  el('scriptSearchClearBtn').onclick = () => {
    scriptSearchQuery = '';
    el('scriptSearchInput').value = '';
    renderScript();
    el('scriptSearchInput').focus();
  };

  el('fontDecBtn').onclick = () => {
    cfg.fontScale = Math.max(13, (Number(cfg.fontScale) || 15.5) - 1);
    saveCfg(); applyFontScale();
  };
  el('fontIncBtn').onclick = () => {
    cfg.fontScale = Math.min(22, (Number(cfg.fontScale) || 15.5) + 1);
    saveCfg(); applyFontScale();
  };
  el('addLineQuickBtn').onclick = () => {
    const created = insertNewLineAfter(state.currentLineId);
    if (created) openLineEditor(created.id);
  };

  if (el('stagesRailToggleBtn')) {
    el('stagesRailToggleBtn').onclick = () => setStagesRailOpen(!el('stagesRail').classList.contains('open'));
  }
  if (el('stagesRailCloseBtn')) {
    el('stagesRailCloseBtn').onclick = () => setStagesRailOpen(false);
  }
  if (el('railBackdrop')) {
    el('railBackdrop').onclick = () => setStagesRailOpen(false);
  }
  if (el('radarJumpBtn')) {
    el('radarJumpBtn').onclick = () => {
      if (radarSuggestedLineId !== null) jumpToLine(radarSuggestedLineId, true);
    };
  }
  if (el('jumpBackActiveBtn')) {
    el('jumpBackActiveBtn').onclick = () => {
      userBrowseUntil = 0;
      scrollToActiveCue(true, true);
    };
  }
  const onUserScrollIntent = () => {
    cancelTeleprompterScroll();
    userBrowseUntil = Date.now() + 8000;
  };
  el('scriptContainer').addEventListener('wheel', onUserScrollIntent, { passive: true });
  el('scriptContainer').addEventListener('touchstart', onUserScrollIntent, { passive: true });
  let scrollCheckRaf = null;
  el('scriptContainer').addEventListener('scroll', () => {
    if (scrollCheckRaf) return;
    scrollCheckRaf = requestAnimationFrame(() => {
      scrollCheckRaf = null;
      const container = el('scriptContainer');
      const activeEl = container.querySelector('.line-card.active');
      const btn = el('jumpBackActiveBtn');
      if (!activeEl || !btn) return;
      const aRect = activeEl.getBoundingClientRect();
      const cRect = container.getBoundingClientRect();
      const outOfView = aRect.bottom < cRect.top + 20 || aRect.top > cRect.bottom - 20;
      btn.classList.toggle('visible', outOfView);
    });
  }, { passive: true });

  el('forwardOnlyBtn').onclick = () => {
    cfg.forwardOnlyAi = !cfg.forwardOnlyAi;
    saveCfg();
    el('forwardOnlyBtn').className = cfg.forwardOnlyAi ? 'active-pill' : '';
    el('forwardOnlyBtn').textContent = cfg.forwardOnlyAi ? 'ИИ: вперёд' : 'ИИ: везде';
  };
  el('forwardOnlyBtn').className = cfg.forwardOnlyAi ? 'active-pill' : '';
  el('forwardOnlyBtn').textContent = cfg.forwardOnlyAi ? 'ИИ: вперёд' : 'ИИ: везде';

  el('followScrollBtn').onclick = () => {
    autoScroll = !autoScroll;
    el('followScrollBtn').className = autoScroll ? 'active-pill' : '';
  };

  el('resetCuesBtn').onclick = async () => {
    if (!canControlShow()) { toast('Только в режиме управления.'); return; }
    if (!(await uiConfirm('Сбросить статусы меток (GO/STANDBY) и вернуть все снятые блоки для ВСЕЙ команды?', { title: 'Сброс меток', okText: 'Сбросить', danger: true }))) return;
    locallyAlertedCues.clear();
    state.firedCues = [];
    state.ackedCues = [];
    state.standbyReady = [];
    state.skippedLines = [];
    bumpStateVersion();
    renderAll();
    pushRoomState();
    toast('Метки и снятые блоки сброшены.');
  };

  el('tabWalkieBtn').onclick = () => {
    sideTab = 'WALKIE';
    unreadWalkieCount = 0;
    updateWalkieUnreadBadges();
    el('tabWalkieBtn').className = 'active-pill';
    el('tabCuesBtn').className = '';
    renderSideFeed();
  };
  el('tabCuesBtn').onclick = () => { sideTab = 'CUES'; el('tabCuesBtn').className = 'active-pill'; el('tabWalkieBtn').className = ''; renderSideFeed(); };

  el('prevLineBtn').onclick = () => stepLine(-1);
  el('nextLineBtn').onclick = () => stepLine(1);
  el('undoJumpBtn').onclick = undoLastJump;
  if (el('undoToolsBtn')) el('undoToolsBtn').onclick = undoLastJump;
  el('modeToggleBtn').onclick = () => setControlMode(state.controlMode === 'AI_AUTO' ? 'MANUAL_LOCK' : 'AI_AUTO');
  el('stopAiBtn').onclick = () => setControlMode(state.controlMode === 'PAUSED' ? 'MANUAL_LOCK' : 'PAUSED');

  const pttBtnEl = el('pttBtn');
  if (pttBtnEl) {
    pttBtnEl.addEventListener('contextmenu', (e) => e.preventDefault());
    pttBtnEl.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      try { pttBtnEl.setPointerCapture(e.pointerId); } catch {}
      startPttHold();
    });
    pttBtnEl.addEventListener('pointerup', () => releasePttHold());
    pttBtnEl.addEventListener('pointercancel', () => releasePttHold());
  }
  window.addEventListener('pointerup', () => releasePttHold());
  window.addEventListener('blur', () => releasePttHold());
  if (el('quickChipsRow')) {
    el('quickChipsRow').onclick = (e) => {
      const chip = e.target.closest('[data-quick-msg]');
      if (!chip) return;
      sendTextMessage(chip.dataset.quickMsg);
    };
  }
  if (el('incomingMsgAckBtn')) el('incomingMsgAckBtn').onclick = () => {
    if (activeIncomingMsgId) acknowledgeMessage(activeIncomingMsgId);
    hideIncomingMsgAlert();
  };

  el('urgentToggleBtn').onclick = () => { urgentNext = !urgentNext; el('urgentToggleBtn').className = urgentNext ? 'danger-solid' : ''; };
  el('sendTextBtn').onclick = () => sendTextMessage();
  el('quickMsgInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') sendTextMessage(); });

  el('shareTeamBtn').onclick = openShareModal;
  el('roomPillBtn').onclick = () => {
    if (cfg.appMode === 'TEAM' && networkOnline && !mqttConnected && !isCloudOnline) {
      connectSync();
      toast('Переподключение к комнате…', 2000);
    }
    openShareModal();
  };

  el('joinRoomBtn').onclick = async () => {
    cfg.userName = el('inputUserName').value.trim() || 'Оператор';
    const newCode = (el('inputRoomCode').value.trim() || generateSecureRoomCode(9)).toUpperCase().replace(/[^A-Z0-9_-]/g, '');
    const pin = el('inputRoomPin').value.trim();
    const dPin = el('inputDirectorPin') ? el('inputDirectorPin').value.trim() : '';
    if (pin) cfg.roomPins[newCode] = pin;
    else delete cfg.roomPins[newCode];
    if (dPin) cfg.directorPins[newCode] = dPin;
    else delete cfg.directorPins[newCode];
    saveCfg();
    state.code = newCode; roomCode = newCode; state.roomPin = pin; state.directorPin = dPin;
    state.directorPinHash = dPin ? await hashDirectorPinAsync(newCode, dPin) : '';
    state.title = el('inputEventTitle').value.trim() || state.title;
    history.replaceState(null, '', `?room=${encodeURIComponent(state.code)}`);
    closeModal('eventsModal');
    await connectSync();
  };
  el('newRoomBtn').onclick = async () => {
    const code = randomRoomCode();
    const pin = randomPin();
    const dPin = (el('inputDirectorPin') && el('inputDirectorPin').value.trim()) || randomPin();
    cfg.roomPins[code] = pin;
    cfg.directorPins[code] = dPin;
    cfg.role = 'DIRECTOR';
    cfg.allowControlOverride = true;
    saveCfg();
    state.code = code; roomCode = code; state.roomPin = pin; state.directorPin = dPin;
    state.directorPinHash = dPin ? await hashDirectorPinAsync(code, dPin) : '';
    state.title = el('inputEventTitle').value.trim() || `Мероприятие ${code}`;
    state.currentLineId = 0; state.masterEpoch = 1; state.stateSeq = 1; state.stateVersion = 1e13 + 1;
    state.masterId = DEVICE_ID; state.masterName = cfg.userName || 'Режиссёр';
    syncHaStateFromRole(true);
    state.firedCues = []; state.ackedCues = []; state.standbyReady = []; state.skippedLines = []; state.messages = [];
    jumpHistory = []; locallyAlertedCues.clear();
    history.replaceState(null, '', `?room=${encodeURIComponent(code)}`);
    closeModal('eventsModal');
    await connectSync();
    await pushRoomState();
    toast(`Создана комната ${code} (PIN: ${pin}, Режиссёр PIN: ${dPin})`, 6000);
  };

  el('scriptFileInput').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      if (file.name.endsWith('.json')) {
        if (!canControlShow()) { toast('Импорт JSON доступен только в режиме управления ([Упр.]).'); return; }
        const parsed = JSON.parse(await file.text());
        if (Array.isArray(parsed.script)) {
          state.title = parsed.title || state.title;
          state.script = parsed.script;
          state.currentLineId = parsed.script[0]?.id ?? 0;
          state.firedCues = []; state.ackedCues = []; state.standbyReady = []; state.skippedLines = [];
          bumpStateVersion();
          rebuildWordWeights(); renderAll(); pushRoomState({}, true);
          closeModal('scriptModal'); toast('JSON импортирован.'); return;
        }
      } else if (file.name.endsWith('.docx')) {
        if (!window.mammoth) throw new Error('mammoth.js не загружен — вставьте текст через Ctrl+V.');
        const res = await window.mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
        el('scriptPasteArea').value = res.value || '';
        toast('.docx прочитан! Нажмите «Применить».');
      } else {
        el('scriptPasteArea').value = await file.text();
        toast('Файл загружен.');
      }
    } catch (err) { toast('Ошибка: ' + err.message, 4500); }
    finally { e.target.value = ''; }
  };

  if (el('importGdocBtn')) {
    el('importGdocBtn').onclick = () => importFromGoogleDocsUrl(el('gdocUrlInput') ? el('gdocUrlInput').value : '');
  }

  if (el('localAutoTagBtn')) {
    el('localAutoTagBtn').onclick = () => {
      if (!canControlShow()) { toast('Только в режиме управления ([Упр.]).'); return; }
      const { lines, added, scenesCount, cuesCount } = smartParseShowScript(el('scriptPasteArea').value);
      if (!lines.length) { toast('Сценарий пуст.'); return; }
      state.script = lines; state.currentLineId = lines[0].id;
      state.firedCues = []; state.ackedCues = []; state.standbyReady = []; state.skippedLines = [];
      jumpHistory = []; locallyAlertedCues.clear();
      bumpStateVersion(); state.blockStartedAt = Date.now(); blockWarnedId = '';
      rebuildWordWeights(); renderAll(); pushRoomState({}, true);
      closeModal('scriptModal');
      toast(`Загружено: ${lines.length} стр., ${scenesCount} эт., ${cuesCount} меток (+${added} авто).`, 4500);
    };
  }

  el('applyScriptBtn').onclick = () => {
    if (!canControlShow()) { toast('Только в режиме управления ([Упр.]).'); return; }
    const useSmart = Boolean(el('autoTagOnApply') && el('autoTagOnApply').checked);
    const info = useSmart ? smartParseShowScript(el('scriptPasteArea').value) : { lines: parseRawScriptText(el('scriptPasteArea').value), added: 0 };
    const parsed = info.lines;
    if (!parsed.length) { toast('Сценарий пуст.'); return; }
    state.script = parsed; state.currentLineId = parsed[0].id;
    state.firedCues = []; state.ackedCues = []; state.standbyReady = []; state.skippedLines = [];
    jumpHistory = []; locallyAlertedCues.clear();
    bumpStateVersion(); state.blockStartedAt = Date.now(); blockWarnedId = '';
    rebuildWordWeights(); renderAll(); pushRoomState({}, true);
    closeModal('scriptModal'); toast(`Загружено строк: ${parsed.length}${info.added ? ` (+${info.added} автометок)` : ''}.`);
  };

  el('loadDemoBtn').onclick = () => {
    if (!canControlShow()) { toast('Только в режиме управления ([Упр.]).'); return; }
    state.script = JSON.parse(JSON.stringify(DEMO_SCRIPT));
    state.currentLineId = 0; state.firedCues = []; state.ackedCues = []; state.standbyReady = []; state.skippedLines = [];
    bumpStateVersion(); blockWarnedId = ''; rebuildWordWeights(); renderAll(); pushRoomState({}, true);
    closeModal('scriptModal'); toast('Загружен демо-сценарий.');
  };

  el('exportJsonBtn').onclick = () => {
    const blob = new Blob([JSON.stringify({ title: state.title, code: state.code, script: state.script }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stagesync-${state.code}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  el('aiAutoTagBtn').onclick = async () => {
    if (!canControlShow()) { toast('Только в режиме управления ([Упр.]).'); return; }
    const lines = parseRawScriptText(el('scriptPasteArea').value);
    if (!lines.length || !cfg.workerUrl) { toast('Нужен текст сценария и URL Worker.'); return; }
    try {
      toast('ИИ расставляет метки…');
      const res = await workerPost('/api/autotag', { lines }, 20000);
      (res.blocks || []).forEach((b) => {
        const l = lines.find((x) => x.id === b.line_id);
        if (l) { l.blockType = b.block_type || l.blockType; if (b.duration_sec) l.durationSec = b.duration_sec; if (b.exit_phrase) l.exitPhrase = b.exit_phrase; }
      });
      (res.cues || []).forEach((c) => {
        const l = lines.find((x) => x.id === c.line_id);
        if (l && c.dept && c.text) l.cues.push({ id: `ai-${Date.now()}-${Math.random().toString(36).slice(2,6)}`, dept: c.dept, text: c.text });
      });
      state.script = lines; bumpStateVersion();
      rebuildWordWeights(); renderAll(); pushRoomState({}, true);
      closeModal('scriptModal'); toast(`Добавлено меток: ${(res.cues || []).length}`);
    } catch (e) { toast('Ошибка: ' + e.message, 4500); }
  };

  el('addCueBtn').onclick = () => {
    const text = el('newCueText').value.trim();
    if (!text) return;
    editCuesDraft.push({ id: `c-${Date.now()}-${Math.random().toString(36).slice(2,5)}`, dept: el('newCueDept').value, text });
    el('newCueText').value = '';
    renderEditCuesDraft();
  };
  el('saveLineEditBtn').onclick = () => {
    if (!canControlShow()) { toast('Только в режиме управления ([Упр.]).'); return; }
    const line = state.script.find((l) => l.id === editingLineId);
    if (!line) return;
    line.speaker = el('editLineSpeaker').value.trim();
    line.text = el('editLineText').value.trim();
    line.blockType = el('editLineBlockType').value;
    line.durationSec = Number(el('editLineDuration').value) || 0;
    line.exitPhrase = el('editLineExit').value.trim();
    if (el('editSceneAiMode')) line.sceneAiMode = el('editSceneAiMode').value;
    if (el('editScenePreWarnSec')) line.preWarnSec = Math.max(0, Number(el('editScenePreWarnSec').value) || 0);
    if (el('editSceneNote')) line.sceneNote = el('editSceneNote').value.trim();
    line.cues = editCuesDraft;
    bumpStateVersion();
    rebuildWordWeights(); renderAll(); pushRoomState({}, true);
    closeModal('lineEditorModal');
  };
  el('addLineAfterBtn').onclick = () => {
    if (!canControlShow()) { toast('Только в режиме управления ([Упр.]).'); return; }
    const created = insertNewLineAfter(editingLineId);
    if (created) {
      openLineEditor(created.id);
      toast(`Добавлена строка #${created.id}`);
    }
  };
  el('deleteLineBtn').onclick = async () => {
    if (!canControlShow()) { toast('Только в режиме управления.'); return; }
    if (state.script.length <= 1) { toast('Нельзя удалить последнюю строку сценария.'); return; }
    if (!(await uiConfirm(`Удалить строку #${editingLineId}?`, { title: 'Удаление строки', okText: 'Удалить', danger: true }))) return;
    const idx = state.script.findIndex((l) => l.id === editingLineId);
    if (idx < 0) return;
    const removedId = state.script[idx].id;
    state.script.splice(idx, 1);
    state.skippedLines = state.skippedLines.filter((id) => id !== removedId);
    if (state.currentLineId === removedId) {
      const fallback = state.script[Math.min(idx, state.script.length - 1)];
      state.currentLineId = fallback ? fallback.id : 0;
    }
    bumpStateVersion();
    rebuildWordWeights(); renderAll(); pushRoomState({}, true);
    closeModal('lineEditorModal');
    toast(`Строка #${removedId} удалена.`);
  };

  el('testWorkerBtn').onclick = async () => {
    const url = el('cfgWorkerUrl').value.trim().replace(/\/+$/, '');
    if (!url) { el('healthResult').textContent = 'Введите URL Worker.'; return; }
    try {
      const d = await (await fetchWithTimeout(url + '/api/health', {}, 8000)).json();
      el('healthResult').textContent =
        `OK (v${d.version || '2'}) · Whisper: ${d.whisper_bound ? 'OK ' + d.whisper_model : 'X'} · Gemini: ${d.gemini_configured ? 'OK ' + d.gemini_model : 'X'} · Telegram: ${d.telegram_configured ? 'OK' : 'X'} · ACCESS_KEY: ${d.access_key_required ? 'вкл' : 'не задан'}`;
    } catch (e) { el('healthResult').textContent = 'Ошибка: ' + e.message; }
  };
  el('saveSettingsBtn').onclick = async () => {
    cfg.supabaseUrl = el('cfgSupabaseUrl').value.trim();
    cfg.supabaseAnon = el('cfgSupabaseAnon').value.trim();
    cfg.workerUrl = el('cfgWorkerUrl').value.trim().replace(/\/+$/, '');
    cfg.accessKey = el('cfgAccessKey').value.trim();
    cfg.cooldownSec = Number(el('cfgCooldownSec').value) || 8;
    cfg.recoverSec = Number(el('cfgRecoverSec').value) || 45;
    cfg.autoThreshold = Number(el('cfgAutoThreshold').value) || 0.72;
    cfg.tgAlerts = el('cfgTgAlerts').checked;
    saveCfg();
    closeModal('settingsModal');
    await connectSync();
    toast('Настройки сохранены.');
  };

  window.addEventListener('keydown', (e) => {
    const pocketOpen = Boolean(el('pocketOverlay')?.classList.contains('open'));
    const tallyOpen = Boolean(el('tallyOverlay')?.classList.contains('open'));
    const stageOpen = Boolean(el('stageMonitorOverlay')?.classList.contains('open'));
    if (pocketOpen || tallyOpen || stageOpen) {
      if (e.code === 'Escape' && !pocketOpen) {
        e.preventDefault();
        if (tallyOpen) el('tallyOverlay').classList.remove('open');
        if (stageOpen) el('stageMonitorOverlay').classList.remove('open');
        return;
      }
      // Strictly block live transport & PTT hotkeys inside overlays
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code) || (e.shiftKey && e.code === 'KeyR')) {
        e.preventDefault();
        return;
      }
      if (pocketOpen) return;
    }
    if (e.code === 'Escape') {
      const hwPop = el('hwSafetyPopover');
      const dr = el('toolsDrawer');
      if ((hwPop && hwPop.classList.contains('open')) || (dr && dr.classList.contains('open'))) {
        e.preventDefault();
        if (hwPop) hwPop.classList.remove('open');
        if (dr) dr.classList.remove('open');
        if (el('toolsDrawerBtn')) el('toolsDrawerBtn').classList.remove('active-pill');
        return;
      }
    }
    const openModalEl = document.querySelector('.modal-backdrop.open');
    if (openModalEl) {
      if (e.code === 'Escape') {
        e.preventDefault();
        if (openModalEl.id === 'authGateModal' && document.body.classList.contains('auth-locked')) return;
        openModalEl.classList.remove('open');
      }
      return;
    }
    const actEl = document.activeElement;
    if (actEl && (['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(actEl.tagName) || actEl.isContentEditable)) return;
    if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ') { e.preventDefault(); undoLastJump(); }
    else if (e.code === 'Space' && !e.repeat) { e.preventDefault(); stepLine(1); }
    else if (e.code === 'ArrowDown') { e.preventDefault(); stepLine(1); }
    else if (e.code === 'ArrowUp') { e.preventDefault(); stepLine(-1); }
    else if (e.altKey && e.code === 'KeyM') { e.preventDefault(); toggleListening(false); }
    else if (e.code === 'Escape') { e.preventDefault(); setControlMode('PAUSED'); }
    else if (e.shiftKey && e.code === 'KeyR' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat && cfg.appMode === 'TEAM') { e.preventDefault(); startPttRecording(); }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code !== 'KeyR') return;
    if (!pttHolding) return;
    const actEl = document.activeElement;
    if (actEl && (['INPUT', 'TEXTAREA', 'SELECT'].includes(actEl.tagName) || actEl.isContentEditable)) return;
    stopPttRecording();
  });

  setInterval(() => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    el('showClock').textContent = timeStr;
    if (el('mobileClockInline')) el('mobileClockInline').textContent = timeStr;
    if (el('pocketOverlay').classList.contains('open')) {
      el('pocketClock').textContent = timeStr;
    }
    if (el('tallyClock')) el('tallyClock').textContent = timeStr;
    if (el('stageMonitorWallClock')) el('stageMonitorWallClock').textContent = timeStr;
    updateTallyOverlay();
    updateStageMonitor();
    const totalMs = showElapsedCarry + (showRunning ? Date.now() - showStartedAt : 0);
    const totalSec = Math.floor(totalMs / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    el('showElapsed').textContent = `+${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    const cur = getCurrentLine();
    updateBlockProgressDom(cur);
    if (Date.now() - lastEtaUpdateTs >= 15000) {
      lastEtaUpdateTs = Date.now();
      updateShowEtaDisplay();
    }
    renderLeaseBadge();
  }, 1000);

  const APP_VERSION = '16.0';
  let pendingSwReg = null;
  let userRequestedUpdateReload = false;
  async function checkForAppUpdate() {
    if (!networkOnline) return;
    try {
      const resp = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) return;
      const info = await resp.json();
      if (info && info.version && String(info.version) !== APP_VERSION) {
        const b = el('appUpdateBanner');
        const t = el('appUpdateText');
        if (t) t.textContent = `Доступна новая версия StageSync Pro v${info.version}: ${info.notes || 'улучшения стабильности'}. Автоперезагрузка отключена для защиты эфира.`;
        if (b) b.style.display = 'flex';
      }
    } catch {}
  }
  if (el('appUpdateNowBtn')) {
    el('appUpdateNowBtn').onclick = () => {
      userRequestedUpdateReload = true;
      if (pendingSwReg?.waiting) {
        pendingSwReg.waiting.postMessage('SKIP_WAITING');
        setTimeout(() => window.location.reload(), 600);
      } else {
        window.location.reload();
      }
    };
  }
  if (el('appUpdateRollbackBtn')) {
    el('appUpdateRollbackBtn').onclick = async () => {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage('CLEAR_CACHE');
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      toast('Кэш Service Worker очищен. Перезагрузите страницу при необходимости.', 4000);
    };
  }
  if (el('appUpdateLaterBtn')) {
    el('appUpdateLaterBtn').onclick = () => { if (el('appUpdateBanner')) el('appUpdateBanner').style.display = 'none'; };
  }

  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      pendingSwReg = reg;
      reg.addEventListener('updatefound', () => { checkForAppUpdate(); });
    }).catch(() => {});
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      // Never auto-reload mid-show; reload strictly after explicit user click
      if (userRequestedUpdateReload) window.location.reload();
      else checkForAppUpdate();
    });
    setTimeout(checkForAppUpdate, 2500);
    setInterval(checkForAppUpdate, 180000);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkForAppUpdate(); });
  }

  // v15.0 Pro Edition UI controller: Theme, Monolith Dial notch, Anchor Timer, Dept Dots, Quick Inspector, Tablet/Mobile Rails
  const LS_THEME_KEY = 'stagesync_theme';
  let currentThemePref = (() => {
    try { return localStorage.getItem(LS_THEME_KEY) || 'dark'; } catch { return 'dark'; }
  })();
  const darkMql = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyThemeMode(mode) {
    currentThemePref = (mode === 'light' || mode === 'dark' || mode === 'auto') ? mode : 'dark';
    safeLsSet(LS_THEME_KEY, currentThemePref);
    const resolved = currentThemePref === 'auto'
      ? (darkMql && !darkMql.matches ? 'light' : 'dark')
      : currentThemePref;
    document.documentElement.setAttribute('data-theme', resolved);
    const meta = el('metaThemeColor');
    if (meta) meta.setAttribute('content', resolved === 'light' ? '#F2F3F5' : (window.innerWidth <= 767 ? '#000000' : '#111318'));
    const sw = el('themeSwitcher');
    if (sw) sw.querySelectorAll('button[data-theme-choice]').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeChoice === currentThemePref);
    });
    const dsw = el('drawerThemeSwitcher');
    if (dsw) dsw.querySelectorAll('button[data-theme-choice]').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeChoice === currentThemePref);
    });
    const cyc = el('themeCycleLabel');
    if (cyc) cyc.textContent = currentThemePref === 'light' ? 'Светлая' : (currentThemePref === 'auto' ? 'Авто' : 'Тёмная');
  }
  if (el('themeSwitcher')) {
    el('themeSwitcher').onclick = (e) => {
      const b = e.target.closest('button[data-theme-choice]');
      if (!b) return;
      applyThemeMode(b.dataset.themeChoice);
    };
  }
  if (el('drawerThemeSwitcher')) {
    el('drawerThemeSwitcher').onclick = (e) => {
      const b = e.target.closest('button[data-theme-choice]');
      if (!b) return;
      applyThemeMode(b.dataset.themeChoice);
    };
  }
  if (el('themeCycleBtn')) {
    el('themeCycleBtn').onclick = () => {
      const order = ['dark', 'light', 'auto'];
      const next = order[(order.indexOf(currentThemePref) + 1) % order.length];
      applyThemeMode(next);
    };
  }
  if (el('drawerPreflightBtn')) el('drawerPreflightBtn').onclick = () => { el('toolsDrawer')?.classList.remove('open'); openPreflightModal(); };
  if (el('drawerPromptBookBtn')) el('drawerPromptBookBtn').onclick = () => { el('toolsDrawer')?.classList.remove('open'); openModal('promptBookModal'); };
  if (darkMql && darkMql.addEventListener) {
    darkMql.addEventListener('change', () => {
      if (currentThemePref === 'auto') applyThemeMode('auto');
    });
  }

  function applySessionModeUI() {
    const sw = el('sessionModeSwitcher');
    if (!sw) return;
    sw.querySelectorAll('button[data-smode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.smode === (state.sessionMode || 'REHEARSAL'));
    });
  }
  if (el('sessionModeSwitcher')) {
    el('sessionModeSwitcher').onclick = (e) => {
      const b = e.target.closest('button[data-smode]');
      if (!b) return;
      const m = b.dataset.smode;
      if (m === 'LOG') {
        if (el('exportReportBtn')) el('exportReportBtn').click();
        return;
      }
      state.sessionMode = m;
      applySessionModeUI();
      logShowEvent('SESSION_MODE', `Режим сессии: ${m}`);
      toast(`Режим сессии: ${m === 'SHOW' ? 'ЭФИР (SHOW)' : m === 'TEST' ? 'ПОДГОТОВКА (TEST)' : 'РЕПЕТИЦИЯ (REHEARSAL)'}`, 2200);
    };
  }

  function updateMonolithNotchStatus() {
    const logo = el('ssLogoMonolith');
    if (!logo) return;
    let status = 'go';
    if ((typeof showHold !== 'undefined' && showHold) || state.controlMode === 'PAUSED') {
      status = 'danger';
    } else if (hwSafetyMode === 'DRY_RUN' || state.controlMode === 'MANUAL_LOCK') {
      status = 'standby';
    } else {
      status = 'go';
    }
    logo.setAttribute('data-status', status);
  }

  function formatSignedSec(sec) {
    const s = Math.round(Math.abs(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    const sign = sec >= 0 ? '-' : '+';
    return `${sign}${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function updateAnchorTimerUI(curLine) {
    const valEl = el('anchorCountdownTimer');
    const lblEl = el('anchorTimerLabel');
    const barEl = el('anchorProgressBar');
    const stTimerEl = el('stageMonitorTimer');
    if (!valEl && !stTimerEl) return;

    // Intermission countdown takes visual priority without flickering against normal timer
    if (typeof intermissionEndTs === 'number' && intermissionEndTs > Date.now()) {
      const remSec = Math.ceil((intermissionEndTs - Date.now()) / 1000);
      const txt = formatSignedSec(remSec);
      if (valEl) { valEl.textContent = txt; valEl.classList.remove('overrun', 'calm'); }
      if (stTimerEl) { stTimerEl.textContent = txt; stTimerEl.classList.remove('overrun', 'calm'); }
      if (lblEl) lblEl.textContent = 'АНТРАКТ — обратный отсчёт до начала отделения';
      if (barEl) { barEl.style.width = `${Math.max(0, Math.min(100, Math.round((remSec / 900) * 100)))}%`; barEl.classList.remove('overrun', 'go'); }
      return;
    }

    const nowSynced = Date.now() + (typeof clockOffsetMs === 'number' ? clockOffsetMs : 0);
    const elapsedSec = Math.max(0, (nowSynced - (state.blockStartedAt || nowSynced)) / 1000);
    const dur = (curLine && Number(curLine.durationSec) > 0) ? Number(curLine.durationSec) : 0;
    const isVamp = Boolean(curLine && curLine.followMode === 'VAMP');
    const qLabel = curLine ? `Q${String(curLine.id).padStart(3, '0')}` : 'Q000';
    const shortTxt = curLine ? String(curLine.text || '').replace(/\s+/g, ' ').slice(0, 68) : 'Ожидание сценария';

    if (dur > 0) {
      const effectiveElapsed = isVamp ? (elapsedSec % dur) : elapsedSec;
      const rem = dur - effectiveElapsed;
      const txt = formatSignedSec(rem);
      const overrun = !isVamp && rem < 0;
      const pct = Math.min(100, Math.round((effectiveElapsed / dur) * 100));
      if (valEl) {
        valEl.textContent = txt;
        valEl.classList.toggle('overrun', overrun);
        valEl.classList.toggle('calm', false);
      }
      if (barEl) {
        barEl.style.width = `${pct}%`;
        barEl.classList.toggle('overrun', overrun);
        barEl.classList.toggle('go', !overrun && curLine.blockType === 'DIALOGUE');
      }
      if (lblEl) lblEl.textContent = `${qLabel} · ${isVamp ? 'VAMP LOOP' : (curLine.blockType || 'DIALOGUE')} · ${shortTxt}`;
      if (stTimerEl) {
        stTimerEl.textContent = txt;
        stTimerEl.classList.toggle('overrun', overrun);
        stTimerEl.classList.toggle('calm', false);
      }
    } else {
      const txt = `+${formatSignedSec(-elapsedSec).replace('+', '')}`;
      if (valEl) {
        valEl.textContent = txt;
        valEl.classList.remove('overrun');
        valEl.classList.add('calm');
      }
      if (barEl) {
        barEl.style.width = '100%';
        barEl.classList.remove('overrun');
        barEl.classList.add('go');
      }
      if (lblEl) lblEl.textContent = `${qLabel}${isVamp ? ' · VAMP LOOP' : ''} · ${shortTxt}`;
      if (stTimerEl) {
        stTimerEl.textContent = txt;
        stTimerEl.classList.remove('overrun');
        stTimerEl.classList.add('calm');
      }
    }

    // Update 4 compact dept status dots & 15m-readable TV vertical dept bars with explicit text status
    const deptMap = [
      { key: 'SOUND', dot: 'dDotSND', bar: 'sBarSND' },
      { key: 'LIGHT', dot: 'dDotLGT', bar: 'sBarLGT' },
      { key: 'VIDEO', dot: 'dDotVID', bar: 'sBarVID' },
      { key: 'BACKSTAGE', dot: 'dDotSTG', bar: 'sBarSTG' },
    ];
    const curCues = (curLine && Array.isArray(curLine.cues)) ? curLine.cues : [];
    const nextIdx = getLineIndexById(state.currentLineId);
    const nextL = typeof getNextActiveLine === 'function' ? getNextActiveLine(nextIdx) : null;
    const nextCues = (nextL && Array.isArray(nextL.cues)) ? nextL.cues : [];

    deptMap.forEach(({ key, dot, bar }) => {
      const hasNow = curCues.some((c) => c.dept === key);
      const hasNext = nextCues.some((c) => c.dept === key);
      const cls = hasNow ? 'ready' : (hasNext ? 'standby' : '');
      const stateWord = hasNow ? 'GO' : (hasNext ? 'ЖДИ' : '—');
      const dEl = el(dot);
      if (dEl) { dEl.classList.remove('ready', 'standby', 'alert'); if (cls) dEl.classList.add(cls); }
      const bEl = el(bar);
      if (bEl) {
        bEl.classList.remove('ready', 'standby', 'alert');
        if (cls) bEl.classList.add(cls);
        const stSpan = bEl.querySelector('.sbar-state');
        if (stSpan) stSpan.textContent = stateWord;
      }
    });
  }

  function updateBridgeStatusStrip() {
    const map = [
      { id: 'bChipRes', target: 'resolume_main' },
      { id: 'bChipMa3', target: 'lights_foh' },
      { id: 'bChipSc', target: 'mixer_foh' },
      { id: 'bChipObs', target: 'obs_stream' },
    ];
    map.forEach(({ id, target }) => {
      const node = el(id);
      if (!node) return;
      const tInfo = bridgeTargetHealth && bridgeTargetHealth[target];
      const targetOk = tInfo ? Boolean(tInfo.ok) : Boolean(studioBridgeConnected);
      node.classList.toggle('ok', Boolean(studioBridgeConnected) && targetOk && hwSafetyMode === 'ARMED');
      node.classList.toggle('warn', Boolean(studioBridgeConnected) && targetOk && hwSafetyMode !== 'ARMED');
      node.classList.toggle('err', (!studioBridgeConnected && Boolean(cfg.bridgeUrl)) || (tInfo && !tInfo.ok));
      if (tInfo && tInfo.detail) node.title = `${target}: ${tInfo.detail}`;
    });
  }

  function syncQuickInspectorToCurrentLine() {
    const cur = getCurrentLine();
    if (!cur) return;
    if (el('qiTriggerInput') && document.activeElement !== el('qiTriggerInput')) {
      el('qiTriggerInput').value = cur.exitPhrase || '';
    }
    if (el('qiDurationInput') && document.activeElement !== el('qiDurationInput')) {
      el('qiDurationInput').value = cur.durationSec ? String(cur.durationSec) : '';
    }
    if (el('qiFollowMode') && document.activeElement !== el('qiFollowMode')) {
      el('qiFollowMode').value = cur.followMode || 'MANUAL';
    }
    const firstHw = (Array.isArray(cur.cues) ? cur.cues : []).find((c) => c.hwAction && c.hwAction.target && c.hwAction.target !== 'NONE');
    if (el('qiHwTarget') && document.activeElement !== el('qiHwTarget')) {
      el('qiHwTarget').value = firstHw ? firstHw.hwAction.target : 'NONE';
    }
    if (el('qiHwCmd') && document.activeElement !== el('qiHwCmd')) {
      el('qiHwCmd').value = firstHw ? (firstHw.hwAction.cmd || '') : '';
    }
  }

  // Wire Quick Inspector tabs & controls
  const qiTabs = document.querySelectorAll('#quickInspector .qi-tab');
  qiTabs.forEach((btn) => {
    btn.onclick = () => {
      const t = btn.dataset.qiTab;
      qiTabs.forEach((x) => x.classList.toggle('active', x === btn));
      document.querySelectorAll('#quickInspector .qi-pane').forEach((p) => {
        p.classList.toggle('active', p.dataset.qiPane === t);
      });
      if (el('qiBody') && !el('qiBody').classList.contains('open')) {
        el('qiBody').classList.add('open');
        el('quickInspector')?.classList.add('qi-expanded');
        if (el('qiToggleBtn')) el('qiToggleBtn').textContent = 'Свернуть';
      }
    };
  });
  if (el('qiToggleBtn')) {
    el('qiToggleBtn').onclick = () => {
      const open = el('qiBody')?.classList.toggle('open');
      el('quickInspector')?.classList.toggle('qi-expanded', Boolean(open));
      el('qiToggleBtn').textContent = open ? 'Свернуть' : 'Развернуть';
    };
  }
  if (el('qiTriggerSaveBtn')) {
    el('qiTriggerSaveBtn').onclick = () => {
      const cur = getCurrentLine();
      if (!cur || !canControlShow()) { toast('Только в режиме управления.'); return; }
      cur.exitPhrase = el('qiTriggerInput').value.trim();
      const durVal = Number(el('qiDurationInput')?.value || 0);
      if (Number.isFinite(durVal) && durVal >= 0) cur.durationSec = Math.round(durVal);
      cur.followMode = el('qiFollowMode').value || 'MANUAL';
      bumpStateVersion();
      rebuildWordWeights();
      persistLocalSnapshot();
      renderAll();
      if (typeof pushRoomState === 'function') pushRoomState({}, false);
      toast(`Сохранены триггер и режим (${cur.followMode}) для Q${String(cur.id).padStart(3, '0')}`);
    };
  }
  if (el('qiHwSaveBtn')) {
    el('qiHwSaveBtn').onclick = () => {
      const cur = getCurrentLine();
      if (!cur || !canControlShow()) { toast('Только в режиме управления.'); return; }
      const target = el('qiHwTarget').value || 'NONE';
      const cmd = el('qiHwCmd').value.trim();
      if (!Array.isArray(cur.cues)) cur.cues = [];
      // Only update an existing hwAction cue; NEVER overwrite an unrelated backstage/dept cue[0]!
      let cue = cur.cues.find((c) => c.hwAction);
      if (!cue) {
        const deptByTarget = { LIGHT: 'LIGHT', MIXER: 'SOUND', TRACK: 'SOUND', RESOLUME: 'VIDEO', OBS: 'VIDEO', VMIX: 'VIDEO', COMPANION: 'DIRECTOR' };
        cue = { id: `qihw_${Date.now()}`, dept: deptByTarget[target] || 'VIDEO', text: `${target}: ${cmd || 'HW'}`, hwAction: { target, cmd, mode: 'confirm' } };
        cur.cues.push(cue);
      } else {
        cue.hwAction = { target, cmd, mode: (cue.hwAction && cue.hwAction.mode) || 'confirm' };
      }
      bumpStateVersion();
      persistLocalSnapshot();
      renderAll();
      if (typeof pushRoomState === 'function') pushRoomState({}, false);
      toast(`Аппаратная команда обновлена для Q${String(cur.id).padStart(3, '0')}`);
    };
  }
  if (el('qiOpenRackBtn')) el('qiOpenRackBtn').onclick = () => el('audioRackBtn')?.click();
  if (el('qiOpenTallyBtn')) el('qiOpenTallyBtn').onclick = () => el('tallyBtn')?.click();
  if (el('qiOpenStageBtn')) el('qiOpenStageBtn').onclick = () => el('stageMonitorBtn')?.click();

  // Master Bar PANIC & Rundown + CUE
  if (el('topPanicBtn')) el('topPanicBtn').onclick = () => sendBridgePanic();
  if (el('rundownAddCueBtn')) el('rundownAddCueBtn').onclick = () => {
    const created = insertNewLineAfter(state.currentLineId);
    if (created) openLineEditor(created.id);
  };

  // Tablet thumb rail (HOLD / Mode / Undo / PTT / GO)
  if (el('tabRailHoldBtn')) el('tabRailHoldBtn').onclick = () => el('holdShowBtn')?.click();
  if (el('tabRailModeBtn')) el('tabRailModeBtn').onclick = () => {
    el('modeToggleBtn')?.click();
    el('tabRailModeBtn').textContent = state.controlMode === 'AI_AUTO' ? 'AUTO AI' : 'РУЧНОЙ';
  };
  if (el('tabRailUndoBtn')) el('tabRailUndoBtn').onclick = () => undoLastJump();
  if (el('tabRailGoBtn')) el('tabRailGoBtn').onclick = () => stepLine(1);
  const bindAltPttBtn = (btn) => {
    if (!btn) return;
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      try { btn.setPointerCapture(e.pointerId); } catch {}
      btn.classList.add('recording');
      if (window.innerWidth <= 767) el('pttPreviewBar')?.classList.add('ptt-floating');
      startPttHold();
    });
    const rel = () => { btn.classList.remove('recording'); releasePttHold(); };
    btn.addEventListener('pointerup', rel);
    btn.addEventListener('pointercancel', rel);
  };
  bindAltPttBtn(el('tabRailPttBtn'));
  bindAltPttBtn(el('mobDockPttBtn'));

  // Hook Anchor Timer + Monolith Notch into existing 1s ticker
  setInterval(() => {
    updateAnchorTimerUI(getCurrentLine());
    updateMonolithNotchStatus();
  }, 1000);

  // Immediate resync on visibilitychange (iOS/mobile wake from background)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if (lanWs && lanWs.readyState === WebSocket.OPEN) {
      const rHash = computeRoomTopicBase(state.code, state.roomPin || '');
      try {
        lanWs.send(JSON.stringify({ type: 'resync', room_hash: rHash }));
        lanWs.send(JSON.stringify({ type: 'clock_ping', t_send: Date.now() }));
      } catch {}
    } else if (cfg.appMode === 'TEAM' && resolveLanSyncUrl()) {
      connectLanSync();
    }
  });

  // =========================================================================
  // WHEN -> IF -> THEN Conditional Automation Engine (v15.0)
  // =========================================================================
  const LS_RULES_KEY_PREFIX = 'stagesync_rules_v15_';
  const automationVars = {};
  const ruleCooldownMap = new Map();
  const manualOverrideLock = {}; // target -> unlock timestamp ms

  function getRulesStorageKey() { return `${LS_RULES_KEY_PREFIX}${state.code || 'default'}`; }
  function loadAutomationRules() {
    try {
      const raw = JSON.parse(localStorage.getItem(getRulesStorageKey()) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch { return []; }
  }
  function saveAutomationRules(rules) {
    safeLsSet(getRulesStorageKey(), JSON.stringify(rules));
  }
  let automationRules = loadAutomationRules();

  function validateAutomationRules(rules) { return window.__StageSyncV16.rules.validateAutomationRules(rules); }

  function evalRuleGuard(ifGuard) {
    const raw = String(ifGuard || '').trim();
    if (!raw) return true;
    const clauses = raw.split(/&&|\band\b/i).map((s) => s.trim()).filter(Boolean);
    for (const cl of clauses) {
      if (/^!ai_hold$/i.test(cl)) {
        if ((typeof showHold !== 'undefined' && showHold) || state.controlMode === 'PAUSED') return false;
      } else if (/^armed$/i.test(cl)) {
        if (hwSafetyMode !== 'ARMED') return false;
      } else if (/^mode\s*==\s*(\w+)$/i.test(cl)) {
        const exp = cl.match(/^mode\s*==\s*(\w+)$/i)[1].toUpperCase();
        if (String(state.sessionMode || 'REHEARSAL').toUpperCase() !== exp) return false;
      } else if (/^([a-zA-Z_]\w*)\s*==\s*(.+)$/.test(cl)) {
        const m = cl.match(/^([a-zA-Z_]\w*)\s*==\s*(.+)$/);
        if (String(automationVars[m[1]] ?? '') !== m[2].trim().replace(/^['"]|['"]$/g, '')) return false;
      }
    }
    return true;
  }

  function markManualOverrideLock(target, ms = 15000) {
    if (!target) return;
    manualOverrideLock[String(target).toUpperCase()] = Date.now() + ms;
  }

  function evaluateAutomationRules(whenType, whenValue, dryRun = false) {
    const trace = [];
    const now = Date.now();
    automationRules.forEach((r) => {
      if (!r || !r.when || !r.then) return;
      if (String(r.when.type) !== String(whenType)) return;
      if (String(r.when.value || '') !== '' && String(r.when.value) !== String(whenValue)) return;
      if (!evalRuleGuard(r.ifGuard)) {
        trace.push(`${r.id}: GUARD_FALSE (${r.ifGuard})`);
        return;
      }
      const targetKey = String(r.then.target || '').toUpperCase();
      if (manualOverrideLock[targetKey] && manualOverrideLock[targetKey] > now) {
        trace.push(`${r.id}: SKIPPED_MANUAL_OVERRIDE_LOCK (${targetKey})`);
        return;
      }
      const cdMs = Number(r.then.cooldownMs || 2000);
      const lastRun = ruleCooldownMap.get(r.id) || 0;
      if (!dryRun && now - lastRun < cdMs) {
        trace.push(`${r.id}: COOLDOWN`);
        return;
      }
      const cmdLow = String(r.then.cmd || '').toLowerCase();
      if (cmdLow.startsWith('toggle_') || cmdLow.includes('toggle')) {
        trace.push(`${r.id}: BLOCKED_TOGGLE_FORBIDDEN`);
        return;
      }
      const execId = `rule:${r.id}:${now}`;
      if (r.then.setVar && r.then.setVar.includes('=')) {
        const [k, v] = r.then.setVar.split('=');
        if (!dryRun) automationVars[k.trim()] = v.trim();
      }
      if (!dryRun) {
        ruleCooldownMap.set(r.id, now);
        const act = parseHwCmdToAction(r.then.target, r.then.cmd);
        if (act && studioBridgeWs && studioBridgeConnected && hwSafetyMode !== 'SAFE') {
          act.delay_ms = Number(r.then.delayMs || 0);
          studioBridgeWs.send(JSON.stringify({
            v: 1,
            type: 'EXEC_CUE',
            exec_id: execId,
            origin: 'engine',
            safety_class: r.then.safetyClass || 'NORMAL',
            arm_token: bridgeArmToken,
            source: 'RULE_ENGINE',
            issued_at_ms: now,
            ttl_ms: 2500,
            actions: [act],
          }));
        }
        logShowEvent('RULE_FIRE', `${r.id}: ${r.then.target} ${r.then.cmd}`, { origin: 'engine', execId });
      }
      trace.push(`${r.id}: ${dryRun ? 'DRY_RUN_WOULD_FIRE' : 'FIRED'} -> ${r.then.target} ${r.then.cmd} (origin:engine)`);
    });
    return trace;
  }

  function renderAutomationRulesList() {
    const box = el('rulesListWrap');
    if (!box) return;
    if (!automationRules.length) {
      box.innerHTML = '<div style="opacity:0.65;">Правил пока нет. Пример: WHEN line_uid=15 | IF mode==SHOW && armed | THEN RESOLUME col 4</div>';
      return;
    }
    const v = validateAutomationRules(automationRules);
    const errHtml = v.ok ? '' : `<div style="color:var(--signal-danger);font-weight:700;">Валидатор: ${v.errors.map(escapeHtml).join(' | ')}</div>`;
    box.innerHTML = errHtml + automationRules.map((r, i) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:4px 7px;border:1px solid var(--border-hairline);border-radius:7px;background:var(--bg-elevated);">
        <span><b>${escapeHtml(r.id)}</b> · WHEN ${escapeHtml(r.when.type)}=${escapeHtml(r.when.value || '*')} ${r.ifGuard ? `· IF ${escapeHtml(r.ifGuard)}` : ''} → THEN ${escapeHtml(r.then.target)} <code>${escapeHtml(r.then.cmd)}</code></span>
        <button type="button" data-del-rule="${i}" style="font-size:10.5px;padding:2px 6px;">Удалить</button>
      </div>`).join('');
    box.querySelectorAll('button[data-del-rule]').forEach((b) => {
      b.onclick = () => {
        automationRules.splice(Number(b.dataset.delRule), 1);
        saveAutomationRules(automationRules);
        renderAutomationRulesList();
      };
    });
  }
  if (el('ruleAddBtn')) {
    el('ruleAddBtn').onclick = () => {
      const cmd = (el('ruleThenCmd')?.value || '').trim();
      if (!cmd) { toast('Укажите команду THEN.'); return; }
      if (/toggle/i.test(cmd)) { toast('Запрещено: команды toggle_* не допускаются в правилах (только абсолютные).', 4200); return; }
      const newRule = {
        id: `R${automationRules.length + 1}`,
        when: { type: el('ruleWhenType')?.value || 'line_uid', value: (el('ruleWhenVal')?.value || '').trim() },
        ifGuard: (el('ruleIfGuard')?.value || '').trim(),
        then: {
          target: el('ruleThenTarget')?.value || 'RESOLUME',
          cmd,
          setVar: (el('ruleSetVar')?.value || '').trim(),
          delayMs: 0,
          cooldownMs: 2000,
          safetyClass: 'NORMAL',
        },
      };
      const candidate = [...automationRules, newRule];
      const v = validateAutomationRules(candidate);
      if (!v.ok) {
        toast('Отклонено валидатором: ' + v.errors[0], 4500);
        return;
      }
      automationRules = candidate;
      saveAutomationRules(automationRules);
      if (el('ruleThenCmd')) el('ruleThenCmd').value = '';
      renderAutomationRulesList();
      toast(`Добавлено правило ${newRule.id}`);
    };
  }
  if (el('ruleDryRunBtn')) {
    el('ruleDryRunBtn').onclick = () => {
      const v = validateAutomationRules(automationRules);
      const t = evaluateAutomationRules('line_uid', state.currentLineId, true);
      toast(`DRY-RUN (${v.ok ? 'валидно' : 'ошибки'}): ${t.length ? t.join(' ; ') : 'нет совпадений на текущей Q'}`, 4500);
    };
  }

  // =========================================================================
  // PHASE 5 — PRO VENUE / ENTERPRISE READINESS (v15.0)
  // =========================================================================
  const LS_VENUE_KEY = 'stagesync_venue_profile_v15';
  const recentErrorsLog = [];
  window.addEventListener('error', (ev) => {
    recentErrorsLog.push({ ts: Date.now(), msg: String(ev.message || 'error').slice(0, 220), src: String(ev.filename || '').slice(0, 120), line: ev.lineno || 0 });
    if (recentErrorsLog.length > 50) recentErrorsLog.shift();
  });

  function loadVenueProfile() {
    try { return JSON.parse(localStorage.getItem(LS_VENUE_KEY) || 'null') || { name: 'Основная площадка', bridgeUrl: cfg.bridgeUrl || '', micPatch: 'CH1 Leading Vocal', consoles: {}, safeMacros: { light: 'House Light Cue 999', sound: 'Fade Music / Keep Announce Mic', video: 'Safe Slide Col 1' } }; }
    catch { return { name: 'Основная площадка', bridgeUrl: '', micPatch: '', consoles: {}, safeMacros: {} }; }
  }
  function saveVenueProfile(vp) { safeLsSet(LS_VENUE_KEY, JSON.stringify(vp)); }
  let venueProfile = loadVenueProfile();

  async function sha256Hex(str) {
    if (window.crypto && crypto.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return bytesToHex(new Uint8Array(buf));
    }
    return computeScriptFingerprint(str);
  }

  function migrateScriptSchema(rawScript, fromVersion = 1) {
    if (!Array.isArray(rawScript)) return [];
    return rawScript.map((l, idx) => ({
      id: Number.isFinite(Number(l.id)) ? Number(l.id) : idx,
      isHeader: Boolean(l.isHeader),
      isAction: Boolean(l.isAction),
      blockType: l.blockType || 'DIALOGUE',
      durationSec: Number(l.durationSec) || 0,
      exitPhrase: String(l.exitPhrase || ''),
      followMode: l.followMode || 'MANUAL',
      zone: l.zone || 'MAIN_STAGE',
      approvalStatus: l.approvalStatus || 'APPROVED',
      speaker: String(l.speaker || ''),
      text: String(l.text || ''),
      cues: Array.isArray(l.cues) ? l.cues : [],
    }));
  }

  async function exportShowPack() {
    const coreObj = {
      schema_version: 15,
      show_id: state.code,
      title: state.title,
      exported_at: new Date().toISOString(),
      script: serializeScriptClean(state.script),
      rules: automationRules || [],
      media_refs: [],
    };
    const coreJson = JSON.stringify(coreObj);
    const checksum = await sha256Hex(coreJson);
    const pack = { ...coreObj, sha256: checksum };
    const blob = new Blob([JSON.stringify(pack, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${state.code.toLowerCase()}.showpack`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    toast(`ShowPack экспортирован (SHA-256: ${checksum.slice(0, 10)}...)`, 3500);
  }

  async function importShowPackFile(file) {
    if (!file) return;
    try {
      const txt = await file.text();
      const parsed = JSON.parse(txt);
      if (parsed.sha256) {
        const { sha256, ...rest } = parsed;
        const calc = await sha256Hex(JSON.stringify(rest));
        if (calc !== sha256) {
          const ok = await uiConfirm(`Контрольная сумма SHA-256 не совпала (файл мог быть изменён).\nИмпортировать всё равно?`, { title: 'Проверка ShowPack', okText: 'Импортировать', danger: true });
          if (!ok) return;
        }
      }
      const rawScript = Array.isArray(parsed.script) ? parsed.script : (Array.isArray(parsed) ? parsed : null);
      if (!rawScript || !rawScript.length) { toast('Некорректный формат .showpack / JSON.'); return; }
      state.script = migrateScriptSchema(rawScript, Number(parsed.schema_version || 1));
      if (parsed.title) state.title = String(parsed.title);
      if (Array.isArray(parsed.rules)) {
        automationRules = parsed.rules;
        saveAutomationRules(automationRules);
        renderAutomationRulesList();
      }
      bumpStateVersion();
      rebuildWordWeights();
      persistLocalSnapshot();
      renderAll();
      if (typeof pushRoomState === 'function') pushRoomState({}, true);
      toast(`ShowPack «${state.title}» импортирован (${state.script.length} строк, schema v15).`, 3500);
    } catch (e) {
      toast('Ошибка чтения ShowPack: ' + e.message, 4000);
    }
  }

  // Live Hot-Edit delta broadcast (no show reload, no timer reset)
  function applyHotEditDelta(data, broadcast = true) {
    const lid = Number(data.line_id);
    const line = state.script.find((l) => l.id === lid);
    if (!line) return false;
    if (typeof data.text === 'string') line.text = data.text;
    if (typeof data.exitPhrase === 'string') line.exitPhrase = data.exitPhrase;
    if (data.followMode) line.followMode = data.followMode;
    line.approvalStatus = 'APPROVED';
    bumpStateVersion();
    rebuildWordWeights();
    persistLocalSnapshot();
    renderAll();
    if (broadcast && cfg.appMode === 'TEAM') {
      publishRoomEvent('line_hot_edit', { line_id: lid, text: line.text, exitPhrase: line.exitPhrase, followMode: line.followMode, master_epoch: state.masterEpoch || 1 });
    }
    return true;
  }

  async function openLiveHotEditById(lineId) {
    const target = state.script.find((l) => l.id === Number(lineId));
    if (!target || !canControlShow()) { toast('Hot-Edit доступен в режиме управления.'); return; }
    const nextText = await uiPrompt(`Live Hot-Edit текста Q${String(target.id).padStart(3, '0')} (без сброса таймера):`, target.text || '', { title: 'Live Hot-Edit', okText: 'Разослать дельту' });
    if (nextText === null) return;
    applyHotEditDelta({ line_id: target.id, text: nextText }, true);
    logShowEvent('HOT_EDIT', `Live Hot-Edit Q${String(target.id).padStart(3, '0')}`);
    toast(`Дельта Hot-Edit разослана (Q${String(target.id).padStart(3, '0')}).`, 2500);
  }
  async function openLiveHotEditForCurrent() {
    const cur = getCurrentLine();
    if (cur) return openLiveHotEditById(cur.id);
  }

  // Pure-JS ZIP Store + CRC32 builder for Flight Recorder diagnostic export
  function crc32Bytes(buf) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < buf.length; i++) {
      crc ^= buf[i];
      for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
  function buildZipBlob(files) { return window.__StageSyncV16.safety.buildStoreZipBlob(files); }

  function exportFlightRecorderZip() {
    const anonCfg = {
      appMode: cfg.appMode,
      role: cfg.role,
      audioProfile: cfg.audioProfile,
      recognitionEngine: cfg.recognitionEngine,
      hasSupabase: Boolean(cfg.supabaseUrl),
      hasWorker: Boolean(cfg.workerUrl),
      hasBridge: Boolean(cfg.bridgeUrl),
      hasAccessKey: Boolean(cfg.accessKey),
      hasBridgeToken: Boolean(cfg.bridgeToken),
      theme: currentThemePref,
      // Secrets, PINs, tokens and roomKeys are intentionally excluded
    };
    const zip = buildZipBlob([
      { name: 'build_info.json', content: { app: 'StageSync Pro', version: APP_VERSION, exportedAt: new Date().toISOString(), roomCode: state.code, sessionMode: state.sessionMode } },
      { name: 'events.json', content: showLogEvents.slice(-1500) },
      { name: 'rtt_metrics.json', content: { lanRttMs, clockOffsetMs, samples: lanClockSamples } },
      { name: 'config_anonymized.json', content: anonCfg },
      { name: 'recent_errors.json', content: recentErrorsLog },
    ]);
    const url = URL.createObjectURL(zip);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stagesync_flight_recorder_${state.code}_${Date.now()}.zip`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast('Flight Recorder ZIP сформирован и скачан.', 3200);
  }

  // Timecode parser + live incoming SMPTE/MTC/Art-Net trigger handler
  let lastTcTriggeredLineKey = '';
  function parseTimecodeFrames(tcStr, fps = 25) {
    const m = String(tcStr || '').trim().match(/^(\d{1,2}):(\d{2}):(\d{2})[:;](\d{2})$/);
    if (!m) return null;
    const [, hh, mm, ss, ff] = m.map(Number);
    if (mm >= 60 || ss >= 60 || ff >= fps) return null;
    return (((hh * 3600 + mm * 60 + ss) * fps) + ff);
  }
  function handleIncomingTimecode(tcStr, fps = 25) {
    const frames = parseTimecodeFrames(tcStr, fps);
    if (frames === null) return;
    if (el('tcInputField') && document.activeElement !== el('tcInputField')) el('tcInputField').value = tcStr;
    if (haState === 'ACTIVE_MASTER' && state.controlMode === 'AI_AUTO' && !(typeof showHold !== 'undefined' && showHold)) {
      const match = (state.script || []).find((l) => l && l.timecode && parseTimecodeFrames(l.timecode, fps) === frames);
      if (match && match.id !== state.currentLineId) {
        const key = `${match.id}:${frames}`;
        if (lastTcTriggeredLineKey !== key) {
          lastTcTriggeredLineKey = key;
          jumpToLine(match.id, false, true);
          logShowEvent('TIMECODE_GO', `TC ${tcStr} → Q${String(match.id).padStart(3, '0')}`);
        }
      }
    }
  }

  // Wire active zone selector
  if (el('showZoneSelect')) {
    el('showZoneSelect').value = cfg.activeZone || 'MAIN_STAGE';
    el('showZoneSelect').onchange = () => {
      cfg.activeZone = el('showZoneSelect').value || 'MAIN_STAGE';
      saveCfg();
      logShowEvent('ZONE_SWITCH', `Активная зона: ${cfg.activeZone}`);
      toast(`Зона площадки: ${cfg.activeZone}`, 2200);
    };
  }

  // Intermission countdown timer
  let intermissionEndTs = 0;
  if (el('intermissionToggleBtn')) {
    el('intermissionToggleBtn').onclick = () => {
      if (intermissionEndTs > Date.now()) {
        intermissionEndTs = 0;
        el('intermissionToggleBtn').textContent = 'Антракт 15м';
        updateAnchorTimerUI(getCurrentLine());
        toast('Антракт отменён.');
      } else {
        intermissionEndTs = Date.now() + 15 * 60 * 1000;
        el('intermissionToggleBtn').textContent = 'Стоп антракт';
        updateAnchorTimerUI(getCurrentLine());
        logShowEvent('INTERMISSION_START', 'Старт антракта 15:00');
        toast('Антракт запущен (15:00).');
      }
    };
  }

  // QLab Auto-Follow + WHEN timer automation rules (VAMP holds loop until GO / exitPhrase)
  let lastAutoFollowFiredKey = '';
  const firedTimerRules = new Set();
  setInterval(() => {
    if (intermissionEndTs > Date.now()) {
      updateAnchorTimerUI(getCurrentLine());
      return;
    }
    const cur = getCurrentLine();
    if (!cur || !canControlShow() || (typeof showHold !== 'undefined' && showHold)) return;
    const elapsedSec = Math.floor((Date.now() + clockOffsetMs - (state.blockStartedAt || Date.now())) / 1000);
    // Evaluate WHEN: timer rules once per line run
    if (haState === 'ACTIVE_MASTER' && automationRules.length) {
      automationRules.forEach((r) => {
        if (r && r.when && r.when.type === 'timer') {
          const targetSec = Number(r.when.value || 0);
          const rk = `${r.id}:${cur.id}:${state.blockStartedAt}`;
          if (targetSec > 0 && elapsedSec >= targetSec && !firedTimerRules.has(rk)) {
            firedTimerRules.add(rk);
            evaluateAutomationRules('timer', r.when.value);
          }
        }
      });
    }
    // VAMP explicitly holds the block in a loop — never auto-advances on duration expiry
    if (cur.followMode === 'VAMP') return;
    if (cur.followMode === 'AUTO_FOLLOW' && Number(cur.durationSec) > 0) {
      const key = `${cur.id}:${state.blockStartedAt}`;
      if (elapsedSec >= Number(cur.durationSec) && lastAutoFollowFiredKey !== key) {
        lastAutoFollowFiredKey = key;
        stepLine(1);
      }
    }
  }, 500);

  // WebMIDI hardware GO trigger support (MIDI Note / CC + WHEN incoming_osc_midi)
  let midiAccessObj = null;
  async function enableWebMidiGo() {
    if (!navigator.requestMIDIAccess) { toast('WebMIDI не поддерживается в этом браузере (используйте Chrome/Edge).', 4000); return; }
    try {
      midiAccessObj = await navigator.requestMIDIAccess();
      let count = 0;
      midiAccessObj.inputs.forEach((inp) => {
        count++;
        inp.onmidimessage = (msg) => {
          const [status, data1, data2] = msg.data || [];
          const cmd = status & 0xf0;
          if (cmd === 0x90 && data2 > 0) {
            if (typeof evaluateAutomationRules === 'function') evaluateAutomationRules('incoming_osc_midi', `midi:note:${data1}`);
            if (data1 === 60) stepLine(1);       // Note C4 -> GO
            else if (data1 === 62) undoLastJump(); // Note D4 -> UNDO
            else if (data1 === 64 && el('holdShowBtn')) el('holdShowBtn').click(); // E4 -> HOLD
          }
        };
      });
      toast(`WebMIDI подключён (входов: ${count}). Note 60=GO, 62=Undo, 64=HOLD.`, 4500);
    } catch (e) { toast('Ошибка WebMIDI: ' + e.message, 3500); }
  }

  // USB Foot Pedal / WebHID keyboard-mapped fallback (PageDown/F13/F14)
  window.addEventListener('keydown', (e) => {
    if (['F13', 'F14'].includes(e.code) && !e.repeat) {
      e.preventDefault();
      if (e.code === 'F13') stepLine(1);
      else undoLastJump();
    }
  });

  // Pre-Flight Check Modal
  function runPreflightChecksUI() {
    const box = el('preflightChecklist');
    if (!box) return;
    const val = validateScenarioForArmed();
    const hasBackup = (onlineRoster || []).some((u) => u.cid !== CLIENT_ID && (u.role === 'ASSISTANT' || u.role === 'DIRECTOR' || u.canControl));
    const tcOk = !el('tcInputField')?.value.trim() || parseTimecodeFrames(el('tcInputField').value, Number(el('tcFpsSelect')?.value || 25)) !== null;
    const preKeys = Object.keys(bridgeTargetHealth || {});
    const preOkCount = preKeys.filter((k) => bridgeTargetHealth[k] && bridgeTargetHealth[k].ok).length;
    const preDetail = preKeys.length
      ? `${preOkCount}/${preKeys.length} пультов доступны (${preKeys.map((k) => `${k}:${bridgeTargetHealth[k].ok ? 'OK' : 'ERR'}`).join(', ')})`
      : (studioBridgeConnected ? 'Запрос PRECHECK_TARGETS отправлен...' : 'Запустите Studio Bridge для пинга пультов');
    const items = [
      { ok: Boolean(isListening || micStream), title: '1. Микрофон / аудиовход', detail: isListening ? `Активен (${currentDbVal} dB)` : 'Не запущен (нажмите «Слушать»)' },
      { ok: Boolean(studioBridgeConnected || lanWsConnected), title: '2. LAN-мост и синхронизация', detail: lanWsConnected ? `Подключён (RTT ${lanRttMs} ms)` : (studioBridgeConnected ? 'WS /bridge активен' : 'Отключён (локальный режим)') },
      { ok: preKeys.length ? preOkCount > 0 : Boolean(studioBridgeConnected), title: '3. Доступность пультов (PRECHECK)', detail: preDetail },
      { ok: val.ok, title: '4. Валидатор сценария', detail: val.ok ? `OK · Предупреждений: ${val.warnings.length}` : `Ошибок: ${val.errors.length} (DRAFT_AI: ${val.draftCount})` },
      { ok: hasBackup, title: '5. Hot Standby резервный пульт', detail: hasBackup ? 'Резерв обнаружен в сети' : 'Второй пульт управления не подключён' },
      { ok: tcOk, title: '6. Формат таймкода (SMPTE/MTC)', detail: tcOk ? 'Корректен' : 'Неверный формат HH:MM:SS:FF' },
    ];
    if (studioBridgeWs && studioBridgeConnected) {
      try { studioBridgeWs.send(JSON.stringify({ type: 'PRECHECK_TARGETS' })); } catch {}
    }
    box.innerHTML = items.map((it) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 11px;border-radius:10px;background:var(--bg-elevated);border:1px solid ${it.ok ? 'rgba(16,185,129,0.4)' : 'rgba(249,115,22,0.4)'};">
        <div>
          <div style="font-size:12.5px;font-weight:700;">${escapeHtml(it.title)}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);">${escapeHtml(it.detail)}</div>
        </div>
        <span style="font-family:var(--mono);font-size:11px;font-weight:800;color:${it.ok ? 'var(--signal-go)' : 'var(--signal-standby)'};">${it.ok ? 'OK' : 'CHECK'}</span>
      </div>`).join('');
  }

  function openPreflightModal() {
    runPreflightChecksUI();
    openModal('preflightModal');
  }

  // Prompt Book / Cue Sheet export (hidden iframe srcdoc PDF print + Excel-safe CSV UTF-8 BOM)
  function collectCueSheetRows(dept) {
    const rows = [];
    (state.script || []).forEach((line) => {
      const cues = (Array.isArray(line.cues) ? line.cues : []).filter((c) => dept === 'ALL' || c.dept === dept);
      if (cues.length) {
        cues.forEach((c) => {
          rows.push({
            q: `Q${String(line.id).padStart(3, '0')}`,
            dept: DEPT_LABELS[c.dept] || c.dept,
            zone: line.zone || 'MAIN_STAGE',
            trigger: line.exitPhrase || String(line.text || '').slice(0, 60),
            action: c.text || '',
            hw: (c.hwAction && c.hwAction.target !== 'NONE') ? `${c.hwAction.target}: ${c.hwAction.cmd}` : (c.techNote || ''),
          });
        });
      } else if (dept === 'ALL' && line.isHeader) {
        rows.push({ q: `Q${String(line.id).padStart(3, '0')}`, dept: 'РАЗДЕЛ', zone: line.zone || 'MAIN_STAGE', trigger: line.blockType || '', action: line.text || '', hw: '' });
      }
    });
    return rows;
  }

  function exportPromptBookCsv(dept) {
    const rows = collectCueSheetRows(dept);
    const escCsv = (v) => {
      let s = String(v || '');
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // CSV Formula Injection protection
      return `"${s.replace(/"/g, '""')}"`;
    };
    const lines = ['Q;Цех;Зона;Триггер;Действие;Оборудование / Заметка', ...rows.map((r) => [r.q, r.dept, r.zone, r.trigger, r.action, r.hw].map(escCsv).join(';'))];
    // UTF-8 BOM for clean Cyrillic display in Excel
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `StageSync_CueSheet_${state.code}_${dept}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    toast(`Cue Sheet CSV скачан (${rows.length} строк).`);
  }

  function printPromptBookPdf(dept) {
    const rows = collectCueSheetRows(dept);
    const trs = rows.map((r) => `<tr><td>${escapeHtml(r.q)}</td><td>${escapeHtml(r.dept)}</td><td>${escapeHtml(r.trigger)}</td><td>${escapeHtml(r.action)}</td><td>${escapeHtml(r.hw)}</td></tr>`).join('');
    const docHtml = `<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><title>Prompt Book ${escapeHtml(state.title)}</title>
      <style>body{font-family:Inter,Arial,sans-serif;padding:20px;color:#111}h1{font-size:18px;margin:0 0 6px}p{margin:0 0 12px;font-size:12px;color:#555}table{width:100%;border-collapse:collapse;font-size:11px}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:left;vertical-align:top}th{background:#f1f5f9}</style>
      </head><body><h1>StageSync Pro — Prompt Book (${escapeHtml(dept)})</h1><p>${escapeHtml(state.title)} · Комната: ${escapeHtml(state.code)} · ${new Date().toLocaleString('ru-RU')}</p>
      <table><thead><tr><th>Q</th><th>Цех</th><th>Триггер / Реплика</th><th>Действие</th><th>Оборудование / Заметка</th></tr></thead><tbody>${trs}</tbody></table></body></html>`;
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    iframe.srcdoc = docHtml;
    document.body.appendChild(iframe);
    iframe.onload = () => {
      try { iframe.contentWindow.focus(); iframe.contentWindow.print(); } catch {}
      setTimeout(() => iframe.remove(), 2500);
    };
  }

  // Wire Phase 5 UI controls & remaining Quick Inspector buttons
  if (el('qiOpenPreflightBtn')) el('qiOpenPreflightBtn').onclick = openPreflightModal;
  if (el('qiFlightRecBtn')) el('qiFlightRecBtn').onclick = exportFlightRecorderZip;
  if (el('qiOpenPromptBookBtn')) el('qiOpenPromptBookBtn').onclick = () => openModal('promptBookModal');
  if (el('pfRunChecksBtn')) el('pfRunChecksBtn').onclick = runPreflightChecksUI;
  if (el('pfArmNowBtn')) el('pfArmNowBtn').onclick = async () => {
    const val = validateScenarioForArmed();
    if (!val.ok) {
      toast(`Невозможно ARMED: исправьте ошибки сценария (${val.errors.length}) или утвердите DRAFT_AI.`, 4200);
      runPreflightChecksUI();
      return;
    }
    const ok = await uiConfirm('Перевести Studio Bridge в боевой режим ARMED? Все автокоманды начнут отправляться в оборудование.', { title: 'Подтверждение ARMED', okText: 'ВКЛЮЧИТЬ ARMED', danger: true });
    if (!ok) return;
    closeModal('preflightModal');
    setBridgeMode('ARMED');
  };
  if (el('pfFlightRecBtn')) el('pfFlightRecBtn').onclick = exportFlightRecorderZip;
  if (el('pfEnableMidiBtn')) el('pfEnableMidiBtn').onclick = enableWebMidiGo;
  if (el('pfApproveAllDraftBtn')) el('pfApproveAllDraftBtn').onclick = () => { approveAllDraftLines(); runPreflightChecksUI(); };
  if (el('pfHotEditBtn')) el('pfHotEditBtn').onclick = () => { closeModal('preflightModal'); openLiveHotEditForCurrent(); };
  if (el('pfExportShowPackBtn')) el('pfExportShowPackBtn').onclick = exportShowPack;
  if (el('pfImportShowPackBtn')) el('pfImportShowPackBtn').onclick = () => el('pfImportShowPackInput')?.click();
  if (el('pfImportShowPackInput')) el('pfImportShowPackInput').onchange = (e) => { const f = e.target.files && e.target.files[0]; if (f) importShowPackFile(f); e.target.value = ''; };
  if (el('pfExportVenueBtn')) el('pfExportVenueBtn').onclick = () => {
    const blob = new Blob([JSON.stringify(venueProfile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'stagesync_venue_profile.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    toast('Venue Profile экспортирован.');
  };
  if (el('pbExportCsvBtn')) el('pbExportCsvBtn').onclick = () => exportPromptBookCsv(el('pbDeptSelect')?.value || 'ALL');
  if (el('pbPrintPdfBtn')) el('pbPrintPdfBtn').onclick = () => printPromptBookPdf(el('pbDeptSelect')?.value || 'ALL');

  const boot = () => {
    // WCAG ARIA semantics on all modals
    document.querySelectorAll('.modal-backdrop > .modal').forEach((m) => {
      m.setAttribute('role', 'dialog');
      m.setAttribute('aria-modal', 'true');
    });
    // Upgrade any legacy director PIN hash to WebCrypto PBKDF2 asynchronously on boot
    if (state.directorPin && (!state.directorPinHash || !state.directorPinHash.startsWith('pbkdf2$'))) {
      hashDirectorPinAsync(state.code, state.directorPin).then((h) => { state.directorPinHash = h; }).catch(() => {});
    }
    renderAutomationRulesList();
    applyThemeMode(currentThemePref);
    applySessionModeUI();
    // On smartphone OLED (<=767px), default filter to user's assigned department ("Мой цех")
    if (window.innerWidth <= 767 && cfg.role && ['SOUND', 'LIGHT', 'VIDEO', 'BACKSTAGE', 'DIRECTOR'].includes(cfg.role)) {
      deptFilter = cfg.role;
    }
    const unlockOnce = () => {
      if (typeof ensureAudioCtxRunning === 'function') ensureAudioCtxRunning().catch(() => {});
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('touchstart', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { once: true, passive: true });
    window.addEventListener('touchstart', unlockOnce, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnce, { once: true, passive: true });
    if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
      navigator.mediaDevices.addEventListener('devicechange', () => {
        if (typeof populateAudioDevices === 'function') populateAudioDevices(false);
        if (typeof populateOutputDevices === 'function') populateOutputDevices();
      });
    }
    applyFontScale();
    applyLayoutPrefs();
    loadShowLogForRoom();
    bindColResizer(el('resizerLeft'), 'left');
    bindColResizer(el('resizerRight'), 'right');
    bindRowResizer(el('resizerTop'));
    setDeptFilter(deptFilter);
    applyAppModeUI();
    const hasLocalRoom = Boolean(loadLocalEvents()[state.code]);
    const needsAuthGate = cfg.appMode === 'TEAM' && cfg.roomAuthStrict !== false && hadRoomParam && !sharedPinFromHash && !cfg.roomPins[state.code] && !hasLocalRoom;
    if (needsAuthGate && el('authGateModal')) {
      document.body.classList.add('auth-locked');
      if (el('authGateRoomLabel')) el('authGateRoomLabel').innerHTML = `Комната <b>${escapeHtml(state.code)}</b> защищена. Введите PIN комнаты или отсканируйте QR-код от режиссёра.`;
      openModal('authGateModal');
      rebuildWordWeights();
      renderAll();
      return;
    }
    pendingShowOnb = maybeShowOnboarding();
    if (!pendingShowOnb) {
      connectSync();
      maybeShowWelcome();
    } else {
      rebuildWordWeights();
      renderAll();
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else setTimeout(boot, 0);

  // ==================== StageSync Pro v16.0: Hybrid Offline STT + Desktop Auto-Config ====================
  let lastTelemetrySampleTs = 0;
  let localSttAvailable = false;
  let localSttActive = false;
  let localSttDevicesCache = [];
  let localSttStatusCache = null;

  function buildSttContextPrompt() {
    const curIdx = getLineIndexById(state.currentLineId);
    const slice = (state.script || []).slice(Math.max(0, curIdx), Math.max(0, curIdx) + 6);
    return slice.map((l) => l && l.text ? String(l.text).trim() : '').filter(Boolean).join(' ').slice(0, 600);
  }

  function pushLocalSttContext() {
    if (!studioBridgeWs || !studioBridgeConnected || !localSttActive) return;
    try {
      studioBridgeWs.send(JSON.stringify({ v: 1, type: 'UPDATE_STT_CONTEXT', context_prompt: buildSttContextPrompt() }));
    } catch {}
  }

  function updateLocalSttMeter(d) {
    const fill = el('localSttMeterFill');
    const lbl = el('localSttMeterDb');
    const dbfs = Number(d.dbfs ?? -60);
    const pct = Math.max(0, Math.min(100, ((dbfs + 60) / 60) * 100));
    if (fill) {
      fill.style.width = `${pct.toFixed(1)}%`;
      fill.classList.toggle('clip', Boolean(d.clip));
    }
    if (lbl) lbl.textContent = `${dbfs.toFixed(0)} dBFS${d.vad_speech ? ' · РЕЧЬ' : ''}${d.clip ? ' · CLIP!' : ''}`;
    currentDbVal = Math.round(dbfs);
    if (d.vad_speech) vadAudioClass = 'SPEECH';
  }

  function updateLocalSttModelProgress(d) {
    const wrap = el('localSttProgressWrap');
    const fill = el('localSttProgressFill');
    const txt = el('localSttProgressText');
    if (wrap) wrap.classList.add('visible');
    const pct = Math.max(0, Math.min(100, Number(d.percent || 0)));
    if (fill) fill.style.width = `${pct.toFixed(0)}%`;
    if (txt) txt.textContent = `${d.model_id || 'model'}: ${d.status || 'Загрузка...'} ${pct.toFixed(0)}%`;
    if (d.status === 'ready' || d.status === 'done') {
      toast(`Офлайн-модель ${d.model_id || ''} готова!`, 3500);
      setTimeout(() => { if (wrap) wrap.classList.remove('visible'); refreshLocalBridgeSttInfo(); }, 1800);
    } else if (d.status === 'error') {
      toast(`Ошибка загрузки модели: ${d.detail || ''}`, 4500);
    }
  }

  function updateLocalSttStatusUI() {
    const pill = el('localSttStatusPill');
    const toggleBtn = el('localSttToggleBtn');
    if (pill) {
      if (localSttActive) {
        pill.textContent = `Офлайн ИИ: СЛУШАЕТ`;
        pill.style.color = '#86efac';
      } else if (localSttStatusCache && localSttStatusCache.ok) {
        const gpu = localSttStatusCache.cuda_devices > 0 ? `GPU (${localSttStatusCache.gpu_name || 'CUDA'})` : 'CPU INT8';
        const engs = [];
        if (localSttStatusCache.engines?.sherpa_onnx) engs.push('sherpa-onnx');
        if (localSttStatusCache.engines?.faster_whisper) engs.push('Whisper');
        pill.textContent = `${engs.join(' + ') || 'Нет движка'} · ${gpu}`;
        pill.style.color = engs.length ? '#93c5fd' : '#fca5a5';
      } else {
        pill.textContent = 'Требуется подключение Bridge';
        pill.style.color = 'var(--text-dim)';
      }
    }
    if (toggleBtn) {
      toggleBtn.textContent = localSttActive ? 'Остановить Local STT' : 'Запустить Local STT';
      toggleBtn.classList.toggle('danger', localSttActive);
      toggleBtn.classList.toggle('primary', !localSttActive);
    }
  }

  async function refreshLocalBridgeSttInfo() {
    const rawUrl = (el('rackBridgeUrl')?.value || cfg.bridgeUrl || 'ws://127.0.0.1:8765/bridge').trim();
    const tok = (el('rackBridgeToken')?.value || cfg.bridgeToken || '').trim();
    const sttClient = window.__StageSyncV16 && window.__StageSyncV16.sttClient;
    if (!sttClient) return;
    try {
      const [devs, st] = await Promise.all([
        sttClient.fetchBridgeAudioDevices(rawUrl, tok).catch(() => []),
        sttClient.fetchBridgeSttStatus(rawUrl, tok).catch(() => null),
      ]);
      localSttDevicesCache = devs;
      localSttStatusCache = st;
      localSttAvailable = Boolean(st && st.ok && (st.engines?.sherpa_onnx || st.engines?.faster_whisper));
      const devSel = el('localSttDeviceSelect');
      if (devSel) {
        const prev = devSel.value;
        devSel.innerHTML = devs.length
          ? devs.map((dv) => `<option value="${dv.id}">[${escapeHtml(dv.hostapi)}] ${escapeHtml(dv.name)} (${dv.max_input_channels} ch)</option>`).join('')
          : '<option value="">Нет доступных WASAPI/ASIO входов</option>';
        if (prev && devs.some((dv) => String(dv.id) === String(prev))) devSel.value = prev;
        else if (cfg.localSttDeviceId != null) devSel.value = String(cfg.localSttDeviceId);
        updateLocalSttChannelOptions();
      }
      const mdlSel = el('localSttModelSelect');
      if (mdlSel && st && Array.isArray(st.models)) {
        mdlSel.innerHTML = st.models.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.label)} (${m.downloaded ? 'Готова' : m.size_mb + ' МБ'})</option>`).join('');
      }
      updateLocalSttStatusUI();
    } catch {}
  }

  function updateLocalSttChannelOptions() {
    const devSel = el('localSttDeviceSelect');
    const chSel = el('localSttChannelSelect');
    if (!devSel || !chSel) return;
    const dev = localSttDevicesCache.find((d) => String(d.id) === String(devSel.value));
    const maxCh = Math.max(1, Number(dev?.max_input_channels || 2));
    const opts = [
      '<option value="SUM_LR">Sum L+R (моно)</option>',
      '<option value="LEFT">Left (Ch 1)</option>',
      '<option value="RIGHT">Right (Ch 2)</option>',
    ];
    for (let i = 0; i < Math.min(32, maxCh); i++) {
      opts.push(`<option value="MONO_${i}">Моно канал Ch ${i + 1}</option>`);
    }
    chSel.innerHTML = opts.join('');
    if (cfg.localSttChannel) chSel.value = cfg.localSttChannel;
  }

  function startLocalBridgeSttSession() {
    if (!studioBridgeWs || !studioBridgeConnected) {
      toast('Сначала подключите StageSync Bridge (вкладка «Мост»).', 3200);
      return;
    }
    const modeSel = el('localSttEngineSelect');
    const devSel = el('localSttDeviceSelect');
    const chSel = el('localSttChannelSelect');
    const hpfChk = el('localSttHpfToggle');
    const langSel = el('localSttLangSelect');
    const engine = (modeSel && modeSel.value) || 'HYBRID';
    const rawCh = (chSel && chSel.value) || 'LEFT';
    let channelMode = 'LEFT';
    let channelIndex = 0;
    if (rawCh.startsWith('MONO_')) {
      channelMode = 'MONO_CH';
      channelIndex = Number(rawCh.replace('MONO_', '')) || 0;
    } else {
      channelMode = rawCh;
    }
    const devId = devSel && devSel.value !== '' ? Number(devSel.value) : null;
    cfg.recognitionEngine = 'LOCAL_BRIDGE';
    cfg.localSttDeviceId = devId;
    cfg.localSttChannel = rawCh;
    saveCfg();
    const pkt = window.__StageSyncV16.sttClient.buildStartSttPacket({
      engine,
      deviceId: devId,
      channelMode,
      channelIndex,
      gainDb: Number(cfg.inputGainDb || 0),
      hpfEnabled: hpfChk ? hpfChk.checked : true,
      language: (langSel && langSel.value) || 'ru',
      whisperModel: (localSttStatusCache && localSttStatusCache.cuda_devices > 0) ? 'small' : 'base',
      contextPrompt: buildSttContextPrompt(),
    });
    studioBridgeWs.send(JSON.stringify(pkt));
    isListening = true;
    localSttActive = true;
    updateLocalSttStatusUI();
  }

  function stopLocalBridgeSttSession() {
    if (studioBridgeWs && studioBridgeConnected) {
      try { studioBridgeWs.send(JSON.stringify({ v: 1, type: 'STOP_STT' })); } catch {}
    }
    localSttActive = false;
    updateLocalSttStatusUI();
  }

  if (el('localSttDeviceSelect')) el('localSttDeviceSelect').onchange = updateLocalSttChannelOptions;
  if (el('localSttRefreshBtn')) el('localSttRefreshBtn').onclick = refreshLocalBridgeSttInfo;
  if (el('localSttToggleBtn')) {
    el('localSttToggleBtn').onclick = () => {
      if (localSttActive) stopLocalBridgeSttSession();
      else startLocalBridgeSttSession();
    };
  }
  if (el('localSttDownloadBtn')) {
    el('localSttDownloadBtn').onclick = async () => {
      const mdlId = el('localSttModelSelect')?.value;
      if (!mdlId) return;
      const rawUrl = (el('rackBridgeUrl')?.value || cfg.bridgeUrl || 'ws://127.0.0.1:8765/bridge').trim();
      const tok = (el('rackBridgeToken')?.value || cfg.bridgeToken || '').trim();
      const wrap = el('localSttProgressWrap');
      if (wrap) wrap.classList.add('visible');
      try {
        const res = await window.__StageSyncV16.sttClient.requestBridgeModelDownload(rawUrl, tok, mdlId);
        if (!res.ok) toast('Ошибка запуска загрузки: ' + (res.detail || ''), 4000);
        else toast(`Загрузка модели ${mdlId} начата...`, 2800);
      } catch (e) {
        toast('Не удалось связаться с Bridge: ' + e.message, 3800);
      }
    };
  }

  // Send live context prompt when cue changes
  const _origJumpToLineV16 = jumpToLine;
  jumpToLine = function (...args) {
    const res = _origJumpToLineV16.apply(this, args);
    pushLocalSttContext();
    return res;
  };

  // Auto-configure Bridge token & LAN URL when running inside Tauri v2 Desktop App
  if (window.__StageSyncV16 && window.__StageSyncV16.desktop && window.__StageSyncV16.desktop.isTauriDesktop()) {
    window.__StageSyncV16.desktop.getDesktopBridgeConfig().then((dcfg) => {
      if (!dcfg) return;
      cfg.bridgeUrl = dcfg.wsUrl;
      cfg.bridgeToken = dcfg.token;
      if (!cfg.lanSyncUrl) cfg.lanSyncUrl = dcfg.syncUrl;
      saveCfg();
      if (el('rackBridgeUrl')) el('rackBridgeUrl').value = dcfg.wsUrl;
      if (el('rackBridgeToken')) el('rackBridgeToken').value = dcfg.token;
      addBridgeLog(`Desktop v${dcfg.version}: авто-подключение к встроенному мосту (${dcfg.lanIp}:${dcfg.port})`);
      setTimeout(() => { connectStudioBridge(); }, 600);
    }).catch(() => {});
  }

})();

}
