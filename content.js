/* Sentence content for review cards and the phrasebook.
   Stress is written with "+" right after the stressed vowel: Здра+вствуйте = здра́вствуйте.
   The app turns it into a visible accent, and strips it before speech and answer checking.
   Single-syllable words and ё carry no mark.
   Stress marks were written by hand and have NOT been checked against Wiktionary or RUAccent yet.
   Add new notes at the END of a category so existing card history stays attached (ids come from the plain text). */

const CATS=[
 {id:'greet',name:'Greetings and politeness',icon:'👋'},
 {id:'table',name:'At the table',icon:'🍽️'},
 {id:'family',name:'Family terms',icon:'👪'},
 {id:'people',name:'Talking about people',icon:'🗣️'},
 {id:'holiday',name:'Holidays and wishes',icon:'🎉'},
 {id:'daily',name:'Daily life',icon:'🏠'},
 {id:'past',name:'Past, future and numbers',icon:'🕐'}
];

// [category, tier (1 = family-critical, 2 = common, 3 = later), Russian, English, {note, cloze, hint}]
const NOTES=[
 /* greetings and politeness */
 ['greet',1,'Здра+вствуйте!','Hello (formal)',{note:'Use with in-laws until they invite you to say ты.'}],
 ['greet',1,'Приве+т!','Hi (informal)'],
 ['greet',1,'До+брое у+тро!','Good morning!'],
 ['greet',1,'До+брый ве+чер!','Good evening!'],
 ['greet',1,'Как дела+?','How are things?'],
 ['greet',1,'Как вы?','How are you? (formal)'],
 ['greet',1,'Споко+йной но+чи!','Good night!'],
 ['greet',1,'Спаси+бо большо+е!','Thanks a lot!'],
 ['greet',1,'Пожа+луйста.','Please. / You are welcome.'],
 ['greet',1,'Не за что.','Do not mention it.'],
 ['greet',1,'Извини+те, я не по+нял.','Sorry, I did not understand.',{note:'A woman says: я не поняла+.'}],
 ['greet',1,'Повтори+те, пожа+луйста, ме+дленнее.','Please repeat more slowly.'],
 ['greet',1,'Говори+те ме+дленно, пожа+луйста.','Please speak slowly.'],
 ['greet',1,'Как сказа+ть по-ру+сски...?','How do you say ... in Russian?'],
 ['greet',1,'До свида+ния!','Goodbye!'],
 ['greet',2,'Всего+ до+брого!','All the best!'],
 ['greet',1,'Прия+тно познако+миться.','Nice to meet you.'],
 ['greet',1,'Дава+й на ты.','Let us use ты.',{note:'Let them offer this. Until then, use вы.'}],
 ['greet',1,'Я пло+хо говорю+ по-ру+сски.','I speak Russian badly.'],
 ['greet',1,'Меня+ зову+т Джон.','My name is John.'],

 /* at the table */
 ['table',1,'Прия+тного аппети+та!','Enjoy your meal!'],
 ['table',1,'О+чень вку+сно!','Very tasty!'],
 ['table',1,'Мо+жно ещё?','May I have more?'],
 ['table',1,'Спаси+бо, я сыт.','Thanks, I am full.',{note:'A woman says: я сыта+.'}],
 ['table',1,'Переда+йте, пожа+луйста, соль.','Please pass the salt.'],
 ['table',1,'За ва+ше здоро+вье!','To your health!',{note:'A toast.'}],
 ['table',1,'За семью+!','To the family!',{note:'A toast.'}],
 ['table',1,'Да+йте, пожа+луйста, во+ду.','Please give me water.',{cloze:'во+ду',hint:'accusative'}],
 ['table',1,'Я хочу+ чай с молоко+м.','I want tea with milk.',{cloze:'молоко+м',hint:'instrumental (with)'}],
 ['table',2,'Что ты лю+бишь есть на за+втрак?','What do you like to eat for breakfast?'],
 ['table',2,'Э+то о+чень вку+сный суп.','This is a very tasty soup.'],
 ['table',2,'Я не ем мя+со.','I do not eat meat.'],
 ['table',2,'У вас есть чай?','Do you have tea?'],

 /* family terms */
 ['family',1,'Э+то моя+ жена+.','This is my wife.'],
 ['family',1,'Э+то мой муж.','This is my husband.'],
 ['family',1,'Э+то моя+ ма+ма.','This is my mom.'],
 ['family',1,'Э+то мой па+па.','This is my dad.'],
 ['family',1,'Э+то моя+ тёща.','This is my mother-in-law.',{note:'Тёща is your wife\'s mother.'}],
 ['family',1,'Э+то мой тесть.','This is my father-in-law.',{note:'Тесть is your wife\'s father.'}],
 ['family',1,'Э+то моя+ свекро+вь.','This is my mother-in-law.',{note:'Свекровь is your husband\'s mother.'}],
 ['family',1,'Э+то мой свёкор.','This is my father-in-law.',{note:'Свёкор is your husband\'s father.'}],
 ['family',1,'Э+то моя+ ба+бушка.','This is my grandmother.'],
 ['family',1,'Э+то мой де+душка.','This is my grandfather.'],
 ['family',2,'Э+то мой внук.','This is my grandson.'],
 ['family',2,'Э+то моя+ вну+чка.','This is my granddaughter.'],
 ['family',2,'Э+то мой племя+нник.','This is my nephew.'],
 ['family',1,'У меня+ есть брат и сестра+.','I have a brother and a sister.'],
 ['family',1,'У вас есть бра+тья и сёстры?','Do you have brothers and sisters?'],
 ['family',1,'У меня+ нет дете+й.','I have no children.',{cloze:'дете+й',hint:'genitive plural (absence)'}],

 /* talking about people */
 ['people',1,'Как зову+т ва+шу ма+му?','What is your mother\'s name?'],
 ['people',1,'Мою+ ма+му зову+т Ната+лья Ива+новна.','My mother\'s name is Natalya Ivanovna.',{note:'Name plus patronymic is how you address her.'}],
 ['people',2,'Ско+лько вам лет?','How old are you?'],
 ['people',2,'Мне три+дцать лет.','I am thirty years old.'],
 ['people',1,'Где вы живёте?','Where do you live?'],
 ['people',1,'Я живу+ в Москве+.','I live in Moscow.',{cloze:'Москве+',hint:'prepositional (in)'}],
 ['people',1,'Мы живём в Аме+рике.','We live in America.',{cloze:'Аме+рике',hint:'prepositional (in)'}],
 ['people',2,'Э+то мои+ друзья+.','These are my friends.'],
 ['people',2,'Он до+ма.','He is at home.'],
 ['people',2,'Она+ на рабо+те.','She is at work.',{cloze:'рабо+те',hint:'prepositional (at)'}],
 ['people',2,'У меня+ два бра+та.','I have two brothers.',{cloze:'бра+та',hint:'genitive singular after 2 to 4'}],
 ['people',2,'У меня+ пять сестёр.','I have five sisters.',{cloze:'сестёр',hint:'genitive plural after 5 and up'}],

 /* holidays and wishes */
 ['holiday',1,'С Но+вым го+дом!','Happy New Year!',{note:'The biggest family holiday.'}],
 ['holiday',1,'С Рождество+м!','Merry Christmas!',{note:'Orthodox Christmas is on January 7.'}],
 ['holiday',1,'С днём рожде+ния!','Happy birthday!'],
 ['holiday',1,'С пра+здником!','Happy holiday!',{note:'Works for any holiday.'}],
 ['holiday',1,'Христо+с воскре+с!','Christ is risen!',{note:'Easter greeting.'}],
 ['holiday',1,'Вои+стину воскре+с!','Truly He is risen!',{note:'The reply to Христо́с воскре́с.'}],
 ['holiday',1,'С восьмы+м ма+рта!','Happy March 8th!',{note:'International Women\'s Day: wish every woman in the family.'}],
 ['holiday',1,'Жела+ю вам здоро+вья и сча+стья!','I wish you health and happiness!'],

 /* daily life */
 ['daily',2,'Я люблю+ ко+фе.','I love coffee.'],
 ['daily',2,'Я не понима+ю.','I do not understand.'],
 ['daily',2,'Ско+лько э+то сто+ит?','How much does this cost?'],
 ['daily',2,'Где туале+т?','Where is the restroom?'],
 ['daily',2,'Кака+я сего+дня пого+да?','What is the weather today?'],
 ['daily',2,'Что ну+жно купи+ть?','What do we need to buy?'],
 ['daily',2,'Мне нра+вится э+та му+зыка.','I like this music.'],
 ['daily',2,'Я рабо+таю в о+фисе.','I work in an office.',{cloze:'о+фисе',hint:'prepositional (in)'}],
 ['daily',2,'Я е+ду на маши+не.','I am going by car.'],
 ['daily',2,'Я иду+ домо+й.','I am going home.'],
 ['daily',2,'Я хожу+ в спортза+л.','I go to the gym.'],
 ['daily',2,'За+втра мы идём в го+сти.','Tomorrow we are going to visit.'],

 /* past, future and numbers */
 ['past',2,'Я был до+ма.','I was at home.'],
 ['past',2,'Она+ была+ в рестора+не.','She was at the restaurant.'],
 ['past',3,'Они+ бы+ли в гостя+х.','They were visiting.'],
 ['past',2,'Что ты де+лал вчера+?','What did you do yesterday?'],
 ['past',3,'Вчера+ я чита+л кни+гу.','Yesterday I was reading a book.',{note:'Imperfective: the process.'}],
 ['past',3,'Вчера+ я прочита+л кни+гу.','Yesterday I read a book (finished it).',{note:'Perfective: a completed result.'}],
 ['past',3,'За+втра я бу+ду рабо+тать.','Tomorrow I will work.']
].map(a=>Object.assign({cat:a[0],tier:a[1],ru:a[2],en:a[3]},a[4]||{}));
