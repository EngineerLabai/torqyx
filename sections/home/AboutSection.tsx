import Image from "next/image";
import type { Locale } from "@/utils/locale";
import { getMessages } from "@/utils/messages";

type AboutSectionProps = {
  locale: Locale;
};

export default function AboutSection({ locale }: AboutSectionProps) {
  const copy = getMessages(locale).home.about;

  return (
    <section id="about" className="relative z-10 w-full pb-16">
      <div className="site-container flex w-full flex-col gap-4">
        <div className="flex flex-col gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300">{copy.kicker}</p>
          <h2 className="text-2xl font-bold text-white md:text-3xl">{copy.title}</h2>
          <p className="text-sm text-slate-300 md:text-base">{copy.lead}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/50 p-5 text-sm text-slate-200 backdrop-blur">
            <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl">
              <Image
                src="/images/general-machine-diagram.webp"
                alt={locale === "tr" ? "Mühendislik çalışma masası görseli" : "Engineering workspace visual"}
                fill
                className="object-cover opacity-80 transition-opacity hover:opacity-100"
              />
            </div>
            <h3 className="mb-2 text-base font-semibold text-white">{copy.cardOneTitle}</h3>
            <p className="text-sm text-slate-300">{copy.cardOneBody}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-black/50 p-5 text-sm text-slate-200 backdrop-blur">
            <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl">
              <Image
                src="/images/dashboard-planning-visualization.webp"
                alt={locale === "tr" ? "Mühendislik ofis ortamı görseli" : "Engineering office environment visual"}
                fill
                className="object-cover opacity-80 transition-opacity hover:opacity-100"
              />
            </div>
            <h3 className="mb-2 text-base font-semibold text-white">{copy.cardTwoTitle}</h3>
            <p className="text-sm text-slate-300">{copy.cardTwoBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
