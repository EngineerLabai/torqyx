import { describe, expect, it } from "vitest";
import { calculateOpenBelt } from "@/tools/belt-length/logic";
import { calculatePipePressureLoss, DEFAULT_INPUT as PIPE_INPUT } from "@/tools/pipe-pressure-loss/logic";
import { toolPageRegistry } from "@/tools/tool-page-tools";
import { toolRegistry } from "@/tools/registry";

type Input = Record<string, unknown>;
type Calculate = (input: Input) => Record<string, unknown>;

const numbersOf = (result: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(result).filter(([, value]) => typeof value === "number" || value === null));

const isNumeric = (value: unknown): value is string =>
  typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value));

/**
 * A number box always reports "0.001", whatever the page language is. Turkish pages once read three decimals as
 * thousands (0.001 became 1), so the same input gave another result than on the English page.
 */
describe("every calculator gives the same result in Turkish and English", () => {
  for (const tool of toolPageRegistry) {
    const calculate = tool.calculate as unknown as Calculate;
    const initial = tool.initialInput as Input;
    const run = (input: Input, locale: "tr" | "en") => numbersOf(calculate({ ...input, locale }));

    it(`${tool.id}: starting values`, () => {
      const tr = run(initial, "tr");
      expect(tr).toEqual(run(initial, "en"));
      expect(Object.values(tr).some((value) => typeof value === "number")).toBe(true);
    });

    it(`${tool.id}: inputs with three decimals`, () => {
      // The key calculator has text boxes: it gets what the visitor typed, so a Turkish visitor writes a comma there.
      const hasTextBoxes = tool.id === "parallel-key";
      for (const [key, value] of Object.entries(initial)) {
        if (!isNumeric(value)) continue;
        const typed = (Number(value) + 0.125).toFixed(3);
        const inTurkish = hasTextBoxes ? typed.replace(".", ",") : typed;
        expect(run({ ...initial, [key]: inTurkish }, "tr"), key).toEqual(run({ ...initial, [key]: typed }, "en"));
      }
    });
  }

  it("belt length", () => {
    const input = { d1: "125.125", d2: "250.250", center: "600.125" };
    expect(calculateOpenBelt({ ...input, locale: "tr" })).toEqual(calculateOpenBelt({ ...input, locale: "en" }));
  });

  it("generic calculators read plain numbers", () => {
    for (const tool of toolRegistry) {
      const inputs = Object.fromEntries(tool.inputs.map((input) => [input.key, input.default])) as never;
      expect(numbersOf(tool.calculate(inputs, "tr"))).toEqual(numbersOf(tool.calculate(inputs, "en")));
    }
  });

  it("opens the pressure loss page with turbulent water flow and 1.59 bar", () => {
    for (const locale of ["tr", "en"] as const) {
      const result = calculatePipePressureLoss({ ...PIPE_INPUT, locale });
      expect(result.regime).toBe("turbulent");
      expect(result.reynolds).toBeCloseTo(254139, 0);
      expect(result.deltaPBar).toBeCloseTo(1.592, 3);
    }
  });
});
