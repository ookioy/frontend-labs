import PropTypes from "prop-types";
import "./Light.css";

const LIGHT_STYLES = {
  red: {
    active: "bg-red-500 shadow-lg shadow-red-500/40",
    inactive: "bg-red-950/30",
  },
  yellow: {
    active: "bg-yellow-400 shadow-lg shadow-yellow-400/40",
    inactive: "bg-yellow-950/30",
  },
  green: {
    active: "bg-green-500 shadow-lg shadow-green-500/40",
    inactive: "bg-green-950/30",
  },
};

const LIGHT_LABELS = {
  red: "Червоний",
  yellow: "Жовтий",
  green: "Зелений",
};

const Light = ({
  tlColor = "red",
  isActive = false,
  disabled = false,
  onSelect,
}) => {
  const styles = LIGHT_STYLES[tlColor] ?? LIGHT_STYLES.red;
  const label = LIGHT_LABELS[tlColor] ?? tlColor;

  return (
    <button
      type="button"
      className="flex min-w-28 items-center gap-2 rounded-xl p-2 disabled:cursor-not-allowed"
      disabled={disabled}
      onClick={() => onSelect(tlColor)}
      aria-pressed={isActive}
      aria-label={`${label}: ${isActive ? "активний сигнал" : "неактивний"}`}
    >
      <span
        className={`size-12 rounded-full transition ${
          isActive ? styles.active : styles.inactive
        } ${disabled ? "opacity-60" : ""}`}
        aria-hidden="true"
      />
      <span className="min-w-16 text-left text-sm font-semibold">{label}</span>
      {isActive && <span className="badge badge-neutral badge-sm">Активний</span>}
    </button>
  );
};

Light.propTypes = {
  tlColor: PropTypes.string,
  isActive: PropTypes.bool,
  disabled: PropTypes.bool,
  onSelect: PropTypes.func,
};

export default Light;