import PageShell from "@/components/layout/PageShell";
import ToolDocTabs from "@/components/tools/ToolDocTabs";
import { getToolDocsResponse } from "@/lib/toolDocs/loadToolDoc";
import { getLocaleFromCookies } from "@/utils/locale-server";
import type { Metadata } from "next";
import ToolSeo from "@/components/tools/ToolSeo";
import { buildToolMetadata } from "@/utils/tool-seo";
import { NOINDEX_FOLLOW_ROBOTS } from "@/utils/metadata";

const simulationsTr = [
  {
    title: "MAAG Sistemi Hareket Animasyonu",
    description: "Planya stroku ve kremayer bıçak senkronu; çift yüzey işleme diyagramı.",
    status: "Referans",
  },
  {
    title: "FELLOW Sistemi Dinamiği",
    description: "Dişli kesici yukarı çıkışta döner, aşağı inişte keser; eğik tabla ayarı görselleştirmesi.",
    status: "Referans",
  },
  {
    title: "Azdırma (Hobbing) Kesim Animasyonu",
    description: "Hob sarmal hareketi, radyal/eksenel besleme ve helis açısı ayarı; çok ağızlı hob aşınma senaryosu.",
    status: "Referans",
  },
  {
    title: "Taşlama Simülasyonu",
    description: "Profil vs form taşlama, soğutma akışı, yanma riski ve honing/superfinish etkisi.",
    status: "Referans",
  },
  {
    title: "Döküm Soğuma Animasyonu",
    description: "Besleyici/maça yerleşimi, katılaşma sırası ve büzülme risk alanlarının görselleştirilmesi.",
    status: "Referans",
  },
];

const simulationsEn = [
  {
    title: "MAAG System Motion Animation",
    description: "Planing stroke and rack-cutter synchronisation; dual-flank machining diagram.",
    status: "Reference",
  },
  {
    title: "FELLOW System Dynamics",
    description: "Gear cutter rotates on the upstroke and cuts on the downstroke; tilting-table adjustment visualisation.",
    status: "Reference",
  },
  {
    title: "Hobbing Process Animation",
    description: "Hob helix motion, radial/axial feed, and helix-angle setup; multi-tooth hob wear scenario.",
    status: "Reference",
  },
  {
    title: "Grinding Simulation",
    description: "Profile vs form grinding, coolant flow, burn risk, and honing/superfinish effects.",
    status: "Reference",
  },
  {
    title: "Casting Solidification Animation",
    description: "Riser/core placement, solidification sequence, and shrinkage risk zone visualisation.",
    status: "Reference",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const base = buildToolMetadata("gear-simulations", locale);
  return { ...base, robots: NOINDEX_FOLLOW_ROBOTS };
}

export default async function GearSimulationsPage() {
  const locale = await getLocaleFromCookies();
  const initialDocs = await getToolDocsResponse("gear-design/simulations", locale);
  const simulations = locale === "tr" ? simulationsTr : simulationsEn;

  const badgeLabel =
    locale === "tr" ? "Dişli Üretim Simülasyonları" : "Gear Manufacturing Simulations";
  const heading =
    locale === "tr"
      ? "MAAG, FELLOW, Azdırma ve taşlama/döküm simülasyonları"
      : "MAAG, FELLOW, Hobbing and Grinding / Casting Simulations";
  const subtext =
    locale === "tr"
      ? "Hareket ve proses adımları öğrenciler ve mühendisler için hızlı görsel rehber olarak özetlenir. Her kart, prosesin kontrol odağını ve hangi risklerin izlenmesi gerektiğini gösterir."
      : "Motion and process steps are summarised as quick visual references for students and engineers. Each card shows the control focus of the process and which risks to monitor.";
  const noteLabel = locale === "tr" ? "Proses kontrol notu" : "Process control note";
  const statusLabel = locale === "tr" ? "Referans" : "Reference";

  return (
    <PageShell>
      <ToolSeo toolId="gear-simulations" locale={locale} />
      <ToolDocTabs slug="gear-design/simulations" initialDocs={initialDocs}>
      <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.08),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(59,130,246,0.08),transparent_24%)]" />
        <div className="relative space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-sky-700">
              {badgeLabel}
            </span>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
              {statusLabel}
            </span>
          </div>
          <h1 className="text-balance text-2xl font-semibold leading-snug text-slate-900 md:text-3xl">
            {heading}
          </h1>
          <p className="text-sm leading-relaxed text-slate-700">
            {subtext}
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {simulations.map((sim) => (
          <article
            key={sim.title}
            className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-white p-4 text-sm shadow-sm"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold leading-snug text-slate-900 break-words">{sim.title}</h2>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                  {sim.status}
                </span>
              </div>
              <p className="text-[12px] leading-relaxed text-slate-700 break-words">{sim.description}</p>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <span>{noteLabel}</span>
              <button
                disabled
                className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-500"
              >
                {statusLabel}
              </button>
            </div>
          </article>
        ))}
      </section>
          </ToolDocTabs>
    </PageShell>
  );
}
