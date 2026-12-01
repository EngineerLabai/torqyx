import type { Locale } from "@/utils/locale";
import {
  BearingLifeCurveDiagram,
  BearingLoadDirectionsDiagram,
  FatigueSnCurveDiagram,
  GoodmanFatigueEnvelopeDiagram,
  LameShrinkFitStressDiagram,
  PressFitIsoZonesDiagram,
  RotorUnbalancePlanesDiagram,
  VibrationResonanceZonesDiagram,
} from "./MechanicalDiagrams";
import {
  BoltHeadGeometriesDiagram,
  BoltJointLoadPathDiagram,
  GdtFcfAnatomyDiagram,
  GdtMmcBonusDiagram,
  SiCoherentTriangleDiagram,
  SiUsConversionBridgeDiagram,
} from "./ToleranceFastenerDiagrams";
import {
  AshbyStrengthDensityDiagram,
  CouetteViscosityShearDiagram,
  DarcyHeadLossPipelineDiagram,
  FlowVelocityProfilesDiagram,
  IsoVgTemperatureCurveDiagram,
  StressStrainCurvesDiagram,
} from "./FluidsMaterialsDiagrams";

export type GuideDiagramVariant =
  | "bearing-load-directions"
  | "bearing-life-curve"
  | "rotor-unbalance-planes"
  | "vibration-resonance-zones"
  | "si-coherent-triangle"
  | "si-us-conversion-bridge"
  | "gdt-fcf-anatomy"
  | "gdt-mmc-bonus"
  | "flow-velocity-profiles"
  | "darcy-head-loss-pipeline"
  | "bolt-head-geometries"
  | "bolt-joint-load-path"
  | "fatigue-sn-curve"
  | "goodman-fatigue-envelope"
  | "couette-viscosity-shear"
  | "iso-vg-temperature-curve"
  | "stress-strain-curves"
  | "ashby-strength-density"
  | "press-fit-iso-zones"
  | "lame-shrink-fit-stress";

const DIAGRAM_MAP: Record<GuideDiagramVariant, (props: { locale: Locale }) => React.JSX.Element> = {
  "bearing-load-directions": BearingLoadDirectionsDiagram,
  "bearing-life-curve": BearingLifeCurveDiagram,
  "rotor-unbalance-planes": RotorUnbalancePlanesDiagram,
  "vibration-resonance-zones": VibrationResonanceZonesDiagram,
  "si-coherent-triangle": SiCoherentTriangleDiagram,
  "si-us-conversion-bridge": SiUsConversionBridgeDiagram,
  "gdt-fcf-anatomy": GdtFcfAnatomyDiagram,
  "gdt-mmc-bonus": GdtMmcBonusDiagram,
  "flow-velocity-profiles": FlowVelocityProfilesDiagram,
  "darcy-head-loss-pipeline": DarcyHeadLossPipelineDiagram,
  "bolt-head-geometries": BoltHeadGeometriesDiagram,
  "bolt-joint-load-path": BoltJointLoadPathDiagram,
  "fatigue-sn-curve": FatigueSnCurveDiagram,
  "goodman-fatigue-envelope": GoodmanFatigueEnvelopeDiagram,
  "couette-viscosity-shear": CouetteViscosityShearDiagram,
  "iso-vg-temperature-curve": IsoVgTemperatureCurveDiagram,
  "stress-strain-curves": StressStrainCurvesDiagram,
  "ashby-strength-density": AshbyStrengthDensityDiagram,
  "press-fit-iso-zones": PressFitIsoZonesDiagram,
  "lame-shrink-fit-stress": LameShrinkFitStressDiagram,
};

type GuideDiagramProps = {
  variant: GuideDiagramVariant;
  locale?: Locale;
};

export default function GuideDiagram({ variant, locale = "tr" }: GuideDiagramProps) {
  const Component = DIAGRAM_MAP[variant];
  if (!Component) return null;
  return <Component locale={locale} />;
}
