import Light from "./Light";
import StatsBar from "./StatsBar";
import "./TrafficLights.css";

const TrafficLights = ({
  currentSignal,
  clickCounters,
  totalClicks,
  orientation,
  isAutomatic,
  baseDuration,
  baseDurations,
  onSelectSignal,
  onStartAutomatic,
  onStopAutomatic,
  onToggleOrientation,
  onBaseDurationChange,
  showControls = true,
}) => {
  const orientationLabel =
    orientation === "vertical" ? "Вертикальна" : "Горизонтальна";

  return (
    <div>
      <div className={`traffic-lights traffic-lights--${orientation}`}>
        <Light
          tlColor="red"
          isActive={currentSignal === "red"}
          disabled={!showControls || isAutomatic}
          onSelect={onSelectSignal}
        />
        <Light
          tlColor="yellow"
          isActive={currentSignal === "yellow"}
          disabled={!showControls || isAutomatic}
          onSelect={onSelectSignal}
        />
        <Light
          tlColor="green"
          isActive={currentSignal === "green"}
          disabled={!showControls || isAutomatic}
          onSelect={onSelectSignal}
        />
      </div>

      {showControls && (
        <StatsBar
          red={clickCounters.red}
          yellow={clickCounters.yellow}
          green={clickCounters.green}
          currentSignal={currentSignal}
          total={totalClicks}
          orientation={orientation}
          orientationLabel={orientationLabel}
          isAutomatic={isAutomatic}
          baseDuration={baseDuration}
          baseDurations={baseDurations}
          onBaseDurationChange={onBaseDurationChange}
          onStart={onStartAutomatic}
          onStop={onStopAutomatic}
          onToggleOrientation={onToggleOrientation}
        />
      )}
    </div>
  );
};

export default TrafficLights;