import { useContext } from "react";
import TrafficLightsContext from "./trafficLightsContext";

function useTrafficLights() {
  const context = useContext(TrafficLightsContext);

  if (!context) {
    throw new Error(
      "useTrafficLights must be used within TrafficLightsProvider"
    );
  }

  return context;
}

export default useTrafficLights;
