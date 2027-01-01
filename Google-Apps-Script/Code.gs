/**
 * Vignesh Universe - Shopping Catalogue And Admin Backend
 * Only Product And Category Data Is Stored In Google Sheets.
 * Website Enquiries Are Handled By WhatsApp And Are Not Stored Here.
 */

var FOUNDER_EMAIL = 'founder.vigneshuniverse1@gmail.com';
var SHEET_NAME_CATEGORIES = 'Categories';
var SHEET_NAME_PRODUCTS = 'Products';
var DRIVE_FOLDER_NAME = 'VigneshUniverse-Products';

function doGet(e) {
  e = e || {};
  var action = (e.parameter && e.parameter.action) || 'admin';
  if (action === 'getProducts') {
    return jsonResponse(getProductsData());
  }
  return HtmlService.createHtmlOutputFromFile('Admin')
    .setTitle('Vignesh Universe Admin')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {
  try {
    var data = {};
    if (e.postData && e.postData.contents) data = JSON.parse(e.postData.contents);
    if (!isFounder()) {
      return jsonResponse({ success: false, error: 'Unauthorized. Please Sign In With The Founder Google Account.' });
    }
    switch (data.action || '') {
      case 'addCategory': return jsonResponse(addCategory(data));
      case 'updateCategory': return jsonResponse(updateCategory(data));
      case 'deleteCategory': return jsonResponse(deleteCategory(data));
      case 'addProduct': return jsonResponse(addProduct(data));
      case 'updateProduct': return jsonResponse(updateProduct(data));
      case 'deleteProduct': return jsonResponse(deleteProduct(data));
      case 'getAdminData': return jsonResponse(getProductsData());
      case 'uploadImage': return jsonResponse(uploadImage(data));
      default: return jsonResponse({ success: false, error: 'Unknown Action' });
    }
  } catch (err) {
    return jsonResponse({ success: false, error: String(err) });
  }
}

function isFounder() {
  try {
    var email = Session.getActiveUser().getEmail();
    return email && email.toLowerCase() === FOUNDER_EMAIL.toLowerCase();
  } catch (err) {
    return false;
  }
}

function getCurrentUserEmail() {
  try {
    return Session.getActiveUser().getEmail() || '';
  } catch (err) {
    return '';
  }
}

function getSpreadsheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    var matches = DriveApp.getFilesByName('VigneshUniverse-Data');
    ss = matches.hasNext() ? SpreadsheetApp.open(matches.next()) : SpreadsheetApp.create('VigneshUniverse-Data');
  }
  ensureSheets(ss);
  return ss;
}

function ensureSheets(ss) {
  var categories = ss.getSheetByName(SHEET_NAME_CATEGORIES);
  if (!categories) {
    categories = ss.insertSheet(SHEET_NAME_CATEGORIES);
    categories.appendRow(['Id', 'Name', 'Order', 'Active']);
  }
  var products = ss.getSheetByName(SHEET_NAME_PRODUCTS);
  if (!products) {
    products = ss.insertSheet(SHEET_NAME_PRODUCTS);
    products.appendRow(['Id', 'CategoryId', 'Name', 'Description', 'Price', 'ImageUrl', 'Active', 'Created']);
  }
  var defaultSheet = ss.getSheetByName('Sheet1');
  if (defaultSheet && ss.getSheets().length > 2 &&
      categories.getLastRow() <= 1 && products.getLastRow() <= 1) {
    try { ss.deleteSheet(defaultSheet); } catch (err) {}
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getProductsData() {
  var ss = getSpreadsheet();
  var catSheet = ss.getSheetByName(SHEET_NAME_CATEGORIES);
  var catData = catSheet.getDataRange().getValues();
  var categories = [];
  for (var i = 1; i < catData.length; i++) {
    var r = catData[i];
    if (!r[0]) continue;
    categories.push({
      id: String(r[0]),
      name: String(r[1] || ''),
      order: Number(r[2]) || 0,
      active: r[3] !== false && r[3] !== 'FALSE' && r[3] !== 'false'
    });
  }
  categories.sort(function(a, b) { return a.order - b.order; });

  var prodSheet = ss.getSheetByName(SHEET_NAME_PRODUCTS);
  var prodData = prodSheet.getDataRange().getValues();
  var products = [];
  for (var j = 1; j < prodData.length; j++) {
    var p = prodData[j];
    if (!p[0]) continue;
    products.push({
      id: String(p[0]),
      categoryId: String(p[1] || ''),
      name: String(p[2] || ''),
      description: String(p[3] || ''),
      price: p[4] || '',
      imageUrl: String(p[5] || ''),
      active: p[6] !== false && p[6] !== 'FALSE' && p[6] !== 'false',
      created: p[7] ? String(p[7]) : ''
    });
  }

  return {
    success: true,
    categories: categories,
    products: products,
    userEmail: getCurrentUserEmail(),
    isAdmin: isFounder()
  };
}

function addCategory(data) {
  var ss = getSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME_CATEGORIES);
  var id = Utilities.getUuid().substring(0, 8);
  sheet.appendRow([id, data.name || 'New Section', Number(data.order) || 0, true]);
  return { success: true, id: id };
}

function updateCategory(data) {
  var ss = getSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME_CATEGORIES);
  var values = sheet.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(data.id)) {
      if (data.name !== undefined) sheet.getRange(i + 1, 2).setValue(data.name);
      if (data.order !== undefined) sheet.getRange(i + 1, 3).setValue(Number(data.order));
      if (data.active !== undefined) sheet.getRange(i + 1, 4).setValue(!!data.active);
      return { success: true };
    }
  }
  return { success: false, error: 'Category Not Found' };
}

function deleteCategory(data) {
  var ss = getSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME_CATEGORIES);
  var values = sheet.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(data.id)) {
      sheet.deleteRow(i + 1);
      return { success: true };
    }
  }
  return { success: false, error: 'Category Not Found' };
}

function addProduct(data) {
  var ss = getSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME_PRODUCTS);
  var id = Utilities.getUuid().substring(0, 8);
  sheet.appendRow([
    id, data.categoryId || '', data.name || '', data.description || '',
    data.price || '', data.imageUrl || '', true, new Date()
  ]);
  return { success: true, id: id };
}

function updateProduct(data) {
  var ss = getSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME_PRODUCTS);
  var values = sheet.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(data.id)) {
      if (data.categoryId !== undefined) sheet.getRange(i + 1, 2).setValue(data.categoryId);
      if (data.name !== undefined) sheet.getRange(i + 1, 3).setValue(data.name);
      if (data.description !== undefined) sheet.getRange(i + 1, 4).setValue(data.description);
      if (data.price !== undefined) sheet.getRange(i + 1, 5).setValue(data.price);
      if (data.imageUrl !== undefined) sheet.getRange(i + 1, 6).setValue(data.imageUrl);
      if (data.active !== undefined) sheet.getRange(i + 1, 7).setValue(!!data.active);
      return { success: true };
    }
  }
  return { success: false, error: 'Product Not Found' };
}

function deleteProduct(data) {
  var ss = getSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME_PRODUCTS);
  var values = sheet.getDataRange().getValues();
  for (var i = 1; i < values.length; i++) {
    if (String(values[i][0]) === String(data.id)) {
      sheet.deleteRow(i + 1);
      return { success: true };
    }
  }
  return { success: false, error: 'Product Not Found' };
}

function getOrCreateFolder() {
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(DRIVE_FOLDER_NAME);
}

function uploadImage(data) {
  if (!data.base64) return { success: false, error: 'No Image Data' };
  var base64 = data.base64;
  var contentType = 'image/jpeg';
  var filename = data.filename || ('product_' + Date.now() + '.jpg');
  if (base64.indexOf('data:') === 0) {
    var parts = base64.split(',');
    var meta = parts[0];
    base64 = parts[1];
    var match = meta.match(/data:([^;]+)/);
    if (match) contentType = match[1];
  }
  var blob = Utilities.newBlob(Utilities.base64Decode(base64), contentType, filename);
  var folder = getOrCreateFolder();
  var file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  
  var fileId = file.getId();
  
  return {
    success: true,
    imageUrl: 'https://lh3.googleusercontent.com/d/' + fileId,
    imageUrlAlt: 'https://drive.google.com/thumbnail?id=' + fileId + '&sz=w1000',
    imageUrlOld: 'https://drive.google.com/uc?export=view&id=' + fileId,
    fileId: fileId
  };
}

/**
 * Optional One-Time Cleanup:
 * Run This Manually After Backing Up Your Spreadsheet.
 * It Keeps Only Categories And Products And Deletes Legacy Enquiry/Visitor Tabs.
 */
function cleanupOldSheetsKeepShoppingOnly() {
  var ss = getSpreadsheet();
  var keep = [SHEET_NAME_CATEGORIES, SHEET_NAME_PRODUCTS];
  ss.getSheets().forEach(function (sheet) {
    if (keep.indexOf(sheet.getName()) === -1) ss.deleteSheet(sheet);
  });
  return 'Cleanup Complete. Only Categories And Products Remain.';
}
