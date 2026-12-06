const API_URL = import.meta.env.VITE_TRAFFIC_LIGHTS_API_URL?.trim();
const VALID_SIGNALS = ["red", "yellow", "green"];

function getApiUrl() {
  if (!API_URL) {
    throw new Error(
      "Set VITE_TRAFFIC_LIGHTS_API_URL to the deployed Google Apps Script /exec URL.",
    );
  }

  return API_URL;
}

async function parseEnvelope(response) {
  let payload;

  try {
    payload = await response.json();
  } catch {
    throw new Error("GAS returned an invalid JSON response.");
  }

  if (payload?.ok !== true) {
    throw new Error(payload?.error?.message || "GAS request failed.");
  }

  if (!response.ok) {
    throw new Error(`GAS request failed with status ${response.status}.`);
  }

  return payload.data;
}

function parseTrafficLight(record) {
  if (
    !record ||
    typeof record.id !== "string" ||
    !record.id.trim() ||
    !VALID_SIGNALS.includes(record.currentSignal)
  ) {
    throw new Error("GAS returned an invalid traffic light record.");
  }

  return {
    id: record.id.trim(),
    currentSignal: record.currentSignal,
  };
}

export async function listTrafficLights() {
  const response = await fetch(`${getApiUrl()}?action=list`);
  const data = await parseEnvelope(response);

  if (!Array.isArray(data?.trafficLights)) {
    throw new Error("GAS response did not contain a trafficLights collection.");
  }

  return data.trafficLights.map(parseTrafficLight);
}

export async function updateTrafficLightState(id, currentSignal) {
  const response = await fetch(getApiUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body: JSON.stringify({
      action: "updateState",
      id,
      currentSignal,
    }),
  });
  const data = await parseEnvelope(response);

  return parseTrafficLight(data?.trafficLight);
}
