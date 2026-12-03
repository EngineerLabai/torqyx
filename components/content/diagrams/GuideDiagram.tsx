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
import {
  BeamBendingShearMomentDiagram,
  BeamProfileInertiaDiagram,
  HelicalSpringGeometryDiagram,
  KeywayNotchConcentrationDiagram,
  KeywayShearBearingDiagram,
  ProcessCapabilityCpCpkDiagram,
  SpringForceDeflectionDiagram,
  ToleranceWorstCaseVsRssDiagram,
} from "./SecondaryMechanicsDiagrams";
import {
  CoatingThicknessStackDiagram,
  CuttingSpeedSurfaceRaDiagram,
  FilletWeldThroatStressDiagram,
  GalvanicCorrosionSeriesDiagram,
  MachinabilityToolCoatingsDiagram,
  PittingPrenStainlessDiagram,
  SurfaceTreatmentComparisonDiagram,
  WeldCostLegSizeDiagram,
} from "./SecondaryManufacturingDiagrams";
import {
  InsulationHeatLossProfileDiagram,
  PipeThermalExpansionLoopDiagram,
  PumpSystemOperatingPointDiagram,
  PumpTypeHeadFlowDiagram,
  TitaniumHeatZoneShieldingDiagram,
  TitaniumStrengthTemperatureDiagram,
} from "./SecondaryFluidsThermalDiagrams";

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
  | "lame-shrink-fit-stress"
  | "keyway-shear-bearing"
  | "keyway-notch-concentration"
  | "helical-spring-geometry"
  | "spring-force-deflection"
  | "beam-bending-shear-moment"
  | "beam-profile-inertia"
  | "tolerance-worstcase-vs-rss"
  | "process-capability-cp-cpk"
  | "machinability-tool-coatings"
  | "cutting-speed-surface-ra"
  | "fillet-weld-throat-stress"
  | "weld-cost-leg-size"
  | "galvanic-corrosion-series"
  | "pitting-pren-stainless"
  | "coating-thickness-stack"
  | "surface-treatment-comparison"
  | "pump-system-operating-point"
  | "pump-type-head-flow"
  | "pipe-thermal-expansion-loop"
  | "insulation-heat-loss-profile"
  | "titanium-strength-temperature"
  | "titanium-heat-zone-shielding";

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
  "keyway-shear-bearing": KeywayShearBearingDiagram,
  "keyway-notch-concentration": KeywayNotchConcentrationDiagram,
  "helical-spring-geometry": HelicalSpringGeometryDiagram,
  "spring-force-deflection": SpringForceDeflectionDiagram,
  "beam-bending-shear-moment": BeamBendingShearMomentDiagram,
  "beam-profile-inertia": BeamProfileInertiaDiagram,
  "tolerance-worstcase-vs-rss": ToleranceWorstCaseVsRssDiagram,
  "process-capability-cp-cpk": ProcessCapabilityCpCpkDiagram,
  "machinability-tool-coatings": MachinabilityToolCoatingsDiagram,
  "cutting-speed-surface-ra": CuttingSpeedSurfaceRaDiagram,
  "fillet-weld-throat-stress": FilletWeldThroatStressDiagram,
  "weld-cost-leg-size": WeldCostLegSizeDiagram,
  "galvanic-corrosion-series": GalvanicCorrosionSeriesDiagram,
  "pitting-pren-stainless": PittingPrenStainlessDiagram,
  "coating-thickness-stack": CoatingThicknessStackDiagram,
  "surface-treatment-comparison": SurfaceTreatmentComparisonDiagram,
  "pump-system-operating-point": PumpSystemOperatingPointDiagram,
  "pump-type-head-flow": PumpTypeHeadFlowDiagram,
  "pipe-thermal-expansion-loop": PipeThermalExpansionLoopDiagram,
  "insulation-heat-loss-profile": InsulationHeatLossProfileDiagram,
  "titanium-strength-temperature": TitaniumStrengthTemperatureDiagram,
  "titanium-heat-zone-shielding": TitaniumHeatZoneShieldingDiagram,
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
