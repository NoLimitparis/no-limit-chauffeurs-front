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
};
