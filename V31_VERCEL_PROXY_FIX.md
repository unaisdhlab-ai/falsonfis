# Version 31 - Vercel Apps Script Proxy Fix

This version fixes the hosted Google Drive connection issue by adding a Vercel API proxy.

## Why this was needed

The browser was trying to call the Google Apps Script Web App directly from `falconschool.vercel.app`. Even when Apps Script and Drive permissions were correct, hosted browsers can fail because of cross-origin/CORS behavior.

Version 31 changes the flow to:

```
Falcon Portal -> /api/drive on Vercel -> Google Apps Script -> Google Drive
```

## What changed

- Added `api/drive.js` Vercel serverless API function.
- Portal now calls `/api/drive` when hosted on HTTPS.
- The API proxy forwards requests to your Apps Script Web App.
- Drive folder IDs are now automatically cleaned if a full Google Drive folder URL is pasted.
- Test Connection now reports clearer errors.

## Setup on Vercel

1. Upload/deploy this full project folder to Vercel, including the `api` folder.
2. In Admin Portal > Settings > Google Drive Storage:
   - Apps Script Web App URL: paste the `/exec` URL.
   - Shared Secret: leave blank unless you set `PORTAL_SECRET` in Apps Script properties.
   - Main Drive Folder ID: paste either the folder ID or the full Drive folder URL. The portal will clean it.
3. Click Save Drive Settings.
4. Click Test Connection.
5. Click Create Missing Folders.

## Optional safer production setup

Instead of storing the Apps Script URL in browser settings, set a Vercel environment variable:

```
FALCON_APPS_SCRIPT_URL=https://script.google.com/macros/s/.../exec
```

Then redeploy. The proxy will use this value automatically.
