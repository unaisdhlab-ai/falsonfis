# Falcon School Management Portal v29 — Admin Workflow Correction

This version focuses on the admin portal corrections requested after reviewing v28.

## Open files
Extract the ZIP fully, then open:

- `index.html` — public school website
- `admin.html` — Admin portal
- `office.html` — Office staff portal
- `principal.html` — Principal portal
- `teacher.html` — Teacher / Class Incharge portal
- `parent.html` — Parent portal

## Test logins

Admin: `admin` / `admin123`  
Office: `office` / `office123`  
Principal: `principal` / `principal123`  
Teacher: `teacher9` / `teacher123`  
Parent sample: `7206650593` / `7206650593`

## v29 corrections

### Admin Dashboard
- Added Academic Year 2026–27 finance summary: income, expense and balance.
- Added income vs expense bar chart for day, week, month and academic year.
- Added fee category payment status chart for School, Admission, Annual Fee, Uniform, Books, Transport and Hostel.
- Added fee collection snapshot and quick actions.

### Data source moved to Settings
- Student CSV upload, fee CSV upload, Google Sheet CSV link and finance CSV import are now under `Settings → Data Source & Google Sheet Sync`.
- Fee Collection is now focused on collection work, not import work.

### Fee Collection
- Paid, pending, guardian count and WhatsApp-ready count are shown at the top.
- Guardian phone search remains the main recording workflow.
- Fee payment automatically creates an income entry.

### Finance
- Income and Expense are now separate panels.
- Income/Expense labels are visually highlighted.
- Save action asks for confirmation before posting.
- Recent finance entries are shown in a full ledger-style table with filters.
- Finance import added for previous income/expense records from CSV or Google Sheet CSV link.

### Staff & Duties
- Staff creation now supports assigned classes and subjects.
- Staff table shows classes, subjects, duties and status.
- Admin can deactivate or remove staff access while preserving old records.

### Exams & Marks
- Admin/Principal can create exam windows with start date, deadline and publish date.
- Principal/Admin can open or close marks submission.
- Teachers can enter marks only when the submission window is open.
- Teacher subject options come from assigned subjects.

### Reports
- WhatsApp guardian actions were removed from Reports.
- Reports are now for summary/export only.

### Parent login after import
- Parent login now normalizes phone numbers and checks guardian, father and mother phone columns.
- Imported students are saved in local browser storage so separate private portal files can use the same imported student directory.

### Student details / sibling handling
- Student view now opens with a Guardian Profile.
- If a guardian has multiple children, all linked children appear together with combined due/paid summary.
- Student raw details are grouped into easier sections instead of one complicated list.

## Production note
This remains a front-end prototype. For live school use, connect it to your existing Google Sheet through Google Apps Script and store uploaded files in Google Drive.
