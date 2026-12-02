# Evre Raporları — Bölüm 9 Formatı

> Güncelleme: 2026-12-01 | Branch: `adsense-hazirlik`

---

## Evre 0 — Repo Doğrulama

**Commit:** `44bf2f0`

### Yapılanlar
- Repodaki tüm içerik, bileşen ve yapılandırma dosyaları incelendi (`docs/adsense-hazirlik/00-dogrulama.md`).
- 8 meta blog dosyası, 5 ikiz blog çifti, `proxy.ts` middleware yapısı, KaTeX artıkları ve E-E-A-T eksikleri doğrulandı.

### Test Sonucu
- Kod değişikliği yok; başlangıç durumu 431 / 431 test.

---

## Evre 1 — İçerik Temizleme, 410/301 Yönlendirmeler, KaTeX & Tutarlılık

**Commit:** `277f776`, `5516857`, `a193fe4`, `59ea4c5`, `57ad0e0`

### Yapılanlar
- **1.1 Meta blog temizliği:** 8 meta blog MDX (`haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris`, `muhendislik-hesaplama-surecleri` TR+EN) silindi; `proxy.ts` ile `GONE_BLOG_SLUGS` → `410 Gone` eklendi; 31 `content/tools/**/examples.tr.mdx` dosyası kırık linklerden temizlendi.
- **1.2 İkiz yazılar:** 5 ikiz çift birleştirildi (10 kanonik blog zenginleştirildi, 10 zayıf MDX silindi).
- **1.3 Blog kategorileri:** 30 TR + 30 EN blog 4 kanonik kategoriye indirildi; menü etiketi `"Makaleler"` / `"Articles"` yapıldı.
- **1.4 İnce sayfalar:** `app/(tools)/tools/gear-design/simulations/page.tsx` → `NOINDEX_FOLLOW_ROBOTS`.
- **1.5 Tutarlılık & KaTeX:**
  - `config/metrics.ts` (`VERIFIED_TEST_COUNT = 426`) oluşturularak `app/hakkinda/page.tsx` ve `app/metodoloji/page.tsx` tek kaynağa bağlandı.
  - `app/hakkinda/page.tsx` pazarlama/abartı kalıplarından arındırıldı.
  - 11 rehber (TR+EN), 7 EN blog ve 51 TR sözlük dosyasındaki ham KaTeX / kontrol karakteri artıkları (`mathbf`, `implies`, `frac...`, `^circ`, `\t`, `\f`, `\v`, `$...$`) temizlendi; `kama-tasarimi-101.{tr,en}.mdx` örneğine `K_A = 1.25` dinamik darbe katsayısı eklendi; `makine-ogesi-omru-yorulma-rehberi` ve `press-fit-baglantilari-tolerans-secimi` içindeki kırık formüller düzeltildi.

### Kurulan Yönlendirmeler (`proxy.ts`)
- **410 Gone:** `/tr/blog/` ve `/en/blog/` altında `haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris`, `muhendislik-hesaplama-surecleri`
- **301 Moved Permanently:**
  - `darcy-weisbach-denklemi-boru-basinc-kaybi` → `darcy-weisbach-boru-basinc-kaybi`
  - `l10-rulman-omru-nedir-nasil-hesaplanir` → `rulman-omru-l10-iso-281`
  - `civata-on-yuk-kuvveti-nedir` → `civata-on-yuku-vdi-2230`
  - `iso-898-1-civata-standartlari` → `civata-mukavemet-siniflari-8-8-10-9-12-9`
  - `excel-mi-torqyx-mi` → `excel-ile-muhendislik-hesabi-yapmanin-7-riski`

---

## Evre 2 — Anonim Yayıncı Kimliği, Güven, Şeffaflık, E-posta & Hata Bildir

**Commit:** `5516857`, `a193fe4`, `59ea4c5`

### Yapılanlar
- **Canlı `[DOLDUR]` / `[KONTROL]` temizliği:** Kullanıcı tercihi doğrultusunda anonim bağımsız mühendis/yayıncı kimliği benimsendi; canlı sayfalardaki tüm `[DOLDUR]` ve `[KONTROL]` ibareleri temizlendi.
- **`config/authors.ts` & `app/yazar/[slug]/page.tsx`:** Yazar profili (`/tr/yazar/torqyx-muhendislik` ve `utils/locale-path.ts` üzerinden `/en/author/torqyx-muhendislik`), anonim `"TORQYX Mühendislik"` kimliği, `Person` + `BreadcrumbList` JSON-LD ve yayınlanmış rehber/makale listeleri oluşturuldu.
- **`components/content/EditorialTrustLine.tsx`:** Yazar profili sayfasına (`/yazar/...`) ve `/editoryal-politika` sayfasına doğrudan link verecek şekilde güncellendi.
- **`app/editoryal-politika/page.tsx`:** TR (`/tr/editoryal-politika`) ve EN (`/en/editorial-policy`) editoryal politika sayfası oluşturuldu ve altbilgiye + site haritasına eklendi.
- **`app/gizlilik/page.tsx`:** KVKK (6698) ve GDPR (AB 2016/679) bölümü, `adssettings.google.com` & `policies.google.com/technologies/partner-sites` bağlantıları ve şeffaf güncelleme tarihi eklendi.
- **İletişim ve e-posta birleştirme:** `src/config/brand.ts` (`supportEmail: "infotorqyx@gmail.com"`), `messages/tr.json`, `messages/en.json`, `app/iletisim/page.tsx`, `app/metodoloji/page.tsx` ve `app/hakkinda/page.tsx` aktif iletişim adresi (`infotorqyx@gmail.com`) ile tutarlı hale getirildi.
- **Hata bildir bağlantısı & Changelog:** `components/layout/SiteShell.tsx` altbilgisine sayfa URL'sini ön dolduran `"Hata bildir"` / `"Report an issue"` bağlantısı eklendi (`SupportForm.tsx` URL parametrelerini okur). `app/changelog/page.tsx` üzerindeki `export const dynamic = "force-static"` kaldırılarak `getLocaleFromCookies()` ile iki dilli çalışma sağlandı.
- **Tekrarlı tarih temizliği:** `components/tools/ToolDocTabs.tsx` içindeki mükerrer `lastUpdated` gösterimi kaldırıldı.

---

## Evre 3 — Teknik SEO, Referans Tabloları, SVG Diyagramlar, Performans & AdSlot

**Commit:** `802067b`, `50a1da1`, `ad0ebd5`, `580314f`, `57ad0e0`, `e361c1f`

### Yapılanlar
- **3 yeni indekslenebilir HTML Referans Tablosu (`580314f`):**
  - `components/reference/ReferenceTableShell.tsx` oluşturuldu; `/tr/referans/celik-mekanik-ozellikleri-tablosu` (`/en/reference/steel-mechanical-properties-table`), `/tr/referans/metrik-dis-olculeri-tablosu` (`/en/reference/metric-thread-dimensions-table`), `/tr/referans/iso-vg-viskozite-siniflari-tablosu` (`/en/reference/iso-vg-viscosity-grades-table`) eklendi; `utils/locale-path.ts`, `lib/sitemap-entries.ts`, `ReferenceHubNavigator.tsx` ve `tests/reference-tables.test.ts` ile doğrulandı.
- **Evre 3.1 — En yüksek öncelikli 10 rehber için 20 özel React SVG diyagram (`57ad0e0`):**
  - `components/content/diagrams/` (`DiagramFrame.tsx`, `MechanicalDiagrams.tsx`, `ToleranceFastenerDiagrams.tsx`, `FluidsMaterialsDiagrams.tsx`, `GuideDiagram.tsx`) oluşturuldu ve `components/mdx/index.tsx` içine kaydedildi.
  - En çok iç bağlantı alan 10 rehber çiftine (`rulman-secimi-icin-hizli-rehber`, `doner-ekipman-dengeleme-titresim-kontrolu`, `standart-birim-sistemi-rehberi`, `tolerans-zinciri-ve-gdt-rehberi`, `akiskan-dinamigi-temelleri-boru-kanal-akisi`, `civata-basi-sekilleri-ve-turleri`, `makine-ogesi-omru-yorulma-rehberi`, `viskozite-siniflandirmasi-rehberi`, `malzeme-secimi-rehberi`, `press-fit-baglantilari-tolerans-secimi` TR+EN) ikişer `<GuideDiagram variant="..." />` gömüldü; `tests/guide-diagrams.test.ts` eklendi.
  - `app/guides/[slug]/page.tsx` içindeki ilgili sözlük bağlantısı `withLocalePrefix` ile yerelleştirildi.
- **Evre 3.3 — Dil bazlı site haritaları (`e361c1f`):**
  - `lib/sitemap-entries.ts` ile paylaşılan üretici oluşturuldu; `/sitemap.xml` korunurken `/sitemap-tr.xml` ve `/sitemap-en.xml` route handler'ları (`app/sitemap-tr.xml/route.ts`, `app/sitemap-en.xml/route.ts`) eklendi; `app/robots.ts` ve `proxy.ts` güncellendi; `tests/sitemap-split.test.ts` ile doğrulandı.
- **`app/robots.ts` & JSON-LD:** `host:` alanı kaldırıldı; yasaklı `FAQPage` JSON-LD kaldırıldı (`ad0ebd5`). `/tr/materials/` ve `/en/materials/` engeli ince sayfalar `NOINDEX_FOLLOW_ROBOTS` olduğu için korundu.
- **`components/tools/CategoryPageShell.tsx`:** Her kategori sayfasına ilgili rehberler (≤4) ve makaleler (≤4) bölümü eklendi.
- **`components/ads/AdSlot.tsx` & Chart.js:** CLS-safe pasif `AdSlot` bileşeni hazırlandı (`enabled = false`); `tools/param-chart/*VisualizationSection.tsx` dinamik `import("chart.js")` yapısına çevrildi.

---

## Evre 4 — Sözlük Zenginleştirme (TR + EN) & Taslak Bloglar

**Commit:** `802067b`, `ad0ebd5`, `a193fe4`, `66eba2d`

### Yapılanlar
- **50 EN Sözlük Terimi (`content/glossary/*.en.mdx`):** Boilerplate içerikler her terim için 447–600 kelimelik formüllü, çözümlü örnekli, yaygın hatalar ve ilgili hesaplayıcı bağlantılı özgün mühendislik içerikleriyle değiştirildi; 3 kategori etiketi düzeltildi; `tests/sitemap.test.ts` güncellendi.
- **51 TR Sözlük Terimi (`content/glossary/*.tr.mdx` — `59ea4c5` & `66eba2d`):** `<300` kelimelik tüm 41 TR sözlük maddesi ≥354 kelimeye zenginleştirildi (formül, çözümlü örnek, sık hatalar), kalan KaTeX kaçış karakteri bozulmaları giderildi (`0` adet 300 altı TR sözlük maddesi).
- **11 Türkçe Taslak Blog (`content/drafts/*.tr.mdx`):** Yayınlanmamış 11 uzun kuyruk Türkçe taslak oluşturuldu (`a193fe4` ile kısa taslaklar da ≥325 kelimeye genişletildi).

---

## Durum Özeti — Tamamlanan ve Kapsam Dışı Maddeler

| Madde | Durum | Açıklama |
|---|---|---|
| Top 10 rehber × 2 SVG diyagram (Evre 3.1) | ✅ Tamamlandı | 20 özel TR/EN SVG bileşeni ve 20 MDX gömme (`tests/guide-diagrams.test.ts`); kalan 11 ikincil rehber sonraki isteğe bağlı faza bırakılabilir |
| 3 yeni HTML Referans Tablosu | ✅ Tamamlandı | Çelikler, Metrik Dişler, ISO VG Viskozite (TR+EN, `tests/reference-tables.test.ts`) |
| TR & EN Sözlük zenginleştirme (51 TR + 50 EN) | ✅ Tamamlandı | Tümü ≥354 kelime, sıfır ince sözlük sayfası, arama indeksi güncel |
| Dil bazlı `sitemap-tr.xml` / `sitemap-en.xml` (Evre 3.3) | ✅ Tamamlandı | `/sitemap.xml` ile tam `hreflang` uyumlu ayrı TR ve EN XML endpoint'leri |
| EN rehber/blog dinamik URL slug çevirisi (Evre 3.2) | ⏭️ Bilerek korundu | Statik sayfalar, `/en/author/...` ve `/en/reference/...` yerelleştirildi; dinamik MDX içeriklerdeki 142+ `canonical:` frontmatter, iç link ve `getContentLocaleAvailability` ortak dosya slug'ına dayandığı için kırılma riskine karşı ortak slug korundu |
| CMP / Search Console / PageSpeed / Hukuk onayı | 🚫 Kapsam dışı | Site sahibi tarafından canlı ortamda yürütülecek (`docs/adsense-hazirlik/doldurulacaklar.md`) |

---

## Doğrulama Özeti (2026-12-01)

- `npx tsc --noEmit` → 0 hata
- `npx vitest run` → **38 dosya, 426 / 426 test geçti**
- `node scripts/check-quality-gates.mjs` → PASS
- `node scripts/check-content-locales.mjs` → PASS
- `node scripts/check-secrets.mjs` → PASS
- `npx tsx scripts/buildSearchIndex.ts` → TR ve EN arama indeksleri üretildi

Detaylı operasyonel kontrol listesi: `docs/adsense-hazirlik/doldurulacaklar.md`
