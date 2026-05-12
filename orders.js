function ss_() {
  var id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  var active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  throw new Error('SPREADSHEET_ID not set in Script Properties.');
}

function sh_(name) {
  var s = ss_();
  return s.getSheetByName(name) || s.insertSheet(name);
}

function setupOrderSheet() {
  var sheet = sh_('Order Requests');
  var headers = ['Order ID','Your Name','Email','Item Name','Vendor',
                 'Item Details','Purpose','Submitted At','Status'];
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length)
    .setBackground('#1a0a08').setFontColor('#f5e8d8').setFontWeight('bold');
  sheet.setFrozenRows(1);
  Logger.log('Order Requests sheet ready.');
}

function submitOrderRequest(data) {
  var sheet = sh_('Order Requests');
  var props = PropertiesService.getScriptProperties();
  var n     = parseInt(props.getProperty('next_order_id') || '0') + 1;
  props.setProperty('next_order_id', String(n));

  sheet.appendRow([
    String(n),
    data.name        || '',
    data.email       || '',
    data.item_name   || '',
    data.vendor      || '',
    data.item_details|| '',
    data.purpose     || '',
    new Date().toISOString(),
    'Pending',
  ]);
  return { success: true, id: String(n) };
}
