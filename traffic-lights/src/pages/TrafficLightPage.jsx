import TrafficLights from "../TrafficLights";
import TrafficLightsProvider from "../context/TrafficLightsProvider";

function TrafficLightPage() {
  return (
    <main>
      <h1>Світлофор</h1>
      <TrafficLightsProvider>
        <TrafficLights />
      </TrafficLightsProvider>
    </main>
  );
}

export default TrafficLightPage;
