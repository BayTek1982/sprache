// Bereich: Vorstellungsgespräch
SPRACHE.push(
{
  id: "job-1", area: "job", title: "Begrüßung und sich vorstellen",
  scene: "Büro der Personalabteilung in einem Lager",
  intro: {
    de: "Sie haben ein Vorstellungsgespräch. Sie begrüßen die Person und stellen sich kurz vor.",
    tr: "Bir iş görüşmeniz var. Karşınızdaki kişiyi selamlıyor ve kendinizi kısaca tanıtıyorsunuz.",
    ar: "عندك مقابلة عمل. تُحيّي الشخص وتعرّف بنفسك باختصار.",
    uk: "У Вас співбесіда. Ви вітаєтеся й коротко розповідаєте про себе.",
    en: "You have a job interview. You greet the person and briefly introduce yourself."
  },
  dialog: [
    { who: "A", name: "Personalleiterin", de: "Guten Tag! Schön, dass Sie da sind. Bitte nehmen Sie Platz.",
      ex: { tr: "İyi günler! Geldiğinize sevindim. Lütfen oturun.", ar: "مرحباً! يسعدني حضورك. تفضّل بالجلوس.", uk: "Добрий день! Рада, що Ви прийшли. Сідайте, будь ласка.", en: "Hello! Nice that you're here. Please take a seat." } },
    { who: "B", name: "Sie", de: "Guten Tag. Vielen Dank für die Einladung.",
      ex: { tr: "Davet için teşekkür etmek kibar ve iyi bir başlangıçtır.", ar: "الشكر على الدعوة بداية مهذّبة وجيدة للمقابلة.", uk: "Подякувати за запрошення — ввічливий і гарний початок розмови.", en: "Thanking them for the invitation is a polite, good start." } },
    { who: "A", name: "Personalleiterin", de: "Haben Sie uns gut gefunden?",
      ex: { tr: "Bizi kolayca bulabildiniz mi?", ar: "هل وجدت المكان بسهولة؟", uk: "Ви легко нас знайшли?", en: "Did you find us easily?" } },
    { who: "B", name: "Sie", de: "Ja, danke. Ich bin mit dem Bus gekommen.",
      ex: { tr: "Bu kısa bir sohbet sorusudur. Kısa ve samimi cevap vermeniz yeterli.", ar: "هذا سؤال للدردشة فقط. يكفي جواب قصير ولطيف.", uk: "Це просто невимушене запитання. Досить короткої дружньої відповіді.", en: "This is just small talk. A short, friendly answer is enough." } },
    { who: "A", name: "Personalleiterin", de: "Erzählen Sie bitte etwas über sich.",
      ex: { tr: "Lütfen biraz kendinizden bahsedin.", ar: "حدّثني قليلاً عن نفسك من فضلك.", uk: "Розкажіть, будь ласка, трохи про себе.", en: "Please tell me a little about yourself." } },
    { who: "B", name: "Sie", de: "Gern. Mein Name ist Amal Haddad. Ich bin 32 Jahre alt und wohne seit zwei Jahren in Deutschland.",
      ex: { tr: "Adınızı, yaşınızı ve ne zamandır Almanya'da yaşadığınızı söyleyin. „seit zwei Jahren“ = iki yıldır.", ar: "اذكر اسمك وعمرك ومنذ متى تعيش في ألمانيا. „seit zwei Jahren“ = منذ سنتين.", uk: "Назвіть ім'я, вік і як довго живете в Німеччині. „seit zwei Jahren“ = уже два роки.", en: "Say your name, your age and how long you have lived in Germany. „seit zwei Jahren“ = for two years." } },
    { who: "A", name: "Personalleiterin", de: "Sehr schön. Dann sprechen wir jetzt über die Stelle.",
      ex: { tr: "Çok güzel. O zaman şimdi pozisyon hakkında konuşalım.", ar: "جميل جداً. لنتحدّث الآن عن الوظيفة.", uk: "Дуже добре. Тоді тепер поговоримо про посаду.", en: "Very good. Then let's talk about the position now." } }
  ],
  phrases: [
    { de: "Vielen Dank für die Einladung.", tr: "Davetiniz için çok teşekkür ederim.", ar: "شكراً جزيلاً على الدعوة.", uk: "Щиро дякую за запрошення.", en: "Thank you very much for the invitation." },
    { de: "Mein Name ist … Ich komme aus …", tr: "Adım … …'dan geliyorum.", ar: "اسمي … أنا من …", uk: "Мене звати … Я з …", en: "My name is … I come from …" },
    { de: "Ich wohne seit … Jahren in Deutschland.", tr: "… yıldır Almanya'da yaşıyorum.", ar: "أعيش في ألمانيا منذ … سنوات.", uk: "Я живу в Німеччині вже … років.", en: "I have lived in Germany for … years." },
    { de: "Ich habe mich auf die Stelle als … beworben.", tr: "… pozisyonu için başvurdum.", ar: "تقدّمت لوظيفة …", uk: "Я подавав(-ла) заявку на посаду …", en: "I applied for the position as …" }
  ],
  task: {
    say: "Guten Tag! Bitte stellen Sie sich kurz vor.",
    ask: {
      de: "Sagen Sie Ihren Namen (Sara Ahmadi) und dass Sie seit drei Jahren in Deutschland wohnen.",
      tr: "Adınızı (Sara Ahmadi) ve üç yıldır Almanya'da yaşadığınızı söyleyin.",
      ar: "قل اسمك (سارة أحمدي) وأنك تعيش في ألمانيا منذ ثلاث سنوات.",
      uk: "Назвіть своє ім'я (Сара Ахмаді) і скажіть, що живете в Німеччині вже три роки.",
      en: "Say your name (Sara Ahmadi) and that you have lived in Germany for three years."
    },
    model: "Mein Name ist Sara Ahmadi. Ich wohne seit drei Jahren in Deutschland.",
    keys: [["name", "heiße", "heisse", "bin sara"], ["ahmadi", "sara"], ["seit"], ["drei", "3"], ["jahr"], ["deutschland"]],
    chips: ["Mein Name ist", "Sara Ahmadi.", "Ich wohne seit", "drei Jahren", "in Deutschland."]
  },
  tip: {
    de: "Kommen Sie etwa 10 Minuten zu früh. Schalten Sie das Handy aus und schauen Sie Ihr Gegenüber bei der Begrüßung freundlich an.",
    tr: "Yaklaşık 10 dakika erken gelin. Telefonunuzu kapatın ve selamlaşırken karşınızdaki kişiye güler yüzle bakın.",
    ar: "احضر قبل الموعد بنحو 10 دقائق. أطفئ هاتفك وانظر إلى الشخص بلطف عند التحية.",
    uk: "Приходьте приблизно на 10 хвилин раніше. Вимкніть телефон і під час привітання привітно дивіться співрозмовникові в очі.",
    en: "Arrive about 10 minutes early. Switch off your phone and look at the other person in a friendly way when you greet them."
  }
},
{
  id: "job-2", area: "job", title: "Erfahrung und Stärken nennen",
  scene: "Vorstellungsgespräch in einem Pflegeheim",
  intro: {
    de: "Im Gespräch fragt man nach Ihrer Erfahrung. Sie erzählen, was Sie schon gemacht haben und was Sie gut können.",
    tr: "Görüşmede deneyiminiz sorulur. Daha önce neler yaptığınızı ve neyi iyi yaptığınızı anlatırsınız.",
    ar: "في المقابلة يسألونك عن خبرتك. تحكي ما عملته من قبل وما تجيده.",
    uk: "На співбесіді питають про Ваш досвід. Ви розповідаєте, що вже робили і що добре вмієте.",
    en: "In the interview they ask about your experience. You say what you have done and what you are good at."
  },
  dialog: [
    { who: "A", name: "Heimleiter", de: "Welche Berufserfahrung haben Sie?",
      ex: { tr: "Ne tür iş deneyiminiz var?", ar: "ما خبرتك المهنية؟", uk: "Який у Вас досвід роботи?", en: "What work experience do you have?" } },
    { who: "B", name: "Sie", de: "Ich habe vier Jahre in meinem Heimatland als Pflegehelferin gearbeitet.",
      ex: { tr: "Geçmişi anlatmak için Perfekt kullanılır: „habe … gearbeitet“ = çalıştım.", ar: "للحديث عن الماضي نستخدم صيغة Perfekt: „habe … gearbeitet“ = عملتُ.", uk: "Про минуле говорять у Perfekt: „habe … gearbeitet“ = я працювала.", en: "Use the Perfekt for the past: „habe … gearbeitet“ = I worked." } },
    { who: "A", name: "Heimleiter", de: "Und haben Sie auch in Deutschland schon gearbeitet?",
      ex: { tr: "Almanya'da da çalıştınız mı?", ar: "وهل عملت في ألمانيا أيضاً؟", uk: "А в Німеччині Ви вже працювали?", en: "And have you already worked in Germany too?" } },
    { who: "B", name: "Sie", de: "Ja, ich habe hier ein Praktikum in einem Pflegeheim gemacht. Das hat mir sehr gefallen.",
      ex: { tr: "Almanya'daki bir staj çok değerlidir. „Das hat mir gefallen“ = Bu hoşuma gitti.", ar: "التدريب العملي في ألمانيا له قيمة كبيرة. „Das hat mir gefallen“ = أعجبني ذلك.", uk: "Практика в Німеччині дуже цінується. „Das hat mir gefallen“ = Мені це сподобалося.", en: "An internship in Germany is very valuable. „Das hat mir gefallen“ = I liked it." } },
    { who: "A", name: "Heimleiter", de: "Was sind Ihre Stärken?",
      ex: { tr: "Güçlü yönleriniz nelerdir?", ar: "ما نقاط قوّتك؟", uk: "Які Ваші сильні сторони?", en: "What are your strengths?" } },
    { who: "B", name: "Sie", de: "Ich bin zuverlässig und geduldig. Ich arbeite auch gern im Team.",
      ex: { tr: "„Ich bin …“ + sıfat ile güçlü yönlerinizi söyleyin: zuverlässig = güvenilir, geduldig = sabırlı.", ar: "اذكر نقاط قوّتك بـ „Ich bin …“ + صفة: zuverlässig = يُعتمد عليه، geduldig = صبور.", uk: "Назвіть сильні сторони так: „Ich bin …“ + прикметник: zuverlässig = надійна, geduldig = терпляча.", en: "Name strengths with „Ich bin …“ + adjective: zuverlässig = reliable, geduldig = patient." } },
    { who: "A", name: "Heimleiter", de: "Das passt gut. Geduld ist in der Pflege sehr wichtig.",
      ex: { tr: "Bu çok uygun. Bakım işinde sabır çok önemlidir.", ar: "هذا مناسب جداً. الصبر مهمّ جداً في التمريض والرعاية.", uk: "Це добре підходить. У догляді терпіння дуже важливе.", en: "That fits well. Patience is very important in care work." } }
  ],
  phrases: [
    { de: "Ich habe … Jahre als … gearbeitet.", tr: "… yıl … olarak çalıştım.", ar: "عملتُ … سنوات بوظيفة …", uk: "Я … років працював(-ла) як …", en: "I worked as … for … years." },
    { de: "Ich habe ein Praktikum in … gemacht.", tr: "…'da staj yaptım.", ar: "قمتُ بتدريب عملي في …", uk: "Я проходив(-ла) практику в …", en: "I did an internship at …" },
    { de: "Ich bin zuverlässig, pünktlich und freundlich.", tr: "Güvenilir, dakik ve güler yüzlüyüm.", ar: "أنا شخص يُعتمد عليه، ملتزم بالمواعيد ولطيف.", uk: "Я надійний(-на), пунктуальний(-на) і привітний(-на).", en: "I am reliable, punctual and friendly." },
    { de: "Ich lerne schnell und arbeite gern im Team.", tr: "Çabuk öğrenirim ve ekip içinde çalışmayı severim.", ar: "أتعلّم بسرعة وأحبّ العمل ضمن فريق.", uk: "Я швидко навчаюся й люблю працювати в команді.", en: "I learn quickly and like working in a team." }
  ],
  task: {
    say: "Was sind Ihre Stärken?",
    ask: {
      de: "Sagen Sie: Sie sind pünktlich und arbeiten gern im Team.",
      tr: "Söyleyin: Dakiksiniz ve ekip içinde çalışmayı seviyorsunuz.",
      ar: "قل: أنت ملتزم بالمواعيد وتحبّ العمل ضمن فريق.",
      uk: "Скажіть: Ви пунктуальні й любите працювати в команді.",
      en: "Say: you are punctual and like working in a team."
    },
    model: "Ich bin pünktlich und arbeite gern im Team.",
    keys: [["pünktlich", "puenktlich", "punktlich"], ["arbeite", "arbeiten"], ["gern"], ["team"]],
    chips: ["Ich bin", "pünktlich", "und arbeite gern", "im Team."]
  },
  tip: {
    de: "Nennen Sie zu jeder Stärke ein kurzes Beispiel. Bringen Sie Zeugnisse und Bescheinigungen mit, auch aus Ihrem Heimatland – am besten mit deutscher Übersetzung.",
    tr: "Her güçlü yönünüz için kısa bir örnek verin. Belgelerinizi ve sertifikalarınızı, memleketinizden olanları da, getirin – en iyisi Almanca tercümesiyle.",
    ar: "أعطِ مثالاً قصيراً لكل نقطة قوّة. أحضر شهاداتك ووثائقك، حتى تلك التي من بلدك – ويُفضّل مع ترجمة ألمانية.",
    uk: "До кожної сильної сторони наведіть короткий приклад. Візьміть із собою свідоцтва й довідки, також із батьківщини, – найкраще з перекладом німецькою.",
    en: "Give a short example for each strength. Bring your certificates and references, also from your home country – ideally with a German translation."
  }
},
{
  id: "job-3", area: "job", title: "Arbeitszeit und Lohn klären",
  scene: "Vorstellungsgespräch in einem Lager",
  intro: {
    de: "Jetzt geht es um Arbeitszeit, Schichten und Lohn. Sie fragen nach und sagen, was für Sie passt.",
    tr: "Şimdi sıra çalışma saatleri, vardiyalar ve ücrette. Soru sorar ve size neyin uyduğunu söylersiniz.",
    ar: "الآن الحديث عن ساعات العمل والمناوبات والأجر. تسأل وتقول ما يناسبك.",
    uk: "Тепер мова про робочий час, зміни й зарплату. Ви ставите запитання й кажете, що Вам підходить.",
    en: "Now it's about working hours, shifts and pay. You ask questions and say what suits you."
  },
  dialog: [
    { who: "A", name: "Schichtleiter", de: "Bei uns gibt es Frühschicht und Spätschicht. Ist das für Sie in Ordnung?",
      ex: { tr: "Bizde sabah vardiyası ve akşam vardiyası var. Bu sizin için uygun mu?", ar: "عندنا مناوبة صباحية ومناوبة مسائية. هل هذا مناسب لك؟", uk: "У нас є ранкова й вечірня зміни. Вам це підходить?", en: "We have an early shift and a late shift. Is that okay for you?" } },
    { who: "B", name: "Sie", de: "Ja, das ist kein Problem. Ich kann früh und spät arbeiten.",
      ex: { tr: "Esnek olduğunuzu göstermek işverenin hoşuna gider.", ar: "إظهار المرونة يترك انطباعاً جيداً عند صاحب العمل.", uk: "Гнучкість у графіку роботодавці дуже цінують.", en: "Showing flexibility makes a good impression on the employer." } },
    { who: "A", name: "Schichtleiter", de: "Möchten Sie in Vollzeit oder in Teilzeit arbeiten?",
      ex: { tr: "Tam zamanlı mı yoksa yarı zamanlı mı çalışmak istersiniz?", ar: "هل تريد العمل بدوام كامل أم بدوام جزئي؟", uk: "Ви хочете працювати на повну ставку чи неповний робочий день?", en: "Would you like to work full-time or part-time?" } },
    { who: "B", name: "Sie", de: "Am liebsten in Vollzeit, also 40 Stunden pro Woche.",
      ex: { tr: "„Vollzeit“ genelde haftada 38–40 saattir, „Teilzeit“ daha azdır.", ar: "„Vollzeit“ عادةً 38–40 ساعة في الأسبوع، و„Teilzeit“ أقلّ من ذلك.", uk: "„Vollzeit“ — це зазвичай 38–40 годин на тиждень, „Teilzeit“ — менше.", en: "„Vollzeit“ is usually 38–40 hours a week, „Teilzeit“ is fewer." } },
    { who: "A", name: "Schichtleiter", de: "Gut. Die ersten sechs Monate sind Probezeit.",
      ex: { tr: "Güzel. İlk altı ay deneme süresidir.", ar: "حسناً. الأشهر الستة الأولى فترة تجربة.", uk: "Добре. Перші шість місяців — випробувальний термін.", en: "Good. The first six months are a probation period." } },
    { who: "B", name: "Sie", de: "Verstehe. Darf ich fragen, wie hoch der Stundenlohn ist?",
      ex: { tr: "„Darf ich fragen …?“ ile ücreti kibarca sorabilirsiniz.", ar: "بعبارة „Darf ich fragen …?“ تسأل عن الأجر بأدب.", uk: "Із „Darf ich fragen …?“ можна ввічливо запитати про оплату.", en: "With „Darf ich fragen …?“ you can ask about pay politely." } },
    { who: "A", name: "Schichtleiter", de: "Am Anfang zahlen wir 15 Euro brutto pro Stunde.",
      ex: { tr: "Başlangıçta saat başına brüt 15 euro ödüyoruz.", ar: "في البداية ندفع 15 يورو إجمالي في الساعة.", uk: "Спочатку ми платимо 15 євро брутто за годину.", en: "At the start we pay 15 euros gross per hour." } }
  ],
  phrases: [
    { de: "Wie sind die Arbeitszeiten?", tr: "Çalışma saatleri nasıl?", ar: "ما هي ساعات العمل؟", uk: "Який робочий графік?", en: "What are the working hours?" },
    { de: "Ich möchte gern in Teilzeit arbeiten.", tr: "Yarı zamanlı çalışmak istiyorum.", ar: "أودّ العمل بدوام جزئي.", uk: "Я хотів(-ла) би працювати неповний робочий день.", en: "I would like to work part-time." },
    { de: "Wie lange dauert die Probezeit?", tr: "Deneme süresi ne kadar sürüyor?", ar: "كم تستمرّ فترة التجربة؟", uk: "Скільки триває випробувальний термін?", en: "How long is the probation period?" },
    { de: "Wie hoch ist der Lohn pro Stunde?", tr: "Saatlik ücret ne kadar?", ar: "كم الأجر في الساعة؟", uk: "Яка оплата за годину?", en: "How much is the pay per hour?" }
  ],
  task: {
    say: "Möchten Sie in Vollzeit oder in Teilzeit arbeiten?",
    ask: {
      de: "Antworten Sie: Sie möchten in Teilzeit arbeiten, 20 Stunden pro Woche.",
      tr: "Cevap verin: Haftada 20 saat, yarı zamanlı çalışmak istiyorsunuz.",
      ar: "أجب: تريد العمل بدوام جزئي، 20 ساعة في الأسبوع.",
      uk: "Дайте відповідь: Ви хочете працювати неповний день, 20 годин на тиждень.",
      en: "Answer: you want to work part-time, 20 hours a week."
    },
    model: "Ich möchte in Teilzeit arbeiten, 20 Stunden pro Woche.",
    keys: [["möchte", "moechte", "würde", "wuerde", "will"], ["teilzeit"], ["20", "zwanzig"], ["stunde"], ["woche"]],
    chips: ["Ich möchte", "in Teilzeit arbeiten,", "20 Stunden", "pro Woche."]
  },
  tip: {
    de: "Brutto ist der Lohn vor Steuern und Abgaben, netto ist das Geld auf Ihrem Konto. Die Probezeit dauert höchstens sechs Monate. Lassen Sie sich Lohn und Arbeitszeit im Arbeitsvertrag schriftlich geben.",
    tr: "Brüt, vergi ve kesintilerden önceki ücrettir; net, hesabınıza yatan paradır. Deneme süresi en fazla altı ay sürer. Ücreti ve çalışma saatlerini iş sözleşmesinde yazılı olarak isteyin.",
    ar: "الأجر الإجمالي (brutto) هو قبل الضرائب والاقتطاعات، والصافي (netto) هو المال الذي يصل إلى حسابك. فترة التجربة لا تتجاوز ستة أشهر. اطلب أن يُكتب الأجر وساعات العمل في عقد العمل.",
    uk: "Брутто — це зарплата до податків і внесків, нетто — гроші, які надходять на Ваш рахунок. Випробувальний термін триває не більше шести місяців. Попросіть зазначити зарплату й робочий час у трудовому договорі.",
    en: "Gross is the pay before taxes and contributions, net is the money in your account. The probation period lasts at most six months. Ask for pay and working hours in writing in your employment contract."
  }
},
{
  id: "job-4", area: "job", title: "Eigene Fragen und Abschied",
  scene: "Ende eines Vorstellungsgesprächs in einem Supermarkt",
  intro: {
    de: "Am Ende dürfen Sie selbst Fragen stellen. Danach bedanken Sie sich und verabschieden sich.",
    tr: "Sonunda siz de soru sorabilirsiniz. Ardından teşekkür eder ve vedalaşırsınız.",
    ar: "في النهاية يمكنك أن تطرح أسئلتك. بعد ذلك تشكرهم وتودّعهم.",
    uk: "Наприкінці Ви можете поставити власні запитання. Потім Ви дякуєте й прощаєтеся.",
    en: "At the end you may ask your own questions. Then you say thank you and goodbye."
  },
  dialog: [
    { who: "A", name: "Filialleiterin", de: "Haben Sie noch Fragen an uns?",
      ex: { tr: "Bize sormak istediğiniz başka bir şey var mı?", ar: "هل لديك أسئلة أخرى لنا؟", uk: "У Вас є ще запитання до нас?", en: "Do you have any questions for us?" } },
    { who: "B", name: "Sie", de: "Ja, gern. Wie läuft die Einarbeitung?",
      ex: { tr: "Soru sormak ilgi gösterir. „Einarbeitung“ = işe alıştırma, işin öğretilmesi.", ar: "طرح الأسئلة يُظهر اهتمامك. „Einarbeitung“ = فترة التعريف بالعمل وتعلّمه.", uk: "Запитання показують Вашу зацікавленість. „Einarbeitung“ = введення в роботу, навчання на місці.", en: "Asking questions shows interest. „Einarbeitung“ = training period for a new job." } },
    { who: "A", name: "Filialleiterin", de: "In den ersten zwei Wochen arbeitet eine Kollegin mit Ihnen und zeigt Ihnen alles.",
      ex: { tr: "İlk iki hafta bir iş arkadaşınız sizinle çalışır ve size her şeyi gösterir.", ar: "في الأسبوعين الأولين تعمل معك زميلة وتريك كل شيء.", uk: "Перші два тижні з Вами працюватиме колега й усе покаже.", en: "For the first two weeks a colleague works with you and shows you everything." } },
    { who: "B", name: "Sie", de: "Das klingt gut. Wann bekomme ich eine Rückmeldung von Ihnen?",
      ex: { tr: "„Rückmeldung“ = geri dönüş, cevap. Böylece ne zaman haber bekleyeceğinizi bilirsiniz.", ar: "„Rückmeldung“ = ردّ. هكذا تعرف متى تنتظر الجواب.", uk: "„Rückmeldung“ = відповідь, зворотний зв'язок. Так Ви знатимете, коли чекати новин.", en: "„Rückmeldung“ = feedback, an answer. Then you know when to expect news." } },
    { who: "A", name: "Filialleiterin", de: "Wir melden uns bis Ende nächster Woche bei Ihnen.",
      ex: { tr: "Önümüzdeki haftanın sonuna kadar size haber vereceğiz.", ar: "سنتواصل معك حتى نهاية الأسبوع القادم.", uk: "Ми зв'яжемося з Вами до кінця наступного тижня.", en: "We will get back to you by the end of next week." } },
    { who: "B", name: "Sie", de: "Vielen Dank für das Gespräch. Ich freue mich auf Ihre Antwort.",
      ex: { tr: "Görüşmenin sonunda teşekkür etmek önemlidir. „Ich freue mich auf …“ = … için sabırsızlanıyorum.", ar: "الشكر في نهاية المقابلة مهمّ. „Ich freue mich auf …“ = أتطلّع إلى …", uk: "Наприкінці важливо подякувати. „Ich freue mich auf …“ = Я з радістю чекаю …", en: "Thanking them at the end is important. „Ich freue mich auf …“ = I look forward to …" } },
    { who: "A", name: "Filialleiterin", de: "Gern. Auf Wiedersehen und noch einen schönen Tag!",
      ex: { tr: "Rica ederim. Hoşça kalın, iyi günler!", ar: "على الرحب. مع السلامة، ونتمنّى لك يوماً سعيداً!", uk: "Будь ласка. До побачення і гарного дня!", en: "You're welcome. Goodbye and have a nice day!" } }
  ],
  phrases: [
    { de: "Wie läuft die Einarbeitung?", tr: "İşe alıştırma süreci nasıl işliyor?", ar: "كيف تجري فترة التعريف بالعمل؟", uk: "Як проходить введення в роботу?", en: "How does the training period work?" },
    { de: "Wann bekomme ich eine Rückmeldung?", tr: "Ne zaman geri dönüş alırım?", ar: "متى سأحصل على ردّ؟", uk: "Коли я отримаю відповідь?", en: "When will I get an answer?" },
    { de: "Vielen Dank für das Gespräch.", tr: "Görüşme için çok teşekkür ederim.", ar: "شكراً جزيلاً على المقابلة.", uk: "Щиро дякую за розмову.", en: "Thank you very much for the interview." },
    { de: "Ich freue mich, von Ihnen zu hören.", tr: "Sizden haber almayı dört gözle bekliyorum.", ar: "أتطلّع إلى سماع ردّكم.", uk: "Буду радий(-а) отримати від Вас відповідь.", en: "I look forward to hearing from you." }
  ],
  task: {
    say: "Haben Sie noch Fragen?",
    ask: {
      de: "Fragen Sie, wann Sie eine Rückmeldung bekommen.",
      tr: "Ne zaman geri dönüş alacağınızı sorun.",
      ar: "اسأل متى ستحصل على ردّ.",
      uk: "Запитайте, коли Ви отримаєте відповідь.",
      en: "Ask when you will get an answer."
    },
    model: "Ja, wann bekomme ich eine Rückmeldung?",
    keys: [["wann"], ["rückmeldung", "rueckmeldung", "ruckmeldung", "antwort", "bescheid", "nachricht"], ["bekomme", "erhalte", "kriege", "bekommen", "erhalten"]],
    chips: ["Ja,", "wann bekomme ich", "eine Rückmeldung?"]
  },
  tip: {
    de: "Bereiten Sie zwei oder drei eigene Fragen vor. Wenn Sie nach etwa zwei Wochen nichts hören, dürfen Sie freundlich anrufen oder eine E-Mail schreiben.",
    tr: "Önceden iki üç soru hazırlayın. Yaklaşık iki hafta sonra haber alamazsanız, kibarca arayabilir veya e-posta yazabilirsiniz.",
    ar: "حضّر سؤالين أو ثلاثة مسبقاً. إذا لم تسمع شيئاً بعد نحو أسبوعين، يمكنك أن تتصل أو تكتب بريداً إلكترونياً بلطف.",
    uk: "Підготуйте два-три власні запитання. Якщо приблизно через два тижні відповіді немає, можна ввічливо зателефонувати або написати електронного листа.",
    en: "Prepare two or three questions of your own. If you hear nothing after about two weeks, you may politely call or send an email."
  }
}
);
