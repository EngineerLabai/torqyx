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

**Commit:** `277f776`, `5516857` ve son düzeltmeler

### Yapılanlar
- **1.1 Meta blog temizliği:** 8 meta blog MDX (`haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris`, `muhendislik-hesaplama-surecleri` TR+EN) silindi; `proxy.ts` ile `GONE_BLOG_SLUGS` → `410 Gone` eklendi; 31 `content/tools/**/examples.tr.mdx` dosyası kırık linklerden temizlendi.
- **1.2 İkiz yazılar:** 5 ikiz çift birleştirildi (10 kanonik blog zenginleştirildi, 10 zayıf MDX silindi).
- **1.3 Blog kategorileri:** 30 TR + 30 EN blog 4 kanonik kategoriye indirildi; menü etiketi `"Makaleler"` / `"Articles"` yapıldı.
- **1.4 İnce sayfalar:** `app/(tools)/tools/gear-design/simulations/page.tsx` → `NOINDEX_FOLLOW_ROBOTS`.
- **1.5 Tutarlılık & KaTeX:**
  - `config/metrics.ts` (`VERIFIED_TEST_COUNT = 419`) oluşturularak `app/hakkinda/page.tsx` ve `app/metodoloji/page.tsx` tek kaynağa bağlandı.
  - `app/hakkinda/page.tsx` pazarlama/abartı kalıplarından arındırıldı.
  - 11 rehber (TR+EN) ve 7 EN blog dosyasındaki ham KaTeX artıkları (`mathbf`, `implies`, `frac...`, `^circ`, `ll`, `* s`) temizlendi; `kama-tasarimi-101.{tr,en}.mdx` örneğine eksik olan `K_A = 1.25` dinamik darbe katsayısı eklendi.

### Kurulan Yönlendirmeler (`proxy.ts`)
- **410 Gone:** `/tr/blog/` ve `/en/blog/` altında `haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris`, `muhendislik-hesaplama-surecleri`
- **301 Moved Permanently:**
  - `darcy-weisbach-denklemi-boru-basinc-kaybi` → `darcy-weisbach-boru-basinc-kaybi`
  - `l10-rulman-omru-nedir-nasil-hesaplanir` → `rulman-omru-l10-iso-281`
  - `civata-on-yuk-kuvveti-nedir` → `civata-on-yuku-vdi-2230`
  - `iso-898-1-civata-standartlari` → `civata-mukavemet-siniflari-8-8-10-9-12-9`
  - `excel-mi-torqyx-mi` → `excel-ile-muhendislik-hesabi-yapmanin-7-riski`

---

## Evre 2 — Kimlik, Güven, Şeffaflık, E-posta & Hata Bildir

**Commit:** `5516857` ve son düzeltmeler

### Yapılanlar
- **`config/authors.ts` & `app/yazar/[slug]/page.tsx`:** Yazar profili (`/tr/yazar/torqyx-muhendislik` ve `utils/locale-path.ts` üzerinden `/en/author/torqyx-muhendislik`), `Person` + `BreadcrumbList` JSON-LD ve yayınlanmış rehber/makale listeleri oluşturuldu. Kişisel alanlar `[DOLDUR]` bırakıldı.
- **`components/content/EditorialTrustLine.tsx`:** Yazar profili sayfasına (`/yazar/...`) ve `/editoryal-politika` sayfasına doğrudan link verecek şekilde güncellendi.
- **`app/editoryal-politika/page.tsx`:** TR (`/tr/editoryal-politika`) ve EN (`/en/editorial-policy`) editoryal politika sayfası oluşturuldu ve altbilgiye + site haritasına eklendi.
- **`app/gizlilik/page.tsx`:** KVKK (6698) ve GDPR (AB 2016/679) bölümü, `adssettings.google.com` & `policies.google.com/technologies/partner-sites` bağlantıları, son güncelleme tarihi ve `[DOLDUR]`/`[KONTROL]` işaretleri eklendi.
- **İletişim ve e-posta birleştirme:** `src/config/brand.ts` (`supportEmail: "[DOLDUR: info@torqyx.com]"`) esas alınarak `app/iletisim/page.tsx`, `app/metodoloji/page.tsx`, `app/hakkinda/page.tsx`, `messages/tr.json` ve `messages/en.json` içindeki `infotorqyx@gmail.com` kalıntıları temizlendi; `iletisim` sayfasına sorumlu kişi `[DOLDUR]` notu eklendi.
- **Hata bildir bağlantısı & Changelog:** `components/layout/SiteShell.tsx` altbilgisine sayfa URL'sini ön dolduran `"Hata bildir"` / `"Report an issue"` bağlantısı eklendi (`SupportForm.tsx` URL parametrelerini okur). `app/changelog/page.tsx` üzerindeki `export const dynamic = "force-static"` kaldırılarak `getLocaleFromCookies()` ile iki dilli çalışma sağlandı.

---

## Evre 3 — Teknik SEO, Kategori Hubları, Performans & AdSlot

**Commit:** `802067b`, `50a1da1`, `ad0ebd5` ve son düzeltmeler

### Yapılanlar
- **`app/robots.ts`:** `host:` alanı kaldırıldı. `/tr/materials/` ve `/en/materials/` engeli korundu (sebebi: sayfa içerikleri ince ve `NOINDEX_FOLLOW_ROBOTS` durumunda; zenginleştirilmeden açılmamalı).
- **`app/sitemap.ts`:** `/editoryal-politika` ve `/yazar/torqyx-muhendislik` eklendi; `x-default` hreflang ve `lastmod` doğrulandı. (Quality gate nedeniyle `app/guides/[slug]/page.tsx` içindeki yasaklı `FAQPage` JSON-LD `ad0ebd5` ile kaldırıldı.)
- **`components/tools/CategoryPageShell.tsx`:** Her kategori sayfasına ilgili rehberler (≤4) ve makaleler (≤4) bölümü eklendi.
- **`components/ads/AdSlot.tsx`:** Reklam kodu eklenmeden, yalnızca ileride CLS önlemek için sabit yükseklikli kapsayıcı hazırlandı (`enabled = false`, hiçbir sayfaya eklenmedi).
- **`tools/param-chart/VisualizationSection.tsx` & `CompareVisualizationSection.tsx`:** Statik `chart.js` importları dinamik `import("chart.js")` yapısına çevrildi.

---

## Evre 4 — Sözlük Zenginleştirme & Taslak Bloglar

**Commit:** `802067b`, `ad0ebd5` ve son düzeltmeler

### Yapılanlar
- **50 EN Sözlük Terimi (`content/glossary/*.en.mdx`):** Boilerplate içerikler her terim için 447–600 kelimelik formüllü, çözümlü örnekli, yaygın hatalar ve ilgili hesaplayıcı bağlantılı özgün mühendislik içerikleriyle değiştirildi; `tests/sitemap.test.ts` yeni indekslenebilir duruma göre güncellendi.
- **11 Türkçe Taslak Blog (`content/drafts/*.tr.mdx`):** Yayınlanmamış 11 uzun kuyruk Türkçe taslak oluşturuldu (`292–454` kelime aralığı, tablo, örnek hesap, `[DOLDUR: sahadan not]` ve `[KONTROL: baskı yılı]` işaretleriyle).

---

## Bilerek Atlanan / Ertelenen ve Kapsam Dışı Maddeler

| Madde | Durum | Gerekçe |
|---|---|---|
| Rehber SVG diyagramları (Evre 3.1) | ⏭️ Ertelendi | 21 rehber × 2 özel SVG yüksek manuel tasarım eforu gerektiriyor |
| EN URL slug çevirileri (Evre 3.2) | ⏭️ Ertelendi | 50+ rehber/blog slug değişikliği + toplu 301 risk yönetimi ayrı PR olarak yapılmalı |
| Dil bazlı `sitemap-tr.xml` / `sitemap-en.xml` | ⏭️ Ertelendi | Tek `/sitemap.xml` şu an `hreflang` ve `x-default` kurallarıyla `sitemap.test.ts` testlerinden geçiyor |
| TR sözlük zenginleştirme (41 madde <300 kelime) | ⏭️ Ertelendi | Şu an `noindex` ile korunuyor; 26 dosyada kalan KaTeX kaçış karakterleri sonraki içerik fazında düzeltilebilir |
| Yeni HTML Referans tabloları (Çelikler / ISO VG / Diş) | ⏭️ Kısmi | Mevcut `bolt-torque` ve `parallel-key` referans tabloları + `data/reference/` aktif; 3 ek tablo sonraki faza bırakıldı |
| Kişisel bilgi / CMP / Search Console / PageSpeed / Hukuk onayı | 🚫 Kapsam dışı | Site sahibi tarafından doldurulacak (`docs/adsense-hazirlik/doldurulacaklar.md`) |

---

## Doğrulama Özeti (2026-12-01)

Detaylı `[DOLDUR]` / `[KONTROL]` listesi: `docs/adsense-hazirlik/doldurulacaklar.md`
