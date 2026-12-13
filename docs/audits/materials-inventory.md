# TORQYX Malzeme Detay Sayfaları İçerik ve İndeks Envanteri

Bu envanter, `src/data/materials/materials.json` içindeki **221 malzeme kaydının tamamı** ve `app/[locale]/materials/[id]/page.tsx` render çıktısı incelenerek, `config/indexing.ts` ile `utils/material-indexing.ts` içindeki ortak eşik kurallarına göre üretilmiştir.

## Eşikler ve Veri Modeli Eşlemesi

- **Çekirdek özellik eşiği (`MATERIAL_MIN_CORE_FIELDS`):** En az **6 / 8** çekirdek özellik alanının dolu olması.
- **Özgün metin eşiği (`MATERIAL_MIN_UNIQUE_WORDS`):** Tablolar dışında en az **100** özgün kelime (aynı cümlenin malzeme sayfalarının **>%10**'undan fazlasında — yani 221 kayıtta >22 sayfada — geçtiği tekrar cümleler ve sayfa arayüz şablonu sayılmaz).
- **İngilizce dil kuralı:** `/en/materials/[id]` sayfasının indekslenebilmesi için metnin boş olmaması ve Türkçe karakter/sözcük taşımaması gerekir.

| Çekirdek Alan | `MaterialEntry` Karşılığı | Mevcut Durum (221 Kayıt) |
| --- | --- | --- |
| Yoğunluk | `density` (`number`) | 221 / 221 dolu |
| Elastisite modülü | `E` (`number`) | 221 / 221 dolu |
| Çekme dayanımı ($R_m$) | `UTS` (`number \| null`) | 199 / 221 dolu (22 `null`) |
| Akma dayanımı ($R_e / R_{p0.2}$) | `yield` (`number \| null`) | 187 / 221 dolu (34 `null`) |
| Kopma uzaması | Veri modelinde yok (`—`) | 0 / 221 (alan tanımlı değil) |
| Sertlik | Veri modelinde yok (`—`) | 0 / 221 (alan tanımlı değil) |
| Isıl iletkenlik | Veri modelinde yok (`—`) | 0 / 221 (alan tanımlı değil) |
| Isıl genleşme katsayısı | `alpha` (`number`) | 221 / 221 dolu |

> **Ek alan notu:** `MaterialEntry` şemasında ayrıca kayma modülü (`G`, 221/221 dolu) alanı bulunmaktadır; bu alan yukarıdaki 8 çekirdek alan listesinde yer almadığı için 8 üzerinden çekirdek sayımına dahil edilmemiştir.

## Özet Bulgular

- **Toplam malzeme kaydı:** 221
- **Çekirdek alan dağılımı (8 alan üzerinden):** 5/8 dolu: **187**, 4/8 dolu: **12**, 3/8 dolu: **22** (en fazla 5/8 dolu olduğu için **0 / 221** kayıt 6/8 eşiğini geçer).
- **Özgün metin durumu:** `notes` alanı yalnızca 11 kısa İngilizce cümleden oluşur (en uzun not 9 kelime; en büyük 3 cümle sırasıyla 65, 44 ve 30 sayfada yani >%10 oranında tekrarlandığı için **139** kayıtta özgün kelime sayısı **0**, kalan **82** kayıtta **4–9 kelime**dir). **0 / 221** kayıt 100 kelime eşiğini geçer.
- **Dil durumu (TR / EN):** Mevcut `notes` metinleri tüm kayıtlarda İngilizcedir (`notesTr` alanı yoktur); dolayısıyla EN sayfalarında metin İngilizce olsa da 4–9 kelime uzunluğunda ve çekirdek alan sayısı <=5 kaldığı için indeks eşiğini geçememektedir. TR sayfalarında ise `notes` hem İngilizce hem <=9 kelimedir.
- **İndekslenen detay sayfası (TR / EN):** **0 TR**, **0 EN** (tüm 221 detay sayfası `noindex, follow` olarak işaretlenir ve sitemap'ten çıkarılır; liste sayfaları `/tr/materials` ve `/en/materials` indekslenebilir ve sitemap'te kalır).

## Tam Envanter (221 Malzeme — Özgün Kelime Sayısına Göre Azalan Sıra)

*(Tablo dışı toplam kelime sütunu sayfadaki başlık, rozet, buton, etiket ve kaynak alanı dahil `<dl>` dışındaki tüm metni; Özgün Kelime sütunu ise şablon arayüzü ve >%10 tekrarlı cümleler elendikten sonraki `notes` kelime sayısını gösterir.)*

| # | ID | Malzeme | Dolu Çekirdek Alan | Tablo Dışı Toplam Kelime (TR / EN) | Özgün Kelime (`notes`) | Standart / Kaynak Atfı | EN Metin Durumu | İndeks (TR / EN) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `astm-a48-class-30` | ASTM A48 Class 30 | 5 / 8 | 62 / 73 | 9 | Evet (`ASTM A48`; `ISO 185`, `ASM Handbook Vol. 1`) | İngilizce (9w benzersiz not) | noindex, follow / noindex, follow |
| 2 | `astm-a536-65-45-12` | ASTM A536 65-45-12 | 5 / 8 | 61 / 72 | 9 | Evet (`ASTM A536`; `ISO 185`, `ASM Handbook Vol. 1`) | İngilizce (9w benzersiz not) | noindex, follow / noindex, follow |
| 3 | `en-gjl-200` | EN-GJL-200 | 5 / 8 | 59 / 70 | 9 | Evet (`EN 1561`; `ISO 185`, `ASM Handbook Vol. 1`) | İngilizce (9w benzersiz not) | noindex, follow / noindex, follow |
| 4 | `en-gjl-250` | EN-GJL-250 | 5 / 8 | 59 / 70 | 9 | Evet (`EN 1561`; `ISO 185`, `ASM Handbook Vol. 1`) | İngilizce (9w benzersiz not) | noindex, follow / noindex, follow |
| 5 | `en-gjl-300` | EN-GJL-300 | 5 / 8 | 59 / 70 | 9 | Evet (`EN 1561`; `ISO 185`, `ASM Handbook Vol. 1`) | İngilizce (9w benzersiz not) | noindex, follow / noindex, follow |
| 6 | `en-gjs-400-15` | EN-GJS-400-15 | 5 / 8 | 59 / 70 | 9 | Evet (`EN 1563`; `ISO 185`, `ASM Handbook Vol. 1`) | İngilizce (9w benzersiz not) | noindex, follow / noindex, follow |
| 7 | `en-gjs-500-7` | EN-GJS-500-7 | 5 / 8 | 59 / 70 | 9 | Evet (`EN 1563`; `ISO 185`, `ASM Handbook Vol. 1`) | İngilizce (9w benzersiz not) | noindex, follow / noindex, follow |
| 8 | `en-gjs-600-3` | EN-GJS-600-3 | 5 / 8 | 59 / 70 | 9 | Evet (`EN 1563`; `ISO 185`, `ASM Handbook Vol. 1`) | İngilizce (9w benzersiz not) | noindex, follow / noindex, follow |
| 9 | `cfrp-quasi-isotropic` | CFRP (quasi-isotropic) | 4 / 8 | 56 / 67 | 8 | Evet (`ASTM D3039`; `ASTM D3039`, `Composite datasheets`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 10 | `cfrp-ud` | CFRP (UD) | 4 / 8 | 56 / 67 | 8 | Evet (`ASTM D3039`; `ASTM D3039`, `Composite datasheets`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 11 | `gfrp-quasi-isotropic` | GFRP (quasi-isotropic) | 4 / 8 | 56 / 67 | 8 | Evet (`ASTM D3039`; `ASTM D3039`, `Composite datasheets`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 12 | `gfrp-ud` | GFRP (UD) | 4 / 8 | 56 / 67 | 8 | Evet (`ASTM D3039`; `ASTM D3039`, `Composite datasheets`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 13 | `12080` | 1.2080 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 14 | `12083` | 1.2083 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 15 | `12311` | 1.2311 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 16 | `12312` | 1.2312 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 17 | `12343` | 1.2343 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 18 | `12344` | 1.2344 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 19 | `12379` | 1.2379 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 20 | `12714` | 1.2714 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 21 | `12767` | 1.2767 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 22 | `a2` | A2 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 23 | `d2` | D2 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 24 | `d3` | D3 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 25 | `h11` | H11 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 26 | `h13` | H13 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 27 | `l6` | L6 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 28 | `m2` | M2 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 29 | `m42` | M42 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 30 | `o1` | O1 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 31 | `o2` | O2 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 32 | `p20` | P20 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 33 | `p20ni` | P20+Ni | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 34 | `s7` | S7 | 3 / 8 | 60 / 71 | 8 | Evet (`Tool steel`; `AISI Tool Steel Guide`, `ASM Handbook Vol. 1`) | İngilizce (8w benzersiz not) | noindex, follow / noindex, follow |
| 35 | `52100` | 52100 | 5 / 8 | 55 / 66 | 6 | Evet (`AISI 52100`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 36 | `abs` | ABS | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 2580`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 37 | `hdpe` | HDPE | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1872`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 38 | `ldpe` | LDPE | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1872`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 39 | `pa6` | PA6 | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1874`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 40 | `pa66` | PA66 | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1874`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 41 | `pa66-gf30` | PA66 GF30 | 5 / 8 | 54 / 65 | 6 | Evet (`ISO 1874`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 42 | `pbt` | PBT | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 7792`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 43 | `pc` | PC | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 7391`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 44 | `peek` | PEEK | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1043`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 45 | `pei` | PEI | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1043`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 46 | `pet` | PET | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1043`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 47 | `pet-g` | PET-G | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1043`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 48 | `pmma` | PMMA | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 7823`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 49 | `pom-c` | POM-C | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 15851`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 50 | `pom-h` | POM-H | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 15851`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 51 | `pp` | PP | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1873`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 52 | `pps` | PPS | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1043`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 53 | `ptfe` | PTFE | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 12086`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 54 | `pvc-u` | PVC-U | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 1452`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 55 | `pvdf` | PVDF | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 10931`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 56 | `uhmwpe` | UHMWPE | 5 / 8 | 53 / 64 | 6 | Evet (`ISO 11542`; `ISO 1043`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 57 | `cr` | CR | 4 / 8 | 53 / 64 | 6 | Evet (`ISO 1629`; `ISO 1629`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 58 | `epdm` | EPDM | 4 / 8 | 53 / 64 | 6 | Evet (`ISO 1629`; `ISO 1629`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 59 | `ffkm` | FFKM | 4 / 8 | 53 / 64 | 6 | Evet (`ISO 1629`; `ISO 1629`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 60 | `fkm` | FKM | 4 / 8 | 53 / 64 | 6 | Evet (`ISO 1629`; `ISO 1629`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 61 | `hnbr` | HNBR | 4 / 8 | 53 / 64 | 6 | Evet (`ISO 1629`; `ISO 1629`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 62 | `nbr` | NBR | 4 / 8 | 53 / 64 | 6 | Evet (`ISO 1629`; `ISO 1629`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 63 | `tpu` | TPU | 4 / 8 | 53 / 64 | 6 | Evet (`ISO 1629`; `ISO 1629`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 64 | `vmq` | VMQ | 4 / 8 | 53 / 64 | 6 | Evet (`ISO 1629`; `ISO 1629`, `Material datasheets`) | İngilizce (6w benzersiz not) | noindex, follow / noindex, follow |
| 65 | `hastelloy-c276` | Hastelloy C276 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B575`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 66 | `hastelloy-x` | Hastelloy X | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B435`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 67 | `incoloy-800h` | Incoloy 800H | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B409`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 68 | `incoloy-825` | Incoloy 825 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B424`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 69 | `inconel-600` | Inconel 600 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B168`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 70 | `inconel-625` | Inconel 625 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B443`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 71 | `inconel-718` | Inconel 718 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B637`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 72 | `inconel-725` | Inconel 725 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B805`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 73 | `monel-400` | Monel 400 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B127`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 74 | `monel-k500` | Monel K500 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B865`; `ASTM B446`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 75 | `ti-grade-1` | Ti Grade 1 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B348`; `ASTM B348`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 76 | `ti-grade-2` | Ti Grade 2 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B348`; `ASTM B348`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 77 | `ti-grade-23-eli` | Ti Grade 23 (ELI) | 5 / 8 | 56 / 67 | 4 | Evet (`ASTM F136`; `ASTM B348`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 78 | `ti-grade-3` | Ti Grade 3 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B348`; `ASTM B348`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 79 | `ti-grade-4` | Ti Grade 4 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B348`; `ASTM B348`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 80 | `ti-grade-5-ti-6al-4v` | Ti Grade 5 (Ti-6Al-4V) | 5 / 8 | 56 / 67 | 4 | Evet (`ASTM B348`; `ASTM B348`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 81 | `ti-grade-7` | Ti Grade 7 | 5 / 8 | 55 / 66 | 4 | Evet (`ASTM B348`; `ASTM B348`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 82 | `ti-grade-9-ti-3al-25v` | Ti Grade 9 (Ti-3Al-2.5V) | 5 / 8 | 56 / 67 | 4 | Evet (`ASTM B348`; `ASTM B348`, `ASM Handbook Vol. 2`) | İngilizce (4w benzersiz not) | noindex, follow / noindex, follow |
| 83 | `1050a` | 1050A | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 84 | `1100` | 1100 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 1100`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 85 | `1200` | 1200 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 86 | `13-8mo` | 13-8Mo | 5 / 8 | 55 / 66 | 0 | Evet (`AMS 5629`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 87 | `15-5ph` | 15-5PH | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A564`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 88 | `15crni6` | 15CrNi6 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10084`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 89 | `16mncr5` | 16MnCr5 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10084`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 90 | `17-4ph` | 17-4PH | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A564`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 91 | `17crnimo6` | 17CrNiMo6 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10084`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 92 | `18crnimo7-6` | 18CrNiMo7-6 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10084`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 93 | `201` | 201 | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 94 | `2011` | 2011 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 95 | `2014` | 2014 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 96 | `2024-t3` | 2024-T3 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 97 | `20mncr5` | 20MnCr5 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10084`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 98 | `2205-duplex` | 2205 Duplex | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 99 | `2219` | 2219 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 100 | `2507-super-duplex` | 2507 Super Duplex | 5 / 8 | 57 / 68 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 101 | `254smo` | 254SMO | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 102 | `25crmo4` | 25CrMo4 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10083`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 103 | `3003` | 3003 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 104 | `3004` | 3004 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 105 | `301` | 301 | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 106 | `30crnimo8` | 30CrNiMo8 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10083`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 107 | `3105` | 3105 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 108 | `34crnimo6` | 34CrNiMo6 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10083`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 109 | `356-t6` | 356-T6 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B26`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 110 | `410s` | 410S | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 111 | `4130` | 4130 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 4130`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 112 | `4140` | 4140 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 4140`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 113 | `4145` | 4145 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 4145`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 114 | `420f` | 420F | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A276`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 115 | `42crmo4` | 42CrMo4 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10083`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 116 | `430f` | 430F | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A582`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 117 | `4330` | 4330 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 4330`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 118 | `4340` | 4340 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 4340`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 119 | `4340m` | 4340M | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 4340M`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 120 | `446` | 446 | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 121 | `5005` | 5005 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 122 | `5052` | 5052 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 123 | `5059` | 5059 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 124 | `5083` | 5083 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 125 | `5086` | 5086 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 126 | `5089` | 5089 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 127 | `5160` | 5160 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 5160`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 128 | `5454` | 5454 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 129 | `5754` | 5754 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 130 | `6005a` | 6005A | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 131 | `6013` | 6013 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 132 | `6060` | 6060 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 133 | `6061-t6` | 6061-T6 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 6061`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 134 | `6063-t6` | 6063-T6 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 6063`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 135 | `6069` | 6069 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 136 | `6081` | 6081 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 137 | `6082-t6` | 6082-T6 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 138 | `6111` | 6111 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 6111`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 139 | `6150` | 6150 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 6150`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 140 | `7005` | 7005 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 141 | `7020` | 7020 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 573`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 142 | `7039` | 7039 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 7039`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 143 | `7049` | 7049 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 7049`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 144 | `7050-t7451` | 7050-T7451 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 7050`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 145 | `7075-t6` | 7075-T6 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 7075`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 146 | `7075-t73` | 7075-T73 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 7075`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 147 | `7079` | 7079 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 7079`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 148 | `7475-t761` | 7475-T761 | 5 / 8 | 53 / 64 | 0 | Evet (`AA 7475`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 149 | `8620` | 8620 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 8620`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 150 | `904l` | 904L | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 151 | `9310` | 9310 | 5 / 8 | 55 / 66 | 0 | Evet (`AISI 9310`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 152 | `a356-t6` | A356-T6 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B26`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 153 | `a357-t6` | A357-T6 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B26`; `EN 573`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 154 | `a36` | A36 | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A36`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 155 | `a516-grade-70` | A516 Grade 70 | 5 / 8 | 57 / 68 | 0 | Evet (`ASTM A516`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 156 | `a572-grade-50` | A572 Grade 50 | 5 / 8 | 57 / 68 | 0 | Evet (`ASTM A572`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 157 | `a992` | A992 | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM A992`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 158 | `ae42` | AE42 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B94`; `ASTM B90`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 159 | `aisi-1010` | AISI 1010 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 160 | `aisi-1015` | AISI 1015 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 161 | `aisi-1018` | AISI 1018 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 162 | `aisi-1020` | AISI 1020 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 163 | `aisi-1025` | AISI 1025 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 164 | `aisi-1030` | AISI 1030 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 165 | `aisi-1035` | AISI 1035 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 166 | `aisi-1040` | AISI 1040 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 167 | `aisi-1045` | AISI 1045 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 168 | `aisi-1050` | AISI 1050 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 169 | `aisi-1060` | AISI 1060 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 170 | `aisi-1070` | AISI 1070 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 171 | `aisi-1080` | AISI 1080 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 172 | `aisi-1090` | AISI 1090 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 173 | `aisi-1095` | AISI 1095 | 5 / 8 | 56 / 67 | 0 | Evet (`AISI 10xx`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 174 | `aisi-304` | AISI 304 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 175 | `aisi-304l` | AISI 304L | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 176 | `aisi-309` | AISI 309 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 177 | `aisi-310` | AISI 310 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 178 | `aisi-316` | AISI 316 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 179 | `aisi-316l` | AISI 316L | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 180 | `aisi-316ti` | AISI 316Ti | 5 / 8 | 56 / 67 | 0 | Evet (`EN 10088`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 181 | `aisi-321` | AISI 321 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 182 | `aisi-347` | AISI 347 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 183 | `aisi-409` | AISI 409 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 184 | `aisi-410` | AISI 410 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 185 | `aisi-420` | AISI 420 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 186 | `aisi-430` | AISI 430 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 187 | `aisi-431` | AISI 431 | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A240`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 188 | `aisi-440a` | AISI 440A | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A276`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 189 | `aisi-440b` | AISI 440B | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A276`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 190 | `aisi-440c` | AISI 440C | 5 / 8 | 56 / 67 | 0 | Evet (`ASTM A276`; `ASTM A240`, `ASM Handbook Vol. 13`) | İngilizce (5w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 191 | `am60b` | AM60B | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B94`; `ASTM B90`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 192 | `az31b` | AZ31B | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B90`; `ASTM B90`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 193 | `az91d` | AZ91D | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B94`; `ASTM B90`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 194 | `c10200-of` | C10200 (OF) | 5 / 8 | 54 / 65 | 0 | Evet (`ASTM B152`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 195 | `c11000-etp` | C11000 (ETP) | 5 / 8 | 54 / 65 | 0 | Evet (`ASTM B152`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 196 | `c12200-dhp` | C12200 (DHP) | 5 / 8 | 54 / 65 | 0 | Evet (`ASTM B152`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 197 | `c17200-becu` | C17200 (BeCu) | 5 / 8 | 54 / 65 | 0 | Evet (`ASTM B194`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 198 | `c26000-cartridge-brass` | C26000 (Cartridge Brass) | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM B36`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 199 | `c27000` | C27000 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B36`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 200 | `c27200` | C27200 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B36`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 201 | `c28000` | C28000 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B36`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 202 | `c36000-free-cutting-brass` | C36000 (Free-cutting Brass) | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM B16`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 203 | `c38500` | C38500 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B16`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 204 | `c46400-naval-brass` | C46400 (Naval Brass) | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM B21`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 205 | `c70600-cuni-90-10` | C70600 (CuNi 90/10) | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM B466`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 206 | `c71500-cuni-70-30` | C71500 (CuNi 70/30) | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM B466`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 207 | `c86300-manganese-bronze` | C86300 (Manganese Bronze) | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM B505`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 208 | `c93200-bearing-bronze` | C93200 (Bearing Bronze) | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM B505`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 209 | `c95400-al-bronze` | C95400 (Al Bronze) | 5 / 8 | 55 / 66 | 0 | Evet (`ASTM B148`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 210 | `c95500` | C95500 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B148`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 211 | `cual10ni5fe4` | CuAl10Ni5Fe4 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 1982`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 212 | `cusn12` | CuSn12 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 1982`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 213 | `cusn8` | CuSn8 | 5 / 8 | 53 / 64 | 0 | Evet (`EN 12163`; `EN 1652`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 214 | `e355` | E355 | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10305`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 215 | `s235jr` | S235JR | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10025-2`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 216 | `s275jr` | S275JR | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10025-2`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 217 | `s355jr` | S355JR | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10025-2`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 218 | `s420ml` | S420ML | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10025-4`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 219 | `s460ml` | S460ML | 5 / 8 | 55 / 66 | 0 | Evet (`EN 10025-4`; `EN 10083`, `ASM Handbook Vol. 1`) | İngilizce (6w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 220 | `we43` | WE43 | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B107`; `ASTM B90`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
| 221 | `zk60a` | ZK60A | 5 / 8 | 53 / 64 | 0 | Evet (`ASTM B107`; `ASTM B90`, `ASM Handbook Vol. 2`) | İngilizce (4w, >%10 tekrarlı şablon) | noindex, follow / noindex, follow |
