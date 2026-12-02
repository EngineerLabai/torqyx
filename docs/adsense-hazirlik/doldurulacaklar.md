# TORQYX — Yapılacaklar ve Kontrol Listesi

> Bu dosya `adsense-hazirlik` dalındaki teknik hazırlıkların ardından canlı ortamda senin yürüteceğin operasyonel kontrolleri ve opsiyonel geliştirmeleri listeler.

Güncellenme tarihi: 2026-12-01 · Dal: `adsense-hazirlik`

---

## 🔴 Canlı Ortam ve AdSense Adımları (Senin Yapman Gerekenler)

> Canlı sayfalardaki tüm `[DOLDUR]` ve `[KONTROL]` etiketleri kaldırıldı; site şu an bağımsız/anonim yayıncı (`TORQYX Mühendislik` + `infotorqyx@gmail.com`) kimliğiyle tutarlı çalışır.

### AdSense ve CMP Kurulumu

| Görev | Açıklama |
|---|---|
| AdSense paneli | "Gizlilik ve mesajlaşma" bölümünde Google sertifikalı CMP kur |
| AB/GDPR testi | AB VPN ile siteyi test et — rıza banner'ı göründüğünü doğrula |
| `ads.txt` | Mevcut `public/ads.txt` doğrulama kaydını kontrol et |
| AdSense başvurusu | Dal `main`'e birleştirilip Search Console & PageSpeed kontrolleri yapıldıktan sonra başvuruyu gönder |

### Opsiyonel Kimlik / E-posta ve Hukuki Kontroller

| Dosya | Açıklama |
|---|---|
| `src/config/brand.ts` & `messages/*.json` | Şu an aktif olan `infotorqyx@gmail.com` yerine alan adı e-postası (`info@torqyx.com`) kurulduğunda tek yerden güncellenebilir |
| `config/authors.ts` | İleride kişisel isim/LinkedIn eklenmek istenirse buradan güncellenebilir (şu an anonim `TORQYX Mühendislik` kullanılıyor) |
| `app/gizlilik/page.tsx` & `app/kullanim-sartlari/page.tsx` | KVKK ve GDPR metinleri için isteğe bağlı hukuk danışmanı son kontrolü |

---

## 🟡 İçerik — İsteğe Bağlı Genişletme

### Taslak Bloglar (`content/drafts/`)

Yayınlanmamış **11 Türkçe taslak** hazır (`content/drafts/*.tr.mdx` — tümü ≥325 kelime, tablo, örnek hesap). Yayınlamadan önce içlerindeki `[DOLDUR]` / `[KONTROL]` notlarını (baskı yılı / saha notu) gözden geçirip haftada 2–3 adet olacak şekilde `content/blog/` altına taşıyabilirsiniz:

- `m12-10-9-civata-sikma-torku-hesaplama.tr.mdx`
- `6205-rulman-l10-omru-hesaplama-ornegi.tr.mdx`
- `dn50-boru-basinc-kaybi-ornegi.tr.mdx`
- `h7-g6-gecme-toleransi-bosluk-hesabi.tr.mdx`
- `42crmo4-c45-mil-malzemesi-secimi.tr.mdx`
- `mil-burulma-gerilmesi-saft-capi-belirleme.tr.mdx`
- `h7-p6-siki-gecme-cikartma-kuvveti.tr.mdx`
- `paslanmaz-celik-civata-a2-70-a4-80-secimi.tr.mdx`
- `disli-modulu-secimi-kucuk-buyuk-karsilastirma.tr.mdx`
- `hidrolik-silindir-boyutlandirma-itme-cekme-kuvveti.tr.mdx`
- `bukme-gerilmesi-konsol-kiris-hesabi.tr.mdx`

### Sonraki Faza Bırakılabilecek Opsiyonel İyileştirmeler

| Alan | Durum |
|---|---|
| Kalan 11 rehberde SVG diyagram | En çok iç link alan ilk 10 rehber (20 SVG diyagram TR+EN) tamamlandı; kalan 11 rehber için istenirse benzer `<GuideDiagram />` varyantları eklenebilir |
| EN dinamik rehber/blog slug yerelleştirmesi | 142+ `canonical:` ve içerik içi link + TR/EN dosya eşlemesi ortak slug kullandığı için bilinçli olarak korundu; ayrı bir migration fazında + 301 ile ele alınabilir |

---

## 🟢 Teknik Kontroller (Deploy Sonrası)

### Search Console

| Kontrol | Durum |
|---|---|
| Site haritası gönderimi | `/sitemap.xml`, `/sitemap-tr.xml` ve `/sitemap-en.xml` haritalarını Search Console'a gönder |
| Manuel işlem kontrolü | Search Console → Güvenlik ve manuel işlemler |
| 410 sayfalar | `haftalik-blog-planlama`, `teknik-icerik-basliklari`, `icerik-altyapisina-hizli-giris`, `muhendislik-hesaplama-surecleri` → canlıda `410 Gone` yanıtını doğrula (`curl -I`) |
| 301 sayfalar | 5 birleştirilen zayıf blog URL'si için `301` yönlendirmelerini canlıda doğrula |

### PageSpeed Insights

| Metrik | Hedef |
|---|---|
| LCP (mobil) | < 2,5 sn |
| INP (mobil) | < 200 ms |
| CLS (mobil) | < 0,1 |

---

## ✅ Bu Dalda Tamamlananlar

| Evre | Özet |
|---|---|
| Evre 0 | Repo doğrulama raporu (`docs/adsense-hazirlik/00-dogrulama.md`) |
| Evre 1.1 | 4 meta blog → 410 Gone (`proxy.ts`), 8 MDX silindi, 31 araç örnek dosyası temizlendi |
| Evre 1.2 | 5 ikiz blog çifti birleştirildi, 10 zayıf MDX silindi, 301 redirectler eklendi |
| Evre 1.3 | 30 TR + 30 EN blog 4 kanonik kategoriye indirildi; nav "Makaleler"/"Articles" |
| Evre 1.4 | `gear-design/simulations` sayfasına `noindex` eklendi; `/community` `noindex` doğrulandı |
| Evre 1.5 | Test sayıları `config/metrics.ts` (`426`) üzerinden tek kaynağa bağlandı; abartılı ifadeler ve rehber/blog/sözlük KaTeX artıkları temizlendi; `kama-tasarimi-101`, `makine-ogesi-omru-yorulma-rehberi` ve `press-fit-baglantilari-tolerans-secimi` formülleri düzeltildi |
| Evre 2 | Anonim `"TORQYX Mühendislik"` yazar profili (`/yazar/[slug]` & `/en/author/[slug]`), `EditorialTrustLine`, `editoryal-politika` / `/en/editorial-policy`, KVKK/GDPR gizlilik güncellemesi, `infotorqyx@gmail.com` iletişim birleştirmesi, footer `Hata bildir` bağlantısı, dinamik `changelog`, canlı `[DOLDUR]`/`[KONTROL]` temizliği |
| Evre 3 | 3 yeni HTML referans tablosu (Çelik, Metrik Diş, ISO VG Viskozite), top 10 TR/EN rehber için 20 özel `<GuideDiagram />` SVG bileşeni, dil bazlı `/sitemap-tr.xml` ve `/sitemap-en.xml` endpoint'leri, `robots.ts` `Host:` temizliği, `CategoryPageShell` rehber+blog kartları, CLS-safe `AdSlot.tsx`, `tools/param-chart` `chart.js` dinamik import |
| Evre 4 | 50 EN sözlük ve 51 TR sözlük maddesinin tamamı ≥354 kelimeyle zenginleştirildi; 11 Türkçe taslak blog (`content/drafts/`) oluşturuldu |
