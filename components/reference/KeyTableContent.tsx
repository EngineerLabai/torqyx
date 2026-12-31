import type { ReactNode } from "react";
import Link from "next/link";
import { KEYWAY_TOLERANCE_BANDS } from "@/data/parallel-key-table";
import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";
import { localizeDecimals } from "@/utils/number-format";

type KeyTableContentProps = {
  locale: Locale;
};

const LINK = "font-medium text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:decoration-emerald-700";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

function DataTable({ headers, rows, minWidth }: { headers: string[]; rows: ReactNode[][]; minWidth: string }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className={`w-full border-collapse text-left text-sm sm:text-base ${minWidth}`}>
        <thead className="border-b border-slate-200 bg-slate-50 text-slate-900">
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col" className="px-3 py-2.5 font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {rows.map((cells, rowIndex) => (
            <tr key={rowIndex}>
              {cells.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className="whitespace-nowrap px-3 py-2.5 font-semibold text-slate-900">
                    {cell}
                  </th>
                ) : (
                  <td key={index} className="px-3 py-2.5">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Ltr = () => (
  <>
    l<sub>tr</sub>
  </>
);

export default function KeyTableContent({ locale }: KeyTableContentProps) {
  const path = (target: string) => withLocalePrefix(target, locale);
  const nowrap = (text: string) => <span className="whitespace-nowrap">{localizeDecimals(text, locale)}</span>;
  const toleranceRows = KEYWAY_TOLERANCE_BANDS.map((band) => [
    band.widths,
    nowrap(band.h9),
    nowrap(band.N9),
    nowrap(band.JS9),
    nowrap(band.P9),
    nowrap(band.H9),
    nowrap(band.D10),
  ]);

  if (locale === "tr") {
    return (
      <article className="max-w-4xl space-y-10 leading-relaxed text-slate-700">
        <Section title="Kanal eni hangi toleransla işlenir?">
          <p>
            Kama h9 toleransıyla satılır ve değişmez. Oturmanın sıkı mı boşluklu mu olacağını kanallar belirler. DIN 6885-1
            üç geçme tanımlar:
          </p>
          <DataTable
            minWidth=""
            headers={["Geçme", "Mil kanalı", "Göbek kanalı", "Nerede kullanılır?"]}
            rows={[
              ["Normal", "N9", "JS9", "Tek yönlü tork, sökülebilir göbek. En yaygın seçim."],
              ["Sıkı", "P9", "P9", "Darbeli ya da yön değiştiren tork. Sökmek zordur."],
              ["Kayar", "H9", "D10", "Göbeğin mil üzerinde kayması gereken yerler."],
            ]}
          />
          <p>
            Kaplin kataloglarında göbek kanalı çoğunlukla JS9, ağır çalışma için P9 verilir. Parçayı satın alıyorsanız
            kataloğa uyun.
          </p>
        </Section>

        <Section title="Kanal eni toleransları (mm)">
          <DataTable
            minWidth="min-w-[720px]"
            headers={["Kama eni b", "Kama h9", "Mil N9", "Göbek JS9", "Mil ve göbek P9", "Mil H9", "Göbek D10"]}
            rows={toleranceRows}
          />
          <p>
            Örnek: 40 mm mile 12 mm kama girer. Normal geçmede mil kanalı 11,957–12,000 mm, göbek kanalı 11,979–12,021 mm
            arasında olur.
          </p>
        </Section>

        <Section title="Kanal derinliği nasıl ölçülür?">
          <p>
            Milin yüzeyi yuvarlak olduğu için t₁ doğrudan ölçülemez. Atölyede kanalın dibinden karşı yüzeye kadar olan ölçü
            alınır: milde d − t₁, göbekte d + t₂. 40 mm mil için bu değerler 35 mm ve 43,3 mm&apos;dir. Çizimde bu iki ölçüyü
            verin.
          </p>
          <p>
            t₁ ile t₂&apos;nin toplamı kama yüksekliğinden biraz büyüktür. Aradaki 0,2–0,5 mm boşluk bilerek bırakılır; kama
            üstten değil, yan yüzlerinden yük taşır.
          </p>
        </Section>

        <Section title="Tablodaki tork nasıl hesaplandı?">
          <p>
            Sınırı göbekteki ezilme koyar. Kamanın göbekte kalan yüksekliği h − t₁, A tipinde taşıyan boyu <Ltr /> = L − b
            alınır:
          </p>
          <p className="rounded-r-xl border-l-4 border-emerald-500 bg-slate-50 px-4 py-3 text-slate-900">
            T = p<sub>em</sub> · (h − t₁) · <Ltr /> · d / 2000 = 100 · (8 − 5) · (56 − 12) · 40 / 2000 ={" "}
            <strong>264 N·m</strong>
          </p>
          <p>
            Bu değer 40 mm mil, 12 × 8 × 56 A tipi kama ve çelik göbek içindir. Darbeli yükte yük katsayısına bölün: hafif
            darbede 264 / 1,25 = 211 N·m kalır. Aynı kama kesilmeye karşı 1.563 N·m taşır, yani kesme burada sınır değildir.
            Başka tork, boy veya malzeme için{" "}
            <Link href={path("/tools/parallel-key")} className={LINK}>
              kama hesabını
            </Link>{" "}
            kullanın.
          </p>
        </Section>

        <Section title="A ve B tipi kama arasındaki fark">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>A tipi:</strong> İki ucu yuvarlaktır, parmak frezeyle açılan kapalı kanala oturur. Yuvarlak uçlar yük
              taşımaz.
            </li>
            <li>
              <strong>B tipi:</strong> İki ucu düzdür, disk frezeyle açılan kanala ya da mil ucuna konur. Boyunun tamamı yük
              taşır.
            </li>
            <li>
              <strong>C ve D tipi:</strong> A ve B tiplerinin vida delikli hâli. Göbek mil üzerinde kayacaksa kama mile
              vidalanır.
            </li>
          </ul>
          <p>
            12 × 8 × 56 kamada A tipi 264 N·m, B tipi 312 N·m taşır. B tipinde 56 mm&apos;nin 52 mm&apos;si hesaba girer, çünkü
            sınır 1,3 · d&apos;dir.
          </p>
        </Section>

        <Section title="Sık yapılan hatalar">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>t₁ ile t₂&apos;yi karıştırmak.</strong> Derin olan kanal mildedir. Tersi yapılırsa kama göbeğe girmez.
            </li>
            <li>
              <strong>Tablodan küçük kamayı yanlış sanmak.</strong> Tork yetiyorsa kalın mile küçük kesitli kama
              takılabilir. Tersi olmaz: ince mile büyük kama takılmaz.
            </li>
            <li>
              <strong>Kanal dibini keskin bırakmak.</strong> Tablodaki köşe yarıçapı r milin yorulma dayanımını korur.
            </li>
            <li>
              <strong>Kamanın göbeği eksenel tutacağını sanmak.</strong> Bunun için segman, fatura veya uç cıvatası gerekir.
            </li>
          </ul>
        </Section>

        <Section title="İlgili sayfalar">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <Link href={path("/tools/parallel-key")} className={LINK}>
                Kama hesabı
              </Link>
              : ezilme, kesme ve gereken boy
            </li>
            <li>
              <Link href={path("/guides/kama-tasarimi-101")} className={LINK}>
                Kama tasarımı rehberi
              </Link>
              : tip seçimi, malzeme ve kanalın mile etkisi
            </li>
            <li>
              <Link href={path("/blog/mil-gobek-baglantisi-kamali-flansli-gecme-cakma")} className={LINK}>
                Kama, flanş ve sıkı geçme karşılaştırması
              </Link>
            </li>
            <li>
              <Link href={path("/tools/shaft-torsion")} className={LINK}>
                Mil burulma hesabı
              </Link>
              : milin kendisi bu torku taşıyor mu?
            </li>
          </ul>
        </Section>

        <Section title="Kaynaklar">
          <ul className="list-disc space-y-2 pl-5">
            <li>DIN 6885-1:2021-11, Paralel kamalar, yüksek biçim: ölçüler ve toleranslar</li>
            <li>ISO 773 / BS 4235-1, Paralel kamalar ve kanalları</li>
            <li>ISO 286-2:2010, Delik ve miller için sınır sapmalar</li>
            <li>DIN 6892:2025-10, Paralel kamalar: hesap ve tasarım</li>
            <li>
              Ganter,{" "}
              <a href="https://live-katalog.ganternorm.com/pdf/ganter/en/6885_1.pdf" target="_blank" rel="noreferrer" className={LINK}>
                DIN 6885 kama kanalı bilgi sayfası
              </a>
            </li>
          </ul>
        </Section>
      </article>
    );
  }

  return (
    <article className="max-w-4xl space-y-10 leading-relaxed text-slate-700">
      <Section title="Which tolerance does the keyway width need?">
        <p>
          Keys are sold to h9, and that does not change. The keyways decide whether the fit is tight or loose. DIN 6885-1
          defines three fits:
        </p>
        <DataTable
          minWidth=""
          headers={["Fit", "Shaft keyway", "Hub keyway", "Where to use it"]}
          rows={[
            ["Normal", "N9", "JS9", "Torque in one direction, removable hub. The most common choice."],
            ["Tight", "P9", "P9", "Shocks or reversing torque. Hard to take apart."],
            ["Sliding", "H9", "D10", "Where the hub has to slide along the shaft."],
          ]}
        />
        <p>
          Coupling catalogs usually give JS9 for the hub keyway and P9 for heavy duty. If you buy the part, follow the
          catalog.
        </p>
      </Section>

      <Section title="Keyway width tolerances (mm)">
        <DataTable
          minWidth="min-w-[720px]"
          headers={["Key width b", "Key h9", "Shaft N9", "Hub JS9", "Shaft and hub P9", "Shaft H9", "Hub D10"]}
          rows={toleranceRows}
        />
        <p>
          Example: a 40 mm shaft takes a 12 mm wide key. With the normal fit, the shaft keyway measures 11.957–12.000 mm and
          the hub keyway 11.979–12.021 mm.
        </p>
      </Section>

      <Section title="How do you measure the keyway depth?">
        <p>
          The shaft surface is round, so t₁ cannot be measured directly. In the shop you measure from the bottom of the keyway
          to the opposite side: d − t₁ on the shaft and d + t₂ in the hub. For a 40 mm shaft these are 35 mm and 43.3 mm. Put
          these two dimensions on the drawing.
        </p>
        <p>
          t₁ and t₂ add up to slightly more than the key height. The gap of 0.2–0.5 mm is there on purpose: the key carries load
          on its sides, not on its top.
        </p>
      </Section>

      <Section title="How is the torque in the table calculated?">
        <p>
          Bearing pressure on the hub sets the limit. The key height in the hub is h − t₁, and the loaded length of a form A key
          is <Ltr /> = L − b:
        </p>
        <p className="rounded-r-xl border-l-4 border-emerald-500 bg-slate-50 px-4 py-3 text-slate-900">
          T = p<sub>allow</sub> · (h − t₁) · <Ltr /> · d / 2000 = 100 · (8 − 5) · (56 − 12) · 40 / 2000 ={" "}
          <strong>264 N·m</strong>
        </p>
        <p>
          This is for a 40 mm shaft, a 12 × 8 × 56 form A key, and a steel hub. With shocks, divide by the application factor:
          light shocks leave 264 / 1.25 = 211 N·m. Against shear the same key carries 1,563 N·m, so shear is not the limit here.
          For another torque, length, or material, use the{" "}
          <Link href={path("/tools/parallel-key")} className={LINK}>
            parallel key calculator
          </Link>
          .
        </p>
      </Section>

      <Section title="Form A or form B?">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Form A:</strong> Both ends are round. It sits in a closed keyway cut with an end mill. The round ends carry
            no load.
          </li>
          <li>
            <strong>Form B:</strong> Both ends are square. It goes into a keyway cut with a side milling cutter or onto a shaft
            end. Its full length carries load.
          </li>
          <li>
            <strong>Forms C and D:</strong> A and B with a screw hole. If the hub slides along the shaft, the key is screwed to
            the shaft.
          </li>
        </ul>
        <p>
          A 12 × 8 × 56 key carries 264 N·m as form A and 312 N·m as form B. Of the 56 mm of form B, 52 mm count, because the
          limit is 1.3 · d.
        </p>
      </Section>

      <Section title="Common mistakes">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Mixing up t₁ and t₂.</strong> The deeper keyway is in the shaft. The other way round, the key does not fit
            into the hub.
          </li>
          <li>
            <strong>Thinking a smaller key is wrong.</strong> If it carries the torque, a thick shaft can take a smaller key.
            The reverse does not work: a thin shaft cannot take a larger key.
          </li>
          <li>
            <strong>Leaving a sharp corner at the bottom.</strong> The corner radius r in the table protects the fatigue
            strength of the shaft.
          </li>
          <li>
            <strong>Expecting the key to hold the hub axially.</strong> That takes a retaining ring, a shoulder, or an end
            screw.
          </li>
        </ul>
      </Section>

      <Section title="Related pages">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <Link href={path("/tools/parallel-key")} className={LINK}>
              Parallel key calculator
            </Link>
            : bearing pressure, shear, and the length you need
          </li>
          <li>
            <Link href={path("/guides/kama-tasarimi-101")} className={LINK}>
              Key design guide
            </Link>
            : choosing the form, the material, and what the keyway does to the shaft
          </li>
          <li>
            <Link href={path("/blog/mil-gobek-baglantisi-kamali-flansli-gecme-cakma")} className={LINK}>
              Key, flange, and interference fit compared
            </Link>
          </li>
          <li>
            <Link href={path("/tools/shaft-torsion")} className={LINK}>
              Shaft torsion calculator
            </Link>
            : does the shaft itself carry this torque?
          </li>
        </ul>
      </Section>

      <Section title="Sources">
        <ul className="list-disc space-y-2 pl-5">
          <li>DIN 6885-1:2021-11, Parallel keys, deep pattern: dimensions and tolerances</li>
          <li>ISO 773 / BS 4235-1, Parallel keys and their keyways</li>
          <li>ISO 286-2:2010, Limit deviations for holes and shafts</li>
          <li>DIN 6892:2025-10, Parallel keys: calculation and design</li>
          <li>
            Ganter,{" "}
            <a href="https://live-katalog.ganternorm.com/pdf/ganter/en/6885_1.pdf" target="_blank" rel="noreferrer" className={LINK}>
              DIN 6885 keyway data sheet
            </a>
          </li>
        </ul>
      </Section>
    </article>
  );
}
