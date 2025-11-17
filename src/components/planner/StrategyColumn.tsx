import { FocusComposer } from "./FocusComposer";
import { EnergyCalibrator } from "./EnergyCalibrator";
import { CheckpointsPanel } from "./CheckpointsPanel";

export const StrategyColumn = () => (
  <div className="space-y-6">
    <FocusComposer />
    <EnergyCalibrator />
    <CheckpointsPanel />
  </div>
);
