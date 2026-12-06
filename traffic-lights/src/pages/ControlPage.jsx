import useTrafficLights from "../context/useTrafficLights";

function ControlPage() {
  const {
    currentSignal,
    orientation,
    isAutomatic,
    baseDuration,
    baseDurations,
    saveStatus,
    saveError,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    setBaseDuration,
    saveCurrentSignal,
  } = useTrafficLights();

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="card bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <h1 className="card-title">Керування світлофором</h1>
          <p>Поточний сигнал: <strong>{currentSignal}</strong></p>

          <div className="flex flex-wrap gap-2">
            {["red", "yellow", "green"].map((signal) => (
              <button
                key={signal}
                type="button"
                className={currentSignal === signal ? "btn btn-primary" : "btn btn-outline"}
                onClick={() => selectSignal(signal)}
                disabled={isAutomatic}
              >
                {signal === "red" ? "Червоний" : signal === "yellow" ? "Жовтий" : "Зелений"}
              </button>
            ))}
          </div>

          {isAutomatic && (
            <p className="text-sm text-base-content/70">
              Ручні елементи керування недоступні, поки працює автоматичний режим.
            </p>
          )}
        </div>
      </section>

      <section className="card bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <h2 className="card-title">Режим і збереження</h2>
          <label className="label gap-2">
            <span className="label-text">Тривалість</span>
            <select
              className="select select-bordered select-sm"
              value={baseDuration}
              onChange={(event) => setBaseDuration(event.target.value)}
            >
              {baseDurations.map((value) => (
                <option key={value} value={value}>{value / 1000} s</option>
              ))}
            </select>
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-primary"
              onClick={startAutomatic}
              disabled={isAutomatic}
            >
              Запустити автоматичний режим
            </button>
            <button
              type="button"
              className="btn btn-error btn-outline"
              onClick={stopAutomatic}
              disabled={!isAutomatic}
            >
              Зупинити
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={toggleOrientation}
            >
              Орієнтація: {orientation === "vertical" ? "вертикальна" : "горизонтальна"}
            </button>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={saveCurrentSignal}
            disabled={saveStatus === "saving"}
            aria-busy={saveStatus === "saving"}
          >
            {saveStatus === "saving" ? "Збереження…" : "Зберегти поточний сигнал"}
          </button>

          {saveStatus === "saving" && (
            <div role="status" className="alert alert-info">
              <span className="loading loading-spinner loading-sm" aria-hidden="true" />
              <span>Збереження поточного сигналу…</span>
            </div>
          )}
          {saveStatus === "success" && (
            <div role="status" className="alert alert-success">
              Поточний сигнал успішно збережено.
            </div>
          )}
          {saveStatus === "error" && (
            <div role="alert" className="alert alert-error">
              Не вдалося зберегти сигнал. {saveError}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default ControlPage;
