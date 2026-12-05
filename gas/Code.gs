const SHEET_NAME = "TRAFFIC_LIGHTS";
const VALID_SIGNALS = ["red", "yellow", "green"];

function getSheet_() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty(
    "DB_SPREADSHEET_ID",
  );

  if (!spreadsheetId) {
    throw new Error("Missing DB_SPREADSHEET_ID script property");
  }

  const sheet = SpreadsheetApp.openById(spreadsheetId).getSheetByName(
    SHEET_NAME,
  );

  if (!sheet) {
    throw new Error(`Missing sheet: ${SHEET_NAME}`);
  }

  return sheet;
}

function json_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function jsonOk_(data) {
  return json_({
    ok: true,
    data,
    error: null,
  });
}

function jsonError_(code, message) {
  return json_({
    ok: false,
    data: null,
    error: { code, message },
  });
}

function listTrafficLights_() {
  const sheet = getSheet_();
  const lastRow = sheet.getLastRow();

  if (lastRow < 2) {
    return [];
  }

  return sheet
    .getRange(2, 1, lastRow - 1, 2)
    .getValues()
    .map(([id, currentSignal]) => ({
      id: String(id).trim(),
      currentSignal: String(currentSignal).trim(),
    }))
    .filter(({ id }) => id);
}

function doGet(e) {
  if (e?.parameter?.action !== "list") {
    return jsonError_("unknown_action", "Unsupported action");
  }

  try {
    return jsonOk_({
      trafficLights: listTrafficLights_(),
    });
  } catch (error) {
    return jsonError_("storage_error", error.message);
  }
}
