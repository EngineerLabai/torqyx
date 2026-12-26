import Link from "next/link";
import { Anvil, BookText, Bolt, Droplet, KeyRound, TableProperties } from "lucide-react";
import type { Locale } from "@/utils/locale";
import { getMessages } from "@/utils/messages";
import { withLocalePrefix } from "@/utils/locale-path";

const TABLES = [
  { id: "boltTorque", href: "/reference/civata-sikma-torku-tablosu", icon: Bolt },
  { id: "threads", href: "/reference/metrik-dis-olculeri-tablosu", icon: TableProperties },
  { id: "keys", href: "/reference/kama-olculeri-ve-tolerans-tablosu", icon: KeyRound },
  { id: "steels", href: "/reference/celik-mekanik-ozellikleri-tablosu", icon: Anvil },
  { id: "viscosity", href: "/reference/iso-vg-viskozite-siniflari-tablosu", icon: Droplet },
  { id: "glossary", href: "/glossary", icon: BookText },
] as const;

/** Links the lookup tables and the glossary from the home page. */
export default function LookupTablesSection({ locale }: { locale: Locale }) {
  const copy = getMessages(locale).home.lookupTables;

  return (
    <section id="lookup-tables" className="w-full py-12">
      <div className="site-container space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">{copy.kicker}</p>
          <h2 className="text-balance text-2xl font-semibold text-slate-900 md:text-3xl">{copy.title}</h2>
          <p className="max-w-[68ch] text-sm leading-relaxed text-slate-600 md:text-base">{copy.description}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TABLES.map(({ id, href, icon: Icon }) => (
            <Link
              key={id}
              href={withLocalePrefix(href, locale)}
              className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand hover:shadow-md"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-brand">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-slate-900">{copy.items[id].title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{copy.items[id].description}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
