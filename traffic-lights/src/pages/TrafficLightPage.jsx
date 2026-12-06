import TrafficLights from "../TrafficLights";
import useTrafficLights from "../context/useTrafficLights";

function TrafficLightPage() {
  const {
    currentSignal,
    loadStatus,
    loadError,
    reloadTrafficLights,
    serverTrafficLights,
    saveStatus,
    saveError,
    saveCurrentSignal,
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
  const savedSignal = serverTrafficLights.find(({ id }) => id === "main")
    ?.currentSignal;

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
        <>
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
          <section aria-label="Збереження стану світлофора">
            <button
              type="button"
              onClick={saveCurrentSignal}
              disabled={saveStatus === "saving"}
            >
              Зберегти поточний сигнал
            </button>
            {saveStatus === "saving" && (
              <p role="status">Збереження поточного сигналу…</p>
            )}
            {saveStatus === "success" && (
              <p role="status">
                Сервер підтвердив збереження сигналу: {savedSignal}.
              </p>
            )}
            {saveStatus === "error" && (
              <p role="alert">
                Не вдалося підтвердити збереження сигналу. {saveError}
              </p>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default TrafficLightPage;
