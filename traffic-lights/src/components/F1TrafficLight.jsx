import PropTypes from "prop-types";

function F1TrafficLight({ state = "stop" }) {
  const isStop = state === "stop";

  return (
    <div
      className="flex items-center gap-4 rounded-2xl bg-neutral px-5 py-4"
      role="img"
      aria-label={
        isStop
          ? "Світлофор F1: Стоп"
          : "Світлофор F1: Старт"
      }
    >
      <span
        className={`size-16 rounded-full border-4 border-base-300 transition ${
          isStop
            ? "bg-red-500 shadow-lg shadow-red-500/50"
            : "bg-red-950/30"
        }`}
        aria-hidden="true"
      />
      <span
        className={`size-16 rounded-full border-4 border-base-300 transition ${
          isStop
            ? "bg-green-950/30"
            : "bg-green-500 shadow-lg shadow-green-500/50"
        }`}
        aria-hidden="true"
      />
      <span className="w-12 text-center text-sm font-bold text-white">
        {isStop ? "Стоп" : "Старт"}
      </span>
    </div>
  );
}

F1TrafficLight.propTypes = {
  state: PropTypes.oneOf(["stop", "start"]),
};

export default F1TrafficLight;
