import { useEffect, useState } from "react";
import TrafficLightsContext from "./trafficLightsContext";

const CYCLE = ["red", "yellow", "green", "yellow"];
const MANUAL_PHASE = { red: 0, yellow: 1, green: 2 };
const PHASE_FACTOR = { red: 3, yellow: 1, green: 2 };
const BASE_DURATIONS_MS = [500, 1000, 1500, 2000];

function TrafficLightsProvider({ children }) {
  const [orientation, setOrientation] = useState("vertical");
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [baseDuration, setBaseDuration] = useState(1000);
  const [trafficState, setTrafficState] = useState({
    phaseIndex: 0,
    counters: {
      red: 0,
      yellow: 0,
      green: 0,
    },
  });

  const { phaseIndex } = trafficState;

  useEffect(() => {
    if (!isAutomatic) return;

    const timeoutId = setTimeout(() => {
      setTrafficState((previous) => ({
        ...previous,
        phaseIndex: (previous.phaseIndex + 1) % CYCLE.length,
      }));
    }, PHASE_FACTOR[CYCLE[phaseIndex]] * baseDuration);

    return () => clearTimeout(timeoutId);
  }, [isAutomatic, phaseIndex, baseDuration]);

  const selectSignal = (color) => {
    setTrafficState((previous) => ({
      phaseIndex: MANUAL_PHASE[color],
      counters: {
        ...previous.counters,
        [color]: previous.counters[color] + 1,
      },
    }));
  };

  const setBaseDurationFromValue = (value) => setBaseDuration(Number(value));
  const startAutomatic = () => setIsAutomatic(true);
  const stopAutomatic = () => setIsAutomatic(false);
  const toggleOrientation = () => {
    setOrientation((previous) =>
      previous === "vertical" ? "horizontal" : "vertical"
    );
  };

  const currentSignal = CYCLE[phaseIndex];
  const totalClicks =
    trafficState.counters.red +
    trafficState.counters.yellow +
    trafficState.counters.green;

  const value = {
    currentSignal,
    clickCounters: trafficState.counters,
    totalClicks,
    orientation,
    isAutomatic,
    baseDuration,
    baseDurations: BASE_DURATIONS_MS,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    setBaseDuration: setBaseDurationFromValue,
  };

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  );
}

export default TrafficLightsProvider;
