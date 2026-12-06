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
    <div className="stats-summary">
      <div>red: {red}</div>
      <div>yellow: {yellow}</div>
      <div>green: {green}</div>
      <div>total clicks: {total}</div>
      <div>current: {currentSignal}</div>
      <div>orientation: {orientationLabel}</div>
      <div>mode: {isAutomatic ? "auto" : "manual"}</div>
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
