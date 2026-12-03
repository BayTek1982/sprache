// Bereich: Elterngespräch
SPRACHE.push(
{
  id: "eltern-1", area: "eltern", title: "Einen Gesprächstermin ausmachen",
  scene: "Klassenzimmer nach dem Unterricht",
  intro: {
    de: "Sie möchten mit der Klassenlehrerin über Ihr Kind sprechen. Dafür machen Sie einen Termin aus.",
    tr: "Sınıf öğretmeniyle çocuğunuz hakkında konuşmak istiyorsunuz. Bunun için bir randevu alıyorsunuz.",
    ar: "تريد أن تتحدث مع معلمة الصف عن طفلك. لذلك تحدّد معها موعداً.",
    uk: "Ви хочете поговорити з класною керівницею про свою дитину. Для цього домовляєтеся про зустріч.",
    en: "You want to talk to the class teacher about your child. To do this, you arrange an appointment."
  },
  dialog: [
    { who: "A", name: "Lehrerin", de: "Guten Tag! Kann ich Ihnen helfen?",
      ex: { tr: "İyi günler! Size yardımcı olabilir miyim?", ar: "مرحباً! هل يمكنني مساعدتك؟", uk: "Добрий день! Чим можу допомогти?", en: "Hello! Can I help you?" } },
    { who: "B", name: "Sie", de: "Guten Tag. Ich bin der Vater von Emre aus der 3b. Ich möchte gern einen Termin für ein Gespräch ausmachen.",
      ex: { tr: "Önce kim olduğunuzu ve çocuğunuzun sınıfını söyleyin. „einen Termin ausmachen“ = randevu almak.", ar: "قل أولاً من أنت وفي أي صف طفلك. „einen Termin ausmachen“ = تحديد موعد.", uk: "Спочатку скажіть, хто Ви і в якому класі дитина. „einen Termin ausmachen“ = домовитися про зустріч.", en: "First say who you are and your child's class. „einen Termin ausmachen“ = to arrange an appointment." } },
    { who: "A", name: "Lehrerin", de: "Gern. Worum geht es denn?",
      ex: { tr: "Memnuniyetle. Konu nedir?", ar: "بكل سرور. عمّ يدور الأمر؟", uk: "Охоче. А про що йдеться?", en: "Of course. What is it about?" } },
    { who: "B", name: "Sie", de: "Emre hat zurzeit Probleme in Mathe. Ich mache mir ein bisschen Sorgen.",
      ex: { tr: "Konuyu kısaca söyleyin. „Ich mache mir Sorgen“ = endişeleniyorum.", ar: "اذكر الموضوع باختصار. „Ich mache mir Sorgen“ = أنا قلق.", uk: "Коротко назвіть тему. „Ich mache mir Sorgen“ = я хвилююся.", en: "Say the topic briefly. „Ich mache mir Sorgen“ = I am worried." } },
    { who: "A", name: "Lehrerin", de: "Das verstehe ich. Passt Ihnen Donnerstag um 14 Uhr?",
      ex: { tr: "Anlıyorum. Perşembe saat 14 size uyar mı?", ar: "أفهم ذلك. هل يناسبك يوم الخميس الساعة الثانية ظهراً؟", uk: "Розумію. Вам підходить четвер о 14:00?", en: "I understand. Does Thursday at 2 p.m. suit you?" } },
    { who: "B", name: "Sie", de: "Am Donnerstag kann ich leider nicht. Geht es auch am Freitag?",
      ex: { tr: "„leider“ = maalesef. Böylece kibarca hayır deyip başka bir gün önerirsiniz.", ar: "„leider“ = للأسف. هكذا ترفض بلطف وتقترح يوماً آخر.", uk: "„leider“ = на жаль. Так Ви ввічливо відмовляєте й пропонуєте інший день.", en: "„leider“ = unfortunately. This way you say no politely and suggest another day." } },
    { who: "A", name: "Lehrerin", de: "Ja, Freitag um 13:30 Uhr geht. Wir treffen uns hier im Klassenzimmer.",
      ex: { tr: "Evet, cuma saat 13:30 olur. Burada, sınıfta buluşuruz.", ar: "نعم، يوم الجمعة الساعة الواحدة والنصف ممكن. نلتقي هنا في الصف.", uk: "Так, у п'ятницю о 13:30 можна. Зустрінемося тут, у класі.", en: "Yes, Friday at 1:30 p.m. works. We'll meet here in the classroom." } }
  ],
  phrases: [
    { de: "Ich möchte gern einen Gesprächstermin mit Ihnen ausmachen.", tr: "Sizinle bir görüşme randevusu almak istiyorum.", ar: "أودّ أن أحدّد معك موعداً للحديث.", uk: "Я хотів би домовитися з Вами про розмову.", en: "I would like to arrange a meeting with you." },
    { de: "Wann haben Sie Zeit?", tr: "Ne zaman vaktiniz var?", ar: "متى يكون لديك وقت؟", uk: "Коли у Вас є час?", en: "When do you have time?" },
    { de: "Am Dienstag kann ich leider nicht. Geht es auch am Mittwoch?", tr: "Salı günü maalesef gelemiyorum. Çarşamba da olur mu?", ar: "للأسف لا أستطيع يوم الثلاثاء. هل يمكن يوم الأربعاء؟", uk: "У вівторок я, на жаль, не можу. А в середу можна?", en: "Unfortunately I can't on Tuesday. Is Wednesday possible too?" },
    { de: "Kann ich Ihnen auch eine E-Mail schreiben?", tr: "Size e-posta da yazabilir miyim?", ar: "هل يمكنني أيضاً أن أرسل لك بريداً إلكترونياً؟", uk: "Чи можу я також написати Вам електронного листа?", en: "Can I also write you an email?" }
  ],
  task: {
    say: "Guten Tag! Was kann ich für Sie tun?",
    ask: {
      de: "Sagen Sie: Sie möchten einen Termin für ein Gespräch ausmachen.",
      tr: "Söyleyin: Bir görüşme için randevu almak istiyorsunuz.",
      ar: "قل: تريد أن تحدّد موعداً للحديث.",
      uk: "Скажіть: Ви хочете домовитися про зустріч для розмови.",
      en: "Say: you would like to arrange an appointment for a talk."
    },
    model: "Ich möchte gern einen Termin für ein Gespräch ausmachen.",
    keys: [["termin", "gespräch", "gespraech", "sprechstunde"], ["möchte", "moechte", "würde", "wuerde", "gern", "will"], ["ausmachen", "vereinbaren", "machen", "haben", "bekommen"]],
    chips: ["Ich möchte gern", "einen Termin", "für ein Gespräch", "ausmachen."]
  },
  tip: {
    de: "Viele Lehrkräfte haben eine feste Sprechstunde. Einen Termin können Sie oft auch über das Hausaufgabenheft, per E-Mail oder über die Schul-App ausmachen.",
    tr: "Birçok öğretmenin sabit bir görüşme saati vardır. Randevuyu çoğu zaman ödev defteri, e-posta veya okul uygulaması üzerinden de alabilirsiniz.",
    ar: "لدى كثير من المعلمين ساعة استقبال ثابتة. يمكنك غالباً تحديد موعد أيضاً عبر دفتر الواجبات أو البريد الإلكتروني أو تطبيق المدرسة.",
    uk: "Багато вчителів мають постійні години для консультацій. Про зустріч часто можна домовитися також через щоденник, електронною поштою або в шкільному застосунку.",
    en: "Many teachers have fixed office hours. You can often also arrange an appointment through the homework diary, by email or via the school app."
  }
},
{
  id: "eltern-2", area: "eltern", title: "Über Noten und Lernen sprechen",
  scene: "Elternsprechtag in der Schule",
  intro: {
    de: "Am Elternsprechtag sprechen Sie mit dem Klassenlehrer. Sie fragen nach den Noten und wie Sie helfen können.",
    tr: "Veli görüşme gününde sınıf öğretmeniyle konuşuyorsunuz. Notları ve nasıl yardımcı olabileceğinizi soruyorsunuz.",
    ar: "في يوم لقاء أولياء الأمور تتحدث مع معلم الصف. تسأل عن الدرجات وكيف يمكنك المساعدة.",
    uk: "У день батьківських консультацій Ви розмовляєте з класним керівником. Ви питаєте про оцінки і як можете допомогти.",
    en: "On parent-teacher day you talk to the class teacher. You ask about the grades and how you can help."
  },
  dialog: [
    { who: "A", name: "Lehrer", de: "Schön, dass Sie da sind. Ihre Tochter ist freundlich und arbeitet gut mit.",
      ex: { tr: "Geldiğinize sevindim. Kızınız nazik ve derse iyi katılıyor.", ar: "يسعدني أنك حضرت. ابنتك لطيفة وتشارك جيداً في الدرس.", uk: "Добре, що Ви прийшли. Ваша донька привітна й активно працює на уроках.", en: "Nice that you're here. Your daughter is friendly and participates well." } },
    { who: "B", name: "Sie", de: "Danke. Aber ihre Noten in Deutsch sind schlechter geworden. Woran liegt das?",
      ex: { tr: "„Woran liegt das?“ = Bunun sebebi ne? Bir sorunun nedenini sormak için kullanılır.", ar: "„Woran liegt das?“ = ما سبب ذلك؟ تسأل بها عن سبب مشكلة.", uk: "„Woran liegt das?“ = У чому причина? Так питають про причину проблеми.", en: "„Woran liegt das?“ = What is the reason for that? You use it to ask why there is a problem." } },
    { who: "A", name: "Lehrer", de: "Sie liest noch etwas langsam. Im letzten Diktat hatte sie eine Vier.",
      ex: { tr: "Hâlâ biraz yavaş okuyor. Son yazdırma sınavında 4 aldı. (1 en iyi, 6 en kötü not)", ar: "ما زالت تقرأ ببطء قليلاً. في الإملاء الأخير حصلت على 4. (1 أفضل درجة و6 أسوأ درجة)", uk: "Вона ще читає трохи повільно. За останній диктант отримала четвірку. (1 – найкраща оцінка, 6 – найгірша)", en: "She still reads a bit slowly. She got a 4 in the last dictation. (1 is the best grade, 6 the worst)" } },
    { who: "B", name: "Sie", de: "Wie kann ich sie zu Hause unterstützen?",
      ex: { tr: "„unterstützen“ = desteklemek. Böylece işbirliği yapmak istediğinizi gösterirsiniz.", ar: "„unterstützen“ = يدعم. هكذا تُظهر أنك تريد التعاون.", uk: "„unterstützen“ = підтримувати. Так Ви показуєте, що хочете співпрацювати.", en: "„unterstützen“ = to support. This shows that you want to work together." } },
    { who: "A", name: "Lehrer", de: "Lesen Sie jeden Tag zehn Minuten mit ihr. Am Dienstag gibt es außerdem eine Förderstunde.",
      ex: { tr: "Her gün onunla on dakika okuyun. Ayrıca salı günü bir destek dersi var.", ar: "اقرأ معها عشر دقائق كل يوم. وهناك أيضاً حصة دعم يوم الثلاثاء.", uk: "Читайте з нею щодня по десять хвилин. Крім того, у вівторок є додаткове заняття.", en: "Read with her for ten minutes every day. There is also a support lesson on Tuesday." } },
    { who: "B", name: "Sie", de: "Das ist gut. Kann sie an der Förderstunde teilnehmen?",
      ex: { tr: "„teilnehmen an“ = katılmak. Desteği hemen istemek iyi bir fikirdir.", ar: "„teilnehmen an“ = يشارك في. من الجيد أن تطلب الدعم مباشرة.", uk: "„teilnehmen an“ = брати участь у. Добре одразу попросити про підтримку.", en: "„teilnehmen an“ = to take part in. It's good to ask for support right away." } },
    { who: "A", name: "Lehrer", de: "Ja, ich melde sie an. Und achten Sie bitte darauf, dass sie ihre Hausaufgaben macht.",
      ex: { tr: "Evet, onu kaydederim. Lütfen ödevlerini yapmasına da dikkat edin.", ar: "نعم، سأسجّلها. ومن فضلك انتبه إلى أن تقوم بواجباتها المنزلية.", uk: "Так, я її запишу. І, будь ласка, стежте, щоб вона робила домашні завдання.", en: "Yes, I'll sign her up. And please make sure she does her homework." } }
  ],
  phrases: [
    { de: "Wie läuft es bei meinem Kind in der Schule?", tr: "Çocuğumun okulda durumu nasıl?", ar: "كيف حال طفلي في المدرسة؟", uk: "Як справи в моєї дитини в школі?", en: "How is my child doing at school?" },
    { de: "Wie kann ich mein Kind zu Hause unterstützen?", tr: "Çocuğumu evde nasıl destekleyebilirim?", ar: "كيف يمكنني أن أدعم طفلي في البيت؟", uk: "Як я можу підтримати свою дитину вдома?", en: "How can I support my child at home?" },
    { de: "Gibt es an der Schule Förderunterricht oder Nachhilfe?", tr: "Okulda destek dersi veya özel ders var mı?", ar: "هل توجد في المدرسة دروس دعم أو دروس تقوية؟", uk: "Чи є в школі додаткові заняття або репетиторство?", en: "Is there extra support or tutoring at the school?" },
    { de: "Mein Kind braucht sehr lange für die Hausaufgaben.", tr: "Çocuğum ödevleri için çok uzun zaman harcıyor.", ar: "يحتاج طفلي إلى وقت طويل جداً لحلّ الواجبات.", uk: "Моїй дитині потрібно дуже багато часу на домашні завдання.", en: "My child takes a very long time to do the homework." }
  ],
  task: {
    say: "Ihr Sohn hat in Mathe gerade eine Vier.",
    ask: {
      de: "Fragen Sie: Wie können Sie Ihr Kind zu Hause unterstützen?",
      tr: "Sorun: Çocuğunuzu evde nasıl destekleyebilirsiniz?",
      ar: "اسأل: كيف يمكنك أن تدعم طفلك في البيت؟",
      uk: "Запитайте: як Ви можете підтримати дитину вдома?",
      en: "Ask: how can you support your child at home?"
    },
    model: "Wie kann ich mein Kind zu Hause unterstützen?",
    keys: [["wie", "was"], ["unterstütz", "unterstuetz", "helfen", "hilf", "förder", "foerder"], ["hause", "daheim"]],
    chips: ["Wie kann ich", "mein Kind", "zu Hause", "unterstützen?"]
  },
  tip: {
    de: "In Deutschland ist 1 die beste Note und 6 die schlechteste. Wenn Sie Bürgergeld, Wohngeld oder Kinderzuschlag bekommen, kann das Bildungspaket Nachhilfe bezahlen. Fragen Sie in der Schule danach.",
    tr: "Almanya'da en iyi not 1, en kötü not 6'dır. Vatandaşlık parası (Bürgergeld), konut yardımı (Wohngeld) veya çocuk ek ödeneği (Kinderzuschlag) alıyorsanız, eğitim paketi (Bildungspaket) özel dersi ödeyebilir. Okulda sorun.",
    ar: "في ألمانيا الدرجة 1 هي الأفضل و6 هي الأسوأ. إذا كنت تحصل على Bürgergeld أو Wohngeld أو Kinderzuschlag، فقد تدفع حزمة التعليم (Bildungspaket) تكاليف دروس التقوية. اسأل عن ذلك في المدرسة.",
    uk: "У Німеччині 1 – найкраща оцінка, а 6 – найгірша. Якщо Ви отримуєте Bürgergeld, Wohngeld або Kinderzuschlag, освітній пакет (Bildungspaket) може оплатити репетитора. Запитайте про це в школі.",
    en: "In Germany, 1 is the best grade and 6 the worst. If you receive Bürgergeld, Wohngeld or Kinderzuschlag, the education package (Bildungspaket) can pay for tutoring. Ask about it at the school."
  }
},
{
  id: "eltern-3", area: "eltern", title: "In der Kita: Abholen und Krankheit",
  scene: "Anruf in der Kita am Morgen",
  intro: {
    de: "Ihr Kind ist krank. Sie rufen in der Kita an und sagen auch, wer Ihr Kind später abholt.",
    tr: "Çocuğunuz hasta. Kreşi arıyorsunuz ve çocuğunuzu daha sonra kimin alacağını da söylüyorsunuz.",
    ar: "طفلك مريض. تتصل بالروضة وتخبرهم أيضاً من سيأخذ طفلك لاحقاً.",
    uk: "Ваша дитина захворіла. Ви телефонуєте в дитячий садок і також кажете, хто згодом забиратиме дитину.",
    en: "Your child is sick. You call the daycare and also say who will pick up your child later."
  },
  dialog: [
    { who: "A", name: "Erzieherin", de: "Kita Sonnenblume, guten Morgen!",
      ex: { tr: "Ayçiçeği Kreşi, günaydın!", ar: "روضة عبّاد الشمس، صباح الخير!", uk: "Дитячий садок „Соняшник“, доброго ранку!", en: "Sunflower Daycare, good morning!" } },
    { who: "B", name: "Sie", de: "Guten Morgen. Hier ist die Mutter von Lina aus der Bärengruppe. Lina ist krank und kommt heute nicht.",
      ex: { tr: "Telefonda önce adınızı ve çocuğun grubunu söyleyin. „Hier ist …“ = Ben … .", ar: "على الهاتف اذكر أولاً من أنت ومجموعة طفلك. „Hier ist …“ = معك … .", uk: "Телефоном спочатку скажіть, хто Ви і з якої групи дитина. „Hier ist …“ = Це … .", en: "On the phone, first say who you are and your child's group. „Hier ist …“ = This is … ." } },
    { who: "A", name: "Erzieherin", de: "Oh, gute Besserung! Was hat sie denn?",
      ex: { tr: "Ah, geçmiş olsun! Nesi var?", ar: "أوه، نتمنى لها الشفاء! ما بها؟", uk: "Ой, одужуйте! А що з нею?", en: "Oh, get well soon! What's wrong with her?" } },
    { who: "B", name: "Sie", de: "Sie hat Fieber und Husten. Ich gehe heute mit ihr zum Kinderarzt.",
      ex: { tr: "Belirtileri kısaca söyleyin: „Fieber“ = ateş, „Husten“ = öksürük.", ar: "اذكر الأعراض باختصار: „Fieber“ = حمّى، „Husten“ = سعال.", uk: "Коротко назвіть симптоми: „Fieber“ = температура, „Husten“ = кашель.", en: "Name the symptoms briefly: „Fieber“ = fever, „Husten“ = cough." } },
    { who: "A", name: "Erzieherin", de: "Danke für den Anruf. Bitte bringen Sie Lina erst wieder, wenn sie einen Tag fieberfrei ist.",
      ex: { tr: "Aradığınız için teşekkürler. Lütfen Lina'yı ancak bir gün ateşsiz kaldıktan sonra tekrar getirin.", ar: "شكراً على الاتصال. من فضلك لا تُحضر لينا مرة أخرى إلا بعد أن تبقى يوماً كاملاً بلا حمّى.", uk: "Дякую за дзвінок. Будь ласка, приводьте Ліну знову лише тоді, коли в неї день не буде температури.", en: "Thanks for calling. Please only bring Lina back when she has been fever-free for a day." } },
    { who: "B", name: "Sie", de: "Gut. Wenn sie wieder gesund ist, holt meine Schwester sie ab. Ist das in Ordnung?",
      ex: { tr: "„abholen“ = (çocuğu) almak. Başka biri alacaksa bunu mutlaka önceden söyleyin.", ar: "„abholen“ = يأخذ (الطفل). إذا سيأخذه شخص آخر فقل ذلك مسبقاً دائماً.", uk: "„abholen“ = забирати (дитину). Якщо забиратиме інша людина, обов'язково скажіть про це заздалегідь.", en: "„abholen“ = to pick up (the child). If someone else is coming, always say so in advance." } },
    { who: "A", name: "Erzieherin", de: "Ja, aber wir brauchen dafür eine schriftliche Erlaubnis von Ihnen. Ihre Schwester muss ihren Ausweis mitbringen.",
      ex: { tr: "Evet, ama bunun için sizden yazılı bir izin gerekiyor. Kız kardeşiniz kimliğini yanında getirmeli.", ar: "نعم، لكننا نحتاج إلى إذن مكتوب منك. ويجب أن تُحضر أختك بطاقة هويتها.", uk: "Так, але для цього нам потрібен Ваш письмовий дозвіл. Ваша сестра має взяти з собою посвідчення особи.", en: "Yes, but we need written permission from you for that. Your sister must bring her ID." } }
  ],
  phrases: [
    { de: "Mein Kind ist krank und kommt heute nicht.", tr: "Çocuğum hasta ve bugün gelmeyecek.", ar: "طفلي مريض ولن يأتي اليوم.", uk: "Моя дитина хвора і сьогодні не прийде.", en: "My child is sick and won't come today." },
    { de: "Heute holt meine Nachbarin mein Kind ab.", tr: "Bugün çocuğumu komşum alacak.", ar: "اليوم ستأخذ جارتي طفلي.", uk: "Сьогодні мою дитину забере сусідка.", en: "Today my neighbour will pick up my child." },
    { de: "Ich komme heute etwas später, gegen 16 Uhr.", tr: "Bugün biraz geç geleceğim, saat 16 gibi.", ar: "سآتي اليوم متأخراً قليلاً، حوالي الساعة الرابعة.", uk: "Сьогодні я прийду трохи пізніше, близько 16:00.", en: "I'll come a bit later today, around 4 p.m." },
    { de: "Brauchen Sie eine Bescheinigung vom Arzt?", tr: "Doktordan bir belge gerekiyor mu?", ar: "هل تحتاجون إلى شهادة من الطبيب؟", uk: "Вам потрібна довідка від лікаря?", en: "Do you need a doctor's certificate?" }
  ],
  task: {
    say: "Kita Sonnenblume, guten Morgen!",
    ask: {
      de: "Sagen Sie: Ihr Kind ist krank und kommt heute nicht.",
      tr: "Söyleyin: Çocuğunuz hasta ve bugün gelmeyecek.",
      ar: "قل: طفلك مريض ولن يأتي اليوم.",
      uk: "Скажіть: Ваша дитина хвора і сьогодні не прийде.",
      en: "Say: your child is sick and won't come today."
    },
    model: "Guten Morgen. Mein Kind ist krank und kommt heute nicht.",
    keys: [["krank", "fieber"], ["heute"], ["nicht", "kein", "zu hause"]],
    chips: ["Guten Morgen.", "Mein Kind ist krank", "und kommt", "heute nicht."]
  },
  tip: {
    de: "Melden Sie Ihr Kind morgens früh in der Kita ab. Bei ansteckenden Krankheiten wie Magen-Darm oder Läusen müssen Sie die Kita informieren.",
    tr: "Çocuğunuzu sabah erkenden kreşe hasta olarak bildirin. Mide-bağırsak enfeksiyonu veya bit gibi bulaşıcı hastalıklarda kreşi bilgilendirmek zorundasınız.",
    ar: "أبلغ الروضة في الصباح الباكر بغياب طفلك. في حالة الأمراض المعدية مثل التهاب المعدة والأمعاء أو القمل يجب عليك إبلاغ الروضة.",
    uk: "Повідомте садок про відсутність дитини рано-вранці. Про заразні хвороби, як-от кишкова інфекція чи воші, Ви зобов'язані повідомити садок.",
    en: "Call in sick at the daycare early in the morning. For contagious illnesses such as stomach bugs or lice, you must inform the daycare."
  }
},
{
  id: "eltern-4", area: "eltern", title: "Beim Elternabend nachfragen",
  scene: "Elternabend im Klassenzimmer",
  intro: {
    de: "Beim Elternabend erzählt die Lehrerin von der Klassenfahrt. Sie fragen nach Kosten, Formular und Hilfe beim Übersetzen.",
    tr: "Veli toplantısında öğretmen sınıf gezisini anlatıyor. Siz masrafları, formu ve tercüme yardımını soruyorsunuz.",
    ar: "في اجتماع أولياء الأمور تتحدث المعلمة عن الرحلة المدرسية. تسأل عن التكاليف والاستمارة والمساعدة في الترجمة.",
    uk: "На батьківських зборах учителька розповідає про шкільну поїздку. Ви питаєте про вартість, формуляр і допомогу з перекладом.",
    en: "At the parents' evening the teacher talks about the class trip. You ask about the costs, the form and help with translation."
  },
  dialog: [
    { who: "A", name: "Lehrerin", de: "Im Mai fahren wir mit der Klasse für drei Tage in ein Schullandheim. Haben Sie Fragen?",
      ex: { tr: "Mayıs ayında sınıfla üç günlüğüne bir okul kampına gidiyoruz. Sorunuz var mı?", ar: "في شهر مايو سنسافر مع الصف لمدة ثلاثة أيام إلى بيت ريفي مدرسي. هل لديكم أسئلة؟", uk: "У травні ми з класом їдемо на три дні до шкільного табору. У Вас є запитання?", en: "In May we're going on a three-day trip with the class to a school camp. Do you have any questions?" } },
    { who: "B", name: "Sie", de: "Ja, ich habe eine Frage. Wie viel kostet die Klassenfahrt?",
      ex: { tr: "„Ich habe eine Frage“ ile kibarca söz alırsınız. „Wie viel kostet …?“ = … ne kadar?", ar: "بعبارة „Ich habe eine Frage“ تطلب الكلام بأدب. „Wie viel kostet …?“ = كم يكلّف …؟", uk: "Фразою „Ich habe eine Frage“ Ви ввічливо берете слово. „Wie viel kostet …?“ = Скільки коштує …?", en: "„Ich habe eine Frage“ is a polite way to speak up. „Wie viel kostet …?“ = How much does … cost?" } },
    { who: "A", name: "Lehrerin", de: "Sie kostet ungefähr 180 Euro. Sie können das Geld auch in Raten bezahlen.",
      ex: { tr: "Yaklaşık 180 euro tutuyor. Parayı taksitle de ödeyebilirsiniz.", ar: "تكلّف حوالي 180 يورو. يمكنكم أيضاً دفع المبلغ على أقساط.", uk: "Вона коштує приблизно 180 євро. Гроші можна сплатити й частинами.", en: "It costs about 180 euros. You can also pay the money in instalments." } },
    { who: "B", name: "Sie", de: "Gibt es dafür auch finanzielle Hilfe?",
      ex: { tr: "Para konusunu sormak normaldir. „finanzielle Hilfe“ = maddi yardım.", ar: "من الطبيعي أن تسأل عن المال. „finanzielle Hilfe“ = مساعدة مالية.", uk: "Питати про гроші – це нормально. „finanzielle Hilfe“ = фінансова допомога.", en: "It's normal to ask about money. „finanzielle Hilfe“ = financial help." } },
    { who: "A", name: "Lehrerin", de: "Ja, mit dem Bildungspaket zahlen das Jobcenter oder die Stadt die Kosten. Hier ist das Formular.",
      ex: { tr: "Evet, eğitim paketi (Bildungspaket) ile masrafları iş ajansı (Jobcenter) veya belediye öder. Form burada.", ar: "نعم، مع حزمة التعليم (Bildungspaket) يدفع مركز العمل (Jobcenter) أو البلدية التكاليف. هذه هي الاستمارة.", uk: "Так, за освітнім пакетом (Bildungspaket) витрати оплачує Jobcenter або місто. Ось формуляр.", en: "Yes, with the education package the Jobcenter or the city pays the costs. Here is the form." } },
    { who: "B", name: "Sie", de: "Danke. Ich habe leider nicht alles verstanden. Gibt es beim nächsten Mal einen Dolmetscher?",
      ex: { tr: "Anlamadığınızı söylemek tamamen normaldir. „Dolmetscher“ = tercüman.", ar: "من الطبيعي تماماً أن تقول إنك لم تفهم. „Dolmetscher“ = مترجم فوري.", uk: "Сказати, що Ви не все зрозуміли, – цілком нормально. „Dolmetscher“ = усний перекладач.", en: "It's completely fine to say you didn't understand. „Dolmetscher“ = interpreter." } },
    { who: "A", name: "Lehrerin", de: "Gute Frage. Ich frage die Schulleitung. Sie können auch gern eine Person zum Übersetzen mitbringen.",
      ex: { tr: "Güzel soru. Okul müdürlüğüne soracağım. Tercüme için yanınızda birini de getirebilirsiniz.", ar: "سؤال جيد. سأسأل إدارة المدرسة. ويمكنك أيضاً أن تُحضر معك شخصاً للترجمة.", uk: "Гарне запитання. Я запитаю в дирекції школи. Ви також можете привести з собою когось для перекладу.", en: "Good question. I'll ask the head of the school. You're also welcome to bring someone to translate." } }
  ],
  phrases: [
    { de: "Wie viel kostet die Klassenfahrt?", tr: "Sınıf gezisi ne kadar tutuyor?", ar: "كم تكلّف الرحلة المدرسية؟", uk: "Скільки коштує шкільна поїздка?", en: "How much does the class trip cost?" },
    { de: "Bis wann muss ich das Formular abgeben?", tr: "Formu en geç ne zamana kadar teslim etmeliyim?", ar: "حتى متى يجب أن أسلّم الاستمارة؟", uk: "До якого числа треба здати формуляр?", en: "By when do I have to hand in the form?" },
    { de: "Können Sie das bitte noch einmal langsam erklären?", tr: "Bunu lütfen bir kez daha yavaşça açıklayabilir misiniz?", ar: "هل يمكنك أن تشرح ذلك مرة أخرى ببطء من فضلك؟", uk: "Чи можете Ви, будь ласка, ще раз повільно це пояснити?", en: "Could you please explain that again slowly?" },
    { de: "Gibt es einen Dolmetscher oder Informationen in meiner Sprache?", tr: "Tercüman veya benim dilimde bilgi var mı?", ar: "هل يوجد مترجم أو معلومات بلغتي؟", uk: "Чи є перекладач або інформація моєю мовою?", en: "Is there an interpreter or information in my language?" }
  ],
  task: {
    say: "Hat noch jemand Fragen zur Klassenfahrt?",
    ask: {
      de: "Fragen Sie: Bis wann müssen Sie das Formular abgeben?",
      tr: "Sorun: Formu en geç ne zamana kadar teslim etmeniz gerekiyor?",
      ar: "اسأل: حتى متى يجب أن تسلّم الاستمارة؟",
      uk: "Запитайте: до якого числа Ви маєте здати формуляр?",
      en: "Ask: by when do you have to hand in the form?"
    },
    model: "Ja. Bis wann muss ich das Formular abgeben?",
    keys: [["wann", "datum", "frist"], ["formular", "zettel", "anmeldung", "blatt"], ["abgeben", "zurück", "zurueck", "bringen", "geben", "einreichen"]],
    chips: ["Ja.", "Bis wann", "muss ich das Formular", "abgeben?"]
  },
  tip: {
    de: "Gehen Sie zum Elternabend, auch wenn Sie nicht alles verstehen. Sie dürfen eine Person zum Übersetzen mitbringen. Unterschreiben Sie nur, was Sie verstanden haben.",
    tr: "Her şeyi anlamasanız bile veli toplantısına gidin. Tercüme için yanınızda birini getirebilirsiniz. Yalnızca anladığınız şeyleri imzalayın.",
    ar: "اذهب إلى اجتماع أولياء الأمور حتى لو لم تفهم كل شيء. يمكنك أن تُحضر معك شخصاً للترجمة. لا توقّع إلا على ما فهمته.",
    uk: "Ходіть на батьківські збори, навіть якщо розумієте не все. Ви можете привести з собою когось для перекладу. Підписуйте лише те, що зрозуміли.",
    en: "Go to the parents' evening even if you don't understand everything. You may bring someone to translate. Only sign what you have understood."
  }
}
);
