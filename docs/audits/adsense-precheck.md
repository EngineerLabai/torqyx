# TORQYX — AdSense Öncesi Tam Site Kalite Taraması ve Mekanik Düzeltme Raporu

Tarih: 13 Aralık 2026  
Ortam: `npm run build` + `npm run start` üzerinde Playwright (Chromium, `390x844` mobil ve `1280x800` masaüstü doğrulama)  
Kapsam: `/tr`, `/en`, `sitemap-tr.xml` + `sitemap-en.xml`, ana menü/footer bağlantıları ve taranan sayfalardan ulaşılan tüm iç bağlantılar.

## 1. Tarama Özeti

- **Toplam taranan sayfa:** 1.094
  - **İndekslenebilir (HTTP 200, `noindex` değil):** 1.056
  - **`noindex` (yine de taranıp ayrı işaretlenen):** 38 (`/tr/standards`, `/en/standards`, `/tr/request-tool` vb., `/tr|en/projects`, `/tr|en/fixture-tools/*`, `/tr|en/quality-tools/*`, `/tr|en/tools/*/report`, `/tr|en/tools/gear-design/calculators`, `/tr|en/tools/gear-design/simulations`)
- **Küçük sabit düzeltmeler (Görev 3):**
  1. `utils/tool-feature-list.ts`: `pushUnique()` içine tam referans alt dizge kontrolü (`containsWholeReference`) eklenerek `bolt-calculator` `featureList` alanındaki tekrarlı `"Shigley's Mechanical Engineering Design"` girişi kaldırıldı ve tüm araçların referans listeleri tekilleştirildi.
  2. `messages/tr.json`: `pages.materials.detail.useSanity` değeri `"Mühendislik Kontrol aracında kullan"` olarak güncellendi.
  3. `app/hakkinda/page.tsx`, `app/metodoloji/page.tsx`, `app/editoryal-politika/page.tsx`, `app/iletisim/page.tsx`, `lib/llms.ts`: Hakkında, Metodoloji, Editoryal Politika ve İletişim meta açıklamaları (TR/EN) ile `llms.txt` açıklamalarından onaylanmamış `"doğrulama süreci"`, `"verification process"`, `"formula verification"`, `"formül doğrulama"` ifadeleri çıkarıldı; test sayıları `VERIFIED_TEST_COUNT` sabitinden okundu.

## 2. Kategori Özeti (a–i)

| Kategori | Açıklama | Bulunan | Düzeltilen | Raporlanan (Düzeltilmedi) |
| --- | --- | --- | --- | --- |
| **a** | 4xx/5xx yanıtlar ve 2+ adım yönlendirme zincirleri | 0 adet 4xx/5xx, 0 adet 2+ adım zincir; 1 adet iç 1-adımlı yönlendirme (`/tr/referans` → `/tr/reference#...`) | 1 (iç link doğrudan `/tr/referans#...` hedefine güncellendi) | 0 |
| **b** | Kırık iç bağlantılar ve kırık görseller (HTTP >= 400) | 0 adet kırık iç link; 0 adet HTTP >= 400 görsel (`390px` altında `torque-power` gizli/lazy görselleri masaüstünde doğrulandı) | 0 | 0 |
| **c** | Yer tutucu / yarım içerik / boş başlıklar | 0 adet yer tutucu (`yakında`, `coming soon`, `TODO`, `TBD`, `lorem`, `"test"` başlık); 4 sayfada Chart.js `<canvas>` içeren `H2:Grafik`/`H2:Chart` yanlış pozitifi | 0 | 0 |
| **d** | H1 yok (`0`) veya birden fazla H1 (`> 1`) | 2 adet `noindex` sayfa (`h1Count: 0`): `/tr/tools/sanity-check/report`, `/en/tools/sanity-check/report` | 2 (`!session` dalına `<h1>` eklendi) | 0 |
| **e** | `<main>` içinde 200 kelimenin altındaki indekslenebilir sayfalar | 17 benzersiz yol (`420` URL; 403 tanesi `/tr|en/iletisim?subject=bug&page=...` parametreli kopyalar) | 0 (içerik yazılmadı) | 17 benzersiz yol |
| **f** | Dil sızıntıları (TR'de EN cümle / EN'de TR cümle) | 6 gerçek vaka grubu (7 URL); `Wöhler`, `für`, `Türkiye` gibi özel adlar yanlış pozitif olarak elendi | 6 vaka grubu (tüm gerçek sızıntılar) | 0 |
| **g** | `390px` genişlikte yatay taşma (`scrollWidth > innerWidth`) | 2 sayfa: `/tr/tools/tolerance-lab` (`770/390`), `/en/tools/tolerance-lab` (`739/390`) | 2 (her ikisi `390/390` oldu) | 0 |
| **h** | Konsol ve çalışma zamanı hataları | Paralel taramada 6 worker yükünden 429; `/tr/tools/production-project` üzerinde 1 kez React `#418` gözlendi (tekil doğrulamada `0` hata) | 0 (kaynak belirlenemedi / tekil tekrarda oluşmadı) | 1 (izlenmeli) |
| **i** | İçerik görsellerinde eksik veya boş `alt` metni | 0 sayfa (`alt` niteliği olmayan veya `<main>` içinde boş `alt` taşıyan içerik görseli yok) | 0 | 0 |

## 3. Ayrıntılı Bulgular, Düzeltmeler ve Raporlananlar

| Kategori | URL / Kapsam | Bulgu | Durum |
| --- | --- | --- | --- |
| **a** | `/tr/referans` (`components/reference/ReferenceHubNavigator.tsx`, `utils/locale-path.ts`) | Tabloya geçiş linki `#hash` içerdiği için `localePath` eşleşmesi çalışmıyor, `/tr/reference#...` üretip `/tr/referans`'a 308 atıyordu. | **Düzeltildi** (`localePath` query ve `#hash` ayırıp yeniden ekleyecek şekilde güncellendi) |
| **b** | `/en/tools/torque-power` (`390px` vs `1280px`) | `390px` taramada `loading="lazy"` olan `fea.webp` ve `exploded-view.webp` mobil düzende gizli konteynerde kaldığından yüklenmedi (`complete: false`, HTTP 4xx yok). `1280x800` masaüstünde her iki görsel de `complete: true`, `naturalWidth: 550` doğrulandı. | **Bilgi amaçlı raporlandı** |
| **d** | `/tr/tools/sanity-check/report` (`noindex`), `/en/tools/sanity-check/report` (`noindex`) | Oturum yokken (`!session`) oturum uyarısı kartı `<h1>` içermiyordu (`h1Count: 0`). | **Düzeltildi** (`app/(tools)/tools/sanity-check/report/page.tsx` içine `<h1>` eklendi, TR/EN `h1Count: 1` doğrulandı) |
| **e** | 17 benzersiz indekslenebilir yol (`< 200` kelime) | Açıklayıcı metni `<main>` içinde 200 kelimenin altında kalan indekslenebilir sayfalar (kurallar gereği yeni metin eklenmedi): aşağıda tam tablo. | **Raporlandı** |
| **f** | `/tr/tools/basic-engineering` | `tools/basic-engineering/copy.ts` dosyasında `tr: BASIC_ENGINEERING_BASE` verildiği için tüm arayüz/sonuç/görsel etiketleri İngilizceydi. | **Düzeltildi** (`BASIC_ENGINEERING_TR` eklendi) |
| **f** | `/en/tools/torque-power`, `/en/tools/torque-power/report` (`noindex`) | `tools/registry.ts` içindeki `torquePowerTool` girdi etiketleri, yardım metinleri, hata ve grafik eksen etiketleri yalnızca Türkçe idi. | **Düzeltildi** (`tools/registry.ts`, `components/tools/GenericToolPage.tsx`, `app/(tools)/tools/[...slug]/page.tsx`) |
| **f** | `/en/guides/bolt-head-styles-and-types` | SVG diyagramında `Altıköşe / Hex`, `İmbus / Socket`, `Havşa / CSK`, `Flanşlı` Türkçe etiketleri `isTr` koşulu olmadan basılıyordu. | **Düzeltildi** (`components/content/diagrams/ToleranceFastenerDiagrams.tsx`) |
| **f** | `/en/guides/pump-types-selection-guide` | SVG diyagramında `Düşük pulsasyon` Türkçe etiketi `isTr` koşulu olmadan basılıyordu. | **Düzeltildi** (`components/content/diagrams/SecondaryFluidsThermalDiagrams.tsx`) |
| **f** | `/en/tools/bolt-calculator/guide`, `/en/tools/pipe-pressure-loss/guide` | JSON-LD `BreadcrumbList` 3. öğesinde araç adı TR `guide.tool.title` olarak basılıyordu. | **Düzeltildi** (`app/(tools)/tools/[...slug]/page.tsx` içinde `getToolCopy(guide.tool, locale).title` kullanıldı) |
| **g** | `/tr/tools/tolerance-lab`, `/en/tools/tolerance-lab` | `min-w-[760px]` tablo ve `position: static` `<th>` içindeki `position: absolute` `<span className="sr-only">` öğeleri 390 px'te `770px` / `739px` yatay taşmaya yol açıyordu. | **Düzeltildi** (`components/tools/ToleranceLabWorkspace.tsx` tablo sarmalayıcısına ve `<th>` hücresine `relative`, `components/layout/SiteShell.tsx` `<main>` alanına `min-w-0 flex-1 overflow-x-clip` eklendi; TR/EN `390/390` doğrulandı) |
| **h** | `/tr/tools/production-project` | 6 paralel tarayıcılı tam taramada bir kez `Minified React error #418` görüldü; `next dev` ve `next start` tekil doğrulamalarında `pageErrors: []` çıktı. | **Raporlandı** (izlenmeli) |
| **ek / SEO** | `/tr/standards/fits`, `/tr/standards/fluids`, `/tr/standards/materials` (ve `/en` karşılıkları) | `config/indexing.ts` içinde `indexStandards = false` ve `/tr/standards` kökünde `noindex` olmasına karşın alt standart sayfaları (`fits`, `fluids`, `materials`) `noindex` taşımıyor (menüde ve sitemap'te yok). | **Raporlandı** (karar bekleyen) |

## 4. 200 Kelimenin Altındaki İndekslenebilir Sayfalar

| URL | `<main>` Kelime Sayısı | Menü / Footer Erişimi | Not |
| --- | --- | --- | --- |
| `/tr/materials` | 12 | Footer / iç link | Malzeme kütüphanesi filtreli arama kabuğu; detay sayfaları eşik altıysa `noindex` |
| `/en/materials` | 13 | Footer / iç link | İngilizce malzeme kütüphanesi filtre kabuğu |
| `/tr/tools` | 14 | Menü | İnteraktif araç kataloğu dizini |
| `/tr/iletisim` | 96 | Menü + Footer | İletişim formu sayfası (`?subject=bug&page=...` parametreli kopyalar da 96 kelime; `noindex` veya parametresiz canonical incelenmeli) |
| `/tr/changelog` | 97 | Footer / iç link | Sürüm günlüğü |
| `/en/contact` | 99 | Menü + Footer | İngilizce iletişim formu sayfası (`?subject=bug&page=...` kopyaları da 99 kelime) |
| `/en/changelog` | 100 | Footer / iç link | İngilizce sürüm günlüğü |
| `/en/reference/metric-thread-dimensions-table` | 117 | Referans merkezi | Ağırlıklı tablo verisinden oluşan referans sayfası |
| `/tr/referans/metrik-dis-olculeri-tablosu` | 124 | Referans merkezi | Ağırlıklı tablo verisinden oluşan referans sayfası |
| `/en/reference/steel-mechanical-properties-table` | 126 | Referans merkezi | Ağırlıklı tablo verisinden oluşan referans sayfası |
| `/tr/referans/celik-mekanik-ozellikleri-tablosu` | 134 | Referans merkezi | Ağırlıklı tablo verisinden oluşan referans sayfası |
| `/tr/standards/fluids` | 143 | Standartlar içi | `indexStandards = false` olmasına karşın `noindex` değil |
| `/en/standards/fluids` | 150 | Standartlar içi | `indexStandards = false` olmasına karşın `noindex` değil |
| `/tr/editoryal-politika` | 178 | Footer | Kısa editoryal politika özeti |
| `/tr/standards/materials` | 194 | Standartlar içi | `indexStandards = false` olmasına karşın `noindex` değil |
| `/en/editorial-policy` | 195 | Footer | Kısa editoryal politika özeti |
| `/tr/blog?category=Genel+%2F+Standartlar` | 198 | Blog kategori filtresi | Filtrelenmiş kategori görünümü (`/tr/blog` ana sayfası 1.455 kelime) |

## 5. Menüden Kaldırılan veya `noindex` Yapılan Sayfalar

- Menüden veya footer'dan ulaşılan hiçbir sayfada `"yakında"`, `"TODO"`, boş veya yarım içerik bulunmadığı için menü/footer bağlantısı kaldırılmadı ve ek `noindex` uygulanmadı.

## 6. Çalıştırılan Doğrulama Komutları

- `npx vitest run` → 50 dosya, 494 test geçti.
- `npm run type-check` → hatasız geçti.
- `npm run lint` → 0 uyarı, hatasız geçti.
- `npm run check:leaks` → 0 sorun, hatasız geçti.
- `npm run build` → 971 statik/dinamik yol derlendi, prebuild kapıları (`test-stats`, `check-assets`, `check-i18n`, `check-content-locales`, `check-content-leaks`, `check-text-encoding`, `check-secrets`, `check-quality-gates`, `check-tool-docs`, `check-featured-docs`) geçti.
- `next start -p 3208` Playwright hedef doğrulaması (`verify-fixes.mjs`, 22 yol, `390x844`): Tümünde HTTP 200, `h1Count: 1`, `overflow: false` (`scrollW: 390`), `hasRefTrBug: false`, `pageErrors: []`, `failedAssets: []`.
