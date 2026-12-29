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
 {id:'past',name:'Past, future and numbers',icon:'🕐'},
 {id:'mined',name:'My phrases',icon:'📝'}
];

// [category, tier (1 = family-critical, 2 = common, 3 = later), Russian, English, {note, cloze, hint}]
const NOTES=[
 /* greetings and politeness */
 ['greet',1,'Здра+вствуйте!','Hello (formal)',{note:'Use with her parents until they invite you to say ты.'}],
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
 ['family',1,'Э+то моя+ ма+ма.','This is my mom.'],
 ['family',1,'Э+то мой па+па.','This is my dad.'],
 ['family',1,'Э+то моя+ ба+бушка.','This is my grandmother.'],
 ['family',1,'Э+то мой де+душка.','This is my grandfather.'],
 ['family',1,'У меня+ есть брат и сестра+.','I have a brother and a sister.'],
 ['family',1,'У вас есть бра+тья и сёстры?','Do you have brothers and sisters?'],
 ['family',1,'У меня+ нет дете+й.','I have no children.',{cloze:'дете+й',hint:'genitive plural (absence)'}],
 ['family',1,'Э+то моя+ де+вушка.','This is my girlfriend.'],
 ['family',1,'Э+то её ма+ма.','This is her mom.'],
 ['family',1,'Э+то её па+па.','This is her dad.'],
 ['family',1,'Э+то её роди+тели.','These are her parents.'],
 ['family',1,'Как зову+т её па+пу?','What is her dad\'s name?'],
 ['family',1,'Я рад с ва+ми познако+миться.','I am glad to meet you.',{note:'Use рад if you are a man and ра+да if you are a woman.'}],
 ['family',1,'Спаси+бо за приглаше+ние.','Thank you for the invitation.'],
 ['family',2,'У вас о+чень ую+тный дом.','You have a very cozy home.'],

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


/* Minimal pairs: [word A, meaning, word B, meaning, group]. Groups: soft (hard vs soft consonant), y (ы vs и), voice (voiced vs voiceless). */
const MINPAIRS=[
 ['лук','onion','люк','hatch','soft'],['мел','chalk','мель','shoal','soft'],['брат','brother','брать','to take','soft'],
 ['кон','stake (in a game)','конь','horse','soft'],['у+гол','corner','у+голь','coal','soft'],['стал','became','сталь','steel','soft'],
 ['мол','they say','моль','moth','soft'],['мат','checkmate','мать','mother','soft'],['вес','weight','весь','whole','soft'],
 ['был','was','бил','beat','y'],['мыл','washed','мил','dear','y'],
 ['жар','heat','шар','ball','voice'],['бо+чка','barrel','по+чка','kidney','voice'],['зуб','tooth','суп','soup','voice'],['гора+','mountain','кора+','bark','voice']
];

/* ты or вы. [situation, correct form, why] */
const SCEN=[
 ['Her mother, meeting for the first time','вы','Use вы with parents until they offer ты.'],
 ['Her father, whom you have known for a year but who has not offered ты','вы','Wait for them to suggest "давай на ты".'],
 ['Her father, who has just said "давай на ты"','ты','Once they offer, switch and do not go back.'],
 ['Her grandmother','вы','Older relatives get вы unless they say otherwise.'],
 ['Her younger brother, age 12','ты','Children always get ты.'],
 ['Her friend your own age, at a party','ты','Peers usually use ты.'],
 ['A shop assistant','вы','Strangers get вы.'],
 ['Her whole family at the dinner table','вы','Вы is also the plural: one word for "you all".']
];
/* [formal (вы), informal (ты)] */
const SCENPH=[
 ['Здра+вствуйте!','Приве+т!','Hello'],
 ['Как ва+ши дела+?','Как твои+ дела+?','How are things?'],
 ['Спаси+бо вам!','Спаси+бо тебе+!','Thank you'],
 ['Хоти+те чай?','Хо+чешь чай?','Do you want tea?'],
 ['Как вас зову+т?','Как тебя+ зову+т?','What is your name?'],
 ['До свида+ния!','Пока+!','Goodbye']
];

/* Sound guide, in order of how much each one matters for being understood. */
const GUIDE=[
 {t:'Word stress',x:'Stress moves around and is not written in normal text, but a wrong stress changes the word and spoils the vowels. Learn every word with its mark and its audio, never without.',eg:'за+мок (castle) and замо+к (lock). му+ка (torment) and мука+ (flour).',drill:'stress'},
 {t:'Vowel reduction',x:'Unstressed о sounds like а. Unstressed е and я after a soft consonant lean toward и. It follows from the stress, so you get it by drilling stress, not by memorising rules.',eg:'молоко+ sounds like "malakó". ',drill:'stress'},
 {t:'Hard and soft consonants',x:'Most consonants come in a hard and a soft version, and the soft one changes the word. English speakers skip the softness, most of all before и. Train your ear first, then your mouth.',eg:'лук and люк. мел and мель. брат and брать. кон and конь.',drill:'pairs'},
 {t:'The letter Ы',x:'English has no Ы. Cue: say "ee", hold your tongue in that position, then pull it back as if for "oo", with your lips relaxed and not rounded.',eg:'был and бил. мыл and мил.',drill:'pairs'},
 {t:'The letter Р',x:'A tapped r is understood fine, and a full trill is a bonus. Do not let the r vanish after a vowel. Cue: build it from the quick tap in American "butter" or "ladder".',eg:'уда+р. го+рка. ры+ба.',drill:''},
 {t:'Clusters and devoicing',x:'Voiced consonants turn voiceless at the end of a word and next to voiceless ones. A preposition sounds like the first syllable of the next word. Some letters are silent in common words.',eg:'хлеб sounds like "khlep". в Москве+ sounds like "fmaskvye". In здра+вствуйте the first в is silent.',drill:'dictate'},
 {t:'No puff on П, Т, К',x:'English adds a small burst of air to these. Russian does not. Hold a finger in front of your mouth: it should not feel a puff. This matters less than the first three.',eg:'па+па. тот. ко+т.',drill:''}
];


/* Case-ending cloze. [case, sentence, English, answer, why]. Stress marks are hand-written and unverified. */
const CASEDRILL=[
 ['prep','Мы в рестора+не.','We are in the restaurant.','рестора+не','Prepositional: "in" or "at" takes -е.'],
 ['prep','Кни+га лежи+т на столе+.','The book is lying on the table.','столе+','Prepositional after на.'],
 ['prep','Мы говори+м о семье+.','We are talking about the family.','семье+','Prepositional after о (about).'],
 ['prep','Она+ рабо+тает в шко+ле.','She works at a school.','шко+ле','Prepositional: feminine -а becomes -е.'],
 ['prep','Он живёт в большо+м го+роде.','He lives in a big city.','го+роде','Prepositional: masculine adds -е.'],
 ['acc','Я люблю+ ма+му.','I love Mom.','ма+му','Accusative: feminine -а becomes -у.'],
 ['acc','Я чита+ю кни+гу.','I am reading a book.','кни+гу','Accusative: feminine -а becomes -у.'],
 ['acc','Мы покупа+ем во+ду.','We are buying water.','во+ду','Accusative: feminine -а becomes -у.'],
 ['acc','Он ви+дит соба+ку.','He sees a dog.','соба+ку','Accusative: feminine -а becomes -у.'],
 ['acc','Я зна+ю э+ту де+вушку.','I know this girl.','де+вушку','Accusative: feminine -а becomes -у, and э+та becomes э+ту.'],
 ['gen','У меня+ нет вре+мени.','I have no time.','вре+мени','Genitive after нет.'],
 ['gen','У нас нет хле+ба.','We have no bread.','хле+ба','Genitive after нет: masculine adds -а.'],
 ['gen','Э+то кни+га бра+та.','This is my brother\'s book.','бра+та','Genitive shows possession: "of the brother".'],
 ['gen','У неё нет сестры+.','She has no sister.','сестры+','Genitive after нет: -а becomes -ы.'],
 ['gen','Буты+лка вина+.','A bottle of wine.','вина+','Genitive of quantity: "a bottle of".'],
 ['gen','У меня+ нет бра+та.','I have no brother.','бра+та','"I have no" is у меня+ нет plus the genitive.'],
 ['num','У меня+ два бра+та.','I have two brothers.','бра+та','2, 3 and 4 take the genitive singular.'],
 ['num','У неё три сестры+.','She has three sisters.','сестры+','2, 3 and 4 take the genitive singular.'],
 ['num','У меня+ пять сестёр.','I have five sisters.','сестёр','5 and up take the genitive plural.'],
 ['num','У них шесть дете+й.','They have six children.','дете+й','5 and up take the genitive plural.'],
 ['dat','Я даю+ кни+гу ма+ме.','I give the book to Mom.','ма+ме','Dative means "to someone": -а becomes -е.'],
 ['dat','Я звоню+ бра+ту.','I am calling my brother.','бра+ту','Dative: masculine adds -у.'],
 ['dat','Я пишу+ сестре+.','I am writing to my sister.','сестре+','Dative: -а becomes -е.'],
 ['dat','Он помога+ет отцу+.','He helps his father.','отцу+','Помога+ть takes the dative.'],
 ['dat','Ско+лько тебе+ лет?','How old are you?','тебе+','Age uses the dative: literally "to you how many years".'],
 ['ins','Я пью чай с са+харом.','I drink tea with sugar.','са+харом','Instrumental after с (with): masculine adds -ом.'],
 ['ins','Мы идём с ма+мой.','We are going with Mom.','ма+мой','Instrumental: -а becomes -ой.'],
 ['ins','Он рабо+тает врачо+м.','He works as a doctor.','врачо+м','Instrumental for "as" a job.'],
 ['ins','Я говорю+ с бра+том.','I am talking with my brother.','бра+том','Instrumental: masculine adds -ом.'],
 ['ins','Мы пьём ко+фе с молоко+м.','We drink coffee with milk.','молоко+м','Instrumental: neuter -о becomes -ом.']
];

/* Aspect pairs. [sentence with ___, imperfective, perfective, answer ('imp' or 'perf'), English, why] */
const ASPECT=[
 ['Вчера+ я весь ве+чер ___ кни+гу.','чита+л','прочита+л','imp','Yesterday I read a book all evening.','Imperfective: a process, "all evening".'],
 ['Вчера+ я ___ кни+гу и лёг спать.','чита+л','прочита+л','perf','Yesterday I read a book and went to bed.','Perfective: finished, one result.'],
 ['Я ка+ждый день ___ с ма+мой по телефо+ну.','говорю+','скажу+','imp','I talk with Mom on the phone every day.','Imperfective: a habit, "every day".'],
 ['Он наконе+ц ___ мне пра+вду.','говори+л','сказа+л','perf','At last he told me the truth.','Perfective: one completed act, "at last".'],
 ['Что ты ___ вчера+ ве+чером?','де+лал','сде+лал','imp','What were you doing yesterday evening?','Imperfective: asks about the process.'],
 ['Я уже+ ___ хлеб.','покупа+л','купи+л','perf','I have already bought bread.','Perfective: result achieved, "already".'],
 ['Я ча+сто ___ хлеб в э+том магази+не.','покупа+л','купи+л','imp','I often bought bread in this shop.','Imperfective: repeated, "often".'],
 ['Вчера+ я ___ письмо+ три часа+.','писа+л','написа+л','imp','Yesterday I wrote a letter for three hours.','Imperfective: duration.'],
 ['Я ___ письмо+ и отпра+вил его+.','писа+л','написа+л','perf','I wrote the letter and sent it.','Perfective: completed, then the next step.']
];

/* Motion verbs. [sentence, option A, option B, answer index, English, why] */
const MOTION=[
 ['Сейча+с я ___ в магази+н.','иду+','хожу+',0,'I am going to the shop right now.','Идти+ is one trip, happening now, on foot.'],
 ['Я ка+ждый день ___ в магази+н.','иду+','хожу+',1,'I go to the shop every day.','Ходи+ть is a habit or repeated trips, on foot.'],
 ['Мы сейча+с ___ на маши+не домо+й.','е+дем','е+здим',0,'We are driving home now.','Е+хать is one trip by vehicle.'],
 ['Ле+том мы ча+сто ___ к ба+бушке.','е+дем','е+здим',1,'In summer we often go to Grandma\'s.','Е+здить is repeated trips by vehicle.'],
 ['Куда+ ты ___?','идёшь','хо+дишь',0,'Where are you going?','You ask about one trip happening now.'],
 ['Он ка+ждое у+тро ___ на рабо+ту пешко+м.','идёт','хо+дит',1,'Every morning he walks to work.','Habit, so the multidirectional verb.'],
 ['Я не люблю+ ___ пешко+м.','идти+','ходи+ть',1,'I do not like walking.','A general activity, not one trip.'],
 ['За+втра мы ___ в Москву+ на по+езде.','е+дем','е+здим',0,'Tomorrow we are going to Moscow by train.','One planned trip, so е+хать.']
];

/* Spoken output prompts. [question, English, model answer, key words] */
const OUTPROMPTS=[
 ['У вас есть бра+тья и сёстры?','Do you have brothers and sisters?','У меня+ есть брат и сестра+.','брат, сестра+, у меня+ есть'],
 ['Что ты лю+бишь есть на за+втрак?','What do you like to eat for breakfast?','На за+втрак я люблю+ ка+шу и чай.','люблю+, ка+ша, чай'],
 ['Что ну+жно купи+ть?','What do we need to buy?','Ну+жно купи+ть хлеб, молоко+ и сыр.','хлеб, молоко+, сыр'],
 ['Кака+я сего+дня пого+да?','What is the weather like today?','Сего+дня хо+лодно и идёт снег.','хо+лодно, жа+рко, дождь, снег'],
 ['Что ты де+лал вчера+?','What did you do yesterday?','Вчера+ я рабо+тал, а ве+чером чита+л кни+гу.','рабо+тал, чита+л, ве+чером'],
 ['Как тебя+ зову+т?','What is your name?','Меня+ зову+т Джон.','меня+ зову+т'],
 ['Ско+лько тебе+ лет?','How old are you?','Мне три+дцать лет.','мне, лет'],
 ['Где ты живёшь?','Where do you live?','Я живу+ в Аме+рике.','я живу+ в'],
 ['Где ты рабо+таешь?','Where do you work?','Я рабо+таю в о+фисе.','я рабо+таю в'],
 ['Что ты бу+дешь де+лать за+втра?','What will you do tomorrow?','За+втра я бу+ду рабо+тать.','за+втра, бу+ду'],
 ['Что ты лю+бишь де+лать в свобо+дное вре+мя?','What do you like to do in your free time?','Я люблю+ чита+ть и слу+шать му+зыку.','люблю+, чита+ть, слу+шать'],
 ['Что ты де+лаешь в выходны+е?','What do you do on weekends?','В выходны+е я люблю+ гото+вить и гуля+ть.','гото+вить, гуля+ть'],
 ['Расскажи+ о свое+й семье+.','Tell me about your family.','У меня+ больша+я семья+.','у меня+, семья+']
];

/* 30/60/90 plan, from the research. */
const PLAN=[
 {days:'Days 1 to 30',name:'Sounds and survival phrases',
  goals:['Read Cyrillic fluently and know the false friends','Learn the sound system, especially stress, soft consonants and Ы','About 150 words and phrases: greetings, the table, family','Prepositional and accusative as fixed chunks'],
  drills:['Alphabet drills','Minimal pairs','Stress tap','Family phrase cards'],
  check:'You read a stress-marked sentence aloud at about one word per second, greet her parents and make a toast.'},
 {days:'Days 31 to 60',name:'Endings and the past',
  goals:['400 to 500 words','Genitive: у меня есть and нет, quantities','Past tense','A first look at aspect pairs from about day 45'],
  drills:['Case-ending cloze','Dictation','Shadowing','First aspect pairs'],
  check:'You understand the main point of slow family speech and describe your day in 3 to 4 sentences.'},
 {days:'Days 61 to 90',name:'Conversation',
  goals:['700 to 900 words','Dative and instrumental chunks','идти and ходить, ехать and ездить','A 5-minute talk on one topic'],
  drills:['Aspect drills','Motion-verb drills','Output prompts with speech checks','Weekly calls'],
  check:'You hold a 5-minute call on food, work or plans, and you ask people to repeat or slow down.'}
];
