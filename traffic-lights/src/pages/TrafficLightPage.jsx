import TrafficLights from "../TrafficLights";
import useTrafficLights from "../context/useTrafficLights";

function TrafficLightPage() {
  const {
    currentSignal,
    loadStatus,
    loadError,
    reloadTrafficLights,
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
      {loadStatus === "loading" && (
        <p role="status">Завантаження даних світлофора…</p>
      )}
      {loadStatus === "error" && (
        <div role="alert">
          <p>Не вдалося завантажити збережений серверний стан.</p>
          <p>{loadError}</p>
          <button type="button" onClick={reloadTrafficLights}>
            Повторити
          </button>
        </div>
      )}
      {loadStatus === "success" && (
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
      )}
    </main>
  );
}

export default TrafficLightPage;
