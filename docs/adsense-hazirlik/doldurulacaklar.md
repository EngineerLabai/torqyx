# TORQYX — Doldurulacaklar ve Kontrol Edilecekler

> Bu dosya `adsense-hazirlik` dalındaki tüm `[DOLDUR]` ve `[KONTROL]` noktalarını toplar.
> Dal `main`'e birleştirilmeden önce bu liste tamamlanmalıdır.

Oluşturulma tarihi: 2026-11-30 · Dal: `adsense-hazirlik`

---

## 🔴 Kritik — Senin Yapman Gerekenler

### Kimlik ve İletişim

| Dosya | Satır/Yer | Ne Yapılacak |
|---|---|---|
| `src/config/brand.ts` | `supportEmail` | `info@torqyx.com` kurumsal e-postası kur ve bu değeri güncelle |
| `config/authors.ts` | `name`, `bio`, `linkedIn`, `avatarUrl` | Yazar adı, biyografisi, LinkedIn ve fotoğrafını ekle |
| `app/editoryal-politika/page.tsx` | Yazar bölümü | `[DOLDUR: yazar adı ve LinkedIn bağlantısı]` doldur |
| `app/gizlilik/page.tsx` | KVKK bölümü | `[DOLDUR: şirket adı ve adresi]` — veri sorumlusu bilgisi |
| `app/gizlilik/page.tsx` | KVKK bölümü | `[KONTROL: hukuki metni hukuk danışmanına onaylat]` |
| `app/iletisim/page.tsx` | Sorumlu kişi | `[DOLDUR: sorumlu kişi adı ve şehir]` |

### AdSense ve CMP Kurulumu

| Görev | Açıklama |
|---|---|
| AdSense paneli | "Gizlilik ve mesajlaşma" bölümünde Google sertifikalı CMP kur |
| AB/GDPR testi | AB VPN ile siteyi test et — rıza banner'ı göründüğünü doğrula |
| `ads.txt` | AdSense Publisher ID'yi `public/ads.txt`'ye ekle (format: `google.com, pub-XXXXXXXXXX, DIRECT, f08c47fec0942fa0`) |
| AdSense başvurusu | Tüm `[DOLDUR]` alanları doldurulduktan sonra başvuru yap |

### Hukuki Metinler

| Dosya | Kontrol |
|---|---|
| `app/gizlilik/page.tsx` | Hukuk danışmanı kontrolü — KVKK ve GDPR bölümleri |
| `app/kullanim-sartlari/page.tsx` | `[KONTROL]` etiketli satırları hukuk danışmanına gönder |
| `app/editoryal-politika/page.tsx` | Son güncelleme tarihini yayın tarihiyle değiştir |

---

## 🟡 İçerik — Senin Doldurman Gerekenler

### Taslak Bloglar (`content/drafts/`)

Aşağıdaki 11 taslak hazır; her birinde `[DOLDUR]` ve `[KONTROL]` yerleri var:

| Dosya | `[DOLDUR]` Noktaları |
|---|---|
| `m12-10-9-civata-sikma-torku-hesaplama.tr.mdx` | Sahadan not, üretici K faktörü kaynağı |
| `6205-rulman-l10-omru-hesaplama-ornegi.tr.mdx` | Sahadan not, üretici kataloğu (SKF/FAG/NSK) |
| `dn50-boru-basinc-kaybi-ornegi.tr.mdx` | Sahadan not, çizim yeri |
| `h7-g6-gecme-toleransi-bosluk-hesabi.tr.mdx` | Çizim yeri — delik/mil sapma diyagramı |
| `42crmo4-c45-mil-malzemesi-secimi.tr.mdx` | Sahadan not, S-N eğrisi çizim yeri |
| `mil-burulma-gerilmesi-saft-capi-belirleme.tr.mdx` | Sahadan not, çizim yeri |
| `h7-p6-siki-gecme-cikartma-kuvveti.tr.mdx` | Pres geçme girinti diyagramı |
| `paslanmaz-celik-civata-a2-70-a4-80-secimi.tr.mdx` | Sahadan not |
| `disli-modulu-secimi-kucuk-buyuk-karsilastirma.tr.mdx` | Modül karşılaştırma diyagramı |
| `hidrolik-silindir-boyutlandirma-itme-cekme-kuvveti.tr.mdx` | Sahadan not, silindir kesit çizimi |
| `bukme-gerilmesi-konsol-kiris-hesabi.tr.mdx` | Moment/sehim diyagramı |

**Yayın takvimi:** Haftada 2–3 taslak oku, düzenle, yayınla.

### Rehber İçerikleri

| Dosya | `[DOLDUR]` Noktaları |
|---|---|
| Tüm 21 rehber | "Sahadan" kutusu: `[DOLDUR: gerçek vaka]` |
| EN sözlük (50 madde) | `is a core engineering term` boilerplate'i gerçek EN içerikle değiştir (min. 300 kelime) |

---

## 🟢 Teknik Kontroller (Senin Yapman Gerekenler)

### Search Console

| Kontrol | Durum |
|---|---|
| Dizin kapsamı | Yeni sitemapı gönder: `/sitemap.xml` |
| Manuel işlem kontrolü | Search Console → Güvenlik ve manuel işlemler |
| 410 sayfalar | `haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris`, `muhendislik-hesaplama-surecleri` → 410 bildirimi et |
| 301 sayfalar | 5 weak blog → canonical'e 301 → GSC'de URL değiştir isteği gönder |

### PageSpeed Insights

| Metrik | Hedef |
|---|---|
| LCP (mobil) | < 2,5 sn |
| INP (mobil) | < 200 ms |
| CLS (mobil) | < 0,1 |

Şu anda: `[KONTROL: PageSpeed Insights mobil ölçümü yap]`

### Yazar Fotoğrafı

- `public/authors/torqyx-muhendislik.jpg` oluştur (config/authors.ts'te referans var)
- Önerilen boyut: 400×400 px, WebP format

---

## 📋 Standart `[KONTROL]` Referansları

Taslak bloglarda bilinmeyen baskı yılları:

| Standart | Bilinen Durum |
|---|---|
| ISO 898-1 | `[KONTROL: baskı yılı]` — cıvata mekanik özellikleri |
| VDI 2230-1 | `[KONTROL: baskı yılı]` — cıvata hesabı |
| ISO 281 | `[KONTROL: baskı yılı]` — rulman ömrü |
| ISO 286-1 | `[KONTROL: baskı yılı]` — tolerans sistemi |
| EN 10083-1/2 | `[KONTROL: baskı yılı]` — ıslah çelikleri |
| ISO 3506-1 | `[KONTROL: baskı yılı]` — paslanmaz cıvata |
| ISO 54 | `[KONTROL: baskı yılı]` — dişli modülleri |
| ISO 4200 | `[KONTROL: baskı yılı]` — çelik boru |
| ISO 6020-1 | `[KONTROL: baskı yılı]` — hidrolik silindir |

> Bilmediğin yılda standart baskısını uydurmadım; `[KONTROL]` bıraktım.
> Her standardın son baskısını [standards.iso.org](https://standards.iso.org) veya BSI'dan doğrulayabilirsiniz.

---

## ✅ Tamamlanan (Bu Dal)

| Evre | Özet |
|---|---|
| Evre 0 | Repo doğrulama raporu (`docs/adsense-hazirlik/00-dogrulama.md`) |
| Evre 1.1 | 4 meta blog → 410 Gone (`proxy.ts`), 8 MDX silindi |
| Evre 1.2 | 5 ikiz blog çifti birleştirildi, 10 zayıf MDX silindi, 301 redirectler eklendi |
| Evre 1.3 | 30 TR + 30 EN blog 5 kanonik kategoriye indirildi; nav "Makaleler"/"Articles" |
| Evre 1.4 | Simulations sayfasına `noindex` eklendi |
| Evre 1.5 | Test sayıları 424 olarak güncellendi; "mutlak hassasiyet" kaldırıldı |
| Evre 2 | `editoryal-politika` sayfası, `config/authors.ts`, gizlilik KVKK/GDPR bölümleri, brand email placeholder, AdSlot bileşeni, robots.ts `host` kaldırıldı, changelog locale-aware yapıldı |
| Evre 3 | Sitemap'e `/editoryal-politika` eklendi, footer'a Editoryal Politika linki eklendi |
| Evre 4 | 11 Türkçe taslak blog (`content/drafts/`) oluşturuldu |
