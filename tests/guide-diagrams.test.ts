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
};

describe("guide SVG diagrams", () => {
  it("renders all 20 diagram variants with valid SVG markup in TR and EN", () => {
    const allVariants = Object.values(EXPECTED_GUIDE_DIAGRAMS).flat();
    expect(new Set(allVariants).size).toBe(20);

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

  it("embeds two matching diagrams in every priority TR and EN guide", () => {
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
