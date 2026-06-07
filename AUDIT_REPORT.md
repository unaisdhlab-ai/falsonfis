# Falcon Portal v23 - Admissions and Document Upload Update

## Added
- Admissions module for Admin and Office Staff.
- Principal can review admissions without daily data-entry focus.
- New Admission Registration form based on Falcon's official admission form.
- Document upload section for admission documents.
- Document status workflow: Pending, Received, Verified, Needs Resubmission.
- Approve & Add Student workflow that adds the approved admission into the student directory.
- Student Directory upgraded with grade-wise filtering.
- Full Student Profile page with guardian details, fee status, payment history, marks, and linked admission documents.

## Important prototype note
Uploaded files are recorded as file names/status in the browser prototype. In production, document files should be uploaded to Google Drive or secure storage, and the Google Sheet should store the file links and verification status.

## Role rules
- Admin: full admissions + document verification + student approval.
- Office Staff: admission entry + document verification + approval workflow.
- Principal: admission review, academic oversight.
- Teacher: no admission document access.
- Parent: no admission management access.

## Version 27 update – Guardian phone payment recording
- Added guardian phone/name/student search to Fee Collection → Record Payment.
- Payment can be recorded by selecting the guardian first, matching the Google Sheet workflow used by the school office.
- For siblings under the same guardian phone, the form can auto-split the received amount across children with pending dues.
- Existing single-student payment recording remains available.
