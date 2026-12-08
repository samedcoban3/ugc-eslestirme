import type { Faq } from "@/lib/jsonld";
import type { Niche } from "@/data/creators";

export interface NichePage {
  slug: string;
  niche: Niche;
  title: string;
  description: string;
  h1: string;
  intro: string;
  points: string[];
  faqs: Faq[];
}

export const NICHE_PAGES: NichePage[] = [
  {
    slug: "kozmetik-bakim",
    niche: "Kozmetik & Bakım",
    title: "Kozmetik Markaları İçin UGC Video Üreticileri",
    description:
      "Cilt bakımı, makyaj ve kozmetik ürünleri için doğal görünümlü UGC videoları çeken üreticileri niş, platform ve bütçenize göre eşleştirin.",
    h1: "Kozmetik ve bakım markaları için UGC üreticiler",
    intro:
      "Kozmetikte güveni çoğu zaman bir logo değil, ürünü gerçekten kullanan bir yüz kurar. Doku, uygulama anı ve kullanım sonrası his; bunları filtresiz anlatabilen üreticiyi bulmanıza yardımcı oluyoruz.",
    points: [
      "Cilt tipi, ürün kategorisi ve kitlenize uygun üreticiler öne çıkar.",
      "Kanca ve problem-çözüm kurgusu ile testimonial tarzı videolar arasından seçim yapabilirsiniz.",
      "TikTok, Reels ve Meta reklamı için hedef platformunuzu belirtirsiniz; eşleşme buna göre puanlanır.",
    ],
    faqs: [
      {
        q: "Kozmetik ürünümü üreticiye nasıl ulaştırırım?",
        a: "Eşleşme netleştikten sonra ürünün gönderimini birlikte planlıyoruz. Brief aşamasında ürün göndermeniz gerekmez.",
      },
      {
        q: "Hassas cilt ya da belirli bir ürün grubu için üretici bulabilir miyim?",
        a: "Brief'inizde ürününüzü ve hedef kitlenizi anlatın. Uygun profili olan üreticileri öne çıkarırız.",
      },
    ],
  },
  {
    slug: "moda-aksesuar",
    niche: "Moda & Aksesuar",
    title: "Moda Markaları İçin UGC Video Üreticileri",
    description:
      "Giyim, çanta ve aksesuar markaları için kombin, karşılaştırma ve kutu açılışı videoları çeken UGC üreticilerini bütçenize göre eşleştirin.",
    h1: "Moda ve aksesuar markaları için UGC üreticiler",
    intro:
      "Modada ürün fotoğrafı kalıbı gösterir, video ise ürünün hareket ederken nasıl durduğunu. Kumaşı, dikişi ve kombin esnekliğini kendi tarzıyla anlatan üreticiler aradığınızda doğru yerdesiniz.",
    points: [
      "Kombin geçişi, kutu açılışı ve ürün karşılaştırma gibi moda odaklı formatlara hakim üreticiler.",
      "Stok ve sezon temponuza uygun teslim süresi seçenekleri.",
      "Fiyat aralığınızı belirtirsiniz; bütçenize uyan profiller daha yüksek puan alır.",
    ],
    faqs: [
      {
        q: "Beden ve renk seçenekleri videoda gösterilebilir mi?",
        a: "Evet. Brief notuna göstermek istediğiniz beden, renk ve detayları yazmanız yeterli.",
      },
      {
        q: "Kaç üretici ile çalışmam gerekir?",
        a: "Tek bir üreticiyle başlayabilir, farklı kitlelere ulaşmak için birkaç üretici seçebilirsiniz.",
      },
    ],
  },
  {
    slug: "teknoloji-uygulama",
    niche: "Teknoloji & Uygulama",
    title: "Uygulama ve SaaS İçin UGC Reklam Videosu",
    description:
      "Mobil uygulama ve yazılım ürünleri için ekran kaydı ile yüz kamerasını birleştiren UGC reklam videoları çekebilen üreticileri bulun.",
    h1: "Uygulama ve teknoloji ürünleri için UGC üreticiler",
    intro:
      "Bir uygulamanın faydası ekrana bakınca değil, birinin onu kullanırken yaşadığı rahatlamayı anlatınca anlaşılır. Ürününüzü sade bir dille gösterebilen üreticilerle sizi buluşturuyoruz.",
    points: [
      "Ekran kaydı ve yüz kamerası birlikte kullanılan format deneyimi olan üreticiler.",
      "Problem ve çözümü ilk saniyelerde anlatan kanca odaklı kurgular.",
      "Meta reklamı gibi performans kanalları için uygun videolar.",
    ],
    faqs: [
      {
        q: "Uygulamamı üreticiye nasıl gösteririm?",
        a: "Deneme hesabı ya da kısa bir tanıtım ile üreticinin ürünü kullanmasını sağlayabilirsiniz. Ayrıntıyı eşleşmeden sonra birlikte netleştiriyoruz.",
      },
      {
        q: "B2B ürünler için de üretici bulunur mu?",
        a: "Evet. Brief'te hedef kitlenizi ve ürün tipinizi belirtin, uygun tarzda çeken üreticileri öneririz.",
      },
    ],
  },
  {
    slug: "gida-takviye",
    niche: "Gıda & Takviye",
    title: "Gıda ve Takviye Markaları İçin UGC Video",
    description:
      "Gıda, içecek ve takviye ürünleri için tadım anı ve kutu açılışı videoları çeken UGC üreticilerini niş, platform ve bütçeye göre eşleştirin.",
    h1: "Gıda, içecek ve takviye markaları için UGC üreticiler",
    intro:
      "Gıdada karar çoğu zaman ilk lokmada verilir. O anı, gerçek bir tepkiyle ve temiz bir ses ile yakalayan üreticiler markanızı yeni insanlarla tanıştırabilir.",
    points: [
      "Tadım tepkisi, kutu açılışı ve içerik okuma gibi gıdaya özgü formatlar.",
      "Ses kalitesi ve yakın çekim detayı güçlü üreticiler.",
      "Hedef platformunuza göre Reels ya da TikTok odaklı seçenekler.",
    ],
    faqs: [
      {
        q: "Gıda ürünlerinde saklama ve gönderim nasıl ilerler?",
        a: "Ürünün özelliğine göre gönderimi birlikte planlıyoruz. Brief notunuza saklama koşullarını yazabilirsiniz.",
      },
      {
        q: "Sağlık beyanı içeren ürünler için ne yapılır?",
        a: "Reklamlarda kullanılacak ifadelerin mevzuata uygunluğu markanın sorumluluğundadır. Brief'inizde izin verilen ifadeleri belirtmeniz işleri kolaylaştırır.",
      },
    ],
  },
  {
    slug: "ev-yasam",
    niche: "Ev & Yaşam",
    title: "Ev ve Yaşam Ürünleri İçin UGC Video",
    description:
      "Mutfak, temizlik ve ev düzeni ürünleri için günlük kullanımı gösteren UGC videoları çeken üreticileri bütçenize göre eşleştirin.",
    h1: "Ev ve yaşam ürünleri için UGC üreticiler",
    intro:
      "Ev ürünlerinde ikna eden şey, ürünün sıradan bir günde işe yaradığını görmektir. Gerçek bir evde, gerçek bir ihtiyaç anında çekim yapan üreticiler bu güveni verir.",
    points: [
      "Önce ve sonra anlatan problem-çözüm kurgusu için uygun üreticiler.",
      "Aile ve ev kitlesine hitap eden anlatım tarzları.",
      "Birden fazla video için fiyat aralığınıza uyan seçenekler.",
    ],
    faqs: [
      {
        q: "Büyük ya da hacimli ürünler için çekim yapılabilir mi?",
        a: "Evet, ürün boyutunu brief notunda belirtin. Uygun çekim alanı olan üreticileri öneririz.",
      },
      {
        q: "Videolar hangi platformlarda kullanılır?",
        a: "Brief'te Instagram Reels, TikTok ya da Meta reklamı arasından hedefinizi seçersiniz; eşleşme buna göre şekillenir.",
      },
    ],
  },
  {
    slug: "hizmet-yerel-isletme",
    niche: "Hizmet & Yerel İşletme",
    title: "Yerel İşletmeler İçin UGC Reklam Videosu",
    description:
      "Klinik, restoran, kafe ve diğer yerel işletmeler için mekan deneyimini anlatan UGC videoları çeken üreticileri şehir ve bütçeye göre bulun.",
    h1: "Hizmet ve yerel işletmeler için UGC üreticiler",
    intro:
      "Yerel bir işletmeyi seçtiren şey çoğu zaman bir tanıdığın deneyimidir. Mekanı ve hizmeti birinci ağızdan anlatan üreticiler, bu tanıdık tavsiyeyi ekrana taşır.",
    points: [
      "Mekan turu ve hizmet deneyimini birinci şahıs bakışıyla anlatan videolar.",
      "Şehir bilgisi profilde yer aldığı için yerel kitleye yakın üreticiler seçilebilir.",
      "Randevu ya da ziyaret çağrısı içeren net bir kapanış kurgusu.",
    ],
    faqs: [
      {
        q: "Üretici işletmeme gelerek mi çekim yapar?",
        a: "Genellikle evet. Çekim tarihi ve içerik izinleri eşleşmeden sonra birlikte planlanır.",
      },
      {
        q: "Yalnızca kendi şehrimdeki üreticiyi seçebilir miyim?",
        a: "Profillerde şehir bilgisi görünür. Talep notunuzda şehir tercihinizi belirtebilirsiniz.",
      },
    ],
  },
];

export function getNichePage(slug: string): NichePage | undefined {
  return NICHE_PAGES.find((p) => p.slug === slug);
}
