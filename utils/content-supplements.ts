import type { Locale } from "@/utils/locale";

type LocalizedSupplement = Partial<Record<Locale, string>>;

const guideSupplements: Record<string, LocalizedSupplement> = {
  "akiskan-dinamigi-temelleri-boru-kanal-akisi": {
    tr: `
## Hesap sonucunu doğrulama

Sonucu tek bir sayı olarak değil, debi-sıcaklık-pürüzlülük senaryosu olarak incele. Debi artışında hız ve lokal kayıplar yükselir; boru çapı değiştiğinde pompa çalışma noktası da değişebilir. Son rapora kullanılan akışkan özelliklerini, boru iç çapını ve lokal kayıp katsayılarını yaz.
`,
  },
  "doner-ekipman-dengeleme-titresim-kontrolu": {
    tr: `
## Ölçümün izlenebilirliği

Titreşim trendi ancak aynı sensör yönü, ölçüm noktası, devir ve yük koşuluyla karşılaştırılırsa anlamlıdır. Dengeleme sonrası ölçümü önceki ölçümle aynı kurulumda tekrarla; rulman, kaplin ve temel gevşekliği için ayrı bir kontrol kaydı tut. Kabul limitini ekipmanın üretici verisi veya bakım standardıyla ilişkilendir.
`,
  },
  "isi-yalitimi-termal-genlesme-rehberi": {
    en: `
## Verification notes

Treat insulation and thermal expansion as one system calculation. Record conductivity at the operating temperature, the boundary temperatures, the restraint condition, and the clearance available for movement. If expansion is restrained, check the resulting force or stress rather than applying a free-expansion formula alone.
`,
    tr: `
## Doğrulama notları

Yalıtım ve termal genleşmeyi tek bir sistem hesabı olarak ele al. Çalışma sıcaklığındaki iletkenliği, sınır sıcaklıklarını, bağlantıların kısıtlama durumunu ve hareket için bırakılan boşluğu kaydet. Genleşme kısıtlanıyorsa yalnızca serbest genleşme formülünü kullanma; oluşan kuvvet veya gerilmeyi de kontrol et.
`,
  },
  "kama-tasarimi-101": {
    tr: `
## Tasarım doğrulaması

Kama tasarımında sürtünme katsayısının temiz, yağlı ve aşınmış yüzeylerde değişebileceğini varsay. Kilitlenme eğilimi ile geri sökme ihtiyacını birlikte değerlendir; yalnızca ideal geometriye göre hesaplanan normal kuvvet gerçek montajı temsil etmeyebilir. Temas yüzeyindeki ezilme ve kenar gerilmesini ayrıca kaydet.
`,
  },
  "makine-ogesi-omru-yorulma-rehberi": {
    tr: `
## Sonuçların sınırı

Yorulma ömrü hesabı yük spektrumuna, yüzey durumuna, çentik etkisine, artık gerilmeye ve çevreye duyarlıdır. Sabit genlikli ideal çevrim, değişken yük ve başlatma-durdurma etkilerini temsil etmeyebilir. Kritik parçalarda hesap sonucu prototip testi, tahribatsız muayene veya saha trendiyle doğrulanmalıdır.
`,
  },
  "pompa-turleri-secim-rehberi": {
    tr: `
## Çalışma noktası doğrulaması

Pompa seçimini yalnızca maksimum debiyle yapma; sistem eğrisi ile pompa eğrisinin kesişimini, verimi, motor gücünü ve minimum sürekli debiyi kontrol et. Viskozite veya sıcaklık değişiyorsa üretici düzeltme katsayılarını kullan. NPSH payı, emiş seviyesi ve filtre kaybı ayrı satırlarda izlenebilir olmalıdır.
`,
  },
  "press-fit-baglantilari-tolerans-secimi": {
    en: `
## Verification notes

A press-fit result depends on tolerance limits, surface roughness, material modulus, temperature, and assembly speed. Use minimum interference for load-transfer verification and maximum interference for hub stress and assembly-damage verification. Record whether the joint is assembled cold, by heating, or by cooling, and validate the actual assembly force on the first article.
`,
    tr: `
## Doğrulama notları

Press-fit sonucu tolerans sınırlarına, yüzey pürüzlülüğüne, elastisite modülüne, sıcaklığa ve montaj hızına bağlıdır. Minimum girişimi yük aktarımı için, maksimum girişimi göbek gerilmesi ve montaj hasarı için kontrol et. Bağlantının soğuk, ısıtılarak veya soğutularak monte edildiğini yaz ve ilk parçada gerçek montaj kuvvetini doğrula.
`,
  },
  "titanyum-alasimlari-rehberi": {
    tr: `
## Seçim ve doğrulama

Titanyum seçiminde özgül dayanım kadar elastisite modülü, yüzey teması, galvanik çift ve işleme ısısı da önemlidir. Alaşım ve ısıl işlem durumunu üretici sertifikasıyla doğrula; genel bir “titanyum” etiketi hesap girdisi için yeterli değildir. Kritik parçada yön, yüzey işlemi ve kaynak prosedürünü izlenebilir tut.
`,
  },
  "tolerans-zinciri-ve-gdt-rehberi": {
    en: `
## Verification notes

Start from the functional requirement and work backward to the dimensions that control it. Compare worst-case and statistical stack-up only when the production distribution and independence assumptions are justified. The drawing should connect each critical tolerance to a datum scheme, a measurement method, and an acceptance decision.
`,
    tr: `
## Doğrulama notları

Önce fonksiyon gereksinimini tanımla, ardından bu gereksinimi kontrol eden ölçülere geri dön. En kötü durum ile istatistiksel tolerans zincirini ancak üretim dağılımı ve bağımsızlık varsayımları doğrulanıyorsa karşılaştır. Çizim, her kritik toleransı datum düzeni, ölçüm yöntemi ve kabul kararıyla ilişkilendirmelidir.
`,
  },
  "yuzey-isleme-yontemleri-rehberi": {
    tr: `
## Kabul planı

Yüzey işlemi seçildikten sonra kaplama veya işlem kalınlığının ölçülere, dişlere ve geçmelere etkisini tolerans zincirine ekle. Temizlik, maskeleme, yapışma, kalınlık ve korozyon testlerini prosesin kabul planında tanımla. Görsel görünüm tek başına koruyuculuk veya yapışma kanıtı değildir.
`,
  },
};

export const getContentSupplement = (type: "blog" | "guides" | "glossary" | "qa", slug: string, locale: Locale) => {
  if (type === "guides") return guideSupplements[slug]?.[locale] ?? "";
  return "";
};
