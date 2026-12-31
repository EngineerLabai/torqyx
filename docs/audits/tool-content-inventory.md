# TORQYX Araç İçerik Envanteri (TR, Render Edilmiş Sayfalar)

Bu envanter, `tools/_shared/catalog.ts` kataloğundaki **39 aracın tamamının** `next start` ile derlenmiş Türkçe (`/tr/...`) sayfaları üzerinden tarama yapılarak oluşturulmuştur.

## Özet Metrikler

* **Katalogdaki toplam araç sayısı:** 39
* **Formül gösteren araç sayısı (`N`):** 34
* **Ayrıntılı yapılandırılmış dokümantasyona sahip araç sayısı (`M`, `toolDocumentationById`):** 6 (`bolt-calculator`, `unit-converter`, `bearing-life`, `shaft-torsion`, `pipe-pressure-loss`, `hydraulic-cylinder`)
* **Hesap mantığı otomatik testle kapsanan araç sayısı (`tests/` ve `lib/tool-examples.test.ts`):** 22 (15 araç doğrudan hesap motorunu içe aktaran testlerle, 7 dişli aracı `lib/tool-examples.test.ts` içindeki satır içi formül örnekleriyle)
* **Otomatik testi olmayan araç sayısı:** 17
* **İlk görünümde açıklayıcı metni 300 kelimenin altında olan araçlar:** 7 (`compressor-cc`, `gear-contact-ratio`, `gear-force-torque`, `gear-weight`, `gear-helix-axial`, `gear-viscosity`, `gear-ratio`)
* **Reklam uygunluğu açık araçlar (`isToolAdEligible`):** 9 (`shaft-torsion`, `torque-power`, `fillet-weld`, `unit-converter`, `tolerance-lab`, `bending-stress`, `pipe-pressure-loss`, `hydraulic-cylinder`, `bolt-calculator`)

## Ölçüm Yöntemi

* **Kelime sayısı (`<main>` açıklayıcı metin):** `<main>` içinden `<nav>`, `<header>`, `<footer>`, `<button>`, `<label>`, `<select>`, `<textarea>`, `<input>`, araç ipuçları ve varsayılan olarak gizli `.hidden` sekme panelleri hariç tutularak ilk yüklemede görünür açıklayıcı kelime sayısı hesaplanmıştır. Parantez içinde `Açıklama` ve `Örnekler` sekmeleri dahil `<main>` DOM toplamı da verilmiştir. Tablo ilk görünüm kelime sayısına göre artan sıralıdır.
* **Formül, varsayım ve örnek ayrımı:** Hesaplama sonuç/giriş alanlarında, `ToolMethodNotes` bileşeninde, `data/tool-content/*.mdx` derin rehberlerinde (`derin rehber MDX'i`), `ToolDocumentation` bileşeninde veya `Hesaplama Açıklaması` / `Örnekler` sekmelerinde yer alan içerikler konumuyla birlikte belirtilmiştir.

## Envanter Tablosu (Kelime Sayısına Göre Artan Sıralı)

| Araç ID | Tür | Kelime Sayısı (`<main>`) | Formül Görünüyor mu? (Nerede) | Varsayımlar & Sınırlar | Çözümlü / Doğrulama Örneği | Standart / Kaynak Atfı | Otomatik Test (`tests/` & `lib/tool-examples.test.ts`) | Reklam (`isToolAdEligible`) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `compressor-cc` | hesaplayıcı | 218 (sekmeler dahil: 475) | Evet (açıklama sekmesi) | Evet (açıklama sekmesi) | Hayır | Hayır | Evet (`tests/compressor-cc.test.ts`) | Kapalı |
| `gear-contact-ratio` | hesaplayıcı | 262 (sekmeler dahil: 479) | Evet (sonuç alanı, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 21771 | Evet (`lib/tool-examples.test.ts` — satır içi formül örneği) | Kapalı |
| `gear-force-torque` | hesaplayıcı | 262 (sekmeler dahil: 488) | Evet (giriş özeti, açıklama sekmesi) | Evet (açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 6336 | Evet (`lib/tool-examples.test.ts` — satır içi formül örneği) | Kapalı |
| `gear-weight` | hesaplayıcı | 267 (sekmeler dahil: 447) | Evet (açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | Hayır | Evet (`lib/tool-examples.test.ts` — satır içi formül örneği) | Kapalı |
| `gear-helix-axial` | hesaplayıcı | 269 (sekmeler dahil: 476) | Evet (giriş özeti, açıklama sekmesi) | Evet (açıklama sekmesi) | Evet (örnekler sekmesi) | Hayır | Evet (`lib/tool-examples.test.ts` — satır içi formül örneği) | Kapalı |
| `gear-viscosity` | hesaplayıcı | 278 (sekmeler dahil: 490) | Evet (açıklama sekmesi) | Evet (açıklama sekmesi) | Evet (örnekler sekmesi) | DIN 51517-3, ISO 12925-1, DIN 51517 | Evet (`lib/tool-examples.test.ts` — satır içi formül örneği) | Kapalı |
| `gear-ratio` | hesaplayıcı | 299 (sekmeler dahil: 490) | Evet (sonuç alanı, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 6336 | Evet (`lib/tool-examples.test.ts` — satır içi formül örneği) | Kapalı |
| `gear-module` | hesaplayıcı | 300 (sekmeler dahil: 496) | Evet (sonuç alanı, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 54, DIN 780 | Evet (`tests/gear-module.test.ts`, `lib/tool-examples.test.ts`) | Kapalı |
| `production-project` | rehber-paket | 301 (sekmeler dahil: 718) | Evet (alt modül notu, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 22400, DIN 9870 | Hayır | Kapalı |
| `gear-simulations` | rehber-paket | 302 (sekmeler dahil: 470) | Evet (açıklama sekmesi) | Evet (açıklama sekmesi) | Evet (örnekler sekmesi) | Hayır | Hayır | Kapalı |
| `basic-engineering` | hesaplayıcı | 318 (sekmeler dahil: 577) | Evet (hesap alanı, açıklama sekmesi) | Evet (açıklama sekmesi) | Hayır | Fourier, ISO 10456 | Evet (`tests/basic-engineering.test.ts`) | Kapalı |
| `heat-energy` | rehber-paket | 326 (sekmeler dahil: 751) | Evet (sonuç alanı, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 12241 | Hayır | Kapalı |
| `gear-calculators` | rehber-paket | 328 (sekmeler dahil: 509) | Hayır (yalnızca kart özetinde tek satır Ft=2·T/d; ayrı formül bölümü yok) | Hayır | Evet (örnekler sekmesi) | DIN 3960, ISO 6336, ISO 54, DIN 51517 | Hayır | Kapalı |
| `sanity-check` | hesaplayıcı | 329 (sekmeler dahil: 602) | Evet (açıklama sekmesi; kullanıcı formül alanı) | Evet (açıklama sekmesi) | Hayır | ISO 80000-4, ISO 80000-1 | Evet (`lib/sanityCheck/engine.test.ts`, `lib/tool-examples.test.ts`) | Kapalı |
| `gear-backlash` | hesaplayıcı | 335 (sekmeler dahil: 545) | Evet (açıklama sekmesi) | Evet (açıklama sekmesi) | Evet (örnekler sekmesi) | DIN 3967, AGMA 2002 | Evet (`lib/tool-examples.test.ts` — satır içi formül örneği) | Kapalı |
| `belt-length` | hesaplayıcı | 358 (sekmeler dahil: 827) | Evet (sonuç/alt not, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Hayır | DIN 7753-1, ISO 5296 | Evet (`tests/belt-length.test.ts`, `lib/tool-examples.test.ts`) | Kapalı |
| `strength-statics` | rehber-paket | 358 (sekmeler dahil: 797) | Evet (sonuç alanı, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | Euler, Von Mises, EN 1993-1-1, DIN 4114 | Hayır | Kapalı |
| `param-chart` | hesaplayıcı | 377 (sekmeler dahil: 577) | Evet (hesap alanı, açıklama sekmesi) | Evet (açıklama sekmesi) | Hayır | Hooke, Shigley | Evet (`tests/param-chart.test.ts`) | Kapalı |
| `heat-treatment` | referans | 396 (sekmeler dahil: 876) | Hayır | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 683, ISO 2639 | Hayır | Kapalı |
| `bolt-database` | referans | 398 (sekmeler dahil: 988) | Evet (üst yöntem notu, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 898-1, VDI 2230, ISO 4014, ISO 4017, DIN 933, ISO 4762 | Hayır | Kapalı |
| `materials-manufacturing` | rehber-paket | 399 (sekmeler dahil: 801) | Evet (açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 286, ASME, ISO 5817, EN 1993-1-8 | Hayır | Kapalı |
| `fluids-hvac` | rehber-paket | 406 (sekmeler dahil: 813) | Evet (sonuç alanı, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | Darcy-Weisbach, Colebrook-White, DIN 1988, Swamee-Jain | Hayır | Kapalı |
| `simple-stress` | hesaplayıcı | 424 (sekmeler dahil: 621) | Evet (yöntem notları, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (yöntem notları) | ISO 6892-1, Shigley | Hayır | Kapalı |
| `machine-elements` | rehber-paket | 445 (sekmeler dahil: 898) | Evet (açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 281, DIN 6885-1, ISO 6336 | Hayır | Kapalı |
| `sealing-guide` | referans | 459 (sekmeler dahil: 934) | Evet (açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 3601-2, DIN 3760 | Hayır | Kapalı |
| `bearing-life` | hesaplayıcı | 526 (sekmeler dahil: 609) | Evet (hesap/formül alanı, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (Araç Özel Dokümantasyonu) | ISO 281 | Evet (`tests/bearing-life.test.ts`, `lib/tool-docs-standard.test.ts`) | Kapalı |
| `coating-guide` | referans | 581 (sekmeler dahil: 1034) | Hayır | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ISO 2081, ISO 1461, ISO 9227, ISO 19598, ISO 9717, DIN 50938 | Hayır | Kapalı |
| `reference` | referans | 613 (sekmeler dahil: 628) | Hayır | Evet (ana görünüm) | Hayır | ISO 773, ISO 273, ISO 286, DIN 6885-1 | Hayır | Kapalı |
| `material-cards` | referans | 861 (sekmeler dahil: 1346) | Hayır | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | ASTM, EN 10025, EN 10083, EN 10088, ASTM A240, EN 573 | Hayır | Kapalı |
| `gear-design` | referans | 1460 (sekmeler dahil: 1819) | Evet (rehber içeriği, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (örnekler sekmesi) | DIN 3990, ISO 6336, ISO 2768, DIN 51509, ISO 1328, DIN 3960 | Hayır | Kapalı |
| `shaft-torsion` | hesaplayıcı | 1705 (sekmeler dahil: 1785) | Evet (hesap/formül alanı, derin rehber MDX'i, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (derin rehber MDX'i + dokümantasyon) | von Mises, Shigley, ASME B106.1M, Hooke, DIN 743-1 | Evet (`tests/shaft-torsion.test.ts`, `lib/tool-docs-standard.test.ts`) | Açık |
| `parallel-key` | hesaplayıcı | 1.150 | Evet (sonuç alanı, açıklama metni) | Evet (açıklama metni) | Evet (sonuç alanı ve çözümlü örnek) | DIN 6892, DIN 6885-1, DIN 3990-1 | Evet (`tests/parallel-key.test.ts`) | Açık |
| `torque-power` | hesaplayıcı | 1723 (sekmeler dahil: 1827) | Evet (sonuç alanı, yöntem notları, derin rehber MDX'i, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (derin rehber MDX'i) | ISO 3046, DIN 70020, DIN 70020-3, ISO 3046-1, ISO 10816-3, VDI 2241 | Evet (`tests/torque-power.test.ts`, `lib/tool-docs-standard.test.ts`) | Açık |
| `fillet-weld` | hesaplayıcı | 1738 (sekmeler dahil: 2122) | Evet (derin rehber MDX'i, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (derin rehber MDX'i) | EN 1993-1-9, EN 1993-1-8, Shigley, AWS D1.1, ISO 2553, ISO 5817 | Evet (`tests/fillet-weld.test.ts`, `lib/tool-docs-standard.test.ts`) | Açık |
| `unit-converter` | hesaplayıcı | 1783 (sekmeler dahil: 1853) | Evet (sonuç alanı, yöntem notları, derin rehber MDX'i, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (derin rehber MDX'i + dokümantasyon) | Pascal, ISO 80000-1, ISO 80000-4, ASTM SI | Evet (`tests/unit-converter.test.ts`, `lib/tool-examples.test.ts`, `lib/tool-docs-standard.test.ts`) | Açık |
| `tolerance-lab` | hesaplayıcı | 1799 (sekmeler dahil: 1811) | Evet (hesap alanı, derin rehber MDX'i) | Evet (ana görünüm) | Evet (derin rehber MDX'i) | ASME Y14.5, ISO 1101, ISO 286-1, ASME Y14.5-2018, ISO 14405-1, ISO 281 | Evet (`tests/tolerance-stack.test.ts`) | Açık |
| `bending-stress` | hesaplayıcı | 1924 (sekmeler dahil: 2201) | Evet (sonuç alanı, derin rehber MDX'i, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (derin rehber MDX'i) | Euler-Bernoulli, Navier, Hooke, von Mises, EN 1993-1-1, DIN 18800-1 | Hayır | Açık |
| `pipe-pressure-loss` | hesaplayıcı | 2016 (sekmeler dahil: 2091) | Evet (sonuç alanı, derin rehber MDX'i, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (derin rehber MDX'i + dokümantasyon) | Darcy-Weisbach, Swamee-Jain, Colebrook-White, ISO 4006, DIN EN 10255, EN 10216 | Evet (`tests/pipe-pressure-loss.test.ts`, `lib/tool-docs-standard.test.ts`) | Açık |
| `hydraulic-cylinder` | hesaplayıcı | 2016 (sekmeler dahil: 2098) | Evet (sonuç alanı, derin rehber MDX'i, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (derin rehber MDX'i + dokümantasyon) | Euler, Pascal, ISO 3320, ISO 6020, ISO 4413, ISO 6020-2 | Evet (`tests/hydraulic-cylinder.test.ts`, `lib/tool-docs-standard.test.ts`) | Açık |
| `bolt-calculator` | hesaplayıcı | 2140 (sekmeler dahil: 2321) | Evet (sonuç alanı, yöntem notları, derin rehber MDX'i, açıklama sekmesi) | Evet (ana görünüm + açıklama sekmesi) | Evet (derin rehber MDX'i + dokümantasyon) | ISO 898-1, VDI 2230, EN 10269, ISO 68-1, Shigley, DIN 25201 | Evet (`tests/bolt-calculator.test.ts`, `tests/bolt-torque-table.test.ts`, `lib/tool-examples.test.ts`, `lib/tool-docs-standard.test.ts`) | Açık |
