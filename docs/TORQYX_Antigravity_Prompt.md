# TORQYX — AdSense Hazırlık Görevi (Antigravity Ajan Promptu)

Sen bu repoda (TORQYX, Next.js 16 App Router, TR/EN iki dilli mekanik mühendislik hesaplayıcı sitesi, `torqyx.com`) çalışan kıdemli bir full-stack geliştirici ve teknik editörsün. Site sahibi benim; sen benim elim gibi çalışıyorsun. Amaç: Google AdSense'e 12–16 Ocak 2027'de başvurmadan önce sitedeki içerik, güven (E-E-A-T), navigasyon ve teknik SEO eksiklerini kapatmak.

Aşağıdaki bulgular 29 Kasım 2026'da canlı sitenin sayfa metninden çıkarıldı. Repodaki gerçek duruma göre farklılık olabilir: **her maddeyi önce kodda doğrula, sonra uygula.**

---

## 1. Kesin kurallar (bunlar pazarlık konusu değil)

1. **Hiçbir kişisel bilgi, unvan, deneyim, saha hikâyesi, müşteri adı, test sayısı, tarih veya kaynak uydurma.** Bilmediğin her yere şu formatta yer tutucu bırak: `[DOLDUR: ne gerekiyor — örnek]`. Örnek: `[DOLDUR: yazarın ad-soyadı]`, `[DOLDUR: sahada yaşanmış bir kama kesilmesi vakası, 3–5 cümle]`.
2. "Teknik gözden geçiren" kişi ekleme; ben gerçek bir isim verirsem eklenir.
3. `dateModified` / "son güncelleme" yalnızca içerik gerçekten değiştiyse güncellenir. Toplu tarih basma yok.
4. Arama motorunu veya AdSense incelemesini kandırmaya yönelik hiçbir şey yapma: gizli metin, kullanıcıya farklı / bota farklı içerik, sahte yorum, sahte yazar, yapay zekâ dedektörlerini atlatma hileleri yok. "İnsansı" yazım burada yalnızca **okunur, doğal, mühendisin kendi sesiyle yazılmış metin** demek (bkz. Bölüm 2).
5. Bu aşamada **AdSense reklam birimi (ad unit) kodu ekleme.** Mevcut doğrulama meta etiketi ve `ads.txt` olduğu gibi kalsın.
6. `main` dalında çalışma. `adsense-hazirlik` adında dal aç; her evre ayrı commit(ler) olsun, commit mesajları Türkçe ve açıklayıcı olsun.
7. Her mantık değişikliğinden sonra `npx vitest run` çalıştır; repodaki i18n, encoding ve tool-docs kontrol scriptleri varsa onları da çalıştır. Kırmızı test bırakma.
8. İki dil kuralı: TR'ye eklenen her metin/etiketin EN karşılığı da eklenir (repodaki `Locale` yardımcılarıyla). MDX içinde ters tırnak dışında kaçışsız `<` veya `{` yazma.
9. Bir içeriği silmeden önce mutlaka yönlendirme veya 410 yanıtı kur; kırık iç bağlantı bırakma.

---

## 2. Yazım üslubu ("benim yazmışım gibi")

Yeni yazdığın veya yeniden yazdığın her metinde:

- Ses: Türkiye'de sahada çalışmış bir makine mühendisinin, meslektaşına anlatır gibi sade Türkçesi. Ders kitabı ya da pazarlama broşürü dili değil.
- Kısa ve orta uzunlukta cümleleri karıştır. Paragraf en fazla 3–4 cümle.
- Somut ol: sayı, birim, standart numarası (baskı yılıyla), malzeme adı, boyut. "Önemli", "kritik", "etkili" gibi sıfatlar yerine nedenini yaz.
- Şu kalıpları **kullanma**: "Günümüzde…", "… kritik öneme sahiptir", "Bu rehberde … ele alacağız", "Sonuç olarak", "Özetle", "deterministik altyapı", "şeffaf, tekrarlanabilir ve doğrulanabilir", "mutlak hassasiyet", "yolculuk", "dünyasına dalalım", art arda üçlü sıfat dizileri, her bölüm sonunda tekrar özeti.
- Uzun tire (—) kullanımını azalt; emoji yok; her şeyi madde işaretine çevirme. Akıl yürütme düz yazıyla anlatılır, madde işareti yalnızca gerçekten paralel öğeler için.
- Birinci tekil şahıs ("Ben bu hesabı yaparken…") yalnızca yazar sayfası ve "Sahadan" kutularında, ve yalnızca benim vereceğim gerçek bilgilerle. Bilgi yoksa `[DOLDUR]`.
- Varsayımlar ve sınırlar dürüstçe yazılır ("Bu hesap statik yük içindir; darbeli yükte K_A katsayısını ekleyin.").
- İngilizce sayfalarda aynı kurallar; doğal teknik İngilizce, Türkçeden birebir çeviri kokmasın.

---

## 3. Evre 0 — Keşif ve doğrulama (kod değiştirmeden)

1. Repo yapısını, `config/nav.ts`, `config/routes.ts`, `content/blog`, `content/guides`, `content/glossary`, sitemap ve robots üreten dosyaları, `next.config.*` ve varsa `middleware.ts` dosyalarını incele.
2. Aşağıdaki bulguların her birini repoda doğrula ve `docs/adsense-hazirlik/00-dogrulama.md` dosyasına "Doğrulandı / Farklı / Bulunamadı" diye işaretle.
3. Bu evrenin sonunda kısa bir özet ver ve **devam et** (onay bekleme), ancak bir bulgu repoda temelden farklıysa o maddeyi atla ve raporda belirt.

---

## 4. Evre 1 — Temizlik (hedef: 30 Kasım – 6 Aralık)

**1.1 İçerik planlamasıyla ilgili meta blog yazılarını yayından kaldır**
- `haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris` ve "Mühendislik Hesaplama Süreçleri" başlıklı yazı (slug'ı bul).
- Bu URL'ler 410 Gone dönsün (middleware veya route handler ile), sitemap'ten çıksın, iç bağlantılar temizlensin.
- Kabul: 4 URL 410 dönüyor, sitemap'te yok, sitede bunlara giden link yok.

**1.2 Aynı konudaki ikiz yazıları birleştir**
Çiftler (slug'ları doğrula):
- `darcy-weisbach-denklemi-boru-basinc-kaybi` + `darcy-weisbach-boru-basinc-kaybi`
- `l10-rulman-omru-nedir-nasil-hesaplanir` + `rulman-omru-l10-iso-281`
- `civata-on-yuk-kuvveti-nedir` + `civata-on-yuku-vdi-2230`
- "Cıvata Mukavemet Sınıfları: 8.8, 10.9 ve 12.9" + "ISO 898-1 Cıvata Standartları"
- `excel-mi-torqyx-mi` + `excel-ile-muhendislik-hesabi-yapmanin-7-riski` (ürün tanıtımı dilini çıkar)
- Ayrıca kontrol et: `tolerans-zinciri-ve-gdt-rehberi` ile `tolerans-zinciri-analizi-kotu-durum-ve-rss` çakışıyor mu?

Her çift için: daha güçlü olanı (daha uzun, daha çok iç bağlantı alan) ana sayfa yap; diğerindeki özgün bilgiyi ona taşı; zayıf olanı 301 ile ana sayfaya yönlendir. EN karşılıkları için de aynısı.
- Kabul: her konu için tek URL, 301'ler çalışıyor, birleşmiş metin Bölüm 2 üslubunda.

**1.3 Blog kategorileri**
- 14 kategoriyi, hesaplayıcılarla aynı 5 kategoriye indir: Güç ve Aktarma · Bağlantı Elemanları ve Mukavemet · Akışkanlar ve Isı · İmalat ve Tolerans · Genel / Standartlar.
- "Blog", "Haftalık", "İçerik Yönetimi", "Verimlilik" kategorileri kalksın. Navigasyonda "Blog" adını "Makaleler" yap (URL `/tr/blog/` aynı kalabilir).
- 5'ten az yazısı olan kategori sayfası `noindex`.

**1.4 İnce sayfalar**
- `/tr/tools/gear-design/simulations`: simülasyonlar çalışmıyorsa menüden kaldır ve `noindex` yap. Silme.
- `/community` gibi boş veya çok az içerikli bölümler varsa başvuru dönemi için `noindex` + menüden kaldır.

**1.5 Tutarsızlıkları düzelt**
- Test sayısı tek kaynaktan gelsin (ör. build sırasında vitest çıktısından üretilen bir sabit). Hakkında sayfasındaki "415", "412+" ve dokümandaki "259" ifadeleri bu tek değere bağlansın.
- Hesaplayıcı sayfalarında iki ayrı tarih alanı ("Güncelleme" ve araç dokümantasyon tarihi) var: tek bir "Son güncelleme" alanına indir.
- "Mutlak hassasiyet" gibi abartılı ifadeleri kaldır.
- Hesaplayıcı sayfalarında iki kez görünen araç dokümantasyonu ve "İlgili hesaplayıcılar" bloklarını teke indir.
- Rehberlerdeki KaTeX artıklarını (`mathbf`, `ll`, `implies` düz metin olarak görünüyorsa) düzelt; tüm rehberlerde formüllerin doğru render edildiğini kontrol et.

---

## 5. Evre 2 — Kimlik ve güven (hedef: 7–13 Aralık)

**2.1 Yazar sayfası** — `/tr/yazar/[slug]` ve `/en/author/[slug]`
- Alanlar: ad-soyad, fotoğraf, eğitim, uzmanlık alanları, deneyim yılı, çalıştığı sektörler, LinkedIn, kısa biyografi, yazdığı içeriklerin listesi.
- Tüm alanlar `[DOLDUR]` yer tutucusu olarak gelsin; veriyi tek bir yapılandırma dosyasından (`config/authors.ts`) okusun.
- `Person` JSON-LD (`sameAs`: LinkedIn).

**2.2 Yazar satırı ve güncelleme tarihi**
- Tüm rehber, makale ve hesaplayıcı sayfalarında başlığın altında: yazar adı (yazar sayfasına link), yayın tarihi, son güncelleme tarihi.
- Mevcut "Bağımsız Makine Mühendisi / Geliştirici" ibaresi bu bileşenle değişsin.
- `Article` JSON-LD: `author`, `datePublished`, `dateModified`.

**2.3 Editoryal politika** — `/tr/editoryal-politika`, `/en/editorial-policy`
- İçerik: kim yazar, hesaplar nasıl doğrulanır (vitest altın test vakaları, standart referansları), yapay zekâ araçları nasıl kullanılır ve insan kontrolü nasıl yapılır, hata bildirimi ve düzeltme süreci, güncelleme sıklığı.
- Yapay zekâ kullanımıyla ilgili cümleler `[DOLDUR: benim gerçek sürecim]` ile işaretlensin, onaylamam için.

**2.4 Hakkında sayfasını yeniden yaz**
- Soyut pazarlama dilini çıkar. Sitenin neden var olduğunu, kimin yaptığını (yazar sayfasına link), neyi yapıp neyi yapmadığını, sınırlarını sade dille anlat.

**2.5 İletişim**
- E-posta tek bir yapılandırma değerinden gelsin; değer `[DOLDUR: info@torqyx.com]` olsun (Gmail adresi yerine kurumsal e-posta).
- Sorumlu kişi adı ve şehir için yer tutucu.

**2.6 Gizlilik politikası**
- "Son güncelleme" tarihi ekle.
- KVKK ve GDPR başlıklı ayrı bir bölüm, veri sorumlusu (`[DOLDUR]`).
- Google reklam ayarları bağlantısı: https://adssettings.google.com ve Google'ın iş ortağı siteleri sayfası: https://policies.google.com/technologies/partner-sites
- Hukuki metinler hukuk danışmanı kontrolü için `[KONTROL]` notuyla işaretlensin.

**2.7 Her sayfaya "Hata bildir" bağlantısı** (iletişim formuna, sayfa URL'si ön doldurulmuş olarak). Changelog sayfasının EN sürümünü oluştur.

---

## 6. Evre 3 — İçerik ve teknik SEO (hedef: 14–27 Aralık)

**3.1 Rehberleri güçlendir** (önce en çok iç bağlantı alan 10 rehber)
- Her rehbere en az 2 teknik çizim. Tercihen repodaki SVG yaklaşımıyla, bağımlılık eklemeden React SVG bileşeni olarak (`components/content/diagrams/`); alt metinleri TR/EN.
- Her rehbere "Sahadan" kutusu bileşeni: içerik `[DOLDUR: gerçek vaka]`.
- Kaynak listesi: standartları baskı yılıyla yaz (ör. ISO 281:2007, DIN 6885-1:1968). Yılından emin olmadığın standartta `[KONTROL: baskı yılı]` bırak, uydurma.
- Örnek hesaplar rehberin kendi uyarılarıyla çelişmesin (ör. kama rehberindeki örnek, rehberin uyardığı K_A dinamik katsayısını kullanmıyor; düzelt).
- Görünür SSS ile FAQ yapılandırılmış verisi birebir eşleşsin.
- Metni Bölüm 2 üslubuna göre gözden geçir; anlamı ve teknik doğruluğu değiştirme.

**3.2 Çok dilli yapı**
- EN sayfalardaki Türkçe slug'ları İngilizceye çevir (ör. `/en/guides/kama-tasarimi-101` → `/en/guides/parallel-key-design`); eski EN URL'leri 301.
- hreflang çiftlerini yalnızca karşılığı gerçekten olan sayfalar için üret; `x-default` ekle.
- `/en` sayfalarında `<html lang="en">` sunucuda doğru basılsın.
- Sözlüğün EN sürümünü oluştur ya da TR-only sayfalarda hreflang üretme. Sözlük terim sayısını sitede ve dokümanda gerçek sayıya eşitle.

**3.3 Sitemap ve robots**
- Sitemap'i dile göre böl (`sitemap-tr.xml`, `sitemap-en.xml`, bir sitemap index).
- `lastmod` gerçek değişiklik tarihinden gelsin (frontmatter `updatedAt` veya içerik dosyasının son git commit tarihi). Hesaplayıcı sayfalarına da `lastmod` ekle.
- 410/301/noindex sayfaları sitemap'te olmasın.
- `robots.txt`: `Host:` satırını kaldır. `/tr/materials/` ve `/en/materials/` engelini incele. Bu dizine iç bağlantı varsa ya engeli kaldırıp sayfaları zenginleştir ya da bağlantıları kaldır. Hangisini seçtiğini raporda gerekçesiyle yaz.

**3.4 Navigasyon** (`config/nav.ts`)
Üst menü: Hesaplayıcılar · Rehberler · Referans (Referans Tabloları, Sözlük, SSS) · Makaleler · Kurumsal (Hakkımızda, Yazarlar, Metodoloji, Editoryal Politika, İletişim).
Altbilgi: Gizlilik · Çerez Politikası · Kullanım Şartları · Sorumluluk Reddi · Site Haritası · Editoryal Politika.
Her kategori hub sayfası (`/tr/tools/power-drives` vb.) o kategorinin hesaplayıcılarını, rehberlerini ve makalelerini tek yerde toplasın ve en az 300 kelimelik özgün giriş metni olsun (Bölüm 2 üslubu).

**3.5 Referans tablosu sayfaları** (`data/reference` verisinden, indekslenebilir HTML tablolar)
- Yapı çeliklerinin ve makine çeliklerinin mekanik özellikleri (S235, S355, C45, 42CrMo4 vb.)
- Metrik diş ölçüleri (ISO 261/724: kaba/ince hatve, gerilme alanı)
- ISO VG viskozite sınıfları
- Her tabloda veri kaynağı ve standart; kaynağı repoda yoksa `[KONTROL: kaynak]`. Değer uydurma.

**3.6 Yapılandırılmış veri**
- Site geneli: `Organization` + `WebSite`.
- Tüm sayfalarda `BreadcrumbList`.
- Hesaplayıcılarda `WebApplication`.
- Yapılandırılmış veri yalnızca sayfada görünen bilgiyi işaretlesin.

**3.7 Performans**
- Framer Motion ve Chart.js yalnızca gereken sayfalarda yüklensin (dinamik import).
- Görsellerde `width`/`height` veya `next/image` kullan.
- İleride reklam gelecek alanlar için şimdiden CLS'ye yol açmayacak sabit yükseklikli kapsayıcı bileşeni hazırla (`components/ads/AdSlot.tsx`), ama içine reklam kodu koyma ve henüz hiçbir sayfaya ekleme.

---

## 7. Evre 4 — Yeni içerik taslakları (hedef: 28 Aralık – 11 Ocak)

- Türkçe uzun kuyruk sorgular için 10 içerik **taslağı** hazırla (`content/drafts/`, yayınlanmamış). Örnek konular: "M12 10.9 cıvata sıkma torku kaç Nm", "6205 rulman L10 ömrü hesap örneği", "DN50 boruda basınç kaybı örneği", "H7/g6 geçme toleransı nedir", "42CrMo4 mi C45 mi: mil malzemesi seçimi".
- Her taslakta: ilgili hesaplayıcıyla çözülmüş özgün bir örnek (sayılar repodaki hesap fonksiyonlarıyla üretilsin ve test edilsin), bir tablo, bir çizim yeri, `[DOLDUR: sahadan not]`, kaynaklar.
- Bunları ben okuyup düzenledikten sonra haftada 2–3 tane yayınlayacağım. Sen yayın tarihlerini toplu atama.

---

## 8. Senin yapmayacağın, bana bırakacağın işler

Bunları raporun sonunda "Senin yapman gerekenler" listesi olarak ver:
- Yazar adı, fotoğrafı, biyografisi, LinkedIn bağlantısı, "Sahadan" vakaları ve tüm `[DOLDUR]` alanları
- Kurumsal e-posta kurulumu (alan adı e-postası)
- AdSense panelinde "Gizlilik ve mesajlaşma" ile Google sertifikalı CMP kurulumu ve AB VPN'i ile testi
- Search Console kontrolleri: dizin kapsamı, manuel işlem, güvenlik sorunları, sitemap gönderimi
- PageSpeed Insights mobil ölçümü (hedef: LCP < 2,5 sn, INP < 200 ms, CLS < 0,1)
- Hukuki metinlerin son kontrolü
- Taslakların okunup yayınlanması ve AdSense başvurusu

---

## 9. Teslim formatı

Her evre sonunda şu formatta kısa bir rapor ver:
1. Yapılanlar (dosya yolu + bir satır)
2. Kurulan yönlendirmeler (eski URL → yeni URL, 301/410)
3. Bırakılan `[DOLDUR]` / `[KONTROL]` yerleri (dosya + satır)
4. Test sonucu (`npx vitest run` özeti)
5. Doğrulayamadığın veya bilerek atladığın maddeler ve nedeni

En sonda tüm `[DOLDUR]` ve `[KONTROL]` yerlerini tek bir listede `docs/adsense-hazirlik/doldurulacaklar.md` dosyasına yaz. Ben bunları doldurmadan dal `main`'e birleştirilmeyecek.

Başla: Evre 0.
