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
