import type { Metadata } from "next";
import Link from "next/link";
import { BRAND_NAME } from "@/lib/config";

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni",
  description: `${BRAND_NAME} kişisel verileri hangi amaçla işler, ne kadar saklar ve haklarınız nelerdir.`,
};

// TODO(yayın öncesi): Bu metin yer tutucudur; veri sorumlusu bilgileri ve hukuki
// içerik bir avukat tarafından gözden geçirilmeden kesinleşmiş sayılmamalıdır.
export default function KvkkPage() {
  return (
    <main className="min-h-screen bg-bone text-ink">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 py-16 space-y-6">
        <Link href="/" className="text-sm text-muted hover:text-ink">
          ← {BRAND_NAME}
        </Link>
        <h1 className="font-display text-4xl sm:text-5xl">KVKK Aydınlatma Metni</h1>
        <p className="text-muted leading-relaxed">
          6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında, {BRAND_NAME}
          olarak bu sitedeki formlarla paylaştığınız bilgileri aşağıdaki
          çerçevede işliyoruz.
        </p>
        <section className="space-y-2">
          <h2 className="font-display text-2xl">İşlenen veriler</h2>
          <p className="text-muted leading-relaxed">
            Marka talebi formunda marka adı, iletişim bilgisi (WhatsApp veya
            e-posta), ürün açıklaması ve tercihleriniz; üretici başvurusunda ad
            soyad, sosyal medya ve portfolyo bağlantıları, şehir, WhatsApp
            numarası, e-posta, fiyat ve tanıtım bilgileri.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-display text-2xl">Amaç ve aktarım</h2>
          <p className="text-muted leading-relaxed">
            Bilgiler yalnızca marka ve üreticileri eşleştirmek ve sizinle iletişime
            geçmek için kullanılır. Üreticilerin iletişim bilgileri herkese açık
            yayımlanmaz; marka ile üretici arasında yalnızca eşleşme sürecinde,
            ilgili tarafın bilgisi dahilinde paylaşılır.
          </p>
        </section>
        <section className="space-y-2">
          <h2 className="font-display text-2xl">Haklarınız</h2>
          <p className="text-muted leading-relaxed">
            Verilerinize erişme, düzeltme, silme ve işlenmesine itiraz etme
            haklarınız vardır. Talepleriniz için formda bıraktığınız iletişim
            kanalı üzerinden bize ulaşabilirsiniz.
          </p>
        </section>
      </div>
    </main>
  );
}
