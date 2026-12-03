// Bereich: Beim Arzt. Format siehe README in diesem Ordner.
SPRACHE.push(
{
  id: "arzt-1", area: "arzt", title: "Anmeldung in der Praxis",
  scene: "Empfang einer Hausarztpraxis",
  intro: {
    de: "Sie kommen in die Praxis. Zuerst gehen Sie zum Empfang und melden sich an.",
    tr: "Muayenehaneye geliyorsunuz. Önce resepsiyona gidip kaydınızı yaptırırsınız.",
    ar: "تصل إلى العيادة. أولاً تذهب إلى الاستقبال وتسجّل حضورك.",
    uk: "Ви приходите до лікарні. Спочатку йдете на рецепцію й реєструєтеся.",
    en: "You arrive at the practice. First you go to the reception desk and check in."
  },
  dialog: [
    { who: "A", name: "Empfang", de: "Guten Morgen! Was kann ich für Sie tun?",
      ex: { tr: "Günaydın! Sizin için ne yapabilirim?", ar: "صباح الخير! كيف يمكنني مساعدتك؟", uk: "Доброго ранку! Чим можу допомогти?", en: "Good morning! What can I do for you?" } },
    { who: "B", name: "Sie", de: "Guten Morgen. Ich habe um 10 Uhr einen Termin bei Frau Dr. Weber.",
      ex: { tr: "Randevunuzu ve saati söyleyin: „um 10 Uhr“ = saat 10'da.", ar: "اذكر موعدك والساعة: „um 10 Uhr“ = الساعة العاشرة.", uk: "Назвіть свій запис і час: „um 10 Uhr“ = о 10 годині.", en: "Say your appointment and the time: „um 10 Uhr“ = at 10 o'clock." } },
    { who: "A", name: "Empfang", de: "Wie ist Ihr Name, bitte?",
      ex: { tr: "Adınız nedir, lütfen?", ar: "ما اسمك من فضلك؟", uk: "Як Ваше ім'я, будь ласка?", en: "What is your name, please?" } },
    { who: "B", name: "Sie", de: "Mein Name ist Yilmaz. Y – I – L – M – A – Z.",
      ex: { tr: "Zor bir isimde harf harf söylemek (heceleme) çok yardımcı olur.", ar: "تهجئة الاسم حرفاً حرفاً تساعد كثيراً مع الأسماء الصعبة.", uk: "Якщо ім'я складне, допоможе вимовити його по літерах.", en: "Spelling your name letter by letter helps a lot." } },
    { who: "A", name: "Empfang", de: "Danke. Haben Sie Ihre Versichertenkarte dabei?",
      ex: { tr: "Sigorta kartınız yanınızda mı? (Sağlık sigortası kartı)", ar: "هل بطاقة التأمين الصحي معك؟", uk: "Чи маєте Ви з собою картку медичного страхування?", en: "Do you have your health insurance card with you?" } },
    { who: "B", name: "Sie", de: "Ja, hier ist meine Karte.",
      ex: { tr: "„Hier ist …“ = „İşte …“. Kartı verirken söylenir.", ar: "„Hier ist …“ = „تفضّل، هذا …“. تقولها وأنت تعطي البطاقة.", uk: "„Hier ist …“ = „Ось …“. Так кажуть, коли щось подають.", en: "„Hier ist …“ = „Here is …“. You say it while handing something over." } },
    { who: "A", name: "Empfang", de: "Vielen Dank. Nehmen Sie bitte im Wartezimmer Platz.",
      ex: { tr: "Teşekkürler. Lütfen bekleme odasında oturun.", ar: "شكراً جزيلاً. تفضّل بالجلوس في غرفة الانتظار.", uk: "Дуже дякую. Сідайте, будь ласка, у залі очікування.", en: "Thank you. Please take a seat in the waiting room." } }
  ],
  phrases: [
    { de: "Ich habe einen Termin um … Uhr.", tr: "Saat …'da randevum var.", ar: "عندي موعد الساعة …", uk: "У мене запис на … годину.", en: "I have an appointment at … o'clock." },
    { de: "Ich habe keinen Termin. Kann ich trotzdem kommen?", tr: "Randevum yok. Yine de gelebilir miyim?", ar: "ليس عندي موعد. هل يمكنني الحضور رغم ذلك؟", uk: "У мене немає запису. Чи можна все одно прийти?", en: "I don't have an appointment. Can I still come?" },
    { de: "Hier ist meine Versichertenkarte.", tr: "İşte sigorta kartım.", ar: "هذه بطاقة تأميني الصحي.", uk: "Ось моя страхова картка.", en: "Here is my insurance card." },
    { de: "Wie lange muss ich ungefähr warten?", tr: "Yaklaşık ne kadar beklemem gerekiyor?", ar: "كم عليّ أن أنتظر تقريباً؟", uk: "Скільки приблизно треба чекати?", en: "About how long do I have to wait?" }
  ],
  task: {
    say: "Guten Tag! Haben Sie einen Termin?",
    ask: {
      de: "Antworten Sie: Sie haben um 9 Uhr einen Termin.",
      tr: "Cevap verin: Saat 9'da randevunuz var.",
      ar: "أجب: عندك موعد الساعة التاسعة.",
      uk: "Дайте відповідь: у Вас запис на 9 годину.",
      en: "Answer: you have an appointment at 9 o'clock."
    },
    model: "Ja, ich habe um 9 Uhr einen Termin.",
    keys: [["termin"], ["9", "neun"], ["uhr"]],
    chips: ["Ja,", "ich habe", "um 9 Uhr", "einen Termin."]
  },
  tip: {
    de: "Bringen Sie immer die Versichertenkarte mit. Beim ersten Besuch im Quartal braucht die Praxis sie.",
    tr: "Sigorta kartınızı her zaman yanınızda getirin. Her üç aylık dönemin ilk ziyaretinde muayenehane onu ister.",
    ar: "أحضر بطاقة التأمين دائماً. العيادة تحتاجها في أول زيارة من كل ربع سنة.",
    uk: "Завжди беріть із собою страхову картку. Під час першого візиту в кварталі вона обов'язково потрібна.",
    en: "Always bring your insurance card. The practice needs it at your first visit each quarter."
  }
},
{
  id: "arzt-2", area: "arzt", title: "Beschwerden beschreiben",
  scene: "Sprechzimmer in der Hausarztpraxis",
  intro: {
    de: "Sie sind jetzt bei der Ärztin. Sie sagen, was Ihnen wehtut, wo und seit wann.",
    tr: "Şimdi doktorun yanındasınız. Neresinin, ne zamandan beri ağrıdığını anlatırsınız.",
    ar: "أنت الآن عند الطبيبة. تقول ما الذي يؤلمك، وأين، ومنذ متى.",
    uk: "Ви вже в лікарки. Ви розповідаєте, що болить, де саме й відколи.",
    en: "You are now with the doctor. You say what hurts, where, and since when."
  },
  dialog: [
    { who: "A", name: "Ärztin", de: "Guten Tag. Was führt Sie zu mir?",
      ex: { tr: "İyi günler. Sizi bana getiren nedir?", ar: "مرحباً. ما سبب زيارتك؟", uk: "Добрий день. Що Вас до мене привело?", en: "Hello. What brings you to me?" } },
    { who: "B", name: "Sie", de: "Ich habe seit drei Tagen starke Kopfschmerzen.",
      ex: { tr: "„seit drei Tagen“ = üç gündür. Ne zamandan beri olduğunu „seit“ ile söyleyin.", ar: "„seit drei Tagen“ = منذ ثلاثة أيام. قل منذ متى بدأ الألم بكلمة „seit“.", uk: "„seit drei Tagen“ = уже три дні. Відколи щось болить, кажуть зі словом „seit“.", en: "„seit drei Tagen“ = for three days. Use „seit“ to say how long something has lasted." } },
    { who: "A", name: "Ärztin", de: "Wo genau tut es weh?",
      ex: { tr: "Tam olarak neresi ağrıyor?", ar: "أين يؤلمك بالضبط؟", uk: "Де саме болить?", en: "Where exactly does it hurt?" } },
    { who: "B", name: "Sie", de: "Hier vorne an der Stirn. Manchmal ist mir auch schwindelig.",
      ex: { tr: "Ağrıyan yeri gösterin: „hier“ = burası. „Mir ist schwindelig“ = başım dönüyor.", ar: "أشر إلى مكان الألم: „hier“ = هنا. „Mir ist schwindelig“ = أشعر بالدوار.", uk: "Покажіть, де болить: „hier“ = тут. „Mir ist schwindelig“ = у мене паморочиться в голові.", en: "Point to the spot: „hier“ = here. „Mir ist schwindelig“ = I feel dizzy." } },
    { who: "A", name: "Ärztin", de: "Haben Sie auch Fieber?",
      ex: { tr: "Ateşiniz de var mı?", ar: "هل لديك حمّى أيضاً؟", uk: "У Вас також є температура?", en: "Do you also have a fever?" } },
    { who: "B", name: "Sie", de: "Nein, Fieber habe ich nicht. Aber ich schlafe schlecht.",
      ex: { tr: "Önemli bir bilgiyi „aber“ (ama) ile ekleyebilirsiniz.", ar: "يمكنك إضافة معلومة مهمة بكلمة „aber“ (لكن).", uk: "Важливу деталь можна додати словом „aber“ (але).", en: "You can add important information with „aber“ (but)." } },
    { who: "A", name: "Ärztin", de: "Gut. Ich messe jetzt Ihren Blutdruck.",
      ex: { tr: "Peki. Şimdi tansiyonunuzu ölçeceğim.", ar: "حسناً. سأقيس ضغط دمك الآن.", uk: "Добре. Зараз я виміряю Вам тиск.", en: "All right. I'll take your blood pressure now." } }
  ],
  phrases: [
    { de: "Ich habe Schmerzen im Bauch.", tr: "Karnımda ağrı var.", ar: "عندي ألم في البطن.", uk: "У мене болить живіт.", en: "I have a pain in my stomach." },
    { de: "Es tut hier weh.", tr: "Burası ağrıyor.", ar: "يؤلمني هنا.", uk: "Ось тут болить.", en: "It hurts here." },
    { de: "Die Schmerzen habe ich seit gestern.", tr: "Ağrılarım dünden beri var.", ar: "الألم عندي منذ أمس.", uk: "Біль у мене з учорашнього дня.", en: "I've had the pain since yesterday." },
    { de: "Mir ist übel.", tr: "Midem bulanıyor.", ar: "أشعر بالغثيان.", uk: "Мене нудить.", en: "I feel sick." }
  ],
  task: {
    say: "Was fehlt Ihnen denn?",
    ask: {
      de: "Sagen Sie: Sie haben seit zwei Tagen Halsschmerzen.",
      tr: "Söyleyin: İki gündür boğazınız ağrıyor.",
      ar: "قل: عندك ألم في الحلق منذ يومين.",
      uk: "Скажіть: у Вас уже два дні болить горло.",
      en: "Say: you have had a sore throat for two days."
    },
    model: "Ich habe seit zwei Tagen Halsschmerzen.",
    keys: [["seit"], ["zwei", "2"], ["tag"], ["hals"], ["schmerz", "weh"]],
    chips: ["Ich habe", "seit zwei Tagen", "Halsschmerzen."]
  },
  tip: {
    de: "Schreiben Sie vor dem Termin auf: Was tut weh, seit wann, welche Medikamente nehmen Sie? So vergessen Sie nichts.",
    tr: "Randevudan önce not alın: Neresi ağrıyor, ne zamandan beri, hangi ilaçları kullanıyorsunuz? Böylece hiçbir şeyi unutmazsınız.",
    ar: "اكتب قبل الموعد: ما الذي يؤلمك، ومنذ متى، وما الأدوية التي تتناولها؟ هكذا لن تنسى شيئاً.",
    uk: "Перед візитом запишіть: що болить, відколи, які ліки Ви приймаєте. Так Ви нічого не забудете.",
    en: "Before your appointment, write down what hurts, since when, and which medicines you take. That way you won't forget anything."
  }
},
{
  id: "arzt-3", area: "arzt", title: "Diagnose und Rezept verstehen",
  scene: "Sprechzimmer in der Hausarztpraxis",
  intro: {
    de: "Der Arzt erklärt, was Sie haben. Sie fragen nach, wenn Sie etwas nicht verstehen.",
    tr: "Doktor neyiniz olduğunu açıklıyor. Bir şeyi anlamazsanız tekrar sorarsınız.",
    ar: "يشرح الطبيب ما لديك. وتسأل إذا لم تفهم شيئاً.",
    uk: "Лікар пояснює, що з Вами. Якщо щось незрозуміло, Ви перепитуєте.",
    en: "The doctor explains what you have. You ask if you don't understand something."
  },
  dialog: [
    { who: "A", name: "Arzt", de: "Sie haben eine Bronchitis. Das ist eine Entzündung der Bronchien.",
      ex: { tr: "Bronşitiniz var. Bu, bronşların iltihaplanmasıdır.", ar: "عندك التهاب القصبات الهوائية.", uk: "У Вас бронхіт. Це запалення бронхів.", en: "You have bronchitis. That is an inflammation of the airways." } },
    { who: "B", name: "Sie", de: "Entschuldigung, das habe ich nicht verstanden. Können Sie das bitte einfacher sagen?",
      ex: { tr: "Anlamadığınızda sormak normaldir. Doktorlar bunu bekler.", ar: "من الطبيعي أن تسأل إذا لم تفهم. الأطباء يتوقعون ذلك.", uk: "Перепитувати, якщо не зрозуміли, — це нормально. Лікарі до цього звикли.", en: "It is normal to ask if you don't understand. Doctors expect it." } },
    { who: "A", name: "Arzt", de: "Natürlich. Ihre Atemwege sind entzündet. Deshalb husten Sie so stark.",
      ex: { tr: "Tabii. Solunum yollarınız iltihaplı. Bu yüzden bu kadar çok öksürüyorsunuz.", ar: "بالطبع. مجاريك التنفسية ملتهبة، ولهذا تسعل بشدة.", uk: "Звісно. У Вас запалені дихальні шляхи. Тому Ви так сильно кашляєте.", en: "Of course. Your airways are inflamed. That's why you're coughing so much." } },
    { who: "B", name: "Sie", de: "Brauche ich ein Medikament?",
      ex: { tr: "„Brauche ich …?“ = „… gerekli mi?“ Basit ve kibar bir soru.", ar: "„Brauche ich …?“ = „هل أحتاج إلى …؟“ سؤال بسيط ومهذّب.", uk: "„Brauche ich …?“ = „Чи потрібні мені …?“ Просте й увічливе запитання.", en: "„Brauche ich …?“ = „Do I need …?“ A simple, polite question." } },
    { who: "A", name: "Arzt", de: "Ja, ich schreibe Ihnen ein Rezept für einen Hustensaft. Nehmen Sie ihn dreimal am Tag.",
      ex: { tr: "Evet, size bir öksürük şurubu reçetesi yazıyorum. Günde üç kez alın.", ar: "نعم، سأكتب لك وصفة لشراب السعال. تناوله ثلاث مرات في اليوم.", uk: "Так, я випишу Вам рецепт на сироп від кашлю. Приймайте його тричі на день.", en: "Yes, I'll write you a prescription for cough syrup. Take it three times a day." } },
    { who: "B", name: "Sie", de: "Ich kann nicht arbeiten. Bekomme ich eine Krankschreibung?",
      ex: { tr: "„Krankschreibung“ = hastalık raporu. İşvereniniz bunu ister.", ar: "„Krankschreibung“ = شهادة إجازة مرضية. صاحب العمل يحتاجها.", uk: "„Krankschreibung“ = лікарняний. Його потребує роботодавець.", en: "„Krankschreibung“ = sick note. Your employer needs it." } },
    { who: "A", name: "Arzt", de: "Ja, ich schreibe Sie bis Freitag krank. Gute Besserung!",
      ex: { tr: "Evet, size cumaya kadar rapor veriyorum. Geçmiş olsun!", ar: "نعم، سأعطيك إجازة مرضية حتى يوم الجمعة. أتمنى لك الشفاء العاجل!", uk: "Так, я дам Вам лікарняний до п'ятниці. Одужуйте!", en: "Yes, I'll sign you off sick until Friday. Get well soon!" } }
  ],
  phrases: [
    { de: "Können Sie das bitte noch einmal erklären?", tr: "Bunu lütfen bir kez daha açıklar mısınız?", ar: "هل يمكنك أن تشرح ذلك مرة أخرى من فضلك؟", uk: "Чи можете Ви, будь ласка, пояснити це ще раз?", en: "Could you please explain that again?" },
    { de: "Wie oft muss ich das Medikament nehmen?", tr: "İlacı ne sıklıkla almam gerekiyor?", ar: "كم مرة يجب أن أتناول الدواء؟", uk: "Як часто треба приймати ці ліки?", en: "How often do I have to take the medicine?" },
    { de: "Brauche ich eine Krankschreibung für meinen Arbeitgeber?", tr: "İşverenim için rapora ihtiyacım var mı?", ar: "هل أحتاج إلى شهادة مرضية لصاحب العمل؟", uk: "Чи потрібен мені лікарняний для роботодавця?", en: "Do I need a sick note for my employer?" },
    { de: "Muss ich noch einmal kommen?", tr: "Tekrar gelmem gerekiyor mu?", ar: "هل يجب أن آتي مرة أخرى؟", uk: "Мені треба прийти ще раз?", en: "Do I need to come back?" }
  ],
  task: {
    say: "Sie haben eine Grippe. Ich schreibe Ihnen ein Rezept.",
    ask: {
      de: "Fragen Sie, ob Sie auch eine Krankschreibung bekommen.",
      tr: "Rapor da alıp alamayacağınızı sorun.",
      ar: "اسأل هل ستحصل أيضاً على شهادة مرضية.",
      uk: "Запитайте, чи отримаєте Ви також лікарняний.",
      en: "Ask whether you will also get a sick note."
    },
    model: "Bekomme ich auch eine Krankschreibung?",
    keys: [["bekomm", "brauch", "krieg", "kann ich", "geben"], ["krankschreibung", "krank", "attest"]],
    chips: ["Bekomme ich", "auch", "eine Krankschreibung?"]
  },
  tip: {
    de: "Die Praxis schickt die Krankschreibung meistens digital an die Krankenkasse. Sagen Sie Ihrem Arbeitgeber aber schon am ersten Tag Bescheid.",
    tr: "Muayenehane raporu çoğunlukla dijital olarak sağlık sigortasına gönderir. Ama işvereninize ilk gün hemen haber verin.",
    ar: "ترسل العيادة الشهادة المرضية غالباً إلكترونياً إلى شركة التأمين الصحي. لكن أخبر صاحب العمل منذ اليوم الأول.",
    uk: "Зазвичай практика надсилає лікарняний до лікарняної каси в електронному вигляді. Але повідомте роботодавця вже в перший день.",
    en: "The practice usually sends the sick note digitally to your health insurer. But tell your employer on the very first day."
  }
},
{
  id: "arzt-4", area: "arzt", title: "In der Apotheke",
  scene: "Apotheke",
  intro: {
    de: "Sie gehen mit dem Rezept in die Apotheke. Dort bekommen Sie Ihr Medikament und fragen, wie Sie es nehmen.",
    tr: "Reçeteyle eczaneye gidiyorsunuz. Orada ilacınızı alır ve nasıl kullanacağınızı sorarsınız.",
    ar: "تذهب بالوصفة إلى الصيدلية. هناك تستلم دواءك وتسأل كيف تتناوله.",
    uk: "Ви йдете з рецептом до аптеки. Там Ви отримуєте ліки й питаєте, як їх приймати.",
    en: "You take your prescription to the pharmacy. There you get your medicine and ask how to take it."
  },
  dialog: [
    { who: "A", name: "Apotheke", de: "Guten Tag. Was darf es sein?",
      ex: { tr: "İyi günler. Ne istersiniz?", ar: "مرحباً. بماذا أخدمك؟", uk: "Добрий день. Що бажаєте?", en: "Hello. What can I get you?" } },
    { who: "B", name: "Sie", de: "Guten Tag. Ich möchte dieses Rezept einlösen.",
      ex: { tr: "„ein Rezept einlösen“ = reçeteyi verip ilacı almak.", ar: "„ein Rezept einlösen“ = أن تقدّم الوصفة وتستلم الدواء.", uk: "„ein Rezept einlösen“ = віддати рецепт і отримати ліки.", en: "„ein Rezept einlösen“ = to hand in a prescription and get the medicine." } },
    { who: "A", name: "Apotheke", de: "Gern. Einen Moment, bitte. So, hier ist Ihr Antibiotikum.",
      ex: { tr: "Memnuniyetle. Bir dakika lütfen. İşte antibiyotiğiniz.", ar: "بكل سرور. لحظة من فضلك. تفضّل، هذا المضاد الحيوي الخاص بك.", uk: "Залюбки. Хвилинку, будь ласка. Ось Ваш антибіотик.", en: "Sure. One moment, please. Here is your antibiotic." } },
    { who: "B", name: "Sie", de: "Wie muss ich die Tabletten nehmen?",
      ex: { tr: "Kullanımı her zaman sorun: ne zaman, kaç tane, yemekten önce mi sonra mı?", ar: "اسأل دائماً عن طريقة الاستعمال: متى، وكم حبة، وقبل الأكل أم بعده؟", uk: "Завжди питайте, як приймати: коли, скільки, до чи після їди.", en: "Always ask how to take it: when, how many, before or after meals." } },
    { who: "A", name: "Apotheke", de: "Zweimal täglich eine Tablette, morgens und abends nach dem Essen.",
      ex: { tr: "Günde iki kez birer tablet, sabah ve akşam yemekten sonra.", ar: "حبة واحدة مرتين يومياً، صباحاً ومساءً بعد الأكل.", uk: "По одній таблетці двічі на день, уранці й увечері після їди.", en: "One tablet twice a day, morning and evening after meals." } },
    { who: "B", name: "Sie", de: "Muss ich etwas bezahlen?",
      ex: { tr: "Reçeteli ilaçlarda genelde küçük bir katkı payı (Zuzahlung) ödenir.", ar: "عادةً تدفع مساهمة صغيرة (Zuzahlung) عن الأدوية الموصوفة.", uk: "За ліки за рецептом зазвичай сплачують невелику доплату (Zuzahlung).", en: "For prescription medicine you usually pay a small co-payment (Zuzahlung)." } },
    { who: "A", name: "Apotheke", de: "Ja, die Zuzahlung beträgt 5 Euro. Möchten Sie eine Quittung?",
      ex: { tr: "Evet, katkı payı 5 euro. Fiş ister misiniz?", ar: "نعم، المساهمة 5 يورو. هل تريد إيصالاً؟", uk: "Так, доплата становить 5 євро. Вам потрібна квитанція?", en: "Yes, the co-payment is 5 euros. Would you like a receipt?" } }
  ],
  phrases: [
    { de: "Ich möchte dieses Rezept einlösen.", tr: "Bu reçeteyi vermek istiyorum.", ar: "أريد صرف هذه الوصفة.", uk: "Я хочу отримати ліки за цим рецептом.", en: "I'd like to fill this prescription." },
    { de: "Muss ich die Tabletten vor oder nach dem Essen nehmen?", tr: "Tabletleri yemekten önce mi sonra mı almalıyım?", ar: "هل أتناول الحبوب قبل الأكل أم بعده؟", uk: "Таблетки треба приймати до чи після їди?", en: "Should I take the tablets before or after meals?" },
    { de: "Haben Sie etwas gegen Kopfschmerzen?", tr: "Baş ağrısı için bir şeyiniz var mı?", ar: "هل عندكم شيء للصداع؟", uk: "У Вас є щось від головного болю?", en: "Do you have something for a headache?" },
    { de: "Kann ich bitte eine Quittung bekommen?", tr: "Fiş alabilir miyim lütfen?", ar: "هل يمكنني الحصول على إيصال من فضلك؟", uk: "Можна мені, будь ласка, квитанцію?", en: "Can I have a receipt, please?" }
  ],
  task: {
    say: "Hier ist Ihr Medikament. Haben Sie noch Fragen?",
    ask: {
      de: "Fragen Sie, wie oft Sie die Tabletten nehmen müssen.",
      tr: "Tabletleri ne sıklıkla almanız gerektiğini sorun.",
      ar: "اسأل كم مرة يجب أن تتناول الحبوب.",
      uk: "Запитайте, як часто треба приймати таблетки.",
      en: "Ask how often you have to take the tablets."
    },
    model: "Ja, wie oft muss ich die Tabletten nehmen?",
    keys: [["oft", "wie viel", "wann", "mal"], ["tablette", "medikament", "nehm"]],
    chips: ["Ja,", "wie oft", "muss ich", "die Tabletten nehmen?"]
  },
  tip: {
    de: "Für Medikamente auf Rezept zahlen Erwachsene meistens 5 bis 10 Euro Zuzahlung. Kinder und Jugendliche unter 18 Jahren zahlen nichts.",
    tr: "Reçeteli ilaçlar için yetişkinler genellikle 5 ila 10 euro katkı payı öder. 18 yaşından küçük çocuklar ve gençler hiçbir şey ödemez.",
    ar: "يدفع البالغون عادةً مساهمة من 5 إلى 10 يورو عن الأدوية الموصوفة. الأطفال والمراهقون دون 18 عاماً لا يدفعون شيئاً.",
    uk: "За ліки за рецептом дорослі зазвичай доплачують від 5 до 10 євро. Діти й підлітки до 18 років не платять нічого.",
    en: "Adults usually pay a co-payment of 5 to 10 euros for prescription medicine. Children and teenagers under 18 pay nothing."
  }
}
);
