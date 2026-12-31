// ==================== داده‌های مکالمه درس ۱ ====================
const CONVERSATION_1_TEXT = `Sara has been in the Children's Medical Center for a week. She has caught a terrible flu. The doctor told her to stay there to get better. There is a photograph of an old man on the wall. While the nurse is taking her temperature, they start talking.
Sara: Excuse me, who is that man in the picture?
Nurse: Oh, don't you know him? Have you ever heard of Dr. Mohammad Gharib?
Sara: I guess I have only seen his name in my English book, but I'm not sure about it.
Nurse: Dr. Gharib was a famous physician.
Sara: Oh,… can you tell me a little about his life?
Nurse: Dr. Gharib was born in Tehran in 1288. After receiving his diploma, he went abroad to study medicine. In 1316, he became a physician and then came back to his homeland. In 1347, this center was founded by Dr. Gharib and one of his close friends.
Sara: Really? I didn't know that.
Nurse: Dr. Gharib was also a generous man. He spared no pains to cure sick children. He was very friendly and helpful to poor families. Not surprisingly, he was regarded as a dedicated physician.
Sara: It's a pity! I didn't know such a great man.
Nurse: He was known as a distinguished university professor, too. The first Persian textbook on children's diseases was written by him. He taught medicine to thousands of students.
Sara: Oh, what a great man he was!
Nurse: By the way, it might be interesting to know that your physician was one of Dr. Gharib's students!`;

const CONVERSATION_1_SENTENCES = [
  { en:"Sara has been in the Children's Medical Center for a week.", fa:"سارا یک هفته است که در مرکز پزشکی کودکان بستری است.", words:{ "has been":"بوده است", "medical center":"مرکز پزشکی", "week":"هفته" } },
  { en:"She has caught a terrible flu.", fa:"او به آنفلوانزای شدیدی مبتلا شده است.", words:{ "caught":"مبتلا شد", "terrible":"شدید، وحشتناک", "flu":"آنفلوانزا" } },
  { en:"The doctor told her to stay there to get better.", fa:"پزشک به او گفت که برای بهتر شدن آنجا بماند.", words:{ "doctor":"پزشک", "stay":"ماندن", "get better":"بهتر شدن" } },
  { en:"There is a photograph of an old man on the wall.", fa:"عکسی از یک مرد پیر روی دیوار است.", words:{ "photograph":"عکس", "old man":"مرد پیر", "wall":"دیوار" } },
  { en:"While the nurse is taking her temperature, they start talking.", fa:"در حالی که پرستار دمای بدن او را می‌گیرد، آن‌ها شروع به صحبت می‌کنند.", words:{ "nurse":"پرستار", "temperature":"دما، تب", "start talking":"شروع به صحبت کردن" } },
  { en:"Sara: Excuse me, who is that man in the picture?", fa:"سارا: ببخشید، آن مرد در تصویر کیست؟", words:{ "excuse me":"ببخشید", "picture":"تصویر" } },
  { en:"Nurse: Oh, don't you know him? Have you ever heard of Dr. Mohammad Gharib?", fa:"پرستار: اوه، او را نمی‌شناسی؟ آیا تا به حال نام دکتر محمد قریب را شنیده‌ای؟", words:{ "heard of":"شنیده‌ای از", "ever":"تا به حال" } },
  { en:"Sara: I guess I have only seen his name in my English book, but I'm not sure about it.", fa:"سارا: حدس می‌زنم فقط نام او را در کتاب انگلیسی‌ام دیده‌ام، اما مطمئن نیستم.", words:{ "guess":"حدس زدن", "only":"فقط", "sure":"مطمئن" } },
  { en:"Nurse: Dr. Gharib was a famous physician.", fa:"پرستار: دکتر قریب یک پزشک مشهور بود.", words:{ "famous":"مشهور", "physician":"پزشک" } },
  { en:"Sara: Oh,… can you tell me a little about his life?", fa:"سارا: اوه... می‌توانی کمی درباره زندگی او به من بگویی؟", words:{ "a little":"کمی", "life":"زندگی" } },
  { en:"Nurse: Dr. Gharib was born in Tehran in 1288.", fa:"پرستار: دکتر قریب در سال ۱۲۸۸ در تهران به دنیا آمد.", words:{ "born":"متولد شد" } },
  { en:"After receiving his diploma, he went abroad to study medicine.", fa:"پس از دریافت دیپلم، برای تحصیل در رشته پزشکی به خارج رفت.", words:{ "receiving":"دریافت کردن", "diploma":"دیپلم", "abroad":"خارج از کشور", "medicine":"پزشکی" } },
  { en:"In 1316, he became a physician and then came back to his homeland.", fa:"در سال ۱۳۱۶ پزشک شد و سپس به وطنش بازگشت.", words:{ "became":"شد", "physician":"پزشک", "came back":"بازگشت", "homeland":"وطن" } },
  { en:"In 1347, this center was founded by Dr. Gharib and one of his close friends.", fa:"در سال ۱۳۴۷، این مرکز توسط دکتر قریب و یکی از دوستان نزدیکش تأسیس شد.", words:{ "founded":"تأسیس شد", "center":"مرکز", "close friends":"دوستان نزدیک" } },
  { en:"Sara: Really? I didn't know that.", fa:"سارا: واقعاً؟ این را نمی‌دانستم.", words:{ "really":"واقعاً", "didn't know":"نمی‌دانستم" } },
  { en:"Nurse: Dr. Gharib was also a generous man.", fa:"پرستار: دکتر قریب مرد سخاوتمندی هم بود.", words:{ "also":"همچنین", "generous":"سخاوتمند" } },
  { en:"He spared no pains to cure sick children.", fa:"او برای درمان کودکان بیمار از هیچ تلاشی دریغ نکرد.", words:{ "spared no pains":"از هیچ تلاشی دریغ نکرد", "cure":"درمان کردن", "sick":"بیمار" } },
  { en:"He was very friendly and helpful to poor families.", fa:"او بسیار خوش‌برخورد و به خانواده‌های فقیر کمک‌کننده بود.", words:{ "friendly":"خوش‌برخورد", "helpful":"کمک‌کننده", "poor families":"خانواده‌های فقیر" } },
  { en:"Not surprisingly, he was regarded as a dedicated physician.", fa:"جای تعجب نیست که او به عنوان یک پزشک فداکار شناخته می‌شد.", words:{ "not surprisingly":"جای تعجب نیست", "regarded as":"شناخته می‌شد به عنوان", "dedicated":"فداکار" } },
  { en:"Sara: It's a pity! I didn't know such a great man.", fa:"سارا: حیف است! من چنین مرد بزرگی را نمی‌شناختم.", words:{ "it's a pity":"حیف است", "such a":"چنین", "great man":"مرد بزرگ" } },
  { en:"Nurse: He was known as a distinguished university professor, too.", fa:"پرستار: او به عنوان یک استاد برجسته دانشگاه نیز شناخته می‌شد.", words:{ "known as":"شناخته شده به عنوان", "distinguished":"برجسته", "university professor":"استاد دانشگاه" } },
  { en:"The first Persian textbook on children's diseases was written by him.", fa:"اولین کتاب درسی فارسی درباره بیماری‌های کودکان توسط او نوشته شد.", words:{ "first":"اولین", "Persian":"فارسی", "textbook":"کتاب درسی", "diseases":"بیماری‌ها" } },
  { en:"He taught medicine to thousands of students.", fa:"او پزشکی را به هزاران دانشجو آموزش داد.", words:{ "taught":"آموزش داد", "thousands":"هزاران", "students":"دانشجویان" } },
  { en:"Sara: Oh, what a great man he was!", fa:"سارا: اوه، چه مرد بزرگی بود!", words:{ "what a":"چه", "great man":"مرد بزرگ" } },
  { en:"Nurse: By the way, it might be interesting to know that your physician was one of Dr. Gharib's students!", fa:"پرستار: راستی، ممکن است جالب باشد بدانی که پزشک تو یکی از شاگردان دکتر قریب بود!", words:{ "by the way":"راستی، ضمناً", "interesting":"جالب", "physician":"پزشک", "students":"شاگردان" } }
];

const CONVERSATION_1_FLASHCARDS = [
  { word:"physician", meaning:"پزشک" },
  { word:"temperature", meaning:"دما، تب" },
  { word:"hear of", meaning:"شنیدن درباره" },
  { word:"famous", meaning:"مشهور" },
  { word:"diploma", meaning:"دیپلم" },
  { word:"abroad", meaning:"خارج از کشور" },
  { word:"medicine", meaning:"پزشکی، دارو" },
  { word:"homeland", meaning:"وطن" },
  { word:"found (v.)", meaning:"تأسیس کردن" },
  { word:"generous", meaning:"سخاوتمند" },
  { word:"spare no pains", meaning:"از هیچ تلاشی دریغ نکردن" },
  { word:"cure", meaning:"درمان کردن" },
  { word:"friendly", meaning:"خوش‌برخورد" },
  { word:"helpful", meaning:"کمک‌کننده" },
  { word:"regard as", meaning:"به عنوان ... شناختن" },
  { word:"dedicated", meaning:"فداکار" },
  { word:"it's a pity", meaning:"حیف است" },
  { word:"distinguished", meaning:"برجسته" },
  { word:"professor", meaning:"استاد دانشگاه" },
  { word:"by the way", meaning:"راستی، ضمناً" }
];

const CONVERSATION_1_SIMILAR = [
  {
    title:"درباره یک شخصیت بزرگ",
    lines:[
      { speaker:"Ali", text:"Excuse me, who is that man in the picture?" },
      { speaker:"Reza", text:"Oh, don't you know him? He is Dr. Gharib, a famous physician." },
      { speaker:"Ali", text:"I guess I have seen his name in my English book, but I'm not sure." },
      { speaker:"Reza", text:"He was born in Tehran. After receiving his diploma, he went abroad to study medicine." },
      { speaker:"Ali", text:"Really? I didn't know that." },
      { speaker:"Reza", text:"He was a generous man. He spared no pains to cure sick children." },
      { speaker:"Ali", text:"It's a pity! I didn't know such a great man." },
      { speaker:"Reza", text:"He was also a distinguished professor. The first Persian textbook on children's diseases was written by him." },
      { speaker:"Ali", text:"Oh, what a great man he was!" }
    ]
  },
  {
    title:"درباره یک معلم فداکار",
    lines:[
      { speaker:"Sara", text:"Excuse me, who is that woman in the photograph?" },
      { speaker:"Nurse", text:"Oh, she is Mrs. Ahmadi, a dedicated teacher." },
      { speaker:"Sara", text:"I have never heard of her. Can you tell me a little about her life?" },
      { speaker:"Nurse", text:"She was born in a small village. She went abroad to study education." },
      { speaker:"Sara", text:"Was she famous?" },
      { speaker:"Nurse", text:"Yes, she was very friendly and helpful to poor families. She spared no pains to help sick children." },
      { speaker:"Sara", text:"It's a pity I didn't know such a great person." },
      { speaker:"Nurse", text:"She was regarded as a distinguished professor, too. Many students loved her." }
    ]
  },
  {
    title:"درباره یک پزشک سخاوتمند",
    lines:[
      { speaker:"Majid", text:"Have you ever heard of Dr. Tabatabai?" },
      { speaker:"Nima", text:"No, I haven't. Who was he?" },
      { speaker:"Majid", text:"He was a generous physician. He was born in Isfahan and went abroad to study medicine." },
      { speaker:"Nima", text:"What did he do?" },
      { speaker:"Majid", text:"He founded a hospital for poor families. He spared no pains to cure sick children." },
      { speaker:"Nima", text:"That's very kind of him." },
      { speaker:"Majid", text:"Yes, he was regarded as a dedicated and distinguished doctor." },
      { speaker:"Nima", text:"I wish I had known such a great man." }
    ]
  }
];

// ==================== داده‌های مکالمه درس ۲ ====================
const CONVERSATION_2_TEXT = `Majid: Excuse me Mr. Irammehr, I wonder if you could help me.
Mr. Irammehr: Sure. How can I help you?
Majid: I'd like some information about a good English dictionary.
Mr. Irammehr: Oh, well. Have you ever used a dictionary?
Majid: Actually, I haven't. But I've heard that using a good dictionary can really help me learn English better.
Mr. Irammehr: That's right. First, I recommend a learner's dictionary.
Majid: What is a learner's dictionary?
Mr. Irammehr: It is designed for foreign students. It also helps them learn English better.
Majid: Is there only one type of it?
Mr. Irammehr: No, in fact dictionaries have different types, levels, and sizes.
Majid: What type do you suggest?
Mr. Irammehr: I suppose a monolingual dictionary is more suitable for you, because you can find word information in English.
Majid: And what about levels?
Mr. Irammehr: Well, there are usually three levels: elementary, intermediate and advanced. For you as a high school student, an elementary one is OK.
Majid: Do I need a small size one?
Mr. Irammehr: Yes, a pocket dictionary. You can carry it wherever you go.
Majid: Oh, it's very good. And hmm…, is it expensive?
Mr. Irammehr: No, such dictionaries are not expensive. By the way, you can use a free online dictionary, too. And also there are some free dictionaries for PCs and apps for smart phones.
Majid: Thanks, that's a good idea, but I'd like to use a pocket dictionary!`;

const CONVERSATION_2_SENTENCES = [
  { en:"Majid: Excuse me Mr. Irammehr, I wonder if you could help me.", fa:"مجید: ببخشید آقای ایرانمهر، آیا می‌توانید به من کمک کنید؟", words:{ "excuse me":"ببخشید", "I wonder if":"نمی‌دانم آیا", "help":"کمک کردن" } },
  { en:"Mr. Irammehr: Sure. How can I help you?", fa:"آقای ایرانمهر: حتماً. چطور می‌توانم کمکتان کنم؟", words:{ "sure":"حتماً", "how can":"چگونه می‌توانم" } },
  { en:"Majid: I'd like some information about a good English dictionary.", fa:"مجید: می‌خواهم کمی اطلاعات درباره یک فرهنگ لغت انگلیسی خوب داشته باشم.", words:{ "I'd like":"می‌خواهم", "information":"اطلاعات", "dictionary":"فرهنگ لغت" } },
  { en:"Mr. Irammehr: Oh, well. Have you ever used a dictionary?", fa:"آقای ایرانمهر: اوه، خب. آیا تا به حال از فرهنگ لغت استفاده کرده‌ای؟", words:{ "ever":"تا به حال", "used":"استفاده کرده‌ای" } },
  { en:"Majid: Actually, I haven't. But I've heard that using a good dictionary can really help me learn English better.", fa:"مجید: در واقع نه. اما شنیده‌ام که استفاده از یک فرهنگ لغت خوب واقعاً می‌تواند به من در یادگیری بهتر انگلیسی کمک کند.", words:{ "actually":"در واقع", "heard":"شنیده‌ام", "really":"واقعاً", "learn":"یاد گرفتن" } },
  { en:"Mr. Irammehr: That's right. First, I recommend a learner's dictionary.", fa:"آقای ایرانمهر: درست است. اول، من یک فرهنگ لغت زبان‌آموز را توصیه می‌کنم.", words:{ "that's right":"درست است", "recommend":"توصیه کردن", "learner's dictionary":"فرهنگ لغت زبان‌آموز" } },
  { en:"Majid: What is a learner's dictionary?", fa:"مجید: فرهنگ لغت زبان‌آموز چیست؟", words:{ "what is":"چیست" } },
  { en:"Mr. Irammehr: It is designed for foreign students. It also helps them learn English better.", fa:"آقای ایرانمهر: این فرهنگ برای دانش‌آموزان خارجی طراحی شده است. همچنین به آن‌ها کمک می‌کند انگلیسی را بهتر یاد بگیرند.", words:{ "designed":"طراحی شده", "foreign students":"دانش‌آموزان خارجی", "helps":"کمک می‌کند" } },
  { en:"Majid: Is there only one type of it?", fa:"مجید: آیا فقط یک نوع از آن وجود دارد؟", words:{ "only":"فقط", "type":"نوع" } },
  { en:"Mr. Irammehr: No, in fact dictionaries have different types, levels, and sizes.", fa:"آقای ایرانمهر: نه، در واقع فرهنگ‌های لغت انواع، سطوح و اندازه‌های مختلفی دارند.", words:{ "in fact":"در واقع", "different":"مختلف", "levels":"سطوح", "sizes":"اندازه‌ها" } },
  { en:"Majid: What type do you suggest?", fa:"مجید: چه نوعی را پیشنهاد می‌کنید؟", words:{ "suggest":"پیشنهاد کردن" } },
  { en:"Mr. Irammehr: I suppose a monolingual dictionary is more suitable for you, because you can find word information in English.", fa:"آقای ایرانمهر: فکر می‌کنم یک فرهنگ لغت تک‌زبانه برای شما مناسب‌تر است، زیرا می‌توانید اطلاعات کلمه را به انگلیسی پیدا کنید.", words:{ "suppose":"فکر کردن", "monolingual":"تک‌زبانه", "suitable":"مناسب", "word information":"اطلاعات کلمه" } },
  { en:"Majid: And what about levels?", fa:"مجید: و درباره سطوح چطور؟", words:{ "what about":"درباره ... چطور" } },
  { en:"Mr. Irammehr: Well, there are usually three levels: elementary, intermediate and advanced. For you as a high school student, an elementary one is OK.", fa:"آقای ایرانمهر: خب، معمولاً سه سطح وجود دارد: مقدماتی، متوسط و پیشرفته. برای شما به عنوان یک دانش‌آموز دبیرستانی، سطح مقدماتی مناسب است.", words:{ "usually":"معمولاً", "elementary":"مقدماتی", "intermediate":"متوسط", "advanced":"پیشرفته", "high school student":"دانش‌آموز دبیرستانی" } },
  { en:"Majid: Do I need a small size one?", fa:"مجید: آیا به یک فرهنگ لغت کوچک نیاز دارم؟", words:{ "need":"نیاز داشتن", "small size":"اندازه کوچک" } },
  { en:"Mr. Irammehr: Yes, a pocket dictionary. You can carry it wherever you go.", fa:"آقای ایرانمهر: بله، یک فرهنگ لغت جیبی. می‌توانید آن را هر جایی که می‌روید همراه داشته باشید.", words:{ "pocket dictionary":"فرهنگ لغت جیبی", "carry":"حمل کردن", "wherever":"هر جایی" } },
  { en:"Majid: Oh, it's very good. And hmm…, is it expensive?", fa:"مجید: اوه، خیلی خوب است. و اوم... گران است؟", words:{ "expensive":"گران" } },
  { en:"Mr. Irammehr: No, such dictionaries are not expensive. By the way, you can use a free online dictionary, too.", fa:"آقای ایرانمهر: نه، چنین فرهنگ‌هایی گران نیستند. راستی، می‌توانید از یک فرهنگ لغت آنلاین رایگان هم استفاده کنید.", words:{ "such":"چنین", "free":"رایگان", "online dictionary":"فرهنگ لغت آنلاین" } },
  { en:"And also there are some free dictionaries for PCs and apps for smart phones.", fa:"و همچنین چندین فرهنگ لغت رایگان برای رایانه‌های شخصی و اپلیکیشن‌هایی برای گوشی‌های هوشمند وجود دارد.", words:{ "PCs":"رایانه‌های شخصی", "apps":"اپلیکیشن‌ها", "smart phones":"گوشی‌های هوشمند" } },
  { en:"Majid: Thanks, that's a good idea, but I'd like to use a pocket dictionary!", fa:"مجید: ممنون، ایده خوبی است، اما من می‌خواهم از یک فرهنگ لغت جیبی استفاده کنم!", words:{ "thanks":"ممنون", "good idea":"ایده خوب", "pocket dictionary":"فرهنگ لغت جیبی" } }
];

const CONVERSATION_2_FLASHCARDS = [
  { word:"dictionary", meaning:"فرهنگ لغت" },
  { word:"information", meaning:"اطلاعات" },
  { word:"recommend", meaning:"توصیه کردن" },
  { word:"learner's dictionary", meaning:"فرهنگ لغت زبان‌آموز" },
  { word:"designed", meaning:"طراحی شده" },
  { word:"foreign students", meaning:"دانش‌آموزان خارجی" },
  { word:"type", meaning:"نوع" },
  { word:"different", meaning:"مختلف" },
  { word:"levels", meaning:"سطوح" },
  { word:"sizes", meaning:"اندازه‌ها" },
  { word:"suggest", meaning:"پیشنهاد کردن" },
  { word:"suppose", meaning:"فکر کردن" },
  { word:"monolingual", meaning:"تک‌زبانه" },
  { word:"suitable", meaning:"مناسب" },
  { word:"elementary", meaning:"مقدماتی" },
  { word:"intermediate", meaning:"متوسط" },
  { word:"advanced", meaning:"پیشرفته" },
  { word:"high school student", meaning:"دانش‌آموز دبیرستانی" },
  { word:"pocket dictionary", meaning:"فرهنگ لغت جیبی" },
  { word:"carry", meaning:"حمل کردن" },
  { word:"wherever", meaning:"هر جایی" },
  { word:"expensive", meaning:"گران" },
  { word:"free", meaning:"رایگان" },
  { word:"online dictionary", meaning:"فرهنگ لغت آنلاین" },
  { word:"smart phones", meaning:"گوشی‌های هوشمند" }
];

const CONVERSATION_2_SIMILAR = [
  {
    title:"درباره انتخاب فرهنگ لغت",
    lines:[
      { speaker:"Reza", text:"Excuse me Mr. Karimi, I wonder if you could help me." },
      { speaker:"Mr. Karimi", text:"Sure. How can I help you?" },
      { speaker:"Reza", text:"I'd like some information about a good English dictionary." },
      { speaker:"Mr. Karimi", text:"Well, have you ever used a dictionary?" },
      { speaker:"Reza", text:"Actually, I haven't. But I've heard that a good dictionary can help me learn English better." },
      { speaker:"Mr. Karimi", text:"That's right. First, I recommend a learner's dictionary." },
      { speaker:"Reza", text:"What is a learner's dictionary?" },
      { speaker:"Mr. Karimi", text:"It is designed for foreign students. It also helps them learn English better." },
      { speaker:"Reza", text:"What type do you suggest?" },
      { speaker:"Mr. Karimi", text:"I suppose a monolingual dictionary is more suitable for you." },
      { speaker:"Reza", text:"And what about levels?" },
      { speaker:"Mr. Karimi", text:"There are usually three levels: elementary, intermediate and advanced. For you, an elementary one is OK." },
      { speaker:"Reza", text:"Do I need a small size one?" },
      { speaker:"Mr. Karimi", text:"Yes, a pocket dictionary. You can carry it wherever you go." },
      { speaker:"Reza", text:"Thanks, that's a good idea!" }
    ]
  },
  {
    title:"درباره فرهنگ لغت آنلاین",
    lines:[
      { speaker:"Sara", text:"Excuse me Mr. Rahimi, I wonder if you could help me." },
      { speaker:"Mr. Rahimi", text:"Sure. How can I help you?" },
      { speaker:"Sara", text:"I'd like some information about a good dictionary for my smart phone." },
      { speaker:"Mr. Rahimi", text:"Have you ever used an online dictionary?" },
      { speaker:"Sara", text:"Actually, I haven't. But I've heard that free online dictionaries are very useful." },
      { speaker:"Mr. Rahimi", text:"That's right. There are some free dictionaries for PCs and apps for smart phones." },
      { speaker:"Sara", text:"What type do you suggest?" },
      { speaker:"Mr. Rahimi", text:"I suppose a monolingual dictionary is more suitable for you, because you can find word information in English." },
      { speaker:"Sara", text:"And what about levels?" },
      { speaker:"Mr. Rahimi", text:"There are three levels: elementary, intermediate and advanced. An elementary one is OK for you." },
      { speaker:"Sara", text:"Is it expensive?" },
      { speaker:"Mr. Rahimi", text:"No, such dictionaries are not expensive. By the way, you can use a free online dictionary, too." },
      { speaker:"Sara", text:"Thanks, that's a good idea!" }
    ]
  },
  {
    title:"درباره فرهنگ لغت جیبی",
    lines:[
      { speaker:"Nima", text:"Excuse me Mr. Ahmadi, I wonder if you could help me." },
      { speaker:"Mr. Ahmadi", text:"Sure. How can I help you?" },
      { speaker:"Nima", text:"I'd like some information about a pocket dictionary." },
      { speaker:"Mr. Ahmadi", text:"Oh, well. Have you ever used a pocket dictionary?" },
      { speaker:"Nima", text:"Actually, I haven't. But I've heard that a pocket dictionary is very useful." },
      { speaker:"Mr. Ahmadi", text:"That's right. A pocket dictionary is small in size. You can carry it wherever you go." },
      { speaker:"Nima", text:"What type do you suggest?" },
      { speaker:"Mr. Ahmadi", text:"I suppose a monolingual dictionary is more suitable for you." },
      { speaker:"Nima", text:"And what about levels?" },
      { speaker:"Mr. Ahmadi", text:"There are usually three levels: elementary, intermediate and advanced. An elementary one is OK for you as a high school student." },
      { speaker:"Nima", text:"Is it expensive?" },
      { speaker:"Mr. Ahmadi", text:"No, such dictionaries are not expensive. By the way, there are some free dictionaries for PCs and apps for smart phones." },
      { speaker:"Nima", text:"Thanks, that's a good idea, but I'd like to use a pocket dictionary!" }
    ]
  }
];

// ==================== ساختار دروس ====================
const LESSONS = {
  lesson1: {
    title:"درس ۱",
    subtitle:"Dr. Mohammad Gharib",
    conversationText: CONVERSATION_1_TEXT,
    sentences: CONVERSATION_1_SENTENCES,
    flashcards: CONVERSATION_1_FLASHCARDS,
    similar: CONVERSATION_1_SIMILAR
  },
  lesson2: {
    title:"درس ۲",
    subtitle:"Look it Up!",
    conversationText: CONVERSATION_2_TEXT,
    sentences: CONVERSATION_2_SENTENCES,
    flashcards: CONVERSATION_2_FLASHCARDS,
    similar: CONVERSATION_2_SIMILAR
  }
};
