import Link from "next/link";
import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";

type BoltTorqueContentProps = {
  locale: Locale;
};

export default function BoltTorqueContent({ locale }: BoltTorqueContentProps) {
  if (locale === "tr") {
    return (
      <article className="prose prose-slate max-w-none space-y-10 text-slate-700">
        {/* Section 1: Theory and Fundamentals */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Cıvata Sıkma Torku ve Eksenel Ön Yük Dinamiği
          </h2>
          <p className="leading-relaxed text-sm sm:text-base">
            Mekanik montajlarda cıvatanın birincil görevi, birleştirilen parçaları işletme sırasında ayrılmayacak ve kaymayacak şekilde birbirine bastırmaktır. Bir cıvatayı tork anahtarı ile döndürdüğümüzde uyguladığımız döndürme momenti (tork), vida dişlerinin helisel geometrisi ve sürtünme yüzeyleri üzerinden eksenel bir çekme kuvvetine (<strong>ön yük kuvveti, F<sub>v</sub></strong>) dönüştürülür.
          </p>
          <p className="leading-relaxed text-sm sm:text-base">
            Mühendislik uygulamalarında tork ile ön yük arasındaki temel bağıntı ampirik <strong>Somun Faktörü (Nut Factor / K Katsayısı)</strong> formülü ile ifade edilir:
          </p>
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-center text-sm sm:text-base text-slate-900 shadow-inner">
            T = K · F<sub>v</sub> · d
          </div>
          <p className="leading-relaxed text-sm sm:text-base">
            Burada <strong>T</strong> sıkma torku (N·m), <strong>K</strong> boyutsuz tork katsayısı, <strong>F<sub>v</sub></strong> eksenel ön yük kuvveti (N) ve <strong>d</strong> cıvatanın nominal anma çapıdır (metre cinsinden).
          </p>
          <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50/50 p-4 text-xs sm:text-sm text-slate-700">
            <p className="font-semibold text-emerald-950">Uygulanan Tork Nereye Gider?</p>
            <p className="mt-1 leading-relaxed">
              Standart bir metrik cıvata sıkılırken uygulanan toplam torkun yalnızca yaklaşık <strong>%10 ila %15&apos;i</strong> cıvatayı eksenel olarak gererek faydalı ön yüke dönüşür. Kalan enerjinin yaklaşık <strong>%50&apos;si cıvata başı veya somun altı sürtünmesinde</strong>, yaklaşık <strong>%40&apos;ı ise vida dişlerindeki helisel sürtünmede</strong> ısıya dönüşerek kaybolur. Bu nedenle sürtünme katsayısındaki en ufak bir değişim cıvataya binen ön yükü dramatik biçimde etkiler.
            </p>
          </div>
        </section>

        {/* Section 2: K-Factor & Surface Condition */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Yüzey Durumu ve Tork Katsayısı (K Faktörü)
          </h2>
          <p className="leading-relaxed text-sm sm:text-base">
            Tork katsayısı (K), tek başına klasik Coulomb sürtünme katsayısı (&mu;) değildir; diş helis açısını, cıvata başı oturma geometrisini, kaplama tipini ve yağlama koşullarını tek bir ampirik katsayıda birleştiren bileşik bir parametredir (Shigley&apos;s Mechanical Engineering Design ve Machinery&apos;s Handbook):
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4">
              <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                K = 0.30 (Kaplamasız / Siyah Yüzey)
              </span>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Temizlenmiş, kaplamasız siyah oksit veya yüksek sürtünmeli çelik yüzeyler. Aynı ön yükü oluşturmak için daha yüksek sıkma torku gerektirir.
              </p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
              <span className="inline-block rounded-md bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-800">
                K = 0.20 (Çinko Kaplı / Bilinmiyor — Varsayılan)
              </span>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Elektrolitik çinko kaplı veya yüzey durumu saha ölçümüyle doğrulanmamış standart montajlar için referans başlangıç katsayısı.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4">
              <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                K = 0.18 (Yağlanmış)
              </span>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Makine yağı, gres veya montaj yağlayıcısı ile yağlanmış diş ve somun altı temas yüzeyleri. Kadmiyum kaplamalı yüzeylerde K &approx; 0.16 alınır.
              </p>
            </div>
          </div>
          <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50/60 p-4 text-xs sm:text-sm text-slate-800">
            <p className="font-bold text-rose-950">Kritik Mühendislik Uyarısı: Tork Katsayısı Dağılımı ve Aşırı Gerilme Riski</p>
            <p className="mt-1 leading-relaxed">
              Kaplamasız yüzey için belirlenmiş tork değerini (K = 0.30) yanlışlıkla çinko kaplı veya standart varsayılan (K = 0.20) bir cıvataya uygularsanız, cıvatada <strong>%50 daha yüksek ön yük kuvveti</strong> meydana gelir (yağlanmış K = 0.18 bağlantıda %67 artış). Ayrıca K faktörü sahada <strong>&plusmn;%25 ve üzeri</strong> belirsizlik taşıdığından kritik bağlantılarda tam VDI 2230 hesabı veya üretici verisi kullanılmalıdır.
            </p>
          </div>
        </section>

        {/* Section 3: ISO 898-1 Classes */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            ISO 898-1 Mukavemet Sınıfları ve Proof Gerilmesi (S<sub>p</sub>)
          </h2>
          <p className="leading-relaxed text-sm sm:text-base">
            Metrik cıvataların başlarında kabartma olarak basılan kalite sınıfları (8.8, 10.9, 12.9), ISO 898-1 kapsamındaki çekme dayanımı (R<sub>m</sub>) ve kalıcı şekil değişimi olmadan taşınabilen proof gerilmesi (S<sub>p</sub>) sınırlarını tanımlar:
          </p>
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2.5">Kalite Sınıfı</th>
                  <th className="px-4 py-2.5">Çekme Dayanımı R<sub>m</sub> [MPa]</th>
                  <th className="px-4 py-2.5">Proof Gerilmesi S<sub>p</sub> [MPa]</th>
                  <th className="px-4 py-2.5">%75 Ön Yük Gerilmesi (c = 0.75) [MPa]</th>
                  <th className="px-4 py-2.5">Tipik Kullanım Alanı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="px-4 py-2.5 font-bold text-blue-700">8.8</td>
                  <td className="px-4 py-2.5 font-mono">800</td>
                  <td className="px-4 py-2.5 font-mono">580 (d &le; 16) / 600 (d &gt; 16)</td>
                  <td className="px-4 py-2.5 font-mono font-semibold">435 / 450</td>
                  <td className="px-4 py-2.5 text-slate-600">Genel makine imalatı, şaseler, flanşlar</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold text-purple-700">10.9</td>
                  <td className="px-4 py-2.5 font-mono">1000</td>
                  <td className="px-4 py-2.5 font-mono">830</td>
                  <td className="px-4 py-2.5 font-mono font-semibold">622.5</td>
                  <td className="px-4 py-2.5 text-slate-600">Otomotiv yürüyen aksam, motor blokları, ağır makineler</td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold text-rose-700">12.9</td>
                  <td className="px-4 py-2.5 font-mono">1200</td>
                  <td className="px-4 py-2.5 font-mono">970</td>
                  <td className="px-4 py-2.5 font-mono font-semibold">727.5</td>
                  <td className="px-4 py-2.5 text-slate-600">Yüksek dinamik ve darbe yükleri, presler, hidrolik kafalar</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            * Sökülüp tekrar takılan bağlantılarda varsayılan ön yük oranı c = 0.75, kalıcı (yeniden kullanılmayan) bağlantılarda c = 0.90 alınır (F<sub>i</sub> = c &middot; A<sub>s</sub> &middot; S<sub>p</sub>). VDI 2230 tablolarındaki %90 oranı, çekme ile diş sürtünmesinden doğan burulmayı birleştiren eşdeğer akma gerilmesi sınırı olduğundan buradaki tek eksenli ISO 898-1 proof yük oranıyla doğrudan karşılaştırılamaz.
          </p>
        </section>

        {/* Section 4: Worked Example */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Çözümlü Mühendislik Örneği: M12 8.8 Cıvata Tork Hesabı
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
            <p className="text-sm font-semibold text-slate-900">
              Soru: Nominal çapı d = 12 mm, hatvesi P = 1.75 mm olan 8.8 kalite bir metrik kaba adımlı cıvatanın sökülüp tekrar takılan bağlantı için proof yükünün %75&apos;i (c = 0.75) ile sıkılması hedeflenmektedir. Etkin gerilme alanını (A<sub>s</sub>), hedeflenen eksenel ön yükü (F<sub>i</sub>) ve kaplamasız (K=0.30), çinko/bilinmiyor (K=0.20) ve yağlanmış (K=0.18) durumlar için gereken sıkma torklarını hesaplayınız.
            </p>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">1. Adım: ISO 898-1 Etkin Gerilme Alanı (A<sub>s</sub>) Hesabı</p>
                <p className="mt-1 font-mono text-slate-700">
                  A<sub>s</sub> = (&pi; / 4) · (d - 0.9382 · P)<sup>2</sup>
                </p>
                <p className="mt-1 font-mono text-slate-700">
                  A<sub>s</sub> = (&pi; / 4) · (12 - 0.9382 · 1.75)<sup>2</sup> = (&pi; / 4) · (10.358)<sup>2</sup> = <strong>84.27 mm²</strong>
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">2. Adım: Eksenel Ön Yük Kuvveti (F<sub>i</sub>) Hesabı</p>
                <p className="mt-1 text-slate-600">
                  8.8 kalite cıvata (d &le; 16 mm) için ISO 898-1 proof gerilmesi S<sub>p</sub> = 580 MPa. c = 0.75 hedefiyle:
                </p>
                <p className="mt-1 font-mono text-slate-700">
                  F<sub>i</sub> = 0.75 · S<sub>p</sub> · A<sub>s</sub> = 0.75 · 580 N/mm² · 84.27 mm² = 36,656.3 N = <strong>36.66 kN</strong>
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">3. Adım: Sıkma Torku Hesabı (Yüzey Durumuna Göre)</p>
                <p className="mt-1 text-slate-600">Formül: T = K · F<sub>i</sub> · (d / 1000)</p>
                <ul className="mt-2 space-y-1 font-mono text-slate-700 list-disc list-inside">
                  <li>
                    <strong>Kaplamasız / Siyah (K = 0.30):</strong> T = 0.30 · 36,656.3 N · 0.012 m = <strong>131.96 N·m</strong>
                  </li>
                  <li>
                    <strong>Çinko Kaplı / Bilinmiyor (K = 0.20):</strong> T = 0.20 · 36,656.3 N · 0.012 m = <strong>87.98 N·m</strong>
                  </li>
                  <li>
                    <strong>Yağlanmış (K = 0.18):</strong> T = 0.18 · 36,656.3 N · 0.012 m = <strong>79.18 N·m</strong>
                  </li>
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-xs text-slate-700">
              <strong>Mühendislik Yorumu:</strong> Yağlama sürtünmeyi düşürdüğü için, aynı 36.66 kN ön yükü elde etmek adına gereken sıkma torku kaplamasız duruma kıyasla 131.96 N·m&apos;den 79.18 N·m&apos;ye (%40 oranında) azalmıştır. Bu değerler tablomuzdaki M12 satırıyla ve TORQYX Cıvata Hesaplayıcı çıktısıyla birebir örtüşmektedir.
            </div>
          </div>
        </section>

        {/* Section 5: Common Pitfalls */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Cıvata Montajında Sık Yapılan 5 Kritik Hata
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-xs font-bold text-rose-600">1. Hata: Yüzey Durumunu ve K Faktörünü Görmezden Gelmek</span>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Kaplamasız (K = 0.30) tork değerini yağlanmış cıvataya (K = 0.18) veya yağlanmış tork değerini kaplamasız cıvataya uygulamak. Kaplamasız cıvataya yağlı tork verilirse ön yük yetersiz kalır ve cıvata yorulma kırılmasına uğrar; tersi durumda cıvata akar veya kopar.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-xs font-bold text-rose-600">2. Hata: Tork Anahtarının Yanlış Aralığında Çalışmak</span>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Tork anahtarları kapasitelerinin en alt (%20 altı) veya en üst sınırlarında yüksek ölçüm belirsizliği (&plusmn;%15-25) taşır. En yüksek hassasiyet anahtarın kapasitesinin %20 ile %80 aralığında elde edilir.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-xs font-bold text-rose-600">3. Hata: Yerleşme (Settlement) Kayıplarını Unutmak</span>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Montaj sonrası temas yüzeylerindeki mikroskobik pürüzlülüklerin plastik olarak ezilmesi nedeniyle ilk birkaç saat içinde cıvata ön yükünün %5 ila %15&apos;i kaybolur. Kritik flanş ve motor bağlantılarında kademeli ve yeniden sıkma (retorque) zorunludur.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="text-xs font-bold text-rose-600">4. Hata: İnce ve Kaba Adımı Karıştırmak</span>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                İnce adım cıvataların diş derinliği daha sığ olduğu için çekirdek kesit alanı (A<sub>s</sub>) daha büyüktür. Bu durum aynı akma gerilmesinde daha yüksek ön yük ve farklı tork gerektirir.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:col-span-2">
              <span className="text-xs font-bold text-rose-600">5. Hata: Sıvı Diş Tutucuların (Loctite vb.) Yağlayıcı Etkisini Unutmak</span>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                Anaerobik vida sabitleyiciler (Loctite vb.) sıvı haldeyken yağlayıcı gibi davranır ve tork katsayısını K &approx; 0.16 - 0.18 bandına düşürür. Diş tutucu sürülen cıvatalarda kaplamasız (K = 0.30) tork tablosu kullanılırsa bağlantı aşırı gerilir.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Related Tools and Guides */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            İlgili Mühendislik Araçları ve Kılavuzlar
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Link
              href={withLocalePrefix("/tools/bolt-calculator", "tr")}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
            >
              <span className="text-xs font-bold text-emerald-700">Hesaplama Aracı</span>
              <p className="mt-1 text-sm font-semibold text-slate-900">Cıvata Ön Yük ve Sıkma Torku Hesaplayıcı</p>
              <p className="mt-1 text-xs text-slate-500">
                Özel hatve, malzeme sınıfı, %75/%90 S<sub>p</sub> ön yük oranı ve hesap dökümü ile dinamik cıvata analizi.
              </p>
            </Link>

            <Link
              href={withLocalePrefix("/blog/civata-on-yuku-vdi-2230", "tr")}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
            >
              <span className="text-xs font-bold text-blue-700">Mühendislik Makalesi</span>
              <p className="mt-1 text-sm font-semibold text-slate-900">Cıvata Ön Yükü ve Sıkma Torku: VDI 2230 Özeti</p>
              <p className="mt-1 text-xs text-slate-500">
                Sistematik cıvata hesaplama metodolojisi, bağlantı rijitlikleri ve gömülme analizleri.
              </p>
            </Link>

            <Link
              href={withLocalePrefix("/blog/tork-katsayisi-k-faktoru-nedir", "tr")}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
            >
              <span className="text-xs font-bold text-purple-700">Teknik Rehber</span>
              <p className="mt-1 text-sm font-semibold text-slate-900">Tork Katsayısı (K Faktörü) Nedir?</p>
              <p className="mt-1 text-xs text-slate-500">
                Somun faktörü, diş sürtünmesi ve baş altı sürtünme modellerinin detaylı karşılaştırması.
              </p>
            </Link>

            <Link
              href={withLocalePrefix("/blog/civata-mukavemet-siniflari-8-8-10-9-12-9", "tr")}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
            >
              <span className="text-xs font-bold text-amber-700">Malzeme Standartları</span>
              <p className="mt-1 text-sm font-semibold text-slate-900">Cıvata Mukavemet Sınıfları (8.8, 10.9, 12.9) ve ISO 898-1</p>
              <p className="mt-1 text-xs text-slate-500">
                ISO 898-1 çekme/akma dayanımı, ISO 898-2 somun uyumu ve seçim kriterleri.
              </p>
            </Link>

            <Link
              href={withLocalePrefix("/guides/malzeme-secimi-rehberi", "tr")}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
            >
              <span className="text-xs font-bold text-slate-700">Mühendislik Rehberi</span>
              <p className="mt-1 text-sm font-semibold text-slate-900">Malzeme Seçimi Rehberi</p>
              <p className="mt-1 text-xs text-slate-500">
                Çekme, akma, korozyon ve maliyet dengesiyle yapı ve makine çeliği seçimi.
              </p>
            </Link>

            <Link
              href={withLocalePrefix("/guides/civata-basi-sekilleri-ve-turleri", "tr")}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
            >
              <span className="text-xs font-bold text-teal-700">Tasarım Rehberi</span>
              <p className="mt-1 text-sm font-semibold text-slate-900">Cıvata Başı Şekilleri ve Türleri</p>
              <p className="mt-1 text-xs text-slate-500">
                Altıköşe, alyan, havşa başlı ve flanşlı cıvata tasarımlarının kuvvet iletim özellikleri.
              </p>
            </Link>
          </div>
        </section>
      </article>
    );
  }

  // English version
  return (
    <article className="prose prose-slate max-w-none space-y-10 text-slate-700">
      {/* Section 1: Theory and Fundamentals */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Bolt Tightening Torque and Clamping Preload Mechanics
        </h2>
        <p className="leading-relaxed text-sm sm:text-base">
          In mechanical assemblies, the primary function of a threaded fastener is to clamp mating components together so firmly that they resist joint separation, sliding, and fatigue opening under cyclic service loads. When a torque wrench applies torsional moment to a bolt head or nut, helical thread incline converts rotational torque into axial tension (<strong>clamping preload force, F<sub>v</sub></strong>).
        </p>
        <p className="leading-relaxed text-sm sm:text-base">
          In standard mechanical engineering practice, the relationship between applied torque and developed preload is governed by the empirical <strong>Nut Factor (K-Factor) equation</strong>:
        </p>
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 font-mono text-center text-sm sm:text-base text-slate-900 shadow-inner">
          T = K · F<sub>v</sub> · d
        </div>
        <p className="leading-relaxed text-sm sm:text-base">
          Where <strong>T</strong> is tightening torque (N·m), <strong>K</strong> is the dimensionless torque factor, <strong>F<sub>v</sub></strong> is the axial clamp load (N), and <strong>d</strong> is the nominal bolt diameter (in meters).
        </p>
        <div className="rounded-xl border-l-4 border-emerald-500 bg-emerald-50/50 p-4 text-xs sm:text-sm text-slate-700">
          <p className="font-semibold text-emerald-950">Where Does the Applied Torque Actually Go?</p>
          <p className="mt-1 leading-relaxed">
            During standard metric bolt tightening, only approximately <strong>10% to 15%</strong> of the applied torque is converted into useful axial clamp load. Roughly <strong>50% is consumed overcoming underhead or washer friction</strong>, and another <strong>40% is dissipated as thread flank friction</strong>. Consequently, minor fluctuations in friction coefficients generate dramatic variations in clamp force.
          </p>
        </div>
      </section>

      {/* Section 2: K-Factor & Surface Condition */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Surface Conditions and the Nut Factor (K-Factor)
        </h2>
        <p className="leading-relaxed text-sm sm:text-base">
          The torque factor (K) is not an isolated Coulomb friction coefficient (&mu;); it is a lumped empirical constant combining thread pitch helix angle, underhead contact radius, coating type, and interface lubrication (Shigley&apos;s Mechanical Engineering Design &amp; Machinery&apos;s Handbook):
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-4">
            <span className="inline-block rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
              K = 0.30 (Uncoated / Black Oxide)
            </span>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Degreased, uncoated black-oxide, or plain steel fasteners. Higher contact friction requires greater tightening torque for the same preload.
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50/40 p-4">
            <span className="inline-block rounded-md bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-800">
              K = 0.20 (Zinc-Plated / Unknown — Default)
            </span>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              The standard default baseline for electroplated zinc fasteners or joints whose exact field lubrication state is unknown.
            </p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-4">
            <span className="inline-block rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
              K = 0.18 (Lubricated)
            </span>
            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              Fasteners lubricated with machine oil, grease, or assembly paste. Cadmium-plated surfaces typically fall near K &approx; 0.16.
            </p>
          </div>
        </div>
        <div className="rounded-xl border-l-4 border-rose-500 bg-rose-50/60 p-4 text-xs sm:text-sm text-slate-800">
          <p className="font-bold text-rose-950">Critical Safety Warning: K-Factor Scatter &amp; Over-Torquing Risk</p>
          <p className="mt-1 leading-relaxed">
            Applying uncoated tightening torque (K = 0.30) to a zinc-plated or default (K = 0.20) fastener generates <strong>50% higher axial preload force</strong> than intended (67% higher for lubricated K = 0.18). Because empirical nut factor K exhibits <strong>&plusmn;25% or more scatter</strong> in the field, use a full VDI 2230 analysis or manufacturer test data for critical joints.
          </p>
        </div>
      </section>

      {/* Section 3: ISO 898-1 Classes */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          ISO 898-1 Property Classes &amp; Proof Stress (S<sub>p</sub>)
        </h2>
        <p className="leading-relaxed text-sm sm:text-base">
          Metric property classes stamped on bolt heads define tensile strength (R<sub>m</sub>) and ISO 898-1 proof stress (S<sub>p</sub>), the stress level sustained without permanent set:
        </p>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="min-w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-2.5">Property Class</th>
                <th className="px-4 py-2.5">Tensile Strength R<sub>m</sub> [MPa]</th>
                <th className="px-4 py-2.5">Proof Stress S<sub>p</sub> [MPa]</th>
                <th className="px-4 py-2.5">75% Preload Stress (c = 0.75) [MPa]</th>
                <th className="px-4 py-2.5">Typical Applications</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="px-4 py-2.5 font-bold text-blue-700">8.8</td>
                <td className="px-4 py-2.5 font-mono">800</td>
                <td className="px-4 py-2.5 font-mono">580 (d &le; 16) / 600 (d &gt; 16)</td>
                <td className="px-4 py-2.5 font-mono font-semibold">435 / 450</td>
                <td className="px-4 py-2.5 text-slate-600">General industrial machinery, structural steel frames, pipe flanges</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-bold text-purple-700">10.9</td>
                <td className="px-4 py-2.5 font-mono">1000</td>
                <td className="px-4 py-2.5 font-mono">830</td>
                <td className="px-4 py-2.5 font-mono font-semibold">622.5</td>
                <td className="px-4 py-2.5 text-slate-600">Automotive chassis, powertrain mounts, heavy construction equipment</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-bold text-rose-700">12.9</td>
                <td className="px-4 py-2.5 font-mono">1200</td>
                <td className="px-4 py-2.5 font-mono">970</td>
                <td className="px-4 py-2.5 font-mono font-semibold">727.5</td>
                <td className="px-4 py-2.5 text-slate-600">High dynamic fatigue joints, industrial presses, hydraulic cylinder heads</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">
          * Preload ratio c = 0.75 is standard for reusable connections and c = 0.90 for permanent (non-reusable) connections (F<sub>i</sub> = c &middot; A<sub>s</sub> &middot; S<sub>p</sub>). Note that the 90% ratio in VDI 2230 tables represents equivalent yield utilization combining tension plus thread-friction torsion, which is not directly comparable to the uniaxial ISO 898-1 proof load ratio c used here.
        </p>
      </section>

      {/* Section 4: Worked Example */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Worked Engineering Example: M12 Class 8.8 Torque Calculation
        </h2>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
          <p className="text-sm font-semibold text-slate-900">
            Problem: Calculate the tensile stress area (A<sub>s</sub>), target preload force (F<sub>i</sub> at 75% proof stress, c = 0.75), and required tightening torques for uncoated (K=0.30), zinc-plated/unknown (K=0.20), and lubricated (K=0.18) conditions on an M12 &times; 1.75 coarse pitch Class 8.8 bolt.
          </p>

          <div className="space-y-3 text-xs sm:text-sm">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="font-semibold text-slate-900">Step 1: Tensile Stress Area (A<sub>s</sub>) per ISO 898-1</p>
              <p className="mt-1 font-mono text-slate-700">
                A<sub>s</sub> = (&pi; / 4) · (d - 0.9382 · P)<sup>2</sup>
              </p>
              <p className="mt-1 font-mono text-slate-700">
                A<sub>s</sub> = (&pi; / 4) · (12 - 0.9382 · 1.75)<sup>2</sup> = (&pi; / 4) · (10.358)<sup>2</sup> = <strong>84.27 mm²</strong>
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="font-semibold text-slate-900">Step 2: Axial Clamp Preload Force (F<sub>i</sub>)</p>
              <p className="mt-1 text-slate-600">
                For Class 8.8 steel (d &le; 16 mm), ISO 898-1 proof stress S<sub>p</sub> = 580 MPa. Targeting c = 0.75:
              </p>
              <p className="mt-1 font-mono text-slate-700">
                F<sub>i</sub> = 0.75 · S<sub>p</sub> · A<sub>s</sub> = 0.75 · 580 N/mm² · 84.27 mm² = 36,656.3 N = <strong>36.66 kN</strong>
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="font-semibold text-slate-900">Step 3: Tightening Torque Determination (By Surface Condition)</p>
              <p className="mt-1 text-slate-600">Formula: T = K · F<sub>i</sub> · (d / 1000)</p>
              <ul className="mt-2 space-y-1 font-mono text-slate-700 list-disc list-inside">
                <li>
                  <strong>Uncoated / Black Oxide (K = 0.30):</strong> T = 0.30 · 36,656.3 N · 0.012 m = <strong>131.96 N·m</strong>
                </li>
                <li>
                  <strong>Zinc-Plated / Unknown (K = 0.20):</strong> T = 0.20 · 36,656.3 N · 0.012 m = <strong>87.98 N·m</strong>
                </li>
                <li>
                  <strong>Lubricated (K = 0.18):</strong> T = 0.18 · 36,656.3 N · 0.012 m = <strong>79.18 N·m</strong>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-xs text-slate-700">
            <strong>Engineering Takeaway:</strong> Compared with an uncoated surface (131.96 N·m), lubrication reduces required tightening torque to 79.18 N·m (a 40% reduction) for the exact same 36.66 kN clamping force. These numbers match our reference table and the TORQYX Bolt Calculator engine directly.
          </div>
        </div>
      </section>

      {/* Section 5: Common Pitfalls */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          5 Common Bolted Joint Torque Pitfalls
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="text-xs font-bold text-rose-600">Pitfall 1: Ignoring Surface Condition &amp; K-Factor</span>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Applying uncoated torque specifications (K = 0.30) to lubricated fasteners (K = 0.18) severely over-stresses threads, leading to bolt necking or stripping. Conversely, applying lubricated torque specs to uncoated bolts results in insufficient clamp force and subsequent fatigue loosening.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="text-xs font-bold text-rose-600">Pitfall 2: Operating Outside Torque Wrench Calibration Band</span>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Mechanical click torque wrenches exhibit substantial error (&plusmn;15% to 25%) below 20% of full-scale capacity. Always select tools operating in their certified 20% to 80% range.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="text-xs font-bold text-rose-600">Pitfall 3: Neglecting Joint Embedding and Relaxation</span>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Microscopic surface asperities collapse under compressive contact stress, causing 5% to 15% preload decay within hours after initial assembly. Critical structural joints require multi-stage torque sequences and retightening.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <span className="text-xs font-bold text-rose-600">Pitfall 4: Conflating Coarse and Fine Pitches</span>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Fine pitch threads possess shallower thread depths and higher tensile stress areas (A<sub>s</sub>), demanding higher preload forces and specific tightening torque values compared to coarse threads of the same diameter.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:col-span-2">
            <span className="text-xs font-bold text-rose-600">Pitfall 5: Overlooking Threadlocker Lubrication Effects</span>
            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
              Liquid anaerobic threadlockers (e.g. Loctite) act as lubricants before curing, lowering the effective torque factor to K &approx; 0.16 - 0.18. Using uncoated torque values (K = 0.30) on threadlocked fasteners will dramatically overload the joint.
            </p>
          </div>
        </div>
      </section>

      {/* Section 6: Related Tools and Guides */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
          Related Engineering Calculators and Guides
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href={withLocalePrefix("/tools/bolt-calculator", "en")}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
          >
            <span className="text-xs font-bold text-emerald-700">Interactive Calculator</span>
            <p className="mt-1 text-sm font-semibold text-slate-900">Bolt Preload &amp; Tightening Torque Calculator</p>
            <p className="mt-1 text-xs text-slate-500">
              Compute stress area, 75% / 90% S<sub>p</sub> proof preload ratios, safety factors, and complete calculation breakdown.
            </p>
          </Link>

          <Link
            href={withLocalePrefix("/blog/civata-on-yuku-vdi-2230", "en")}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
          >
            <span className="text-xs font-bold text-blue-700">Engineering Article</span>
            <p className="mt-1 text-sm font-semibold text-slate-900">Bolt Preload &amp; Tightening Torque: VDI 2230 Overview</p>
            <p className="mt-1 text-xs text-slate-500">
              Systematic bolted joint calculation methodology, resilience diagrams, and embedding losses.
            </p>
          </Link>

          <Link
            href={withLocalePrefix("/blog/tork-katsayisi-k-faktoru-nedir", "en")}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
          >
            <span className="text-xs font-bold text-purple-700">Technical Guide</span>
            <p className="mt-1 text-sm font-semibold text-slate-900">What is the Nut Factor (K-Factor)?</p>
            <p className="mt-1 text-xs text-slate-500">
              In-depth breakdown of torque factor, thread friction, and underhead bearing friction models.
            </p>
          </Link>

          <Link
            href={withLocalePrefix("/blog/civata-mukavemet-siniflari-8-8-10-9-12-9", "en")}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
          >
            <span className="text-xs font-bold text-amber-700">Fastener Standards</span>
            <p className="mt-1 text-sm font-semibold text-slate-900">Bolt Property Classes 8.8, 10.9, 12.9 (ISO 898-1)</p>
            <p className="mt-1 text-xs text-slate-500">
              ISO 898-1 tensile strength, proof loads, nut matching, and engineering selection criteria.
            </p>
          </Link>

          <Link
            href={withLocalePrefix("/guides/malzeme-secimi-rehberi", "en")}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
          >
            <span className="text-xs font-bold text-slate-700">Engineering Guide</span>
            <p className="mt-1 text-sm font-semibold text-slate-900">Materials Selection Guide</p>
            <p className="mt-1 text-xs text-slate-500">
              Evaluating yield strength, corrosion resistance, and cost for structural and machine steels.
            </p>
          </Link>

          <Link
            href={withLocalePrefix("/guides/civata-basi-sekilleri-ve-turleri", "en")}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-500 hover:shadow-md"
          >
            <span className="text-xs font-bold text-teal-700">Design Guide</span>
            <p className="mt-1 text-sm font-semibold text-slate-900">Bolt Head Types and Shapes</p>
            <p className="mt-1 text-xs text-slate-500">
              Hexagon head, socket head cap, countersunk, and flanged bolt head geometries and force distribution.
            </p>
          </Link>
        </div>
      </section>
    </article>
  );
}
