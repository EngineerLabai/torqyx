# TORQYX — Canlı Ortam ve Deploy Sonrası Yapılacaklar

> Kod ve içerik tarafındaki tüm geliştirmeler `adsense-hazirlik` dalında tamamlandı. Aşağıda yalnızca canlıya (`main`) geçişten sonra senin tarafında yapılacak operasyonel kontroller yer alır.

Güncellenme tarihi: 2026-12-03 · Dal: `adsense-hazirlik`

---

## 🔴 Canlı Ortam ve AdSense Adımları

> Canlı sayfalardaki tüm `[DOLDUR]` ve `[KONTROL]` etiketleri ve tüm geçici taslak dosyaları temizlendi; site bağımsız/anonim yayıncı (`TORQYX Mühendislik` + `infotorqyx@gmail.com`) kimliğiyle tutarlıdır.

### AdSense ve CMP Kurulumu

| Görev | Açıklama |
|---|---|
| `main` merge & deploy | `adsense-hazirlik` dalını `main`'e birleştirip Vercel prodüksiyon deploy'unu al |
| AdSense paneli | "Gizlilik ve mesajlaşma" bölümünde Google sertifikalı CMP kur |
| AB/GDPR testi | AB VPN ile siteyi açıp rıza banner'ının göründüğünü doğrula |
| `ads.txt` | Canlıda `https://torqyx.com/ads.txt` yanıtını doğrula (`pub-8444187117761223`) |
| AdSense başvurusu | Search Console ve PageSpeed kontrolleri tamamlandıktan sonra inceleme başvurusu gönder |

---

## 🟢 Teknik Kontroller (Deploy Sonrası)

### Search Console

| Kontrol | Açıklama |
|---|---|
| Site haritaları | `/sitemap.xml`, `/sitemap-tr.xml` ve `/sitemap-en.xml` haritalarını Search Console'a ekle |
| Manuel işlemler | Search Console → Güvenlik ve manuel işlemler sekmesini kontrol et |
| `410` sayfalar | Silinen 4 meta blog URL'sinin canlıda `410 Gone` döndürdüğünü doğrula |
| `301` yönlendirmeler | Birleştirilen 5 blog ve yeni İngilizceleştirilen `/en/guides/...` / `/en/blog/...` yollarının `301` yönlendirdiğini doğrula |

### PageSpeed Insights

| Metrik | Hedef |
|---|---|
| LCP (mobil) | < 2,5 sn |
| INP (mobil) | < 200 ms |
| CLS (mobil) | < 0,1 |

---

## ✅ Bu Dalda Tamamlananlar (Özet)

| Evre | Özet |
|---|---|
| Evre 0 | Repo doğrulama raporu (`docs/adsense-hazirlik/00-dogrulama.md`) |
| Evre 1 | 4 meta blog `410 Gone`, 5 ikiz blog `301` birleştirme, 4 kanonik kategori, `noindex` koruma, `VERIFIED_TEST_COUNT` (`430`) tek kaynak, tüm KaTeX/UTF-8 kodlama onarımı |
| Evre 2 | Anonim `"TORQYX Mühendislik"` yazar sayfası, `EditorialTrustLine`, `editoryal-politika`, KVKK/GDPR gizlilik sayfası, `infotorqyx@gmail.com` iletişim birleştirmesi, footer `Hata bildir` bağlantısı, dinamik `changelog` |
| Evre 3 | 3 yeni HTML referans tablosu, **21/21 rehber için 42 özel SVG diyagram (TR+EN)**, tüm 21 rehber ve 41 blog için **EN URL slug yerelleştirmesi + `301`**, `/sitemap-tr.xml` & `/sitemap-en.xml`, `CategoryPageShell` çapraz linkleri, `AdSlot`, `chart.js` dinamik import |
| Evre 4 | 51 TR + 50 EN sözlük maddesinin tamamı ≥354 kelimeye zenginleştirildi; `content/drafts/` altındaki **11 taslak blog** temizlenip çift dilli (`.tr.mdx` + `.en.mdx`) olarak `content/blog/` altında yayınlandı (41 TR + 41 EN blog) |
