const SHEET_NAME = 'TRAFFIC_LIGHTS';
const ALLOWED_SIGNALS = ['red', 'yellow', 'green'];

function json_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonOk_(data) {
  return json_({
    ok: true,
    data: data,
    error: null,
  });
}

function jsonError_(code, message) {
  return json_({
    ok: false,
    data: null,
    error: {
      code: code,
      message: message,
    },
  });
}

function getSheet_() {
  const spreadsheetId = PropertiesService
    .getScriptProperties()
    .getProperty('DB_SPREADSHEET_ID');

  if (!spreadsheetId) {
    throw new Error('Missing DB_SPREADSHEET_ID script property');
  }

  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    throw new Error('Sheet "' + SHEET_NAME + '" not found');
  }

  return sheet;
}

function listTrafficLights_() {
  const sheet = getSheet_();
  const rows = sheet.getDataRange().getValues();

  if (rows.length <= 1) {
    return [];
  }

  const result = [];
  for (let i = 1; i < rows.length; i++) {
    const id = String(rows[i][0] || '').trim();
    const currentSignal = String(rows[i][1] || '').trim();
    if (id) {
      result.push({
        id: id,
        currentSignal: currentSignal,
      });
    }
  }

  return result;
}

function doGet(e) {
  try {
    const action = e && e.parameter ? e.parameter.action : '';

    if (action !== 'list') {
      return jsonError_('unknown_action', 'Unsupported action');
    }

    const trafficLights = listTrafficLights_();
    return jsonOk_({
      trafficLights: trafficLights,
    });
  } catch (error) {
    return jsonError_('storage_error', error.message);
  }
}

function doPost(e) {
  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const command = JSON.parse(rawBody);

    if (command.action !== 'updateState') {
      return jsonError_('unknown_action', 'Unsupported action');
    }

    const id = String(command.id || '').trim();
    const currentSignal = String(command.currentSignal || '').trim();

    if (!id) {
      return jsonError_('invalid_id', 'Traffic light id is required');
    }

    if (ALLOWED_SIGNALS.indexOf(currentSignal) === -1) {
      return jsonError_('invalid_signal', 'Unsupported traffic-light signal');
    }

    const sheet = getSheet_();
    const rows = sheet.getDataRange().getValues();
    let targetRowIndex = -1;

    for (let i = 1; i < rows.length; i++) {
      if (String(rows[i][0] || '').trim() === id) {
        targetRowIndex = i + 1;
        break;
      }
    }

    if (targetRowIndex === -1) {
      return jsonError_('not_found', 'Traffic light "' + id + '" not found');
    }

    sheet.getRange(targetRowIndex, 2).setValue(currentSignal);
    SpreadsheetApp.flush();

    return jsonOk_({
      trafficLight: {
        id: id,
        currentSignal: currentSignal,
      },
    });
  } catch (error) {
    return jsonError_('bad_request', error.message);
  }
}