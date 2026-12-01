# TORQYX — Doldurulacaklar ve Kontrol Edilecekler

> Bu dosya `adsense-hazirlik` dalındaki tüm `[DOLDUR]` ve `[KONTROL]` noktalarını toplar.
> Dal `main`'e birleştirilmeden önce bu liste tamamlanmalıdır.

Güncellenme tarihi: 2026-12-01 · Dal: `adsense-hazirlik`

---

## 🔴 Kritik — Senin Yapman Gerekenler

### Kimlik ve İletişim

| Dosya | Satır/Yer | Ne Yapılacak |
|---|---|---|
| `src/config/brand.ts` | `supportEmail` | `info@torqyx.com` kurumsal e-postası kur; `src/config/brand.ts`, `messages/tr.json` ve `messages/en.json` içindeki `[DOLDUR: info@torqyx.com]` değerini güncelle |
| `config/authors.ts` | `name`, `education`, `experienceYears`, `sectors`, `bio`, `linkedinUrl`, `avatarUrl` | Yazar adı, eğitim, deneyim yılı, sektörler, biyografi ve LinkedIn bağlantısını doldur (`/tr/yazar/torqyx-muhendislik` ve `/en/author/torqyx-muhendislik` buradan okur) |
| `app/editoryal-politika/page.tsx` | Yazar bölümü | `[DOLDUR: yazar adı ve LinkedIn bağlantısı]` ve `[DOLDUR: benim gerçek sürecim]` alanlarını doldur |
| `app/gizlilik/page.tsx` | KVKK / GDPR bölümü | `[DOLDUR: şirket adı ve adresi]` / `[DOLDUR: company name and address]` — veri sorumlusu bilgisi |
| `app/gizlilik/page.tsx` | KVKK / GDPR bölümü | `[KONTROL: hukuki metni hukuk danışmanına onaylat]` |
| `app/iletisim/page.tsx` | Sorumlu kişi | `[DOLDUR: Sorumlu kişi adı ve şehir]` |

### AdSense ve CMP Kurulumu

| Görev | Açıklama |
|---|---|
| AdSense paneli | "Gizlilik ve mesajlaşma" bölümünde Google sertifikalı CMP kur |
| AB/GDPR testi | AB VPN ile siteyi test et — rıza banner'ı göründüğünü doğrula |
| `ads.txt` | Mevcut `public/ads.txt` doğrulama kaydını kontrol et |
| AdSense başvurusu | Tüm `[DOLDUR]` alanları doldurulup dal `main`'e birleştirildikten sonra başvuru yap |

### Hukuki Metinler

| Dosya | Kontrol |
|---|---|
| `app/gizlilik/page.tsx` | Hukuk danışmanı kontrolü — KVKK ve GDPR bölümleri + yayın tarihi (`[KONTROL]`) |
| `app/kullanim-sartlari/page.tsx` | Hukuk danışmanı son kontrolü |
| `app/editoryal-politika/page.tsx` | Yayın/güncelleme tarihi ve AI kullanım süreci kontrolü |

---

## 🟡 İçerik — Senin Doldurman Gerekenler

### Taslak Bloglar (`content/drafts/`)

Aşağıdaki **11 Türkçe taslak** hazır (tümü 290–454 kelime aralığında; yayınlanmamış, `main` route'larda servis edilmiyor):

| Dosya | `[DOLDUR]` / `[KONTROL]` Noktaları |
|---|---|
| `m12-10-9-civata-sikma-torku-hesaplama.tr.mdx` | Sahadan not, üretici K faktörü kaynağı, ISO 898-1 baskı yılı |
| `6205-rulman-l10-omru-hesaplama-ornegi.tr.mdx` | Sahadan not, üretici kataloğu (SKF/FAG/NSK), ISO 281 baskı yılı |
| `dn50-boru-basinc-kaybi-ornegi.tr.mdx` | Sahadan not, çizim yeri, ISO 4200 baskı yılı |
| `h7-g6-gecme-toleransi-bosluk-hesabi.tr.mdx` | Çizim yeri — delik/mil sapma diyagramı, ISO 286-1 baskı yılı |
| `42crmo4-c45-mil-malzemesi-secimi.tr.mdx` | Sahadan not, S-N eğrisi çizim yeri, EN 10083-1/2 baskı yılı |
| `mil-burulma-gerilmesi-saft-capi-belirleme.tr.mdx` | Sahadan not, çizim yeri |
| `h7-p6-siki-gecme-cikartma-kuvveti.tr.mdx` | Sahadan not, pres geçme girinti diyagramı, ISO 286-1 baskı yılı |
| `paslanmaz-celik-civata-a2-70-a4-80-secimi.tr.mdx` | Sahadan not, ISO 3506-1 baskı yılı |
| `disli-modulu-secimi-kucuk-buyuk-karsilastirma.tr.mdx` | Modül karşılaştırma diyagramı, ISO 54 baskı yılı |
| `hidrolik-silindir-boyutlandirma-itme-cekme-kuvveti.tr.mdx` | Sahadan not, silindir kesit çizimi, ISO 6020-1 baskı yılı |
| `bukme-gerilmesi-konsol-kiris-hesabi.tr.mdx` | Moment/sehim diyagramı |

**Yayın takvimi:** Haftada 2–3 taslağı okuyup düzenledikten sonra `content/blog/` altına taşıyarak yayınlayın.

### Kalan İçerik İyileştirmeleri (İsteğe Bağlı / Sonraki Faz)

| Alan | Durum |
|---|---|
| Tüm 21 rehber | "Sahadan" kutusu (`[DOLDUR: gerçek vaka]`) ve `components/content/diagrams/` altında 2'şer React SVG diyagram (henüz eklenmedi) |
| TR sözlük (`content/glossary/*.tr.mdx`) | 41 TR sözlük maddesi şu an <300 kelime (bu yüzden `noindex`); bazılarında ham KaTeX artıkları mevcut |
| EN slug yerelleştirmesi | EN rehber ve blog slug'ları hâlâ Türkçe slug kullanıyor (ör. `/en/guides/kama-tasarimi-101`) — isteğe bağlı EN slug taşıması + 301 planlanabilir |

---

## 🟢 Teknik Kontroller (Senin Yapman Gerekenler)

### Search Console

| Kontrol | Durum |
|---|---|
| Dizin kapsamı | Güncellenmiş `/sitemap.xml` gönderimi |
| Manuel işlem kontrolü | Search Console → Güvenlik ve manuel işlemler |
| 410 sayfalar | `haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris`, `muhendislik-hesaplama-surecleri` → canlıda `410 Gone` yanıtını doğrula (`curl -I`) |
| 301 sayfalar | 5 birleştirilen zayıf blog URL'si için `301` yönlendirmelerini canlıda doğrula |

### PageSpeed Insights

| Metrik | Hedef |
|---|---|
| LCP (mobil) | < 2,5 sn |
| INP (mobil) | < 200 ms |
| CLS (mobil) | < 0,1 |

Şu anda: `[KONTROL: PageSpeed Insights mobil ölçümü yap]`

### Yazar Fotoğrafı

- `public/authors/torqyx-muhendislik.jpg` oluştur (`config/authors.ts` içinde referans var)
- Önerilen boyut: 400×400 px, WebP veya JPG

---

## 📋 Standart `[KONTROL]` Referansları

Taslak bloglarda ve rehberlerde baskı yılı doğrulanacak standartlar:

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

> Her standardın son baskısını [standards.iso.org](https://standards.iso.org) üzerinden doğrulayabilirsiniz.

---

## ✅ Tamamlanan (Bu Dal)

| Evre | Özet |
|---|---|
| Evre 0 | Repo doğrulama raporu (`docs/adsense-hazirlik/00-dogrulama.md`) |
| Evre 1.1 | 4 meta blog → 410 Gone (`proxy.ts`), 8 MDX silindi, 31 araç örnek dosyası temizlendi |
| Evre 1.2 | 5 ikiz blog çifti birleştirildi, 10 zayıf MDX silindi, 301 redirectler eklendi |
| Evre 1.3 | 30 TR + 30 EN blog 4 kanonik kategoriye indirildi; nav "Makaleler"/"Articles" |
| Evre 1.4 | `gear-design/simulations` sayfasına `noindex` eklendi; `/community` zaten `noindex` doğrulandı |
| Evre 1.5 | Test sayıları `config/metrics.ts` (`419`) üzerinden tek kaynağa bağlandı; abartılı/pazarlama ifadeleri ve rehber + EN blog KaTeX artıkları temizlendi; `kama-tasarimi-101` örneği `K_A = 1.25` ile düzeltildi |
| Evre 2 | `config/authors.ts`, `/yazar/[slug]` & `/en/author/[slug]`, `EditorialTrustLine`, `editoryal-politika` / `/en/editorial-policy`, gizlilik KVKK/GDPR + `adssettings.google.com`, `brandConfig.supportEmail` (`[DOLDUR: info@torqyx.com]`), footer'da ön-doldurmalı `Hata bildir` bağlantısı, `changelog/page.tsx` dinamik locale okuma |
| Evre 3 | Sitemap güncellendi (`/editoryal-politika`, `/yazar/torqyx-muhendislik`), `robots.ts` `Host:` kaldırıldı (`/materials/` bloğu ince sayfalar `noindex` olduğu için korundu), `CategoryPageShell` ilgili rehber+blog kartları, `AdSlot.tsx` CLS-safe bileşeni (henüz eklenmedi), `tools/param-chart` `chart.js` dinamik import |
| Evre 4 | 50 EN sözlük maddesi 447–600 kelime ile zenginleştirildi; 11 Türkçe taslak blog (`content/drafts/`) oluşturuldu ve tamamlandı |
