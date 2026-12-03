// Bereich: Einkaufen
SPRACHE.push(
{
  id: "einkauf-1", area: "einkauf", title: "Im Supermarkt nachfragen",
  scene: "Gang in einem Supermarkt",
  intro: {
    de: "Sie sind im Supermarkt und finden ein Produkt nicht. Sie fragen einen Mitarbeiter.",
    tr: "Süpermarkettesiniz ve bir ürünü bulamıyorsunuz. Bir çalışana soruyorsunuz.",
    ar: "أنت في السوبرماركت ولا تجد منتجاً ما. فتسأل أحد الموظفين.",
    uk: "Ви в супермаркеті й не можете знайти товар. Ви запитуєте працівника.",
    en: "You are in the supermarket and can't find a product. You ask a member of staff."
  },
  dialog: [
    { who: "A", name: "Mitarbeiter", de: "Guten Tag! Kann ich Ihnen helfen?",
      ex: { tr: "İyi günler! Size yardımcı olabilir miyim?", ar: "مرحباً! هل يمكنني مساعدتك؟", uk: "Добрий день! Чим можу Вам допомогти?", en: "Hello! Can I help you?" } },
    { who: "B", name: "Sie", de: "Ja, bitte. Wo finde ich Reis?",
      ex: { tr: "„Wo finde ich …?“ = „… nerede bulabilirim?“ Bir ürünü sormanın en kolay yolu.", ar: "„Wo finde ich …?“ = „أين أجد …؟“ أسهل طريقة للسؤال عن منتج.", uk: "„Wo finde ich …?“ = „Де я знайду …?“ Найпростіший спосіб запитати про товар.", en: "„Wo finde ich …?“ = „Where can I find …?“ The easiest way to ask for a product." } },
    { who: "A", name: "Mitarbeiter", de: "Reis ist in Gang 4, im Regal neben den Nudeln.",
      ex: { tr: "Pirinç 4. koridorda, makarnaların yanındaki rafta.", ar: "الأرز في الممر رقم 4، على الرف بجانب المعكرونة.", uk: "Рис у проході 4, на полиці поруч із макаронами.", en: "Rice is in aisle 4, on the shelf next to the pasta." } },
    { who: "B", name: "Sie", de: "Danke. Und sind die Tomaten heute im Angebot?",
      ex: { tr: "„im Angebot“ = indirimde, kampanyada. Ucuz ürünleri böyle sorarsınız.", ar: "„im Angebot“ = عليه عرض خاص أو تخفيض. هكذا تسأل عن الأسعار المخفّضة.", uk: "„im Angebot“ = за акцією, зі знижкою. Так питають про дешевші товари.", en: "„im Angebot“ = on special offer. This is how you ask about discounts." } },
    { who: "A", name: "Mitarbeiter", de: "Ja, die Tomaten kosten diese Woche nur 1,49 € pro Kilo. Sie liegen vorne beim Obst und Gemüse.",
      ex: { tr: "Evet, domatesler bu hafta kilosu sadece 1,49 €. Önde, meyve ve sebze bölümünde.", ar: "نعم، الطماطم هذا الأسبوع بـ 1,49 € فقط للكيلو. إنها في الأمام عند الفواكه والخضروات.", uk: "Так, цього тижня помідори коштують лише 1,49 € за кілограм. Вони спереду, у відділі овочів і фруктів.", en: "Yes, the tomatoes are only €1.49 per kilo this week. They are at the front with the fruit and vegetables." } },
    { who: "B", name: "Sie", de: "Super, vielen Dank für Ihre Hilfe!",
      ex: { tr: "Yardım için kibarca teşekkür edersiniz. „Super“ = harika.", ar: "تشكر الموظف بلطف على مساعدته. „Super“ = رائع.", uk: "Так ввічливо дякують за допомогу. „Super“ = чудово.", en: "A polite way to thank someone for their help. „Super“ = great." } },
    { who: "A", name: "Mitarbeiter", de: "Gern geschehen. Einen schönen Tag noch!",
      ex: { tr: "Rica ederim. İyi günler!", ar: "على الرحب والسعة. أتمنى لك يوماً سعيداً!", uk: "Нема за що. Гарного дня!", en: "You're welcome. Have a nice day!" } }
  ],
  phrases: [
    { de: "Entschuldigung, wo finde ich …?", tr: "Affedersiniz, … nerede bulabilirim?", ar: "عفواً، أين أجد …؟", uk: "Перепрошую, де я знайду …?", en: "Excuse me, where can I find …?" },
    { de: "In welchem Gang ist das?", tr: "Bu hangi koridorda?", ar: "في أي ممر هذا؟", uk: "У якому це проході?", en: "Which aisle is that in?" },
    { de: "Ist das diese Woche im Angebot?", tr: "Bu, bu hafta indirimde mi?", ar: "هل عليه عرض خاص هذا الأسبوع؟", uk: "Це цього тижня за акцією?", en: "Is this on offer this week?" },
    { de: "Das Regal ist leer. Haben Sie noch mehr davon?", tr: "Raf boş. Bundan başka var mı?", ar: "الرف فارغ. هل عندكم المزيد منه؟", uk: "Полиця порожня. У Вас ще є такий товар?", en: "The shelf is empty. Do you have any more of it?" }
  ],
  task: {
    say: "Hallo! Suchen Sie etwas?",
    ask: {
      de: "Fragen Sie, wo Sie Mehl finden.",
      tr: "Unu nerede bulabileceğinizi sorun.",
      ar: "اسأل أين تجد الطحين.",
      uk: "Запитайте, де можна знайти борошно.",
      en: "Ask where you can find flour."
    },
    model: "Ja, wo finde ich Mehl, bitte?",
    keys: [["wo"], ["finde", "gibt", "ist", "steht", "liegt"], ["mehl"]],
    chips: ["Ja,", "wo finde ich", "Mehl,", "bitte?"]
  },
  tip: {
    de: "Auf dem Preisschild am Regal steht auch der Preis pro Kilo oder Liter. So können Sie Preise leicht vergleichen.",
    tr: "Raftaki fiyat etiketinde kilo ya da litre fiyatı da yazar. Böylece fiyatları kolayca karşılaştırabilirsiniz.",
    ar: "على بطاقة السعر عند الرف يُكتب أيضاً السعر لكل كيلو أو لتر. هكذا يمكنك مقارنة الأسعار بسهولة.",
    uk: "На ціннику біля полиці також указано ціну за кілограм або літр. Так легко порівнювати ціни.",
    en: "The price label on the shelf also shows the price per kilo or litre. This makes it easy to compare prices."
  }
},
{
  id: "einkauf-2", area: "einkauf", title: "An der Fleisch- und Käsetheke",
  scene: "Fleisch- und Käsetheke im Supermarkt",
  intro: {
    de: "An der Theke kaufen Sie Wurst, Fleisch und Käse frisch. Sie sagen, wie viel Sie möchten.",
    tr: "Tezgâhta et, şarküteri ve peyniri taze alırsınız. Ne kadar istediğinizi söylersiniz.",
    ar: "عند المنضدة تشتري اللحوم والنقانق والجبن طازجة. وتقول الكمية التي تريدها.",
    uk: "Біля прилавка Ви купуєте свіжі ковбаси, м'ясо й сир. Ви кажете, скільки Вам потрібно.",
    en: "At the counter you buy fresh cold cuts, meat and cheese. You say how much you want."
  },
  dialog: [
    { who: "A", name: "Verkäuferin", de: "Guten Tag! Was darf es sein?",
      ex: { tr: "İyi günler! Ne istersiniz?", ar: "مرحباً! ماذا تريد؟", uk: "Добрий день! Що бажаєте?", en: "Hello! What can I get you?" } },
    { who: "B", name: "Sie", de: "Ich hätte gern 200 Gramm Gouda in Scheiben, bitte.",
      ex: { tr: "„Ich hätte gern …“ = „… rica ediyorum.“ Kibar sipariş. „in Scheiben“ = dilimlenmiş.", ar: "„Ich hätte gern …“ = „أودّ أن آخذ …“ طريقة مهذّبة للطلب. „in Scheiben“ = مقطّع شرائح.", uk: "„Ich hätte gern …“ = „Я б хотів/хотіла …“ Ввічлива форма замовлення. „in Scheiben“ = скибочками.", en: "„Ich hätte gern …“ = „I'd like …“ A polite way to order. „in Scheiben“ = sliced." } },
    { who: "A", name: "Verkäuferin", de: "Gern. Es sind jetzt 230 Gramm. Darf es etwas mehr sein?",
      ex: { tr: "Memnuniyetle. Şu an 230 gram oldu. Biraz fazla olabilir mi?", ar: "بكل سرور. الوزن الآن 230 غراماً. هل يمكن أن يكون أكثر قليلاً؟", uk: "Із задоволенням. Зараз 230 грамів. Можна трохи більше?", en: "Sure. It's 230 grams now. Is a bit more okay?" } },
    { who: "B", name: "Sie", de: "Ja, das ist in Ordnung.",
      ex: { tr: "Kabul ediyorsanız böyle dersiniz. İstemezseniz: „Nein, bitte genau 200 Gramm.“", ar: "تقول هذا إذا وافقت. وإن لم توافق: „Nein, bitte genau 200 Gramm.“", uk: "Так кажуть, якщо згодні. Якщо ні: „Nein, bitte genau 200 Gramm.“", en: "Say this if you agree. If not: „Nein, bitte genau 200 Gramm.“" } },
    { who: "A", name: "Verkäuferin", de: "Gut. Darf es sonst noch etwas sein?",
      ex: { tr: "Tamam. Başka bir şey ister misiniz?", ar: "حسناً. هل تريد شيئاً آخر؟", uk: "Добре. Бажаєте ще щось?", en: "Good. Would you like anything else?" } },
    { who: "B", name: "Sie", de: "Ja. Ist das Hähnchenfleisch hier halal?",
      ex: { tr: "Helal olup olmadığını sormak normaldir. „Hähnchen“ = tavuk.", ar: "من الطبيعي أن تسأل إن كان اللحم حلالاً. „Hähnchen“ = دجاج.", uk: "Запитати про халяль – це нормально. „Hähnchen“ = курка.", en: "It's normal to ask if meat is halal. „Hähnchen“ = chicken." } },
    { who: "A", name: "Verkäuferin", de: "Ja, das Hähnchen ist halal. 100 Gramm kosten 1,29 €.",
      ex: { tr: "Evet, tavuk helal. 100 gramı 1,29 €.", ar: "نعم، الدجاج حلال. سعر 100 غرام هو 1,29 €.", uk: "Так, курка халяльна. 100 грамів коштують 1,29 €.", en: "Yes, the chicken is halal. 100 grams cost €1.29." } }
  ],
  phrases: [
    { de: "Ich hätte gern 300 Gramm Hackfleisch vom Rind.", tr: "300 gram dana kıyma rica ediyorum.", ar: "أودّ 300 غرام من لحم البقر المفروم.", uk: "Мені, будь ласка, 300 грамів яловичого фаршу.", en: "I'd like 300 grams of minced beef." },
    { de: "Bitte in dünnen Scheiben.", tr: "İnce dilimler halinde, lütfen.", ar: "شرائح رفيعة من فضلك.", uk: "Тонкими скибочками, будь ласка.", en: "Thinly sliced, please." },
    { de: "Nein danke, bitte nicht mehr.", tr: "Hayır teşekkürler, daha fazla olmasın lütfen.", ar: "لا شكراً، لا أريد أكثر من ذلك.", uk: "Ні, дякую, більше не треба.", en: "No thanks, no more, please." },
    { de: "Haben Sie auch Wurst ohne Schweinefleisch?", tr: "Domuz eti içermeyen sucuk/salam da var mı?", ar: "هل عندكم نقانق بدون لحم الخنزير؟", uk: "У Вас є ковбаса без свинини?", en: "Do you also have sausage without pork?" }
  ],
  task: {
    say: "Was darf es sein?",
    ask: {
      de: "Bestellen Sie 150 Gramm Käse in Scheiben.",
      tr: "150 gram dilimlenmiş peynir sipariş edin.",
      ar: "اطلب 150 غراماً من الجبن مقطّعاً شرائح.",
      uk: "Замовте 150 грамів сиру скибочками.",
      en: "Order 150 grams of sliced cheese."
    },
    model: "Ich hätte gern 150 Gramm Käse in Scheiben, bitte.",
    keys: [["150", "hundertfünfzig", "einhundertfünfzig"], ["gramm", "150g", "150 g"], ["käse", "kaese"], ["scheibe", "geschnitten"]],
    chips: ["Ich hätte gern", "150 Gramm Käse", "in Scheiben,", "bitte."]
  },
  tip: {
    de: "Wenn Sie genau eine Menge möchten, sagen Sie es gleich am Anfang: „Bitte nicht mehr als 200 Gramm.“ Halal-Fleisch finden Sie oft auch abgepackt im Kühlregal. Achten Sie auf das Halal-Zeichen.",
    tr: "Tam bir miktar istiyorsanız bunu en başta söyleyin: „Bitte nicht mehr als 200 Gramm.“ Helal eti çoğu zaman soğutucu rafta paketli olarak da bulabilirsiniz. Helal işaretine dikkat edin.",
    ar: "إذا أردت كمية محددة بالضبط، فقلها من البداية: „Bitte nicht mehr als 200 Gramm.“ كثيراً ما تجد اللحم الحلال معبّأً أيضاً في رف التبريد. انتبه إلى علامة الحلال.",
    uk: "Якщо Вам потрібна точна кількість, скажіть це одразу: „Bitte nicht mehr als 200 Gramm.“ Халяльне м'ясо часто є й у фасованому вигляді в холодильній вітрині. Звертайте увагу на позначку «халяль».",
    en: "If you want an exact amount, say so right at the start: „Bitte nicht mehr als 200 Gramm.“ You can often find packaged halal meat in the chilled section too. Look for the halal label."
  }
},
{
  id: "einkauf-3", area: "einkauf", title: "An der Kasse",
  scene: "Kasse im Supermarkt",
  intro: {
    de: "Sie bezahlen Ihren Einkauf an der Kasse. Sie geben auch Ihren Pfandbon ab.",
    tr: "Alışverişinizi kasada ödüyorsunuz. Depozito fişinizi de veriyorsunuz.",
    ar: "تدفع ثمن مشترياتك عند الصندوق. وتسلّم أيضاً إيصال استرداد العبوات.",
    uk: "Ви оплачуєте покупки на касі. Також Ви віддаєте чек за повернуту тару.",
    en: "You pay for your shopping at the checkout. You also hand in your bottle deposit receipt."
  },
  dialog: [
    { who: "A", name: "Kassierer", de: "Guten Tag! Brauchen Sie eine Tüte?",
      ex: { tr: "İyi günler! Poşet ister misiniz?", ar: "مرحباً! هل تحتاج إلى كيس؟", uk: "Добрий день! Вам потрібен пакет?", en: "Hello! Do you need a bag?" } },
    { who: "B", name: "Sie", de: "Ja, bitte eine Tüte.",
      ex: { tr: "Almanya'da poşetler genellikle ücretlidir. Fiyatı fişe eklenir.", ar: "في ألمانيا تكون الأكياس عادةً بمقابل مادي، ويُضاف سعرها إلى الحساب.", uk: "У Німеччині пакети зазвичай платні. Їхню ціну додають до чека.", en: "In Germany bags usually cost money. The price is added to your bill." } },
    { who: "A", name: "Kassierer", de: "Das macht zusammen 23,47 €. Zahlen Sie bar oder mit Karte?",
      ex: { tr: "Toplam 23,47 €. Nakit mi, kartla mı ödüyorsunuz?", ar: "المجموع 23,47 €. هل تدفع نقداً أم بالبطاقة؟", uk: "Разом 23,47 €. Ви платите готівкою чи карткою?", en: "That's €23.47 altogether. Are you paying cash or by card?" } },
    { who: "B", name: "Sie", de: "Mit Karte, bitte. Und hier ist noch mein Pfandbon.",
      ex: { tr: "Şişe iade makinesinden aldığınız fişi kasada verirsiniz. Para toplamdan düşülür.", ar: "تعطي الإيصال الذي حصلت عليه من آلة إرجاع العبوات، فيُخصم المبلغ من المجموع.", uk: "Чек з автомата для тари віддають на касі. Цю суму віднімають від загальної.", en: "You hand in the receipt from the bottle return machine. The amount is taken off your total." } },
    { who: "A", name: "Kassierer", de: "Danke. Dann sind es noch 21,22 €. Halten Sie die Karte bitte an das Gerät.",
      ex: { tr: "Teşekkürler. O zaman 21,22 € kaldı. Lütfen kartı cihaza yaklaştırın.", ar: "شكراً. إذن يبقى 21,22 €. من فضلك قرّب البطاقة من الجهاز.", uk: "Дякую. Тоді залишається 21,22 €. Прикладіть, будь ласка, картку до термінала.", en: "Thank you. Then it's €21.22. Please hold your card against the reader." } },
    { who: "B", name: "Sie", de: "Kann ich bitte den Bon haben?",
      ex: { tr: "„der Bon“ = fiş. Değişim veya iade için fişi saklayın.", ar: "„der Bon“ = الإيصال. احتفظ به من أجل الاستبدال أو الإرجاع.", uk: "„der Bon“ = чек. Зберігайте його на випадок обміну чи повернення.", en: "„der Bon“ = the receipt. Keep it in case you want to exchange or return something." } },
    { who: "A", name: "Kassierer", de: "Natürlich, hier ist Ihr Bon. Schönen Tag noch!",
      ex: { tr: "Tabii ki, buyurun fişiniz. İyi günler!", ar: "بالطبع، تفضّل الإيصال. يوماً سعيداً!", uk: "Звісно, ось Ваш чек. Гарного дня!", en: "Of course, here's your receipt. Have a nice day!" } }
  ],
  phrases: [
    { de: "Ich zahle bar.", tr: "Nakit ödüyorum.", ar: "سأدفع نقداً.", uk: "Я заплачу готівкою.", en: "I'll pay cash." },
    { de: "Kann ich mit Karte zahlen?", tr: "Kartla ödeyebilir miyim?", ar: "هل يمكنني الدفع بالبطاقة؟", uk: "Можна заплатити карткою?", en: "Can I pay by card?" },
    { de: "Ich brauche keine Tüte, danke.", tr: "Poşete ihtiyacım yok, teşekkürler.", ar: "لا أحتاج إلى كيس، شكراً.", uk: "Пакет не потрібен, дякую.", en: "I don't need a bag, thanks." },
    { de: "Hier ist mein Pfandbon.", tr: "İşte depozito fişim.", ar: "هذا إيصال استرداد العبوات.", uk: "Ось мій чек за тару.", en: "Here is my deposit receipt." }
  ],
  task: {
    say: "Das macht 12,80 €. Bar oder mit Karte?",
    ask: {
      de: "Sagen Sie: Sie zahlen bar und möchten den Bon.",
      tr: "Söyleyin: Nakit ödüyorsunuz ve fişi istiyorsunuz.",
      ar: "قل: ستدفع نقداً وتريد الإيصال.",
      uk: "Скажіть: Ви платите готівкою і хочете отримати чек.",
      en: "Say: you are paying cash and you want the receipt."
    },
    model: "Ich zahle bar. Kann ich bitte den Bon haben?",
    keys: [["bar"], ["bon", "quittung", "beleg"]],
    chips: ["Ich zahle bar.", "Kann ich bitte", "den Bon", "haben?"]
  },
  tip: {
    de: "Auf Einwegflaschen und Dosen mit Pfandzeichen bezahlen Sie 0,25 € Pfand. Bringen Sie sie zum Pfandautomaten im Supermarkt. Den Bon vom Automaten geben Sie an der Kasse ab.",
    tr: "Depozito işareti olan tek kullanımlık şişe ve kutular için 0,25 € depozito ödersiniz. Onları süpermarketteki iade makinesine götürün. Makineden çıkan fişi kasada verin.",
    ar: "على الزجاجات ذات الاستخدام الواحد والعلب التي تحمل علامة التأمين تدفع 0,25 € تأميناً. أعدها إلى آلة استرداد العبوات في السوبرماركت، ثم سلّم الإيصال من الآلة عند الصندوق.",
    uk: "За одноразові пляшки й бляшанки зі знаком застави Ви платите 0,25 € застави. Здавайте їх в автомат для тари в супермаркеті. Чек з автомата віддайте на касі.",
    en: "You pay a €0.25 deposit on single-use bottles and cans with the deposit symbol. Take them to the return machine in the supermarket. Hand in the receipt from the machine at the checkout."
  }
},
{
  id: "einkauf-4", area: "einkauf", title: "Etwas umtauschen",
  scene: "Kundenservice in einem Geschäft",
  intro: {
    de: "Sie haben etwas gekauft, aber es ist kaputt. Sie bringen es mit dem Kassenbon zurück.",
    tr: "Bir şey satın aldınız ama bozuk. Onu kasa fişiyle birlikte geri götürüyorsunuz.",
    ar: "اشتريت شيئاً لكنه معطّل. فتعيده إلى المتجر مع إيصال الشراء.",
    uk: "Ви щось купили, але воно зламане. Ви приносите річ назад разом із касовим чеком.",
    en: "You bought something, but it's broken. You take it back with the receipt."
  },
  dialog: [
    { who: "A", name: "Mitarbeiterin", de: "Guten Tag! Wie kann ich Ihnen helfen?",
      ex: { tr: "İyi günler! Size nasıl yardımcı olabilirim?", ar: "مرحباً! كيف يمكنني مساعدتك؟", uk: "Добрий день! Чим можу Вам допомогти?", en: "Hello! How can I help you?" } },
    { who: "B", name: "Sie", de: "Ich habe diesen Wasserkocher letzte Woche hier gekauft. Er ist kaputt.",
      ex: { tr: "Önce ne zaman aldığınızı, sonra sorunu söyleyin. „kaputt“ = bozuk.", ar: "قل أولاً متى اشتريته، ثم المشكلة. „kaputt“ = معطّل.", uk: "Спочатку скажіть, коли купили, потім – проблему. „kaputt“ = зламаний.", en: "First say when you bought it, then the problem. „kaputt“ = broken." } },
    { who: "A", name: "Mitarbeiterin", de: "Das tut mir leid. Haben Sie den Kassenbon dabei?",
      ex: { tr: "Üzgünüm. Kasa fişi yanınızda mı?", ar: "يؤسفني ذلك. هل إيصال الشراء معك؟", uk: "Мені шкода. У Вас є з собою касовий чек?", en: "I'm sorry. Do you have the receipt with you?" } },
    { who: "B", name: "Sie", de: "Ja, hier ist der Kassenbon. Ich möchte den Wasserkocher umtauschen.",
      ex: { tr: "„umtauschen“ = değiştirmek. Aynı üründen yenisini istersiniz.", ar: "„umtauschen“ = يستبدل. أي تريد قطعة جديدة من المنتج نفسه.", uk: "„umtauschen“ = обміняти. Тобто Ви хочете такий самий новий товар.", en: "„umtauschen“ = to exchange. You want a new one of the same product." } },
    { who: "A", name: "Mitarbeiterin", de: "Leider haben wir dieses Modell nicht mehr. Möchten Sie Ihr Geld zurück oder einen Gutschein?",
      ex: { tr: "Maalesef bu model artık bizde yok. Paranızı geri mi istersiniz, yoksa alışveriş kuponu mu?", ar: "للأسف لم يعد هذا الطراز متوفراً لدينا. هل تريد استرداد مالك أم قسيمة شرائية؟", uk: "На жаль, цієї моделі в нас більше немає. Ви хочете повернути гроші чи отримати ваучер на покупку?", en: "Unfortunately we don't have this model any more. Would you like your money back or a voucher?" } },
    { who: "B", name: "Sie", de: "Ich hätte lieber das Geld zurück, bitte.",
      ex: { tr: "„lieber“ = tercihen. İki seçenekten birini kibarca seçersiniz.", ar: "„lieber“ = أفضّل. هكذا تختار بلطف بين خيارين.", uk: "„lieber“ = радше, краще. Так ввічливо обирають один із двох варіантів.", en: "„lieber“ = rather. A polite way to choose one of two options." } },
    { who: "A", name: "Mitarbeiterin", de: "Kein Problem. Sie bekommen 29,99 € auf Ihre Karte zurück.",
      ex: { tr: "Sorun değil. 29,99 € kartınıza iade edilecek.", ar: "لا مشكلة. سيُعاد إليك مبلغ 29,99 € على بطاقتك.", uk: "Без проблем. Вам повернуть 29,99 € на картку.", en: "No problem. You'll get €29.99 back on your card." } }
  ],
  phrases: [
    { de: "Ich möchte das umtauschen.", tr: "Bunu değiştirmek istiyorum.", ar: "أريد استبدال هذا.", uk: "Я хочу це обміняти.", en: "I'd like to exchange this." },
    { de: "Das Gerät funktioniert nicht.", tr: "Cihaz çalışmıyor.", ar: "الجهاز لا يعمل.", uk: "Прилад не працює.", en: "The device doesn't work." },
    { de: "Kann ich mein Geld zurückbekommen?", tr: "Paramı geri alabilir miyim?", ar: "هل يمكنني استرداد مالي؟", uk: "Чи можу я отримати свої гроші назад?", en: "Can I get my money back?" },
    { de: "Ich nehme einen Gutschein.", tr: "Alışveriş kuponu alayım.", ar: "سآخذ قسيمة شرائية.", uk: "Я візьму ваучер на покупку.", en: "I'll take a voucher." }
  ],
  task: {
    say: "Möchten Sie Ihr Geld zurück oder einen Gutschein?",
    ask: {
      de: "Sagen Sie: Sie möchten einen Gutschein.",
      tr: "Söyleyin: Alışveriş kuponu istiyorsunuz.",
      ar: "قل: تريد قسيمة شرائية.",
      uk: "Скажіть: Ви хочете ваучер на покупку.",
      en: "Say: you would like a voucher."
    },
    model: "Ich möchte bitte einen Gutschein.",
    keys: [["gutschein"], ["möchte", "moechte", "hätte", "haette", "nehme", "gern", "lieber"]],
    chips: ["Ich möchte", "bitte", "einen Gutschein."]
  },
  tip: {
    de: "Heben Sie den Kassenbon gut auf. Ist neue Ware kaputt, haben Sie zwei Jahre lang ein Recht auf Reparatur oder neue Ware. Umtausch, nur weil Ihnen etwas nicht gefällt, ist freiwillig. Fragen Sie am besten schon beim Kauf.",
    tr: "Kasa fişini iyi saklayın. Yeni bir ürün bozuksa, iki yıl boyunca tamir veya yeni ürün hakkınız vardır. Sadece beğenmediğiniz için değişim ise mağazanın isteğine bağlıdır. En iyisi bunu satın alırken sorun.",
    ar: "احتفظ بإيصال الشراء جيداً. إذا كانت البضاعة الجديدة معطّلة، فلك الحق لمدة سنتين في الإصلاح أو في بضاعة جديدة. أما الاستبدال لمجرد أن الشيء لم يعجبك فهو اختياري للمتجر. الأفضل أن تسأل عن ذلك عند الشراء.",
    uk: "Добре зберігайте касовий чек. Якщо новий товар зламаний, протягом двох років Ви маєте право на ремонт або новий товар. Обмін лише тому, що річ Вам не сподобалася, – на розсуд магазину. Краще запитайте про це ще під час купівлі.",
    en: "Keep your receipt safe. If new goods are faulty, you have the right to a repair or a replacement for two years. Exchanging something just because you don't like it is up to the shop. It's best to ask when you buy it."
  }
}
);
