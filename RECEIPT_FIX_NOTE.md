# Receipt Fix Note

Issue found: the old `Download` receipt button only displayed a toast message and did not create any file.

Fix applied:
- Added receipt generation in JavaScript.
- Download button now creates a printable HTML receipt using a Blob download.
- Parent portal is restricted to receipts for that parent's children only.
- Sibling/guardian payment splits are grouped under the same receipt number.

Production recommendation:
- When Google Drive storage is connected, generated receipts should also be saved to the Receipts folder in Google Drive and the Drive link should be stored in Google Sheets.
