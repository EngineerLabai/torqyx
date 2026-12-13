---
title: "Cıvata Boyut ve Ön Yük Hesabı: Nasıl Kullanılır?"
description: "Cıvata ön yük, tork ve emniyet değerlerini adım adım hesaplamak için pratik rehber."
date: "2026-03-07"
updatedAt: "2026-03-07"
standards:
  - "ISO 898-1"
  - "ISO 68-1"
relatedTools:
  - "torque-power"
  - "shaft-torsion"
  - "fillet-weld"
  - "pipe-pressure-loss"
---

## Problem Tanımı

Cıvata bağlantılarında iki kritik risk vardır: yetersiz ön yük ve aşırı sıkma.
Yetersiz ön yük gevşemeye, aşırı sıkma ise kalıcı uzamaya veya kopmaya gider.
Bu hesap, bağlantı güvenliğini hızlı ve tekrarlanabilir şekilde kontrol etmek için yapılır.

## Formül Açıklaması

Adım 1: Diş adımı ve nominal çap ile gerilme alanı `As` hesaplanır.

Adım 2: Hedef ön yük `F_i = c * A_s * S_p` seçilir (`c = 0.75` sökülüp tekrar takılan bağlantılar için varsayılan, `c = 0.90` kalıcı bağlantılar için; `S_p`: ISO 898-1 proof gerilmesi).
`(Shigley / Machinery's Handbook nut-factor yöntemi)`

Adım 3: Sıkma torku nut-factor bağıntısıyla hesaplanır:

`T = K * F_i * d`

- `T`: sıkma torku (N·m)
- `K`: yağlama ve kaplamayı kapsayan ampirik tork faktörü (±%25+ saha dağılımı)
- `F_i`: ön yük (N)
- `d`: nominal çap (m)

Adım 4: Elde edilen gerilme, proof gerilmesi `S_p` ile karşılaştırılır ve emniyet oranı yorumlanır.

Karar akışı:

```text
Malzeme + Geometri -> As -> Hedef Ön Yük -> Tork -> Gerilme Kontrolü
```

## Örnek Çözüm

Örnek giriş:

- Nominal çap: `M12`
- Diş adımı: `1.75 mm`
- Malzeme sınıfı: `8.8` (`S_p = 580 MPa`)
- Ön yük oranı `c`: `0.75` (`A_s = 84.27 mm² -> F_i = 36.66 kN`)
- Tork faktörü `K`: `0.20` (Çinko kaplı / Bilinmiyor)

Hesap:

1. Nominal çap metre cinsinden: `d = 0.012 m`
2. `T = 0.20 * 36656 * 0.012 = 87.98 N·m`
3. Sonuç: Yaklaşık `88.0 N·m` sıkma torku gerekir.

Bu değer saha koşullarında anahtar hassasiyeti ve yağlama durumuna göre doğrulanmalıdır.

## Sık Yapılan Hatalar

- `mm` ile `m` karıştırmak
- K katsayısını sabit kabul etmek (yağlama değişirse sonuç ciddi değişir)
- Diş tolerans etkilerini göz ardı etmek
- Sonucu malzeme akma sınırı ile karşılaştırmamak

## Uygulama sınırı ve doğrulama

Bu araç, ön yük ile tork arasındaki `T = K × F_preload × d` yaklaşımını hızlı bir ilk kontrol için kullanır. VDI 2230'un tam birleşim modeli, sürtünme dağılımı, oturma kaybı veya işletme yükü analizi burada uygulanmaz.

Bağlantı sınıfı ve diş geometrisi için proje dokümanında kullanılan ISO 898-1 ve ISO 68-1 sürümleri doğrulanmalıdır. Nihai tasarımda lisanslı standart metni, üretici verileri ve gerçek yağlama/anahtar koşulları esas alınmalıdır.

## İlgili Araçlar

- [Güç - Tork - Devir](/tr/tools/torque-power)
- [Mil Burulma](/tr/tools/shaft-torsion)
- [Köşe Kaynak Boyutlandırma](/tr/tools/fillet-weld)
- [Boru Basınç Kaybı](/tr/tools/pipe-pressure-loss)
