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
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold sm:text-3xl">Світлофор</h1>
      {loadStatus === "loading" && (
        <div role="status" className="alert alert-info">
          <span className="loading loading-spinner loading-sm" aria-hidden="true" />
          <span>Завантажуємо стан світлофора...</span>
        </div>
      )}
      {loadStatus === "error" && (
        <div role="alert" className="alert alert-error">
          <div className="flex flex-1 flex-col gap-1">
            <span className="font-semibold">
              Не вдалося завантажити дані.
            </span>
            <span className="text-sm">{loadError}</span>
          </div>
          <button
            type="button"
            className="btn btn-sm"
            onClick={reloadTrafficLights}
          >
            Повторити
          </button>
        </div>
      )}
      {loadStatus === "success" && (
        <div className="grid gap-4 lg:grid-cols-2">
          <section className="card bg-base-100 shadow-sm">
            <div className="card-body items-center">
              <h2 className="card-title">Світлофор</h2>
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
                showControls={false}
              />
            </div>
          </section>
          <section
            className="card bg-base-100 shadow-sm"
            aria-label="Підказка керування станом"
          >
            <div className="card-body gap-4">
              <h2 className="card-title">Керування</h2>
              <p className="text-sm text-base-content/70">
                Увійдіть, щоб змінювати збережений серверний стан.
              </p>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

export default TrafficLightPage;
