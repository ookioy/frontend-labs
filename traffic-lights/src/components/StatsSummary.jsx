import PropTypes from "prop-types";
import "./StatsSummary.css";

function StatsSummary({
  red,
  yellow,
  green,
  currentSignal,
  total,
  orientationLabel,
  isAutomatic,
}) {
  return (
    <div className="stats stats-vertical w-full bg-base-100 shadow lg:stats-horizontal">
      <div className="stat">
        <div className="stat-title">Червоний</div>
        <div className="stat-value text-3xl">{red}</div>
      </div>
      <div className="stat">
        <div className="stat-title">Жовтий</div>
        <div className="stat-value text-3xl">{yellow}</div>
      </div>
      <div className="stat">
        <div className="stat-title">Зелений</div>
        <div className="stat-value text-3xl">{green}</div>
      </div>
      <div className="stat">
        <div className="stat-title">Усього натискань</div>
        <div className="stat-value text-3xl">{total}</div>
      </div>
      <div className="stat">
        <div className="stat-title">Поточний сигнал</div>
        <div className="stat-value text-xl">{currentSignal}</div>
      </div>
      <div className="stat">
        <div className="stat-title">Режим</div>
        <div className="stat-value text-xl">
          {isAutomatic ? "Автоматичний" : "Ручний"}
        </div>
      </div>
      <div className="stat">
        <div className="stat-title">Орієнтація</div>
        <div className="stat-value text-xl">{orientationLabel}</div>
      </div>
    </div>
  );
}

StatsSummary.propTypes = {
  red: PropTypes.number.isRequired,
  yellow: PropTypes.number.isRequired,
  green: PropTypes.number.isRequired,
  currentSignal: PropTypes.string.isRequired,
  total: PropTypes.number.isRequired,
  orientationLabel: PropTypes.string.isRequired,
  isAutomatic: PropTypes.bool.isRequired,
};

export default StatsSummary;
