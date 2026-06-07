# Version 30 Launch Fix

This build fixes a critical startup issue in Version 29 where the runtime state was not initialized before render, causing `admin.html` and other portal pages to remain on the loading screen.

Fixed:
- Added proper application state initialization.
- Direct private portal pages now open their own login screens:
  - admin.html → Admin Login
  - office.html → Office Staff Login
  - principal.html → Principal Login
  - teacher.html → Teacher / Class Incharge Login
  - parent.html → Parent Login
- Existing Version 29 admin workflow corrections are retained.

Use: extract the ZIP fully, then open the required HTML file.
