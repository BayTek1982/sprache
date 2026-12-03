// Bereich: Am Telefon
SPRACHE.push(
{
  id: "telefon-1", area: "telefon", title: "Einen Arzttermin vereinbaren",
  scene: "Anruf in einer Hausarztpraxis",
  intro: {
    de: "Sie rufen in der Arztpraxis an. Sie sagen Ihren Namen und vereinbaren einen Termin.",
    tr: "Doktor muayenehanesini arıyorsunuz. Adınızı söyleyip bir randevu alıyorsunuz.",
    ar: "تتصل بعيادة الطبيب. تذكر اسمك وتحدد موعداً.",
    uk: "Ви телефонуєте до лікаря. Називаєте своє ім'я і записуєтеся на прийом.",
    en: "You call the doctor's practice. You give your name and make an appointment."
  },
  dialog: [
    { who: "A", name: "Praxis", de: "Praxis Dr. Hoffmann, guten Tag. Was kann ich für Sie tun?",
      ex: { tr: "Dr. Hoffmann muayenehanesi, iyi günler. Sizin için ne yapabilirim?", ar: "عيادة الدكتور هوفمان، نهارك سعيد. كيف يمكنني مساعدتك؟", uk: "Практика доктора Гофмана, добрий день. Чим можу допомогти?", en: "Dr. Hoffmann's practice, hello. What can I do for you?" } },
    { who: "B", name: "Sie", de: "Guten Tag, hier ist Kaya. Ich möchte gern einen Termin vereinbaren.",
      ex: { tr: "Telefonda kendinizi „Hier ist …“ + adınızla tanıtırsınız. „Ich möchte gern …“ kibar bir istektir.", ar: "على الهاتف تعرّف بنفسك بقول „Hier ist …“ ثم اسمك. „Ich möchte gern …“ طلب مهذّب.", uk: "Телефоном представляються так: „Hier ist …“ + ім'я. „Ich möchte gern …“ – ввічливе прохання.", en: "On the phone you introduce yourself with „Hier ist …“ + your name. „Ich möchte gern …“ is a polite request." } },
    { who: "A", name: "Praxis", de: "Waren Sie schon einmal bei uns?",
      ex: { tr: "Daha önce bize geldiniz mi?", ar: "هل زرتنا من قبل؟", uk: "Ви вже були в нас раніше?", en: "Have you been here before?" } },
    { who: "B", name: "Sie", de: "Ja, ich war schon einmal bei Ihnen. Haben Sie diese Woche noch einen Termin frei?",
      ex: { tr: "„noch … frei“ = hâlâ boş. Böylece uygun bir randevu olup olmadığını sorarsınız.", ar: "„noch … frei“ = ما زال متاحاً. هكذا تسأل إن كان هناك موعد شاغر.", uk: "„noch … frei“ = ще вільний. Так Ви питаєте, чи є вільний час.", en: "„noch … frei“ = still free. This is how you ask if there is an open slot." } },
    { who: "A", name: "Praxis", de: "Ich kann Ihnen Donnerstag um 14:30 Uhr anbieten. Passt Ihnen das?",
      ex: { tr: "Size perşembe saat 14:30'u önerebilirim. Size uyar mı?", ar: "يمكنني أن أقترح عليك يوم الخميس الساعة الثانية والنصف ظهراً. هل يناسبك ذلك؟", uk: "Можу запропонувати четвер о 14:30. Вам підходить?", en: "I can offer you Thursday at 2:30 pm. Does that suit you?" } },
    { who: "B", name: "Sie", de: "Ja, das passt. Also Donnerstag um 14:30 Uhr.",
      ex: { tr: "Günü ve saati tekrar etmek randevuyu teyit eder ve yanlış anlamaları önler.", ar: "تكرار اليوم والساعة يؤكّد الموعد ويمنع سوء الفهم.", uk: "Повторіть день і час – так Ви підтверджуєте запис і уникаєте непорозумінь.", en: "Repeating the day and time confirms the appointment and avoids misunderstandings." } },
    { who: "A", name: "Praxis", de: "Genau. Bringen Sie bitte Ihre Versichertenkarte mit. Auf Wiederhören!",
      ex: { tr: "Aynen öyle. Lütfen sigorta kartınızı getirin. Hoşça kalın! („Auf Wiederhören“ telefonda söylenir.)", ar: "تماماً. أحضر بطاقة التأمين الصحي من فضلك. إلى اللقاء! („Auf Wiederhören“ تُقال على الهاتف.)", uk: "Саме так. Візьміть, будь ласка, страхову картку. До побачення! („Auf Wiederhören“ кажуть, коли розмовляють телефоном.)", en: "Exactly. Please bring your insurance card. Goodbye! („Auf Wiederhören“ is said on the phone.)" } }
  ],
  phrases: [
    { de: "Hier ist … Ich möchte einen Termin vereinbaren.", tr: "Ben … Bir randevu almak istiyorum.", ar: "معك … أودّ أن أحدد موعداً.", uk: "Це … Я хочу записатися на прийом.", en: "This is … I would like to make an appointment." },
    { de: "Haben Sie diese Woche noch einen Termin frei?", tr: "Bu hafta hâlâ boş randevunuz var mı?", ar: "هل لديكم موعد شاغر هذا الأسبوع؟", uk: "Чи є у Вас ще вільний час цього тижня?", en: "Do you still have an appointment available this week?" },
    { de: "Geht es auch etwas später?", tr: "Biraz daha geç de olur mu?", ar: "هل يمكن في وقت متأخر قليلاً؟", uk: "А можна трохи пізніше?", en: "Would a bit later also be possible?" },
    { de: "Ich wiederhole: Donnerstag um 14:30 Uhr.", tr: "Tekrar ediyorum: perşembe saat 14:30.", ar: "أكرّر: الخميس الساعة الثانية والنصف.", uk: "Повторюю: четвер о 14:30.", en: "Let me repeat: Thursday at 2:30 pm." }
  ],
  task: {
    say: "Passt Ihnen Montag um 8 Uhr?",
    ask: {
      de: "Antworten Sie: Montag passt nicht. Fragen Sie nach Dienstagnachmittag.",
      tr: "Cevap verin: Pazartesi uymuyor. Salı öğleden sonrayı sorun.",
      ar: "أجب: الاثنين لا يناسبك. اسأل عن يوم الثلاثاء بعد الظهر.",
      uk: "Дайте відповідь: понеділок не підходить. Запитайте про вівторок після обіду.",
      en: "Answer: Monday doesn't work. Ask about Tuesday afternoon."
    },
    model: "Montag passt leider nicht. Geht auch Dienstagnachmittag?",
    keys: [["nicht", "leider", "kein", "nein"], ["dienstag"], ["nachmittag"]],
    chips: ["Montag passt", "leider nicht.", "Geht auch", "Dienstagnachmittag?"]
  },
  tip: {
    de: "Viele Praxen haben feste Telefonzeiten. Sie stehen oft auf der Website oder auf dem Anrufbeantworter. Wenn Sie nicht kommen können, sagen Sie den Termin rechtzeitig ab, am besten 24 Stunden vorher.",
    tr: "Birçok muayenehanenin belirli telefon saatleri vardır. Bunlar genellikle internet sitesinde veya telesekreterde belirtilir. Gelemeyecekseniz randevunuzu zamanında, en iyisi 24 saat önceden iptal edin.",
    ar: "لكثير من العيادات أوقات محددة للاتصال الهاتفي، وغالباً تجدها على الموقع الإلكتروني أو في الرسالة الصوتية المسجّلة. إذا لم تستطع الحضور فألغِ الموعد في الوقت المناسب، ويُفضَّل قبل 24 ساعة.",
    uk: "У багатьох практиках є певні години для дзвінків. Їх часто вказують на сайті або на автовідповідачі. Якщо не можете прийти, скасуйте запис завчасно, найкраще за 24 години.",
    en: "Many practices have fixed phone hours. You can often find them on the website or the answering machine. If you can't come, cancel in good time, ideally 24 hours in advance."
  }
},
{
  id: "telefon-2", area: "telefon", title: "Sich bei der Arbeit krankmelden",
  scene: "Anruf bei der Chefin am frühen Morgen",
  intro: {
    de: "Sie sind krank und können nicht arbeiten. Sie rufen vor Arbeitsbeginn Ihre Chefin an.",
    tr: "Hastasınız ve çalışamıyorsunuz. İş başlamadan önce şefinizi arıyorsunuz.",
    ar: "أنت مريض ولا تستطيع العمل. تتصل بمديرتك قبل بدء الدوام.",
    uk: "Ви захворіли й не можете працювати. Ви телефонуєте керівниці до початку робочого дня.",
    en: "You are ill and can't work. You call your boss before work starts."
  },
  dialog: [
    { who: "A", name: "Chefin", de: "Becker, guten Morgen.",
      ex: { tr: "Becker, günaydın. (Almanya'da telefon çoğu zaman soyadıyla açılır.)", ar: "بيكر، صباح الخير. (في ألمانيا يردّ كثيرون على الهاتف بذكر اسم العائلة.)", uk: "Беккер, доброго ранку. (У Німеччині на дзвінок часто відповідають, називаючи прізвище.)", en: "Becker, good morning. (In Germany people often answer the phone with their surname.)" } },
    { who: "B", name: "Sie", de: "Guten Morgen, Frau Becker. Hier ist Kaya. Ich bin leider krank und kann heute nicht zur Arbeit kommen.",
      ex: { tr: "Hemen konuya girin: kim olduğunuzu ve bugün gelemeyeceğinizi söyleyin. „leider“ = maalesef.", ar: "ادخل في الموضوع مباشرة: قل من أنت وأنك لا تستطيع الحضور اليوم. „leider“ = للأسف.", uk: "Одразу переходьте до суті: хто Ви і що сьогодні не прийдете. „leider“ = на жаль.", en: "Get straight to the point: who you are and that you can't come today. „leider“ = unfortunately." } },
    { who: "A", name: "Chefin", de: "Oh, das tut mir leid. Gehen Sie zum Arzt?",
      ex: { tr: "Ah, çok üzüldüm. Doktora gidecek misiniz?", ar: "أوه، يؤسفني ذلك. هل ستذهب إلى الطبيب؟", uk: "Ой, мені шкода. Ви підете до лікаря?", en: "Oh, I'm sorry to hear that. Are you going to the doctor?" } },
    { who: "B", name: "Sie", de: "Ja, ich habe um 9 Uhr einen Termin beim Hausarzt.",
      ex: { tr: "Hastalığınızın adını söylemek zorunda değilsiniz. Doktora gideceğinizi söylemeniz yeterli.", ar: "لست مضطراً لذكر نوع مرضك. يكفي أن تقول إنك ستذهب إلى الطبيب.", uk: "Ви не зобов'язані називати свою хворобу. Достатньо сказати, що йдете до лікаря.", en: "You don't have to say what illness you have. It's enough to say you're seeing a doctor." } },
    { who: "A", name: "Chefin", de: "Wissen Sie schon, wie lange Sie fehlen?",
      ex: { tr: "Ne kadar süre gelemeyeceğinizi biliyor musunuz?", ar: "هل تعرف كم ستغيب؟", uk: "Ви вже знаєте, скільки часу Вас не буде?", en: "Do you know yet how long you'll be off?" } },
    { who: "B", name: "Sie", de: "Noch nicht. Nach dem Arzttermin rufe ich Sie wieder an.",
      ex: { tr: "Henüz bilmiyorsanız ne zaman haber vereceğinizi söyleyin. Böylece şefiniz planlama yapabilir.", ar: "إذا كنت لا تعرف بعد، فقل متى ستخبرها. هكذا تستطيع مديرتك أن تخطّط.", uk: "Якщо ще не знаєте, скажіть, коли повідомите. Так керівниця зможе все спланувати.", en: "If you don't know yet, say when you'll get back to her. That way your boss can plan." } },
    { who: "A", name: "Chefin", de: "Gut. Gute Besserung! Und denken Sie bitte an die Krankschreibung.",
      ex: { tr: "Peki. Geçmiş olsun! Ve lütfen doktor raporunu unutmayın.", ar: "حسناً. أتمنى لك الشفاء العاجل! ولا تنسَ الشهادة المرضية من فضلك.", uk: "Добре. Одужуйте! І не забудьте, будь ласка, про лікарняний.", en: "All right. Get well soon! And please remember the sick note." } }
  ],
  phrases: [
    { de: "Ich bin krank und kann heute nicht kommen.", tr: "Hastayım ve bugün gelemiyorum.", ar: "أنا مريض ولا أستطيع الحضور اليوم.", uk: "Я хворію і сьогодні не можу прийти.", en: "I'm ill and can't come in today." },
    { de: "Ich bin bis Freitag krankgeschrieben.", tr: "Cuma gününe kadar raporluyum.", ar: "لديّ إجازة مرضية حتى يوم الجمعة.", uk: "У мене лікарняний до п'ятниці.", en: "I'm on sick leave until Friday." },
    { de: "Die Krankschreibung reiche ich nach.", tr: "Doktor raporunu sonradan teslim edeceğim.", ar: "سأقدّم الشهادة المرضية لاحقاً.", uk: "Лікарняний я передам пізніше.", en: "I'll hand in the sick note later." },
    { de: "Ich melde mich morgen wieder.", tr: "Yarın tekrar haber veririm.", ar: "سأتواصل معك مجدداً غداً.", uk: "Я завтра знову зв'яжуся з Вами.", en: "I'll get back in touch tomorrow." }
  ],
  task: {
    say: "Wie lange sind Sie krankgeschrieben?",
    ask: {
      de: "Antworten Sie: Der Arzt hat Sie bis Freitag krankgeschrieben.",
      tr: "Cevap verin: Doktor size cuma gününe kadar rapor verdi.",
      ar: "أجب: الطبيب أعطاك إجازة مرضية حتى يوم الجمعة.",
      uk: "Дайте відповідь: лікар дав Вам лікарняний до п'ятниці.",
      en: "Answer: the doctor has signed you off sick until Friday."
    },
    model: "Der Arzt hat mich bis Freitag krankgeschrieben.",
    keys: [["bis"], ["freitag"], ["krank"]],
    chips: ["Der Arzt", "hat mich", "bis Freitag", "krankgeschrieben."]
  },
  tip: {
    de: "Melden Sie sich am ersten Krankheitstag vor Arbeitsbeginn krank. Dauert die Krankheit länger als drei Tage, brauchen Sie eine Krankschreibung. Manche Arbeitgeber wollen sie schon ab dem ersten Tag. Bei gesetzlich Versicherten geht sie meist elektronisch an die Krankenkasse, und der Arbeitgeber ruft sie dort ab.",
    tr: "Hastalığın ilk gününde işe başlamadan önce haber verin. Hastalık üç günden uzun sürerse doktor raporu gerekir. Bazı işverenler raporu ilk günden ister. Yasal sağlık sigortalılarda rapor genellikle elektronik olarak sigortaya gider ve işveren onu oradan alır.",
    ar: "أبلغ عن مرضك في اليوم الأول قبل بدء الدوام. إذا استمر المرض أكثر من ثلاثة أيام تحتاج إلى شهادة مرضية، وبعض أصحاب العمل يطلبونها من اليوم الأول. للمؤمَّن عليهم في التأمين الصحي القانوني تُرسَل الشهادة غالباً إلكترونياً إلى شركة التأمين، ويستلمها صاحب العمل من هناك.",
    uk: "Повідомте про хворобу в перший день до початку роботи. Якщо хвороба триває довше трьох днів, потрібен лікарняний. Деякі роботодавці вимагають його з першого дня. Якщо у Вас обов'язкове медичне страхування, лікарняний зазвичай надходить до страхової каси електронно, і роботодавець отримує його звідти.",
    en: "Report sick on the first day before work starts. If you are ill for more than three days, you need a sick note. Some employers want one from day one. With statutory health insurance it usually goes electronically to the health insurer, and your employer gets it from there."
  }
},
{
  id: "telefon-3", area: "telefon", title: "Beim Vermieter anrufen: Etwas ist kaputt",
  scene: "Anruf beim Vermieter von zu Hause",
  intro: {
    de: "In Ihrer Wohnung ist etwas kaputt. Sie rufen den Vermieter an und vereinbaren einen Termin für den Handwerker.",
    tr: "Dairenizde bir şey bozuldu. Ev sahibini arıyor ve usta için bir randevu ayarlıyorsunuz.",
    ar: "هناك شيء معطّل في شقتك. تتصل بالمؤجِّر وتحدد موعداً لعامل الصيانة.",
    uk: "У Вашій квартирі щось зламалося. Ви телефонуєте орендодавцеві й домовляєтеся про візит майстра.",
    en: "Something is broken in your flat. You call your landlord and arrange a time for the repair person."
  },
  dialog: [
    { who: "A", name: "Vermieter", de: "Schneider, guten Tag.",
      ex: { tr: "Schneider, iyi günler.", ar: "شنايدر، نهارك سعيد.", uk: "Шнайдер, добрий день.", en: "Schneider, hello." } },
    { who: "B", name: "Sie", de: "Guten Tag, Herr Schneider. Hier ist Kaya aus der Gartenstraße 12, zweiter Stock. Die Heizung funktioniert nicht.",
      ex: { tr: "Adresinizi ve katınızı söyleyin; böylece ev sahibi hangi daire olduğunu hemen bilir.", ar: "اذكر عنوانك والطابق، حتى يعرف المؤجِّر فوراً أيّ شقة تقصد.", uk: "Назвіть адресу й поверх – так орендодавець одразу знатиме, про яку квартиру йдеться.", en: "Give your address and floor so the landlord knows right away which flat it is." } },
    { who: "A", name: "Vermieter", de: "Oh. Seit wann ist das so?",
      ex: { tr: "Ah. Ne zamandan beri böyle?", ar: "أوه. منذ متى وهي هكذا؟", uk: "Ой. Відколи так?", en: "Oh. How long has it been like this?" } },
    { who: "B", name: "Sie", de: "Seit gestern Abend. Alle Heizkörper bleiben kalt.",
      ex: { tr: "„Seit …“ = „…den beri“. Sorunu kısa ve açık anlatın.", ar: "„Seit …“ = „منذ …“. صِف المشكلة باختصار ووضوح.", uk: "„Seit …“ = „з …“, „відтоді як …“. Опишіть проблему коротко і зрозуміло.", en: "„Seit …“ = „since …“. Describe the problem briefly and clearly." } },
    { who: "A", name: "Vermieter", de: "Ich schicke Ihnen einen Handwerker. Sind Sie morgen Vormittag zu Hause?",
      ex: { tr: "Size bir usta gönderiyorum. Yarın öğleden önce evde misiniz?", ar: "سأرسل إليك عامل صيانة. هل ستكون في البيت غداً قبل الظهر؟", uk: "Я надішлю до Вас майстра. Ви будете вдома завтра до обіду?", en: "I'll send someone to fix it. Will you be at home tomorrow morning?" } },
    { who: "B", name: "Sie", de: "Vormittags arbeite ich leider. Ab 14 Uhr bin ich zu Hause.",
      ex: { tr: "Saat uymazsa başka bir zaman önerin. „Ab 14 Uhr“ = saat 14'ten itibaren.", ar: "إذا لم يناسبك الوقت فاقترح وقتاً آخر. „Ab 14 Uhr“ = ابتداءً من الساعة الثانية ظهراً.", uk: "Якщо час не підходить, запропонуйте інший. „Ab 14 Uhr“ = з 14 години.", en: "If the time doesn't suit you, suggest another one. „Ab 14 Uhr“ = from 2 pm." } },
    { who: "A", name: "Vermieter", de: "In Ordnung. Dann kommt der Handwerker morgen um 15 Uhr.",
      ex: { tr: "Tamam. O zaman usta yarın saat 15'te gelir.", ar: "حسناً. إذن سيأتي عامل الصيانة غداً الساعة الثالثة عصراً.", uk: "Гаразд. Тоді майстер прийде завтра о 15:00.", en: "All right. Then the repair person will come tomorrow at 3 pm." } }
  ],
  phrases: [
    { de: "Die Heizung funktioniert nicht.", tr: "Kalorifer çalışmıyor.", ar: "التدفئة لا تعمل.", uk: "Опалення не працює.", en: "The heating isn't working." },
    { de: "Können Sie bitte einen Handwerker schicken?", tr: "Lütfen bir usta gönderebilir misiniz?", ar: "هل يمكنك أن ترسل عامل صيانة من فضلك؟", uk: "Чи можете Ви, будь ласка, надіслати майстра?", en: "Could you please send someone to fix it?" },
    { de: "Das ist seit gestern so.", tr: "Dünden beri böyle.", ar: "هكذا الحال منذ أمس.", uk: "Так уже з учорашнього дня.", en: "It's been like this since yesterday." },
    { de: "Wann kommt der Handwerker?", tr: "Usta ne zaman geliyor?", ar: "متى يأتي عامل الصيانة؟", uk: "Коли прийде майстер?", en: "When is the repair person coming?" }
  ],
  task: {
    say: "Was ist denn kaputt?",
    ask: {
      de: "Sagen Sie: Das Fenster im Schlafzimmer geht nicht mehr zu.",
      tr: "Söyleyin: Yatak odasındaki pencere artık kapanmıyor.",
      ar: "قل: نافذة غرفة النوم لم تعد تُغلق.",
      uk: "Скажіть: вікно в спальні більше не зачиняється.",
      en: "Say: the bedroom window won't close any more."
    },
    model: "Das Fenster im Schlafzimmer geht nicht mehr zu.",
    keys: [["fenster"], ["schlafzimmer", "schlafraum"], ["nicht", "kaputt"]],
    chips: ["Das Fenster", "im Schlafzimmer", "geht nicht", "mehr zu."]
  },
  tip: {
    de: "Melden Sie Schäden sofort beim Vermieter. Schreiben Sie danach auch eine kurze E-Mail oder einen Brief mit Datum und Fotos. So haben Sie einen Nachweis.",
    tr: "Hasarları hemen ev sahibine bildirin. Ardından tarih ve fotoğraflarla kısa bir e-posta ya da mektup da yazın. Böylece elinizde bir kanıt olur.",
    ar: "أبلغ المؤجِّر بالأضرار فوراً. ثم اكتب له أيضاً رسالة بريد إلكتروني قصيرة أو رسالة ورقية مع التاريخ والصور. هكذا يكون لديك إثبات.",
    uk: "Одразу повідомляйте орендодавця про пошкодження. Потім надішліть ще короткий електронний або паперовий лист із датою та фото. Так у Вас буде доказ.",
    en: "Report damage to your landlord right away. Then also send a short email or letter with the date and photos. That way you have proof."
  }
},
{
  id: "telefon-4", area: "telefon", title: "Nicht verstanden? Nachfragen!",
  scene: "Anruf bei einer Behörde",
  intro: {
    de: "Am Telefon versteht man nicht immer alles. Sie lernen, höflich nachzufragen und eine Nummer richtig zu notieren.",
    tr: "Telefonda her şey her zaman anlaşılmaz. Kibarca tekrar sormayı ve bir numarayı doğru not etmeyi öğreniyorsunuz.",
    ar: "على الهاتف لا يفهم المرء كل شيء دائماً. ستتعلم كيف تستفسر بأدب وكيف تدوّن رقماً بشكل صحيح.",
    uk: "Телефоном не завжди все зрозуміло. Ви навчитеся ввічливо перепитувати й правильно записувати номер.",
    en: "On the phone you don't always understand everything. You learn to ask politely and to note down a number correctly."
  },
  dialog: [
    { who: "A", name: "Mitarbeiter", de: "Dafür ist Frau Krüger zuständig. Ihre Nummer ist 0123 456789.",
      ex: { tr: "Bununla Krüger Hanım ilgileniyor. Numarası 0123 456789.", ar: "السيدة كروغر هي المسؤولة عن ذلك. رقمها 0123 456789.", uk: "Цим займається пані Крюґер. Її номер – 0123 456789.", en: "Ms Krüger is responsible for that. Her number is 0123 456789." } },
    { who: "B", name: "Sie", de: "Entschuldigung, das war zu schnell. Können Sie bitte langsamer sprechen?",
      ex: { tr: "Anlamadıysanız sormanız tamamen normaldir. „langsamer“ = daha yavaş.", ar: "من الطبيعي تماماً أن تسأل إذا لم تفهم. „langsamer“ = أبطأ.", uk: "Перепитувати, коли не зрозуміли, – цілком нормально. „langsamer“ = повільніше.", en: "It's completely normal to ask if you didn't understand. „langsamer“ = more slowly." } },
    { who: "A", name: "Mitarbeiter", de: "Natürlich. Null – eins – zwei – drei, vier – fünf – sechs – sieben – acht – neun.",
      ex: { tr: "Tabii. Sıfır – bir – iki – üç, dört – beş – altı – yedi – sekiz – dokuz.", ar: "طبعاً. صفر – واحد – اثنان – ثلاثة، أربعة – خمسة – ستة – سبعة – ثمانية – تسعة.", uk: "Звісно. Нуль – один – два – три, чотири – п'ять – шість – сім – вісім – дев'ять.", en: "Of course. Zero – one – two – three, four – five – six – seven – eight – nine." } },
    { who: "B", name: "Sie", de: "Ich wiederhole: 0123 456789. Ist das richtig?",
      ex: { tr: "Numarayı not edin ve tekrar okuyun. Böylece hata olmadığından emin olursunuz.", ar: "دوّن الرقم ثم اقرأه مرة أخرى بصوت عالٍ. هكذا تتأكد من عدم وجود خطأ.", uk: "Запишіть номер і повторіть його вголос. Так Ви переконаєтеся, що немає помилки.", en: "Write the number down and read it back. That way you make sure there's no mistake." } },
    { who: "A", name: "Mitarbeiter", de: "Ja, genau.",
      ex: { tr: "Evet, aynen öyle.", ar: "نعم، بالضبط.", uk: "Так, усе правильно.", en: "Yes, exactly." } },
    { who: "B", name: "Sie", de: "Und wie schreibt man den Namen? Können Sie ihn bitte buchstabieren?",
      ex: { tr: "„buchstabieren“ = harf harf söylemek. İsimlerde çok işe yarar.", ar: "„buchstabieren“ = التهجئة حرفاً حرفاً. مفيدة جداً مع الأسماء.", uk: "„buchstabieren“ = називати по літерах. Дуже корисно для імен і прізвищ.", en: "„buchstabieren“ = to spell letter by letter. Very useful for names." } },
    { who: "A", name: "Mitarbeiter", de: "Gern: K – R – Ü – G – E – R. Krüger mit Ü.",
      ex: { tr: "Memnuniyetle: K – R – Ü – G – E – R. Ü harfiyle Krüger.", ar: "بكل سرور: K – R – Ü – G – E – R. كروغر بحرف Ü.", uk: "Охоче: K – R – Ü – G – E – R. Крюґер через Ü.", en: "Sure: K – R – Ü – G – E – R. Krüger with Ü." } }
  ],
  phrases: [
    { de: "Können Sie bitte langsamer sprechen?", tr: "Lütfen daha yavaş konuşabilir misiniz?", ar: "هل يمكنك أن تتكلم ببطء أكثر من فضلك؟", uk: "Чи можете Ви говорити повільніше, будь ласка?", en: "Could you speak more slowly, please?" },
    { de: "Können Sie das bitte wiederholen?", tr: "Bunu lütfen tekrar edebilir misiniz?", ar: "هل يمكنك أن تكرّر ذلك من فضلك؟", uk: "Чи можете Ви, будь ласка, повторити?", en: "Could you repeat that, please?" },
    { de: "Können Sie das bitte buchstabieren?", tr: "Bunu lütfen harf harf söyler misiniz?", ar: "هل يمكنك أن تتهجّى ذلك من فضلك؟", uk: "Чи можете Ви, будь ласка, назвати це по літерах?", en: "Could you spell that, please?" },
    { de: "Ich wiederhole: … Ist das richtig?", tr: "Tekrar ediyorum: … Doğru mu?", ar: "أكرّر: … هل هذا صحيح؟", uk: "Повторюю: … Правильно?", en: "Let me repeat: … Is that right?" }
  ],
  task: {
    say: "Ihre Kundennummer ist 7 3 9 2 0 5 1.",
    ask: {
      de: "Sie haben die Nummer nicht verstanden. Bitten Sie höflich um Wiederholung.",
      tr: "Numarayı anlamadınız. Kibarca tekrar etmesini rica edin.",
      ar: "لم تفهم الرقم. اطلب بأدب أن يُكرَّر.",
      uk: "Ви не зрозуміли номер. Ввічливо попросіть повторити.",
      en: "You didn't understand the number. Politely ask for it to be repeated."
    },
    model: "Entschuldigung, können Sie das bitte wiederholen?",
    keys: [["können", "konnen", "könnten", "würden"], ["bitte"], ["wiederhol", "noch einmal", "noch mal", "nochmal"]],
    chips: ["Entschuldigung,", "können Sie", "das bitte", "wiederholen?"]
  },
  tip: {
    de: "Halten Sie beim Telefonieren Stift und Papier bereit. Lesen Sie Nummern und Namen zur Kontrolle noch einmal vor. Nachfragen ist in Deutschland normal und höflich.",
    tr: "Telefonda konuşurken kalem ve kâğıdı hazır tutun. Numaraları ve isimleri kontrol için bir kez daha okuyun. Almanya'da tekrar sormak normal ve kibar bir davranıştır.",
    ar: "جهّز قلماً وورقة عندما تتكلم على الهاتف. اقرأ الأرقام والأسماء مرة أخرى للتأكد. الاستفسار في ألمانيا أمر طبيعي ومهذّب.",
    uk: "Під час розмови телефоном тримайте напоготові ручку й папір. Для перевірки ще раз прочитайте вголос номери та імена. Перепитувати в Німеччині – нормально й увічливо.",
    en: "Keep a pen and paper ready when you're on the phone. Read numbers and names back to check them. Asking again is normal and polite in Germany."
  }
}
);
