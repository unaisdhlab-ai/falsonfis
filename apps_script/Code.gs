/**
 * Falcon School Portal - Google Drive Storage Connector
 *
 * Use this Apps Script as the bridge between the Falcon portal, Google Drive and Google Sheets.
 * Deploy as: Apps Script > Deploy > New deployment > Web app
 * Execute as: Me
 * Who has access: Anyone with the link (portal still uses the shared secret below)
 */

const FALCON_CONFIG = {
  // Recommended: set this in Script Properties as PORTAL_SECRET instead of hard-coding.
  PORTAL_SECRET: PropertiesService.getScriptProperties().getProperty('PORTAL_SECRET') || '',

  // Optional: add your existing Google Sheet ID here to log uploads into a tab.
  SPREADSHEET_ID: PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID') || '',
  UPLOAD_LOG_TAB: 'Portal_Uploads',

  FOLDERS: {
    admissionsFolderId: 'Admissions',
    studentDocsFolderId: 'Student Documents',
    studentMomentsFolderId: 'Student Moments',
    receiptsFolderId: 'Receipts',
    websiteImagesFolderId: 'Website Images',
    expenseBillsFolderId: 'Expense Bills',
    staffDocsFolderId: 'Staff Documents'
  }
};

function doGet(e) {
  return json_({ ok: true, message: 'Falcon Google Drive connector is running.' });
}

function doPost(e) {
  try {
    const body = parseBody_(e);
    assertSecret_(body.secret || '');

    switch (body.action) {
      case 'ping':
        return json_({ ok: true, message: 'Connected', time: new Date().toISOString() });

      case 'setupFolders':
        return json_({ ok: true, folders: setupFolders_(body.rootFolderId || '') });

      case 'uploadFile':
        return json_({ ok: true, file: uploadFile_(body) });

      default:
        throw new Error('Unknown action: ' + body.action);
    }
  } catch (err) {
    return json_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function parseBody_(e) {
  if (!e || !e.postData || !e.postData.contents) return {};
  return JSON.parse(e.postData.contents);
}

function assertSecret_(incoming) {
  const secret = FALCON_CONFIG.PORTAL_SECRET;
  if (secret && incoming !== secret) throw new Error('Invalid portal secret.');
}

function setupFolders_(rootFolderId) {
  const root = rootFolderId ? DriveApp.getFolderById(rootFolderId) : DriveApp.getRootFolder();
  const portalRoot = rootFolderId ? root : ensureFolder_(root, 'Falcon School Portal');
  const out = { rootFolderId: portalRoot.getId() };

  Object.keys(FALCON_CONFIG.FOLDERS).forEach(function (key) {
    const folder = ensureFolder_(portalRoot, FALCON_CONFIG.FOLDERS[key]);
    out[key] = folder.getId();
  });

  return out;
}

function uploadFile_(body) {
  if (!body.contentBase64) throw new Error('Missing file content.');
  if (!body.fileName) throw new Error('Missing file name.');

  const baseFolder = body.folderId ? DriveApp.getFolderById(body.folderId) : DriveApp.getRootFolder();
  const folder = ensurePath_(baseFolder, body.pathParts || []);
  const bytes = Utilities.base64Decode(body.contentBase64);
  const blob = Utilities.newBlob(bytes, body.mimeType || 'application/octet-stream', sanitizeName_(body.fileName));
  const file = folder.createFile(blob);

  if (String(body.visibility || '').toLowerCase() === 'public') {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  }

  const info = {
    fileId: file.getId(),
    name: file.getName(),
    url: file.getUrl(),
    displayUrl: 'https://drive.google.com/uc?export=view&id=' + file.getId(),
    downloadUrl: 'https://drive.google.com/uc?export=download&id=' + file.getId(),
    folderId: folder.getId(),
    mimeType: body.mimeType || '',
    size: body.size || '',
    category: body.category || '',
    visibility: body.visibility || 'private',
    uploadedAt: new Date().toISOString(),
    uploadedBy: body.meta && body.meta.uploadedBy ? body.meta.uploadedBy : '',
    role: body.meta && body.meta.role ? body.meta.role : '',
    relatedId: body.relatedId || ''
  };

  logUpload_(info, body);
  return info;
}

function ensurePath_(baseFolder, parts) {
  let current = baseFolder;
  (parts || []).forEach(function (part) {
    const clean = sanitizeName_(String(part || '').trim());
    if (clean) current = ensureFolder_(current, clean);
  });
  return current;
}

function ensureFolder_(parent, name) {
  const existing = parent.getFoldersByName(name);
  if (existing.hasNext()) return existing.next();
  return parent.createFolder(name);
}

function sanitizeName_(name) {
  return String(name || 'Untitled').replace(/[\\/:*?"<>|#%{}~&]/g, '-').trim().slice(0, 150) || 'Untitled';
}

function logUpload_(info, body) {
  if (!FALCON_CONFIG.SPREADSHEET_ID) return;
  const ss = SpreadsheetApp.openById(FALCON_CONFIG.SPREADSHEET_ID);
  const sheet = ss.getSheetByName(FALCON_CONFIG.UPLOAD_LOG_TAB) || ss.insertSheet(FALCON_CONFIG.UPLOAD_LOG_TAB);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['Uploaded At', 'Category', 'File Name', 'File ID', 'File URL', 'Folder ID', 'Visibility', 'Related ID', 'Uploaded By', 'Role', 'Meta JSON']);
  }
  sheet.appendRow([
    info.uploadedAt,
    info.category,
    info.name,
    info.fileId,
    info.url,
    info.folderId,
    info.visibility,
    info.relatedId,
    info.uploadedBy,
    info.role,
    JSON.stringify(body.meta || {})
  ]);
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
