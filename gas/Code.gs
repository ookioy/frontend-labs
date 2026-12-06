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

function doPost(e) {
  let command;

  try {
    command = JSON.parse(e?.postData?.contents || "{}");
  } catch {
    return jsonError_("bad_request", "Request body must be valid JSON");
  }

  if (!command || typeof command !== "object" || Array.isArray(command)) {
    return jsonError_("bad_request", "Request body must be a JSON object");
  }

  if (command.action !== "updateState") {
    return jsonError_("unknown_action", "Unsupported action");
  }

  if (typeof command.id !== "string" || !command.id.trim()) {
    return jsonError_("invalid_id", "A non-empty id is required");
  }

  if (!VALID_SIGNALS.includes(command.currentSignal)) {
    return jsonError_(
      "invalid_signal",
      "currentSignal must be red, yellow, or green",
    );
  }

  try {
    const sheet = getSheet_();
    const lastRow = sheet.getLastRow();

    if (lastRow < 2) {
      return jsonError_("not_found", "Traffic light not found");
    }

    const id = command.id.trim();
    const idRows = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    const rowOffset = idRows.findIndex(
      ([rowId]) => String(rowId).trim() === id,
    );

    if (rowOffset < 0) {
      return jsonError_("not_found", "Traffic light not found");
    }

    const rowIndex = rowOffset + 2;
    sheet.getRange(rowIndex, 2).setValue(command.currentSignal);
    const [savedId, savedSignal] = sheet
      .getRange(rowIndex, 1, 1, 2)
      .getValues()[0];

    return jsonOk_({
      trafficLight: {
        id: String(savedId).trim(),
        currentSignal: String(savedSignal).trim(),
      },
    });
  } catch (error) {
    return jsonError_("storage_error", error.message);
  }
}
