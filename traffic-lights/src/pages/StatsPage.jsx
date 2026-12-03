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
    <main>
      <h1>Статистика</h1>
      <StatsSummary
        red={clickCounters.red}
        yellow={clickCounters.yellow}
        green={clickCounters.green}
        total={totalClicks}
        currentSignal={currentSignal}
        orientationLabel={orientationLabel}
        isAutomatic={isAutomatic}
      />
    </main>
  );
}

export default StatsPage;
