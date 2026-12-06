import StatsSummary from "../components/StatsSummary";
import useTrafficLights from "../context/useTrafficLights";

function StatsPage() {
  const {
    clickCounters,
    totalClicks,
    currentSignal,
    orientation,
    isAutomatic,
  } = useTrafficLights();
  const orientationLabel =
    orientation === "vertical" ? "Вертикальна" : "Горизонтальна";

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold sm:text-3xl">Статистика</h1>
      <section className="card bg-base-100 shadow-sm">
        <div className="card-body p-2 sm:p-6">
          <StatsSummary
            red={clickCounters.red}
            yellow={clickCounters.yellow}
            green={clickCounters.green}
            total={totalClicks}
            currentSignal={currentSignal}
            orientationLabel={orientationLabel}
            isAutomatic={isAutomatic}
          />
        </div>
      </section>
    </div>
  );
}

export default StatsPage;
