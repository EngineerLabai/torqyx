import fs from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import GuideDiagram, { type GuideDiagramVariant } from "@/components/content/diagrams/GuideDiagram";
import { getMdxComponents } from "@/components/mdx";

const EXPECTED_GUIDE_DIAGRAMS: Record<string, [GuideDiagramVariant, GuideDiagramVariant]> = {
  "rulman-secimi-icin-hizli-rehber": ["bearing-load-directions", "bearing-life-curve"],
  "doner-ekipman-dengeleme-titresim-kontrolu": ["rotor-unbalance-planes", "vibration-resonance-zones"],
  "standart-birim-sistemi-rehberi": ["si-coherent-triangle", "si-us-conversion-bridge"],
  "tolerans-zinciri-ve-gdt-rehberi": ["gdt-fcf-anatomy", "gdt-mmc-bonus"],
  "akiskan-dinamigi-temelleri-boru-kanal-akisi": ["flow-velocity-profiles", "darcy-head-loss-pipeline"],
  "civata-basi-sekilleri-ve-turleri": ["bolt-head-geometries", "bolt-joint-load-path"],
  "makine-ogesi-omru-yorulma-rehberi": ["fatigue-sn-curve", "goodman-fatigue-envelope"],
  "viskozite-siniflandirmasi-rehberi": ["couette-viscosity-shear", "iso-vg-temperature-curve"],
  "malzeme-secimi-rehberi": ["stress-strain-curves", "ashby-strength-density"],
  "press-fit-baglantilari-tolerans-secimi": ["press-fit-iso-zones", "lame-shrink-fit-stress"],
  "kama-tasarimi-101": ["keyway-shear-bearing", "keyway-notch-concentration"],
  "helisel-yay-tasarimi-ve-kuvvet-grafigi-en-13906": ["helical-spring-geometry", "spring-force-deflection"],
  "kiris-egilme-ve-sehim-hesabi-euler-bernoulli": ["beam-bending-shear-moment", "beam-profile-inertia"],
  "tolerans-zinciri-analizi-kotu-durum-ve-rss": ["tolerance-worstcase-vs-rss", "process-capability-cp-cpk"],
  "cnc-makineleme-malzeme-secimi": ["machinability-tool-coatings", "cutting-speed-surface-ra"],
  "kaynakli-tasarim-guvenlik-maliyet": ["fillet-weld-throat-stress", "weld-cost-leg-size"],
  "korozyon-direnci-paslanmaz-celik-secimi": ["galvanic-corrosion-series", "pitting-pren-stainless"],
  "yuzey-isleme-yontemleri-rehberi": ["coating-thickness-stack", "surface-treatment-comparison"],
  "pompa-turleri-secim-rehberi": ["pump-type-head-flow", "pump-system-operating-point"],
  "isi-yalitimi-termal-genlesme-rehberi": ["insulation-heat-loss-profile", "pipe-thermal-expansion-loop"],
  "titanyum-alasimlari-rehberi": ["titanium-strength-temperature", "titanium-heat-zone-shielding"],
};

describe("guide SVG diagrams", () => {
  it("renders all 42 diagram variants with valid SVG markup in TR and EN", () => {
    const allVariants = Object.values(EXPECTED_GUIDE_DIAGRAMS).flat();
    expect(new Set(allVariants).size).toBe(42);

    for (const locale of ["tr", "en"] as const) {
      const mdxComponents = getMdxComponents(locale);
      const BoundDiagram = mdxComponents.GuideDiagram as (props: {
        variant: GuideDiagramVariant;
      }) => React.JSX.Element;
      expect(BoundDiagram).toBeTypeOf("function");

      for (const variant of allVariants) {
        const html = renderToStaticMarkup(GuideDiagram({ variant, locale }));
        expect(html).toContain("<svg");
        expect(html).toContain("<figure");
        expect(html).toContain("</figcaption>");
      }
    }
  });

  it("embeds two matching diagrams in all 21 TR and EN guides", () => {
    const guidesDir = path.join(process.cwd(), "content", "guides");

    for (const [slug, variants] of Object.entries(EXPECTED_GUIDE_DIAGRAMS)) {
      for (const locale of ["tr", "en"] as const) {
        const filePath = path.join(guidesDir, `${slug}.${locale}.mdx`);
        const raw = fs.readFileSync(filePath, "utf8");
        const matches = [...raw.matchAll(/<GuideDiagram\s+variant="([^"]+)"\s*\/>/g)].map(
          (m) => m[1]
        );

        expect(matches.length, `${slug}.${locale}.mdx`).toBeGreaterThanOrEqual(2);
        for (const variant of variants) {
          expect(matches, `${slug}.${locale}.mdx missing ${variant}`).toContain(variant);
        }
      }
    }
  });
});
