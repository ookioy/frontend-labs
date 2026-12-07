# Traffic Lights

## Run locally

Install dependencies and start the Vite development server:

```sh
npm ci
npm run dev
```

## Google Apps Script API

Create `traffic-lights/.env.local` with the deployed versioned Web App URL:

```text
VITE_TRAFFIC_LIGHTS_API_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
```

The URL is public client configuration, not a secret. Do not put the spreadsheet
ID in this file. Restart the Vite server after changing the value.

The React app sends all API requests through
`src/api/trafficLightsApi.js`. The Apps Script deployment must provide
`GET ?action=list` and `POST` with the `updateState` command.

Automatic timer steps update only the in-memory signal. A POST is sent only
when the user selects **Зберегти поточний сигнал**, so the in-memory and saved
signals may differ until that action succeeds.
