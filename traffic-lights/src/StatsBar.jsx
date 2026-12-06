import PropTypes from "prop-types";
import StatsSummary from "./components/StatsSummary";
import "./StatsBar.css";

const StatsBar = ({
  red,
  yellow,
  green,
  currentSignal,
  total,
  orientation,
  orientationLabel,
  isAutomatic,
  baseDuration,
  baseDurations,
  onBaseDurationChange,
  onStart,
  onStop,
  onToggleOrientation,
}) => {
  return (
    <div className="stats-bar flex w-full flex-col items-center gap-4">
      <StatsSummary
        red={red}
        yellow={yellow}
        green={green}
        currentSignal={currentSignal}
        total={total}
        orientationLabel={orientationLabel}
        isAutomatic={isAutomatic}
      />
      {isAutomatic && (
        <p className="text-sm text-base-content/70">
          Ручні елементи керування недоступні, поки працює автоматичний режим.
        </p>
      )}
      <label className="label gap-2">
        <span className="label-text">Тривалість</span>
        <select
          className="select select-bordered select-sm"
          value={baseDuration}
          onChange={(event) => onBaseDurationChange(event.target.value)}
        >
          {baseDurations.map((value) => (
            <option key={value} value={value}>
              {value / 1000} s
            </option>
          ))}
        </select>
      </label>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          className="btn btn-primary"
          onClick={onStart}
          disabled={isAutomatic}
        >
          Запустити автоматичний режим
        </button>
        <button
          type="button"
          className="btn btn-error btn-outline"
          onClick={onStop}
          disabled={!isAutomatic}
        >
          Зупинити
        </button>
        <button
          type="button"
          className="btn btn-outline"
          onClick={onToggleOrientation}
        >
          Орієнтація: {orientation === "vertical" ? "вертикальна" : "горизонтальна"}
        </button>
      </div>
    </div>
  );
};

StatsBar.propTypes = {
  red: PropTypes.number.isRequired,
  yellow: PropTypes.number.isRequired,
  green: PropTypes.number.isRequired,
  currentSignal: PropTypes.string.isRequired,
  total: PropTypes.number.isRequired,
  orientation: PropTypes.oneOf(["vertical", "horizontal"]).isRequired,
  orientationLabel: PropTypes.string.isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  baseDuration: PropTypes.number.isRequired,
  baseDurations: PropTypes.arrayOf(PropTypes.number).isRequired,
  onBaseDurationChange: PropTypes.func.isRequired,
  onStart: PropTypes.func.isRequired,
  onStop: PropTypes.func.isRequired,
  onToggleOrientation: PropTypes.func.isRequired,
};

export default StatsBar;