// Home page section for visitors of one language who live in several countries.
// Russian (Yann, 21/12/2026): the /ru/ pages must also speak to Kazakhstan and the
// other Russian-speaking neighbours of Russia (Uzbekistan, Azerbaijan, Kyrgyzstan,
// Armenia, Georgia, Belarus, Tajikistan, Moldova). The text names their cities so
// that searches from Almaty, Tashkent or Baku find the page.
// Turkish (Yann, 21/12/2026): the /tr/ pages also speak to Azerbaijan (Baku), where Turkish is widely read.
// A language without an entry shows nothing. No direct flight is promised: routes
// change, so the text says "direct or via Istanbul, Dubai…".
export const REGION_WELCOME = {
  ru: {
    title: "Гостям из Казахстана, Узбекистана, Азербайджана и соседних стран",
    paragraphs: [
      "Мы встречаем гостей из Алматы, Астаны, Ташкента, Самарканда, Баку, Бишкека, Еревана, Тбилиси, Минска, Душанбе и Кишинёва в аэропортах Парижа, Ниццы, Женевы, Милана, Рима, Мадрида, Барселоны и Лондона.",
      "Летите ли вы прямым рейсом или с пересадкой в Стамбуле, Дубае или Франкфурте, водитель следит за вашим рейсом и ждёт вас в зале прилёта с табличкой.",
      "Пишите нам по-русски в WhatsApp или Telegram с номера любой страны: +7, +998, +994, +996, +374, +995, +375. Цены фиксированные, в евро, с НДС, и известны до поездки.",
    ],
    routesTitle: "Популярные маршруты наших гостей",
    routes: [
      { trip: "Аэропорт Ниццы → Монако, Канны, Сен-Тропе", note: "от 30 минут" },
      { trip: "Аэропорт Женевы → Куршевель, Межев", note: "около 2–3 часов" },
      { trip: "Аэропорт Шарль-де-Голль → центр Парижа", note: "около 45 минут" },
      { trip: "Аэропорт Мальпенса → Милан, озеро Комо", note: "около 1 часа" },
      { trip: "Париж → Шампань, Нормандия, замки Луары", note: "на целый день" },
    ],
    faqTitle: "Частые вопросы",
    faq: [
      {
        q: "Можно ли написать с казахстанского, узбекского или азербайджанского номера?",
        a: "Да. WhatsApp и Telegram работают с номерами любой страны, а в форме на сайте можно выбрать код своей страны.",
      },
      {
        q: "Вы встретите рейс с пересадкой в Стамбуле или Дубае?",
        a: "Да. Пришлите номер последнего рейса: водитель отслеживает его и ждёт вас даже при задержке.",
      },
      {
        q: "Можно ли заказать русскоговорящего водителя?",
        a: "Да, укажите это при бронировании, и мы подберём водителя, который говорит по-русски.",
      },
    ],
  },
  tr: {
    title: "Bakü'den ve Türkiye'den gelen misafirlerimize",
    paragraphs: [
      "İstanbul, Ankara, İzmir, Bodrum ve Bakü'den gelen misafirlerimizi Paris, Nice, Cenevre, Milano, Roma, Madrid, Barselona ve Londra havalimanlarında karşılıyoruz.",
      "İster direkt uçuşla ister aktarmalı gelin, şoförünüz uçuşunuzu takip eder ve sizi varış salonunda adınızın yazılı olduğu bir tabelayla bekler.",
      "Bize WhatsApp üzerinden her ülkenin numarasıyla yazabilirsiniz: +90, +994 veya başka bir kod. Fiyatlarımız sabittir, euro cinsindendir, KDV dahildir ve yolculuktan önce bellidir.",
    ],
    routesTitle: "Misafirlerimizin en sevdiği güzergâhlar",
    routes: [
      { trip: "Nice Havalimanı → Monako, Cannes, Saint-Tropez", note: "30 dakikadan itibaren" },
      { trip: "Cenevre Havalimanı → Courchevel, Megève", note: "yaklaşık 2–3 saat" },
      { trip: "Charles de Gaulle Havalimanı → Paris merkezi", note: "yaklaşık 45 dakika" },
      { trip: "Malpensa Havalimanı → Milano, Como Gölü", note: "yaklaşık 1 saat" },
      { trip: "Paris → Şampanya, Normandiya, Loire şatoları", note: "tam gün" },
    ],
    faqTitle: "Sık sorulan sorular",
    faq: [
      {
        q: "Azerbaycan veya Türkiye numarasıyla yazabilir miyim?",
        a: "Evet. WhatsApp her ülkenin numarasıyla çalışır; sitedeki formda da kendi ülke kodunuzu seçebilirsiniz.",
      },
      {
        q: "Aktarmalı bir uçuşu da karşılıyor musunuz?",
        a: "Evet. Son uçuşunuzun numarasını gönderin: şoförünüz uçuşu takip eder ve rötar olsa bile sizi bekler.",
      },
      {
        q: "Şoförler hangi dili konuşuyor?",
        a: "Şoförlerimiz akıcı İngilizce konuşur. Ekibimiz WhatsApp'ta yazdığınız her talebi özenle yanıtlar.",
      },
    ],
  },
  // Arabic (Yann, 27/12/2026): Saudi Arabia, Dubai and Abu Dhabi, Qatar, Bahrain, Kuwait.
  // Yann has English-speaking and Arabic-speaking chauffeurs; English first, most Gulf clients prefer it.
  ar: {
    title: "أهلًا بضيوفنا من دول الخليج",
    paragraphs: [
      "نستقبل ضيوفنا القادمين من الرياض وجدة والدمام ودبي وأبوظبي والدوحة والمنامة والكويت في مطارات باريس ونيس وجنيف وميلانو وروما ومدريد وبرشلونة ولندن.",
      "سواء سافرتم مع العائلة أو في رحلة عمل، يتابع السائق رحلتكم الجوية وينتظركم في صالة الوصول بلوحة تحمل اسمكم، ثم يهتم بأمتعتكم بكل احترام لخصوصيتكم.",
      "راسلونا عبر واتساب من أي رقم: السعودية أو الإمارات أو قطر أو الكويت أو البحرين. أسعارنا باليورو، شاملة الضريبة، ومعروفة قبل الرحلة.",
    ],
    routesTitle: "الرحلات الأكثر طلبًا لدى ضيوفنا",
    routes: [
      { trip: "مطار نيس ← موناكو وكان وسان تروبيه", note: "ابتداءً من 30 دقيقة" },
      { trip: "مطار جنيف ← كورشوفيل وميجيف", note: "نحو ساعتين إلى ثلاث ساعات" },
      { trip: "مطار شارل ديغول ← وسط باريس", note: "نحو 45 دقيقة" },
      { trip: "مطار مالبينسا ← ميلانو وبحيرة كومو", note: "نحو ساعة" },
      { trip: "باريس ← نورماندي وقصور وادي اللوار", note: "يوم كامل" },
    ],
    faqTitle: "أسئلة شائعة",
    faq: [
      {
        q: "ما اللغة التي يتحدثها السائق؟",
        a: "لكم الاختيار: سائق يتحدث الإنجليزية بطلاقة، أو سائق يتحدث العربية. اذكروا ما تفضلونه عند الحجز.",
      },
      {
        q: "أي سيارة تناسب العائلة؟",
        a: "مرسيدس الفئة V تتسع لغاية 7 ركاب مع أمتعتهم. وللعائلات الكبيرة نوفر مرسيدس سبرينتر أو عدة سيارات تسير معًا.",
      },
      {
        q: "هل يمكن حجز السيارة مع السائق طوال الإقامة؟",
        a: "نعم، بالساعة أو باليوم أو لعدة أيام متتالية. أرسلوا لنا تواريخكم وبرنامجكم ونعد لكم عرض سعر خاصًا.",
      },
    ],
  },
};
