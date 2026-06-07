# Falcon Google Drive Storage Setup

This version adds the Google Drive storage foundation for the Falcon portal.

## Recommended architecture

- Google Sheets: student, fee, attendance, marks, finance and website text records
- Google Drive: uploaded files and images
- Apps Script: safe bridge between the portal, Sheets and Drive
- Portal: user-friendly interface for school staff, teachers and parents

## What uploads go to Drive

- Admission documents
- Student passport photos
- Website hero/gallery/director/principal images
- Student moments and achievement photos
- Receipts
- Expense bills
- Staff documents, if needed later

## Setup steps

1. Open Google Drive and create a main folder, for example: `Falcon School Portal`.
2. Copy the folder ID from its URL.
3. Open Google Apps Script and paste the code from `apps_script/Code.gs`.
4. In Apps Script, open **Project Settings** and add Script Properties:
   - `PORTAL_SECRET`: choose a private key such as `falcon-2026-private-key`
   - `SPREADSHEET_ID`: optional, your main Google Sheet ID for upload logs
5. Deploy Apps Script as a Web App:
   - Execute as: **Me**
   - Who has access: **Anyone with the link**
6. Copy the Web App URL.
7. Open the Falcon Admin Portal.
8. Go to **Settings → Google Drive Storage**.
9. Paste:
   - Apps Script Web App URL
   - Shared Secret / Access Key
   - Main Drive Folder ID
10. Click **Save Drive Settings**.
11. Click **Test Connection**.
12. Click **Create Missing Folders**.

## Folder structure created

The connector creates/uses:

- Admissions
- Student Documents
- Student Moments
- Receipts
- Website Images
- Expense Bills
- Staff Documents

## Safety rule

Google Drive stores the actual files. Google Sheets should store only:

- File name
- Drive file URL
- Document type
- Student/admission reference
- Upload date
- Verification status

Do not make private admission document folders public. Only public website images should be shareable.
