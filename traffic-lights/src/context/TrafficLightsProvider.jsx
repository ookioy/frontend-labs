import { useCallback, useEffect, useRef, useState } from "react";
import {
  listTrafficLights,
  updateTrafficLightState,
} from "../api/trafficLightsApi";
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
  const [serverTrafficLights, setServerTrafficLights] = useState([]);
  const [loadStatus, setLoadStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");
  const [saveStatus, setSaveStatus] = useState("idle");
  const [saveError, setSaveError] = useState("");
  const [f1State, setF1State] = useState("stop");
  const saveInProgress = useRef(false);

  const { phaseIndex } = trafficState;
  const currentSignal = CYCLE[phaseIndex];
  const isF1ControlDisabled = currentSignal === "green";
  const effectiveF1State = isF1ControlDisabled ? "stop" : f1State;

  useEffect(() => {
    if (isF1ControlDisabled) return;

    const intervalId = setInterval(() => {
      setF1State((previous) =>
        previous === "stop" ? "start" : "stop"
      );
    }, 10000);

    return () => clearInterval(intervalId);
  }, [isF1ControlDisabled]);

  const clearSaveFeedback = useCallback(() => {
    if (saveInProgress.current) return;
    setSaveStatus("idle");
    setSaveError("");
  }, []);

  useEffect(() => {
    if (!isAutomatic) return;

    const timeoutId = setTimeout(() => {
      setTrafficState((previous) => ({
        ...previous,
        phaseIndex: (previous.phaseIndex + 1) % CYCLE.length,
      }));
      clearSaveFeedback();
    }, PHASE_FACTOR[CYCLE[phaseIndex]] * baseDuration);

    return () => clearTimeout(timeoutId);
  }, [isAutomatic, phaseIndex, baseDuration, clearSaveFeedback]);

  const applyServerTrafficLights = useCallback((trafficLights) => {
    const mainTrafficLight = trafficLights.find(({ id }) => id === "main");

    if (!mainTrafficLight) {
      throw new Error('The server response did not contain the "main" traffic light.');
    }

    setServerTrafficLights(trafficLights);
    setTrafficState((previous) => ({
      ...previous,
      phaseIndex: MANUAL_PHASE[mainTrafficLight.currentSignal],
    }));
  }, []);

  const completeTrafficLightsLoad = useCallback(
    (trafficLights) => {
      applyServerTrafficLights(trafficLights);
      setLoadStatus("success");
    },
    [applyServerTrafficLights],
  );

  const handleTrafficLightsLoadError = useCallback((error) => {
    setLoadError(
      error instanceof Error ? error.message : "Failed to load traffic lights.",
    );
    setLoadStatus("error");
  }, []);

  const loadTrafficLights = useCallback(async () => {
    try {
      completeTrafficLightsLoad(await listTrafficLights());
    } catch (error) {
      handleTrafficLightsLoadError(error);
    }
  }, [completeTrafficLightsLoad, handleTrafficLightsLoadError]);

  useEffect(() => {
    listTrafficLights()
      .then(completeTrafficLightsLoad)
      .catch(handleTrafficLightsLoadError);
  }, [completeTrafficLightsLoad, handleTrafficLightsLoadError]);

  const reloadTrafficLights = useCallback(async () => {
    setLoadStatus("loading");
    setLoadError("");
    await loadTrafficLights();
  }, [loadTrafficLights]);

  const saveCurrentSignal = useCallback(async () => {
    if (saveInProgress.current) return;

    saveInProgress.current = true;
    setSaveStatus("saving");
    setSaveError("");

    try {
      const savedTrafficLight = await updateTrafficLightState(
        "main",
        currentSignal,
      );

      if (savedTrafficLight.id !== "main") {
        throw new Error('The server response did not confirm the "main" traffic light.');
      }

      setServerTrafficLights((previous) =>
        previous.some(({ id }) => id === savedTrafficLight.id)
          ? previous.map((trafficLight) =>
              trafficLight.id === savedTrafficLight.id
                ? savedTrafficLight
                : trafficLight,
            )
          : [...previous, savedTrafficLight],
      );
      setSaveStatus("success");
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : "Failed to save traffic light.",
      );
      setSaveStatus("error");
    } finally {
      saveInProgress.current = false;
    }
  }, [currentSignal]);

  const selectSignal = (color) => {
    clearSaveFeedback();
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
  const toggleF1State = () => {
    if (isF1ControlDisabled) return;

    setF1State((previous) =>
      previous === "stop" ? "start" : "stop"
    );
  };

  const totalClicks =
    trafficState.counters.red +
    trafficState.counters.yellow +
    trafficState.counters.green;

  const value = {
    currentSignal,
    serverTrafficLights,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    clickCounters: trafficState.counters,
    totalClicks,
    orientation,
    isAutomatic,
    baseDuration,
    baseDurations: BASE_DURATIONS_MS,
    f1State: effectiveF1State,
    isF1ControlDisabled,
    selectSignal,
    reloadTrafficLights,
    saveCurrentSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    toggleF1State,
    setBaseDuration: setBaseDurationFromValue,
  };

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  );
}

export default TrafficLightsProvider;
