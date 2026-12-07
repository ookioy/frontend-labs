import TrafficLights from "../TrafficLights";
import F1TrafficLight from "../components/F1TrafficLight";
import useTrafficLights from "../context/useTrafficLights";

function F1TrafficLightPage() {
  const {
    currentSignal,
    f1State,
    isF1ControlDisabled,
    toggleF1State,
    clickCounters,
    totalClicks,
    orientation,
  } = useTrafficLights();

  const signalNames = {
    red: "Червоний",
    yellow: "Жовтий",
    green: "Зелений",
  };
  const signalBadgeClasses = {
    red: "badge-error",
    yellow: "badge-warning",
    green: "badge-success",
  };

  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold sm:text-3xl">Світлофор F1</h1>
        <p className="text-sm text-base-content/70">
          Синхронізоване керування автомобільним і гоночним світлофорами.
        </p>
      </header>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center gap-4">
            <h2 className="card-title">Автомобільний світлофор</h2>
            <TrafficLights
              currentSignal={currentSignal}
              clickCounters={clickCounters}
              totalClicks={totalClicks}
              orientation={orientation}
              isAutomatic={false}
              showControls={false}
            />
            <div
              className={`badge badge-lg ${signalBadgeClasses[currentSignal]}`}
              aria-label={`Поточний стан: ${signalNames[currentSignal]}`}
            >
              Поточний стан: {signalNames[currentSignal]}
            </div>
          </div>
        </section>

        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center gap-5">
            <h2 className="card-title">Світлофор Формули-1</h2>
            <F1TrafficLight state={f1State} />

            <div className="flex flex-col items-center gap-3">
              <span
                className={`badge badge-lg ${
                  isF1ControlDisabled ? "badge-error" : "badge-success"
                }`}
              >
                Кнопка: {isF1ControlDisabled ? "заблокована" : "активна"}
              </span>

              <button
                type="button"
                className="btn btn-primary"
                onClick={toggleF1State}
                disabled={isF1ControlDisabled}
                aria-describedby={
                  isF1ControlDisabled ? "f1-control-explanation" : undefined
                }
              >
                {isF1ControlDisabled
                  ? "Заблоковано"
                  : f1State === "stop"
                    ? "Увімкнути старт"
                    : "Увімкнути стоп"}
              </button>
            </div>

            {isF1ControlDisabled ? (
              <p
                id="f1-control-explanation"
                className="text-center text-sm text-error"
                role="alert"
              >
                Не можна змінювати, коли авто-світлофор зелений.
              </p>
            ) : (
              <p className="text-center text-sm text-base-content/70">
                Кнопка активна. Стан автоматично змінюється кожні 10 секунд.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default F1TrafficLightPage;
