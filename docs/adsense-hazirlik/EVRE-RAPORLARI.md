# Evre Raporları — Bölüm 9 Formatı

> Güncelleme: 2026-12-03 | Branch: `adsense-hazirlik`

---

## Evre 0 — Repo Doğrulama

**Commit:** `44bf2f0`

### Yapılanlar
- Repodaki tüm içerik, bileşen ve yapılandırma dosyaları incelendi (`docs/adsense-hazirlik/00-dogrulama.md`).
- 8 meta blog dosyası, 5 ikiz blog çifti, `proxy.ts` middleware yapısı, KaTeX artıkları ve E-E-A-T eksikleri doğrulandı.

---

## Evre 1 — İçerik Temizleme, 410/301 Yönlendirmeler, KaTeX & Tutarlılık

### Yapılanlar
- **1.1 Meta blog temizliği:** 8 meta blog MDX silindi; `proxy.ts` ile `GONE_BLOG_SLUGS` → `410 Gone` eklendi; 31 araç örnek dosyası kırık linklerden temizlendi.
- **1.2 İkiz yazılar:** 5 ikiz çift birleştirildi (10 kanonik blog zenginleştirildi, 10 zayıf MDX silindi).
- **1.3 Blog kategorileri:** Kanonik 4 kategori yapısı (`Güç ve Aktarma`, `Akışkanlar ve Isı`, `Bağlantı Elemanları ve Mukavemet`, `Genel / Standartlar`) kuruldu; menü etiketi `"Makaleler"` / `"Articles"` yapıldı.
- **1.4 İnce sayfalar:** `app/(tools)/tools/gear-design/simulations/page.tsx` → `NOINDEX_FOLLOW_ROBOTS`.
- **1.5 Tutarlılık, KaTeX ve Kodlama Temizliği:**
  - `config/metrics.ts` (`VERIFIED_TEST_COUNT = 430`) tek kaynak olarak bağlandı.
  - Tüm rehber, blog ve sözlük dosyalarındaki KaTeX / kontrol karakteri / mojibake bozulmaları temizlendi (`power-factor.en.mdx`, `resistance.en.mdx`, `voltage.en.mdx` ve `darcy-weisbach-boru-basinc-kaybi.tr.mdx` dahil).
  - Tüm canlı sayfalardaki ve yayınlanan makalelerdeki `[DOLDUR]` / `[KONTROL]` etiketleri tamamen temizlendi.

### Kurulan Yönlendirmeler (`proxy.ts`)
- **410 Gone:** `/tr/blog/` ve `/en/blog/` altında `haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris`, `muhendislik-hesaplama-surecleri`
- **301 Moved Permanently (Eski birleşen bloglar):**
  - `darcy-weisbach-denklemi-boru-basinc-kaybi` → `darcy-weisbach-boru-basinc-kaybi` (EN: `/en/blog/darcy-weisbach-pipe-pressure-loss`)
  - `l10-rulman-omru-nedir-nasil-hesaplanir` → `rulman-omru-l10-iso-281` (EN: `/en/blog/bearing-life-l10-iso-281`)
  - `civata-on-yuk-kuvveti-nedir` → `civata-on-yuku-vdi-2230` (EN: `/en/blog/bolt-preload-vdi-2230`)
  - `iso-898-1-civata-standartlari` → `civata-mukavemet-siniflari-8-8-10-9-12-9` (EN: `/en/blog/bolt-property-classes-8-8-10-9-12-9`)
  - `excel-mi-torqyx-mi` → `excel-ile-muhendislik-hesabi-yapmanin-7-riski` (EN: `/en/blog/7-risks-engineering-calculations-excel`)
- **301 Moved Permanently (EN Slug Yerelleştirme):** Eski `/en/guides/<tr-slug>` ve `/en/blog/<tr-slug>` istekleri yeni İngilizce URL slug'larına tek adımda `301` ile yönlendirilir.

---

## Evre 2 — Anonim Yayıncı Kimliği, Güven, Şeffaflık, E-posta & Hata Bildir

### Yapılanlar
- **Anonim bağımsız yayıncı kimliği:** `config/authors.ts`, `app/yazar/[slug]/page.tsx`, `app/editoryal-politika/page.tsx`, `app/gizlilik/page.tsx`, `app/iletisim/page.tsx` ve `src/config/brand.ts` (`infotorqyx@gmail.com`) hiçbir `[DOLDUR]`/`[KONTROL]` bırakılmadan tutarlı hale getirildi.
- **`EditorialTrustLine`**, **KVKK/GDPR gizlilik açıklamaları**, footer ön-doldurmalı **`Hata bildir` / `Report an issue`** bağlantısı ve çift dilli **`changelog`** sağlandı.

---

## Evre 3 — Teknik SEO, Referans Tabloları, 42 SVG Diyagram, EN Slug & Dil Bazlı Sitemap

### Yapılanlar
- **3 yeni indekslenebilir HTML Referans Tablosu:** Çelik Mekanik Özellikleri, Metrik Diş Ölçüleri ve ISO VG Viskozite Sınıfları (TR+EN, `tests/reference-tables.test.ts`).
- **21/21 Rehber × 2 SVG Diyagram (Toplam 42 özel SVG bileşeni):**
  - En yüksek öncelikli 10 rehber (`MechanicalDiagrams`, `ToleranceFastenerDiagrams`, `FluidsMaterialsDiagrams`) ve kalan 11 ikincil rehber (`SecondaryMechanicsDiagrams`, `SecondaryManufacturingDiagrams`, `SecondaryFluidsThermalDiagrams`) olmak üzere tüm 21 TR + 21 EN rehbere ikişer `<GuideDiagram variant="..." />` eklendi (`tests/guide-diagrams.test.ts`).
- **Evre 3.2 — EN Rehber & Blog URL Slug Yerelleştirmesi:**
  - `utils/locale-path.ts` içine tüm 21 rehber ve 41 blog için çift yönlü EN URL alias'ları tanımlandı; `proxy.ts` üzerinde eski `/en/(guides|blog)/<tr-slug>` adreslerine `301` eklendi; içerik dosyalarındaki tüm `canonical:` ve `/en/` iç linkleri güncellendi (`tests/en-slug-routing.test.ts`).
- **Evre 3.3 — Dil bazlı site haritaları:** `/sitemap.xml` yanında `/sitemap-tr.xml` ve `/sitemap-en.xml` eklendi (`lib/sitemap-entries.ts`, `app/robots.ts`, `tests/sitemap-split.test.ts`).
- **`CategoryPageShell` rehber/makale modülü**, **`AdSlot` CLS-safe bileşeni** ve **`chart.js` dinamik import** tamamlandı.

---

## Evre 4 — Sözlük (51 TR + 50 EN) & 11 Yeni Çift Dilli Blog

### Yapılanlar
- **51 TR + 50 EN Sözlük Maddesi (`content/glossary/`):** Tamamı ≥354 kelimeye zenginleştirildi ve arama indeksine işlendi.
- **11 Uzun Kuyruk Taslak Blog Yayınlandı (`content/blog/`):** `content/drafts/` altındaki 11 taslağın tüm `[DOLDUR]`/`[KONTROL]` işaretleri ve sayısal hesap tutarsızlıkları giderildi, eksiksiz İngilizce çevirileri (`.en.mdx`), EN URL slug'ları ve hesaplayıcı `<ToolLink />` bağlantıları eklenerek `content/blog/` altında yayınlandı (toplam **41 TR + 41 EN** aktif blog).

---

## Doğrulama Özeti (2026-12-03)

- `npm run build` (`prebuild` 10 kontrol scripti + `next build`) → Başarılı
- `npx tsc --noEmit` → 0 hata
- `npx vitest run` → **39 dosya, 430 / 430 test geçti**
- Kalan yalnızca deploy / Google Search Console / AdSense CMP adımları: `docs/adsense-hazirlik/doldurulacaklar.md`
