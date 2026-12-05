import TrafficLights from "../TrafficLights";
import useTrafficLights from "../context/useTrafficLights";

function TrafficLightPage() {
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

  return (
    <main>
      <h1>Світлофор</h1>
      <TrafficLights
        currentSignal={currentSignal}
        clickCounters={clickCounters}
        totalClicks={totalClicks}
        orientation={orientation}
        isAutomatic={isAutomatic}
        baseDuration={baseDuration}
        baseDurations={baseDurations}
        onSelectSignal={selectSignal}
        onStartAutomatic={startAutomatic}
        onStopAutomatic={stopAutomatic}
        onToggleOrientation={toggleOrientation}
        onBaseDurationChange={setBaseDuration}
      />
    </main>
  );
}

export default TrafficLightPage;
