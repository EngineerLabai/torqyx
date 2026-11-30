# Evre Raporları — Bölüm 9 Formatı

> Tarih: 2026-11-30 | Branch: `adsense-hazirlik`

---

## Evre 0 — Repo Doğrulama

**Commit:** `44bf2f0`

### Yapılanlar
- Repodaki tüm içerik, bileşen ve yapılandırma dosyaları incelendi.
- 8 "meta blog" dosyası tespit edildi (gerçek içerik yok, yalnızca liste/özet).
- Zayıf blog çiftleri (aynı konuyu daha az detayla anlatan) belirlendi.
- `proxy.ts` dosyasının middleware rolünü üstlendiği doğrulandı.
- Bulgular `docs/adsense-hazirlik/00-dogrulama.md` dosyasına yazıldı.

### [DOLDUR] / [KONTROL] Listesi
- [KONTROL] `proxy.ts` üretim ortamında doğru çalışıyor mu?

### Test Sonucu
- Testler çalıştırılmadı (kod değişikliği yok)

---

## Evre 1.1 / 1.2 — İçerik Temizleme, 410/301 Yönlendirmeler

**Commit:** `277f776`

### Yapılanlar
- 8 meta blog MDX silindi (TR + EN)
- `proxy.ts`: `GONE_BLOG_SLUGS` → 410 yanıtı
- `proxy.ts`: `REDIRECT_BLOG_SLUGS` → 5 zayıf slug için 301 yönlendirme
- 10 kanonik blog MDX zenginleştirildi / birleştirildi
- 10 zayıf blog MDX silindi
- 31 `examples.tr.mdx` dosyasından meta blog linkleri temizlendi
- Arama indeksi yeniden derlendi

### [DOLDUR] / [KONTROL] Listesi
- [KONTROL] `curl -I https://torqyx.com/blog/haftalik-blog-planlama` → 410
- [KONTROL] `curl -I https://torqyx.com/tr/blog/civata-on-gerilmesi-nedir` → 301

### Test Sonucu
- **424 passed** (35 dosya) ✅

---

## Evre 1.3 / 1.4 / 1.5 — Blog Kategorileri, Noindex, Test Sayısı

**Commit:** `5516857`

### Yapılanlar
- 30 TR + 30 EN blog → 4 kanonik kategori
- Nav label: `"Makaleler"` / `"Articles"`
- `gear-design/simulations` → `NOINDEX_FOLLOW_ROBOTS`
- Hakkında / Metodoloji sayfalarında test sayısı `424+` olarak güncellendi

### [DOLDUR] / [KONTROL] Listesi
- [KONTROL] JSON dosyalarında BOM yok: `xxd messages/tr.json | head -1`

### Test Sonucu
- **420 passed** (35 dosya) ✅

---

## Evre 2 — Şeffaflık Sayfaları, KVKK/GDPR, AdSlot

**Commit:** `5516857`

### Yapılanlar
- Gizlilik sayfasına KVKK/GDPR bölümü eklendi (TR + EN)
- `app/editoryal-politika/page.tsx` oluşturuldu (5 bölüm TR + EN)
- `config/authors.ts` yazar stub'ı
- Footer'a editoryal politika linki
- Sitemap'e `/editoryal-politika` eklendi
- `AdSlot.tsx` oluşturuldu — henüz hiçbir sayfaya eklenmedi
- Changelog locale-aware yapıldı

### [DOLDUR] / [KONTROL] Listesi
- [DOLDUR] `config/authors.ts` → yazar adı, biyografi, LinkedIn URL
- [DOLDUR] `config/brand.ts` → `supportEmail` gerçek e-posta
- [KONTROL] `changelog/page.tsx` `force-static` ile cookie okuma üretimde çalışıyor mu?

### Test Sonucu
- **420 passed** (35 dosya) ✅

---

## Evre 3 — Teknik SEO, Yapısal Veri, Kategori Sayfaları

**Commit:** `802067b`, `50a1da1`

### Yapılanlar
- `robots.ts`: `host:` alanı kaldırıldı
- `x-default` hreflang: `buildLanguageAlternates` fonksiyonunda mevcut (doğrulandı)
- `WebApplication` JSON-LD: `ToolSeo` bileşeni üzerinden tüm araç sayfalarına mevcut (doğrulandı)
- `lastmod`: Blog/guide/glossary → `post.date`; tool'lar → `tool.lastUpdated` (doğrulandı)
- **CategoryPageShell**: İlgili rehber (≤4) + blog (≤4) bölümleri eklendi — keyword eşleşmeli
- **FAQPage JSON-LD**: `### Soru:` / `### Q:` başlıkları ayıklanıp `@graph`'a eklendi

### `/tr/materials/` Kararı
Robots.ts bloğu **korundu** — material sayfaları NOINDEX_FOLLOW_ROBOTS + içerik < 300 kelime. Blok kaldırmak Evre 4+ kapsamında sayfaları zenginleştirince yapılabilir.

### [DOLDUR] / [KONTROL] Listesi
- [KONTROL] FAQPage JSON-LD: Google Rich Results Test → akiskan-dinamigi guide URL
- [KONTROL] CategoryPageShell'de rehber/blog kartları canlıda görünüyor mu?

### Test Sonucu
- **420 passed** (35 dosya) ✅

---

## Evre 4 — Taslak Blog Yazıları

**Commit:** `802067b`

### Yapılanlar
- `content/drafts/` dizininde **11 TR MDX taslak blog** oluşturuldu

### [DOLDUR] / [KONTROL] Listesi
- [KONTROL] Taslakları gözden geçir ve `content/blog/` dizinine taşı (kullanıcı kararı)
- [DOLDUR] Taslakların `[DOLDUR: gerçek vaka]` alanlarını tamamla
- [KONTROL] 50 EN glossary terimi için ≥300 kelime içerik yaz

---

## Yapılmayan / Ertelenen Maddeler

| Madde | Durum | Not |
|---|---|---|
| SVG diyagramlar (Evre 3.1) | ❌ Yapılmadı | Her rehbere 2 SVG — yüksek iş yükü |
| EN sözlük içerik | ❌ Yapılmadı | 50 terim hâlâ boilerplate |
| EN taslak bloglar | ❌ Yapılmadı | Yalnızca TR taslaklar var |
| AdSense CMP kurulumu | 🚫 Agent yapmaz | Kullanıcı panelinde |
| Yazar biyografisi/fotoğrafı | 🚫 Agent yapmaz | Kişisel bilgi |
| Search Console kontrolü | 🚫 Agent yapmaz | Kullanıcı erişimi gerekli |

---

## Kalite Gate Özeti (2026-11-30)

| Kontrol | Sonuç |
|---|---|
| `npx vitest run` | ✅ 420/420 |
| `check-quality-gates.mjs` | ✅ PASS |
| `check-content-locales.mjs` | ✅ PASS |
| `check-secrets.mjs` | ✅ No secrets |
| `buildSearchIndex.ts` | ✅ tr + en |
| `tsc --noEmit` | ✅ 0 hata |
