import Light from "./Light";
import StatsBar from "./StatsBar";
import useTrafficLights from "./context/useTrafficLights";
import "./TrafficLights.css";

const TrafficLights = () => {
  const {
    currentSignal,
    clickCounters,
    totalClicks,
    orientation,
    isAutomatic,
    baseDuration,
    baseDurations,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    setBaseDuration,
  } = useTrafficLights();

  const orientationLabel =
    orientation === "vertical" ? "Вертикальна" : "Горизонтальна";

  return (
    <div>
      <div className={`traffic-lights traffic-lights--${orientation}`}>
        <Light
          tlColor="red"
          isActive={currentSignal === "red"}
          disabled={isAutomatic}
          onSelect={selectSignal}
        />
        <Light
          tlColor="yellow"
          isActive={currentSignal === "yellow"}
          disabled={isAutomatic}
          onSelect={selectSignal}
        />
        <Light
          tlColor="green"
          isActive={currentSignal === "green"}
          disabled={isAutomatic}
          onSelect={selectSignal}
        />
      </div>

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
        onBaseDurationChange={setBaseDuration}
        onStart={startAutomatic}
        onStop={stopAutomatic}
        onToggleOrientation={toggleOrientation}
      />
    </div>
  );
};

export default TrafficLights;