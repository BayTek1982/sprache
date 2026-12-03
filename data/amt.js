// Bereich: Auf dem Amt
SPRACHE.push(
{
  id: "amt-1", area: "amt", title: "Am Infoschalter: Wohin muss ich?",
  scene: "Infoschalter im Rathaus",
  intro: {
    de: "Sie sind im Rathaus und suchen das richtige Zimmer. Am Infoschalter fragen Sie nach dem Weg.",
    tr: "Belediye binasındasınız ve doğru odayı arıyorsunuz. Danışma masasında yolu soruyorsunuz.",
    ar: "أنت في مبنى البلدية وتبحث عن الغرفة الصحيحة. تسأل عن الطريق عند مكتب الاستعلامات.",
    uk: "Ви в ратуші й шукаєте потрібний кабінет. На інформаційній стійці Ви питаєте дорогу.",
    en: "You are at the town hall looking for the right room. At the information desk you ask the way."
  },
  dialog: [
    { who: "A", name: "Info", de: "Guten Tag! Wie kann ich Ihnen helfen?",
      ex: { tr: "İyi günler! Size nasıl yardımcı olabilirim?", ar: "نهارك سعيد! كيف يمكنني مساعدتك؟", uk: "Добрий день! Чим можу Вам допомогти?", en: "Hello! How can I help you?" } },
    { who: "B", name: "Sie", de: "Guten Tag. Ich möchte einen Antrag auf Wohngeld abgeben. Wohin muss ich?",
      ex: { tr: "Önce ne istediğinizi söyleyin, sonra sorun: „Wohin muss ich?“ = „Nereye gitmem gerekiyor?“", ar: "قل أولاً ماذا تريد، ثم اسأل: „Wohin muss ich?“ = „إلى أين يجب أن أذهب؟“", uk: "Спочатку скажіть, що Вам потрібно, потім запитайте: „Wohin muss ich?“ = „Куди мені йти?“", en: "First say what you want, then ask: „Wohin muss ich?“ = „Where do I have to go?“" } },
    { who: "A", name: "Info", de: "Haben Sie einen Termin?",
      ex: { tr: "Randevunuz var mı?", ar: "هل لديك موعد؟", uk: "У Вас є запис?", en: "Do you have an appointment?" } },
    { who: "B", name: "Sie", de: "Nein, ich habe keinen Termin. Geht das trotzdem?",
      ex: { tr: "„Geht das trotzdem?“ = „Yine de olur mu?“ Kibar ve kısa bir sorudur.", ar: "„Geht das trotzdem?“ = „هل هذا ممكن رغم ذلك؟“ سؤال قصير ومهذّب.", uk: "„Geht das trotzdem?“ = „А так усе одно можна?“ Це коротке й ввічливе запитання.", en: "„Geht das trotzdem?“ = „Is that still possible?“ A short, polite question." } },
    { who: "A", name: "Info", de: "Ja. Ziehen Sie bitte eine Wartenummer am Automaten. Dann gehen Sie in den zweiten Stock, Zimmer 214.",
      ex: { tr: "Evet. Lütfen otomattan bir sıra numarası alın. Sonra ikinci kata, 214 numaralı odaya gidin.", ar: "نعم. خذ من فضلك رقم انتظار من الجهاز. ثم اذهب إلى الطابق الثاني، الغرفة 214.", uk: "Так. Візьміть, будь ласка, номерок в автоматі. Потім ідіть на другий поверх, кабінет 214.", en: "Yes. Please take a waiting number from the machine. Then go to the second floor, room 214." } },
    { who: "B", name: "Sie", de: "Entschuldigung, welches Zimmer? Können Sie das bitte wiederholen?",
      ex: { tr: "Bir şeyi anlamadıysanız tekrar sormak tamamen normaldir.", ar: "إذا لم تفهم شيئاً، فمن الطبيعي تماماً أن تطلب الإعادة.", uk: "Якщо Ви щось не зрозуміли, попросити повторити – цілком нормально.", en: "If you didn't understand something, it is completely normal to ask again." } },
    { who: "A", name: "Info", de: "Zimmer 214. Ihre Nummer erscheint auf dem Bildschirm. Nächstes Mal können Sie auch online einen Termin buchen.",
      ex: { tr: "214 numaralı oda. Numaranız ekranda görünecek. Bir dahaki sefere internetten de randevu alabilirsiniz.", ar: "الغرفة 214. سيظهر رقمك على الشاشة. في المرة القادمة يمكنك أيضاً حجز موعد عبر الإنترنت.", uk: "Кабінет 214. Ваш номер з'явиться на екрані. Наступного разу можете також записатися онлайн.", en: "Room 214. Your number will appear on the screen. Next time you can also book an appointment online." } }
  ],
  phrases: [
    { de: "Wo bekomme ich eine Wartenummer?", tr: "Sıra numarasını nereden alabilirim?", ar: "من أين أحصل على رقم انتظار؟", uk: "Де можна взяти номерок?", en: "Where do I get a waiting number?" },
    { de: "In welches Zimmer muss ich gehen?", tr: "Hangi odaya gitmem gerekiyor?", ar: "إلى أي غرفة يجب أن أذهب؟", uk: "До якого кабінету мені треба йти?", en: "Which room do I have to go to?" },
    { de: "Kann ich den Termin auch online machen?", tr: "Randevuyu internetten de alabilir miyim?", ar: "هل يمكنني حجز الموعد عبر الإنترنت أيضاً؟", uk: "Чи можна записатися також онлайн?", en: "Can I also make the appointment online?" },
    { de: "Können Sie das bitte wiederholen?", tr: "Bunu tekrar edebilir misiniz, lütfen?", ar: "هل يمكنك أن تكرر ذلك من فضلك؟", uk: "Повторіть, будь ласка.", en: "Could you repeat that, please?" }
  ],
  task: {
    say: "Guten Tag! Was möchten Sie erledigen?",
    ask: {
      de: "Sagen Sie: Sie haben keinen Termin. Fragen Sie nach einer Wartenummer.",
      tr: "Söyleyin: Randevunuz yok. Sıra numarasını sorun.",
      ar: "قل: ليس لديك موعد. واسأل عن رقم انتظار.",
      uk: "Скажіть, що у Вас немає запису. Запитайте про номерок.",
      en: "Say: you don't have an appointment. Ask for a waiting number."
    },
    model: "Ich habe keinen Termin. Wo bekomme ich eine Wartenummer?",
    keys: [["keinen", "kein"], ["nummer"], ["wo", "bekomm", "gibt"]],
    chips: ["Ich habe", "keinen Termin.", "Wo bekomme ich", "eine Wartenummer?"]
  },
  tip: {
    de: "Viele Ämter arbeiten nur mit Termin. Buchen Sie ihn am besten online auf der Website Ihrer Stadt und bringen Sie die Terminbestätigung mit.",
    tr: "Birçok resmi daire sadece randevuyla çalışır. Randevuyu en iyisi şehrinizin internet sitesinden alın ve randevu onayını yanınızda getirin.",
    ar: "كثير من الدوائر الرسمية تعمل بالمواعيد فقط. الأفضل أن تحجز الموعد عبر موقع مدينتك على الإنترنت وأن تُحضر تأكيد الموعد معك.",
    uk: "Багато установ приймають лише за записом. Найкраще записуйтеся онлайн на сайті Вашого міста й беріть із собою підтвердження запису.",
    en: "Many offices only work with appointments. It is best to book online on your city's website and bring the appointment confirmation."
  }
},
{
  id: "amt-2", area: "amt", title: "Die Wohnung anmelden",
  scene: "Schalter im Bürgeramt",
  intro: {
    de: "Sie sind umgezogen. Jetzt melden Sie Ihre neue Wohnung beim Bürgeramt an.",
    tr: "Taşındınız. Şimdi yeni evinizi nüfus müdürlüğüne (Bürgeramt) kaydettiriyorsunuz.",
    ar: "لقد انتقلت إلى سكن جديد. الآن تسجّل عنوانك الجديد في مكتب خدمات المواطنين.",
    uk: "Ви переїхали. Тепер Ви реєструєте нове житло в бюро обслуговування громадян.",
    en: "You have moved. Now you register your new flat at the citizens' office."
  },
  dialog: [
    { who: "A", name: "Bürgeramt", de: "Guten Tag. Was kann ich für Sie tun?",
      ex: { tr: "İyi günler. Sizin için ne yapabilirim?", ar: "نهارك سعيد. كيف يمكنني مساعدتك؟", uk: "Добрий день. Чим можу допомогти?", en: "Hello. What can I do for you?" } },
    { who: "B", name: "Sie", de: "Guten Tag. Ich bin umgezogen und möchte meine neue Wohnung anmelden.",
      ex: { tr: "„anmelden“ = kaydettirmek. „Ich möchte …“ kibar bir istek ifadesidir.", ar: "„anmelden“ = يسجّل. „Ich möchte …“ = „أودّ …“ طريقة مهذّبة للطلب.", uk: "„anmelden“ = зареєструвати. „Ich möchte …“ – ввічливий спосіб щось попросити.", en: "„anmelden“ = to register. „Ich möchte …“ is a polite way to ask for something." } },
    { who: "A", name: "Bürgeramt", de: "Gut. Haben Sie Ihren Pass und die Wohnungsgeberbestätigung dabei?",
      ex: { tr: "Tamam. Pasaportunuz ve ev sahibi onay belgesi (Wohnungsgeberbestätigung) yanınızda mı?", ar: "حسناً. هل معك جواز سفرك وتأكيد المؤجِّر (Wohnungsgeberbestätigung)؟", uk: "Добре. Ви маєте з собою паспорт і підтвердження від орендодавця (Wohnungsgeberbestätigung)?", en: "Good. Do you have your passport and the landlord's confirmation (Wohnungsgeberbestätigung) with you?" } },
    { who: "B", name: "Sie", de: "Ja, hier sind mein Pass und die Bestätigung von meinem Vermieter.",
      ex: { tr: "Birden fazla şey verirken „hier sind …“ (çoğul) denir.", ar: "عندما تعطي أكثر من شيء تقول „hier sind …“ (بصيغة الجمع).", uk: "Коли подаєте кілька речей, кажіть „hier sind …“ (множина).", en: "When you hand over more than one thing, say „hier sind …“ (plural)." } },
    { who: "A", name: "Bürgeramt", de: "Danke. Wann sind Sie eingezogen?",
      ex: { tr: "Teşekkürler. Ne zaman taşındınız?", ar: "شكراً. متى انتقلت إلى السكن؟", uk: "Дякую. Коли Ви заселилися?", en: "Thank you. When did you move in?" } },
    { who: "B", name: "Sie", de: "Ich bin am 1. März eingezogen.",
      ex: { tr: "Tarih için „am“ kullanılır: „am 1. März“ = 1 Mart'ta.", ar: "مع التاريخ نستعمل „am“: „am 1. März“ = في الأول من مارس.", uk: "З датою вживають „am“: „am 1. März“ = 1 березня.", en: "Use „am“ with a date: „am 1. März“ = on 1 March." } },
    { who: "A", name: "Bürgeramt", de: "In Ordnung. Hier ist Ihre Meldebescheinigung. Bitte bewahren Sie sie gut auf.",
      ex: { tr: "Tamam. İşte ikamet belgeniz (Meldebescheinigung). Lütfen onu iyi saklayın.", ar: "حسناً. هذه شهادة تسجيل السكن الخاصة بك. احتفظ بها جيداً من فضلك.", uk: "Гаразд. Ось Ваша довідка про реєстрацію місця проживання. Будь ласка, добре її зберігайте.", en: "All right. Here is your registration certificate. Please keep it in a safe place." } }
  ],
  phrases: [
    { de: "Ich möchte meine neue Wohnung anmelden.", tr: "Yeni evimi kaydettirmek istiyorum.", ar: "أريد تسجيل سكني الجديد.", uk: "Я хочу зареєструвати своє нове житло.", en: "I would like to register my new flat." },
    { de: "Hier ist die Wohnungsgeberbestätigung von meinem Vermieter.", tr: "İşte ev sahibimden aldığım onay belgesi.", ar: "هذا تأكيد المؤجِّر من صاحب السكن.", uk: "Ось підтвердження від мого орендодавця.", en: "Here is the confirmation from my landlord." },
    { de: "Ich bin am … eingezogen.", tr: "…'da taşındım.", ar: "انتقلت إلى السكن في …", uk: "Я заселився/заселилася …", en: "I moved in on …" },
    { de: "Kann ich bitte eine Meldebescheinigung bekommen?", tr: "İkamet belgesi alabilir miyim, lütfen?", ar: "هل يمكنني الحصول على شهادة تسجيل السكن من فضلك؟", uk: "Чи можна отримати довідку про реєстрацію, будь ласка?", en: "Can I get a registration certificate, please?" }
  ],
  task: {
    say: "Welche Unterlagen haben Sie mitgebracht?",
    ask: {
      de: "Sagen Sie: Sie haben Ihren Pass und die Wohnungsgeberbestätigung dabei.",
      tr: "Söyleyin: Pasaportunuz ve ev sahibi onay belgesi yanınızda.",
      ar: "قل: معك جواز سفرك وتأكيد المؤجِّر.",
      uk: "Скажіть, що маєте з собою паспорт і підтвердження від орендодавця.",
      en: "Say: you have your passport and the landlord's confirmation with you."
    },
    model: "Ich habe meinen Pass und die Wohnungsgeberbestätigung dabei.",
    keys: [["pass", "ausweis"], ["wohnungsgeber", "bestätigung", "bestaetigung", "vermieter"]],
    chips: ["Ich habe", "meinen Pass", "und die Wohnungsgeberbestätigung", "dabei."]
  },
  tip: {
    de: "Sie müssen Ihre neue Wohnung innerhalb von 2 Wochen nach dem Einzug anmelden. Die Wohnungsgeberbestätigung bekommen Sie von Ihrem Vermieter.",
    tr: "Yeni evinizi taşındıktan sonra 2 hafta içinde kaydettirmeniz gerekir. Ev sahibi onay belgesini ev sahibinizden alırsınız.",
    ar: "يجب أن تسجّل سكنك الجديد خلال أسبوعين من الانتقال إليه. تحصل على تأكيد المؤجِّر من صاحب السكن.",
    uk: "Нове житло треба зареєструвати протягом 2 тижнів після заселення. Підтвердження від орендодавця Ви отримуєте від свого орендодавця.",
    en: "You must register your new flat within 2 weeks of moving in. You get the landlord's confirmation from your landlord."
  }
},
{
  id: "amt-3", area: "amt", title: "Ein Formular verstehen",
  scene: "Schreibtisch einer Sachbearbeiterin",
  intro: {
    de: "Sie bekommen ein Formular, aber nicht alles ist klar. Sie fragen höflich nach.",
    tr: "Bir form alıyorsunuz ama her şey anlaşılır değil. Kibarca soruyorsunuz.",
    ar: "تحصل على استمارة، لكن ليس كل شيء واضحاً. فتسأل بأدب.",
    uk: "Ви отримуєте формуляр, але не все зрозуміло. Ви ввічливо перепитуєте.",
    en: "You get a form, but not everything is clear. You politely ask."
  },
  dialog: [
    { who: "A", name: "Sachbearbeiterin", de: "Hier ist das Formular. Haben Sie noch Fragen?",
      ex: { tr: "İşte form. Başka sorunuz var mı?", ar: "هذه هي الاستمارة. هل لديك أسئلة أخرى؟", uk: "Ось формуляр. У Вас є ще запитання?", en: "Here is the form. Do you have any questions?" } },
    { who: "B", name: "Sie", de: "Ja. Was bedeutet „Familienstand“?",
      ex: { tr: "„Was bedeutet …?“ = „… ne demek?“ Bilmediğiniz her kelime için kullanabilirsiniz.", ar: "„Was bedeutet …?“ = „ماذا يعني …؟“ تستعملها مع أي كلمة لا تعرفها.", uk: "„Was bedeutet …?“ = „Що означає …?“ Так можна спитати про будь-яке незнайоме слово.", en: "„Was bedeutet …?“ = „What does … mean?“ Use it for any word you don't know." } },
    { who: "A", name: "Sachbearbeiterin", de: "Das heißt: Sind Sie ledig, verheiratet, geschieden oder verwitwet?",
      ex: { tr: "Yani: Bekâr mısınız, evli mi, boşanmış mı, yoksa dul mu?", ar: "يعني: هل أنت أعزب، متزوج، مطلّق أم أرمل؟", uk: "Тобто: Ви неодружені, одружені, розлучені чи вдівець/вдова?", en: "That means: are you single, married, divorced or widowed?" } },
    { who: "B", name: "Sie", de: "Ich verstehe. Und wo muss ich unterschreiben?",
      ex: { tr: "„unterschreiben“ = imzalamak. Yanlış yeri imzalamamak için sormak iyidir.", ar: "„unterschreiben“ = يوقّع. من الجيد أن تسأل حتى لا توقّع في المكان الخطأ.", uk: "„unterschreiben“ = підписати. Краще запитати, щоб не підписати не там.", en: "„unterschreiben“ = to sign. It is good to ask so you don't sign in the wrong place." } },
    { who: "A", name: "Sachbearbeiterin", de: "Hier unten, neben Ort und Datum.",
      ex: { tr: "Burada, aşağıda, yer ve tarihin yanında.", ar: "هنا في الأسفل، بجانب المكان والتاريخ.", uk: "Тут унизу, поруч із місцем і датою.", en: "Down here, next to place and date." } },
    { who: "B", name: "Sie", de: "Bis wann muss ich das Formular abgeben?",
      ex: { tr: "„Bis wann?“ = „Ne zamana kadar?“ Son tarihi (Frist) böyle sorarsınız.", ar: "„Bis wann?“ = „حتى متى؟“ هكذا تسأل عن الموعد النهائي (Frist).", uk: "„Bis wann?“ = „До якого часу?“ Так питають про кінцевий термін (Frist).", en: "„Bis wann?“ = „By when?“ This is how you ask about the deadline (Frist)." } },
    { who: "A", name: "Sachbearbeiterin", de: "Bitte geben Sie es bis zum 15. Mai ab. Das ist die Frist.",
      ex: { tr: "Lütfen 15 Mayıs'a kadar teslim edin. Son tarih budur.", ar: "من فضلك سلّمها حتى 15 مايو. هذا هو الموعد النهائي.", uk: "Будь ласка, здайте його до 15 травня. Це кінцевий термін.", en: "Please hand it in by 15 May. That is the deadline." } }
  ],
  phrases: [
    { de: "Was bedeutet dieses Wort?", tr: "Bu kelime ne demek?", ar: "ماذا تعني هذه الكلمة؟", uk: "Що означає це слово?", en: "What does this word mean?" },
    { de: "Wo muss ich unterschreiben?", tr: "Nereyi imzalamam gerekiyor?", ar: "أين يجب أن أوقّع؟", uk: "Де мені треба підписати?", en: "Where do I have to sign?" },
    { de: "Bis wann muss ich das Formular abgeben?", tr: "Formu ne zamana kadar teslim etmem gerekiyor?", ar: "حتى متى يجب أن أسلّم الاستمارة؟", uk: "До якого часу треба здати формуляр?", en: "By when do I have to hand in the form?" },
    { de: "Können Sie mir beim Ausfüllen helfen?", tr: "Formu doldurmama yardım edebilir misiniz?", ar: "هل يمكنك مساعدتي في تعبئة الاستمارة؟", uk: "Чи можете Ви допомогти мені заповнити формуляр?", en: "Can you help me fill it in?" }
  ],
  task: {
    say: "Bitte füllen Sie das Formular aus und unterschreiben Sie.",
    ask: {
      de: "Fragen Sie: Wo müssen Sie unterschreiben? Und bis wann ist die Frist?",
      tr: "Sorun: Nereyi imzalamanız gerekiyor? Ve son tarih ne zaman?",
      ar: "اسأل: أين يجب أن توقّع؟ وما هو الموعد النهائي؟",
      uk: "Запитайте: де Вам треба підписати? І до якого часу термін?",
      en: "Ask: where do you have to sign? And when is the deadline?"
    },
    model: "Wo muss ich unterschreiben? Und bis wann ist die Frist?",
    keys: [["wo"], ["unterschreib", "unterschrift"], ["bis wann", "frist", "wann"]],
    chips: ["Wo muss ich", "unterschreiben?", "Und bis wann", "ist die Frist?"]
  },
  tip: {
    de: "Halten Sie Fristen immer ein. Wenn Sie es nicht schaffen, schreiben Sie dem Amt vor dem Ende der Frist und bitten Sie um mehr Zeit.",
    tr: "Son tarihlere her zaman uyun. Yetiştiremeyecekseniz, süre bitmeden daireye yazın ve ek süre isteyin.",
    ar: "التزم دائماً بالمواعيد النهائية. إذا لم تستطع، فاكتب إلى الدائرة قبل انتهاء المهلة واطلب وقتاً إضافياً.",
    uk: "Завжди дотримуйтеся термінів. Якщо не встигаєте, напишіть до установи ще до кінця терміну й попросіть більше часу.",
    en: "Always meet deadlines. If you can't make it, write to the office before the deadline ends and ask for more time."
  }
},
{
  id: "amt-4", area: "amt", title: "Unterlagen nachreichen",
  scene: "Eingangszone im Jobcenter",
  intro: {
    de: "Sie haben einen Brief vom Jobcenter bekommen. Es fehlen noch Unterlagen. Sie bringen sie vorbei.",
    tr: "Jobcenter'dan bir mektup aldınız. Bazı belgeler eksik. Onları götürüp teslim ediyorsunuz.",
    ar: "وصلتك رسالة من مركز التوظيف (Jobcenter). بعض الأوراق ما زالت ناقصة. فتذهب لتسليمها.",
    uk: "Ви отримали лист від джобцентру. Бракує ще деяких документів. Ви їх приносите.",
    en: "You got a letter from the job centre. Some documents are still missing. You bring them in."
  },
  dialog: [
    { who: "A", name: "Empfang", de: "Guten Tag. Was kann ich für Sie tun?",
      ex: { tr: "İyi günler. Sizin için ne yapabilirim?", ar: "نهارك سعيد. كيف يمكنني مساعدتك؟", uk: "Добрий день. Чим можу допомогти?", en: "Hello. What can I do for you?" } },
    { who: "B", name: "Sie", de: "Guten Tag. Ich habe einen Brief bekommen. Ich soll Unterlagen nachreichen.",
      ex: { tr: "„nachreichen“ = eksik belgeleri sonradan teslim etmek. Mektubu da gösterin.", ar: "„nachreichen“ = تسليم الأوراق الناقصة لاحقاً. أظهر الرسالة أيضاً.", uk: "„nachreichen“ = донести документи пізніше. Покажіть також лист.", en: "„nachreichen“ = to hand in missing documents later. Show the letter too." } },
    { who: "A", name: "Empfang", de: "Welche Unterlagen fehlen denn?",
      ex: { tr: "Hangi belgeler eksik?", ar: "ما هي الأوراق الناقصة؟", uk: "Яких документів бракує?", en: "Which documents are missing?" } },
    { who: "B", name: "Sie", de: "Meine Kontoauszüge und der Mietvertrag. Hier sind die Kopien.",
      ex: { tr: "Sadece kopya verin, asıllarını (Originale) kendinizde tutun.", ar: "أعطِ النسخ فقط واحتفظ بالأصول (Originale) لنفسك.", uk: "Віддавайте лише копії, оригінали (Originale) залишайте собі.", en: "Only hand in copies and keep the originals (Originale)." } },
    { who: "A", name: "Empfang", de: "Danke. Ich gebe die Unterlagen an Ihre Sachbearbeiterin weiter.",
      ex: { tr: "Teşekkürler. Belgeleri sizin dosyanıza bakan memura ileteceğim.", ar: "شكراً. سأحوّل الأوراق إلى الموظفة المسؤولة عن ملفك.", uk: "Дякую. Я передам документи Вашій відповідальній працівниці.", en: "Thank you. I will pass the documents on to your caseworker." } },
    { who: "B", name: "Sie", de: "Kann ich bitte eine Eingangsbestätigung bekommen?",
      ex: { tr: "„Eingangsbestätigung“ = teslim alındı belgesi. Belgeleri verdiğinizi kanıtlar.", ar: "„Eingangsbestätigung“ = إيصال استلام. يثبت أنك سلّمت الأوراق.", uk: "„Eingangsbestätigung“ = підтвердження отримання. Воно доводить, що Ви здали документи.", en: "„Eingangsbestätigung“ = confirmation of receipt. It proves that you handed in the documents." } },
    { who: "A", name: "Empfang", de: "Ja, natürlich. Hier ist Ihre Bestätigung mit Datum und Stempel.",
      ex: { tr: "Evet, tabii. İşte tarihli ve kaşeli onay belgeniz.", ar: "نعم، طبعاً. هذا إيصالك مع التاريخ والختم.", uk: "Так, звісно. Ось Ваше підтвердження з датою та печаткою.", en: "Yes, of course. Here is your confirmation with date and stamp." } }
  ],
  phrases: [
    { de: "Ich habe einen Brief bekommen. Was muss ich tun?", tr: "Bir mektup aldım. Ne yapmam gerekiyor?", ar: "وصلتني رسالة. ماذا يجب أن أفعل؟", uk: "Я отримав/отримала лист. Що мені робити?", en: "I received a letter. What do I have to do?" },
    { de: "Ich möchte Unterlagen nachreichen.", tr: "Eksik belgeleri teslim etmek istiyorum.", ar: "أريد تسليم أوراق ناقصة.", uk: "Я хочу донести документи.", en: "I would like to hand in missing documents." },
    { de: "Hier sind die Kopien. Die Originale behalte ich.", tr: "İşte kopyalar. Asılları bende kalıyor.", ar: "هذه هي النسخ. أحتفظ بالأصول.", uk: "Ось копії. Оригінали я залишаю собі.", en: "Here are the copies. I'll keep the originals." },
    { de: "Kann ich bitte eine Eingangsbestätigung bekommen?", tr: "Teslim alındı belgesi alabilir miyim, lütfen?", ar: "هل يمكنني الحصول على إيصال استلام من فضلك؟", uk: "Чи можна отримати підтвердження отримання, будь ласка?", en: "Can I get a confirmation of receipt, please?" }
  ],
  task: {
    say: "Ich nehme die Unterlagen. Brauchen Sie noch etwas?",
    ask: {
      de: "Bitten Sie höflich um eine Eingangsbestätigung.",
      tr: "Kibarca bir teslim alındı belgesi isteyin.",
      ar: "اطلب بأدب إيصال استلام.",
      uk: "Ввічливо попросіть підтвердження отримання.",
      en: "Politely ask for a confirmation of receipt."
    },
    model: "Ja, ich hätte gern eine Eingangsbestätigung, bitte.",
    keys: [["bestätigung", "bestaetigung", "bestätigen", "bestaetigen", "quittung", "stempel"], ["bitte", "hätte gern", "haette gern", "möchte", "moechte", "kann ich", "könnte", "koennte"]],
    chips: ["Ja,", "ich hätte gern", "eine Eingangsbestätigung,", "bitte."]
  },
  tip: {
    de: "Geben Sie nur Kopien ab und behalten Sie die Originale. Lassen Sie sich die Abgabe mit Datum und Stempel bestätigen – so können Sie zeigen, dass Sie die Frist eingehalten haben.",
    tr: "Sadece kopya verin, asıllarını saklayın. Teslimi tarih ve kaşeyle onaylatın – böylece süreye uyduğunuzu gösterebilirsiniz.",
    ar: "سلّم النسخ فقط واحتفظ بالأصول. واطلب تأكيد التسليم بالتاريخ والختم، فبذلك تستطيع أن تثبت أنك التزمت بالمهلة.",
    uk: "Віддавайте лише копії, а оригінали залишайте собі. Попросіть підтвердити здачу датою та печаткою – так Ви зможете довести, що дотрималися терміну.",
    en: "Only hand in copies and keep the originals. Get the submission confirmed with date and stamp – that way you can show that you met the deadline."
  }
}
);
