# Product Requirements Document: ClearDose

**Product:** ClearDose (working name)  
**Version:** 1.0 — Hackathon MVP  
**Date:** 28 November 2026  
**Status:** Proposed

## 1. Product summary

ClearDose helps a patient or caregiver turn a discharge prescription into a clear, editable daily medication schedule. The user photographs the prescription, reviews the text extracted by OCR, confirms each medicine and instruction, and then sees a visual timetable with optional reminders. The product may surface limited, sourced medication and food warnings for review with a pharmacist or clinician.

ClearDose is an organization and reminder aid. It does not diagnose, prescribe, decide whether a medicine is safe, or replace instructions from a licensed healthcare professional. Unclear or low-confidence text must be sent back to the user for confirmation; the app must never guess a dose or schedule.

## 2. Problem and opportunity

After discharge, patients and caregivers may need to interpret handwritten or jargon-heavy prescriptions while managing several medicines and follow-up instructions. Small errors in reading a name, dose, or timing can cause confusion. People also need a simple way to keep track of when to take each medicine and when to attend follow-up appointments.

ClearDose reduces the effort of organizing those instructions by combining text extraction, a human confirmation step, a readable schedule, and reminders in one flow.

## 3. Goals and non-goals

### Goals

- Convert a prescription image into a structured draft of medicines and instructions.
- Make every extracted field visible and editable before it becomes a schedule.
- Present the confirmed schedule in plain language and an accessible visual format.
- Let users choose local push reminders; demonstrate WhatsApp reminders only where opt-in and platform requirements are met.
- Show relevant warnings with their source and limitations, and direct the user to a pharmacist or prescriber for decisions.

### Non-goals for the hackathon MVP

- Recommending, changing, or discontinuing a medicine or dose.
- Determining whether a prescription is clinically appropriate for a particular patient.
- Guaranteeing detection of every drug interaction, food interaction, allergy, or contraindication.
- Replacing a pharmacy medication review or a clinician's discharge instructions.
- Supporting every country, language, prescription format, or handwritten style.
- Sending reminders to users without explicit consent.

## 4. Target users

**Primary:** An adult patient discharged with one or more medicines who wants help organizing the written instructions.

**Secondary:** A family caregiver who is helping an adult patient manage a schedule, with the patient's permission.

**Hackathon assumption:** The prototype is demonstrated in English with sample prescriptions and fictional data. Any production deployment must choose a launch region and confirm local privacy, health-data, accessibility, and messaging requirements.

## 5. User stories

- As a patient, I can take or upload a clear photo and see whether it is readable.
- As a patient, I can review the recognized medicine name, strength, dose, route, timing, duration, and special instructions before saving anything.
- As a patient, I can correct a misread field or mark it as unclear and ask a pharmacist or prescriber.
- As a patient, I can see the confirmed instructions as a simple day/week timetable and understand which details still need confirmation.
- As a patient, I can choose, change, pause, or turn off reminders.
- As a caregiver, I can help organize a schedule without changing the prescriber's instructions.

## 6. MVP scope and requirements

### Must have

1. **Capture and image quality:** Camera or image upload; guide the user to include the whole page, avoid glare, and retake a blurry or cut-off image.
2. **OCR extraction:** Extract text and propose structured fields: medicine name, strength, prescribed dose, route, frequency/timing, duration or end date, and instructions such as with food. Preserve the original OCR text for comparison.
3. **Confidence and review:** Show per-field confidence or an understandable uncertainty state. Require explicit user confirmation for every medicine and schedule field. Never auto-fill missing instructions with a standard dose or assumed timing.
4. **Schedule builder:** Create a day view and a compact list view only from confirmed instructions. Clearly label schedule assumptions (for example, user-selected reminder times) separately from the prescriber's directions.
5. **Warnings:** Match confirmed medicine names to a drug terminology source where possible. Display only warnings supported by an integrated source, with source/date and plain-language explanation. If no reliable match or warning data is available, say so; do not claim “no interactions.”
6. **Reminders:** Local push notifications are the MVP default. Each reminder can be snoozed or marked done, and all reminders can be paused or disabled. WhatsApp is an optional demo integration requiring explicit opt-in and approved outbound message templates where applicable.
7. **Privacy controls:** Explain what is processed and stored before upload. Provide delete-scan and delete-account actions. Do not put medicine names or sensitive health details in lock-screen notification text by default.
8. **Accessibility:** Large text, high contrast, screen-reader labels, plain-language copy, and icons plus text (never color alone) for status.

### Should have

- Follow-up appointment date/time capture with a separate confirmation step.
- Caregiver sharing via a deliberate invite and patient approval.
- Printable or shareable schedule that omits the prescription image unless the user explicitly chooses it.
- Multilingual interface after validated OCR and terminology support are selected.

## 7. Core experience

1. **Welcome and consent:** Explain limitations, data handling, and notification choices.
2. **Scan:** Capture/upload image; show framing tips and a retake option.
3. **Review extraction:** Display editable fields beside the relevant source text. Highlight uncertain or missing fields and block schedule generation until the user resolves or explicitly leaves them unresolved.
4. **Check warnings:** Normalize medicine names where possible. Present matched warnings with source and a “Contact your pharmacist/prescriber” next step. Unmatched items are visibly labeled “Could not verify.”
5. **Build schedule:** Show only confirmed instructions. Let user set preferred reminder times only when they do not alter the prescription directions; flag ambiguous timing for professional clarification.
6. **Remind:** Deliver the chosen reminder channel, with quiet hours, pause, snooze, and opt-out controls.

## 8. Safety, trust, and failure handling

- OCR output is a draft, never a confirmed prescription. A person must review it before reminders are created.
- Do not infer a dose from age, weight, diagnosis, common practice, or an incomplete instruction.
- Do not rank a warning as safe/unsafe for this individual or recommend skipping, combining, or changing doses.
- A drug-name match is not proof that the exact product, strength, or formulation was identified. Show the matched name and ask the user to verify it.
- Interaction coverage is limited and may be incomplete. Phrase results as “a warning was found in this source” or “no warning returned by this check,” never “safe” or “no interactions.”
- If OCR is unreadable, the drug cannot be matched, the source is unavailable, or instructions conflict, stop schedule creation for the affected item and advise the user to check with the dispensing pharmacist or prescriber.
- For severe symptoms or an urgent concern, direct the user to local emergency services or a healthcare professional; do not attempt triage in the MVP.
- Do not use an LLM to invent missing instructions. If used to structure OCR text, constrain it to quoted source text and require field-by-field review.

## 9. Data and technical approach

### Hackathon tech stack

| Layer | Technology | Use in the MVP |
|---|---|---|
| Page structure | **HTML5** | Semantic screens and accessible form controls for scan, review, schedule, and settings. |
| Styling | **CSS3** | Responsive mobile-first layout, large text, high contrast, and clear status indicators. |
| Application logic | **Vanilla JavaScript (ES6+)** | Image upload, OCR flow, editable medicine cards, confirmation checks, timetable rendering, and reminder controls. |
| OCR | **Tesseract.js** (browser-based) | Extract printed text from a prescription image and expose confidence values for review. Treat handwriting as experimental; low-confidence fields must be confirmed or left unresolved. |
| Drug name lookup | **RxNorm / RxNav REST API** | Normalize a confirmed medicine name to a standard concept where possible. This is a terminology lookup, not an interaction checker. |
| Interaction demo | **Clearly labeled sample dataset** | Demonstrate how sourced warnings will appear. Do not present demo data as a complete or patient-specific safety check. A production interaction-data provider remains an open decision. |
| Initial persistence | **Browser localStorage** | Store only fictional demo schedules and settings on the device. Do not store real prescription images or patient data for the hackathon prototype. |
| Reminders | **Browser Notifications API + service worker** | Demonstrate opt-in reminders while the web app is installed/open as supported by the browser. Keep reminder content private by default. |
| Hosting | **GitHub Pages or Netlify** | Serve the static HTML/CSS/JS prototype over HTTPS. |
| Optional messaging | **Twilio WhatsApp API** | Out of the core MVP. Requires explicit opt-in and approved templates for outbound reminders where applicable. |

### Suggested architecture

- Build a static, mobile-first web app with separate HTML, CSS, and JavaScript files; no framework is required for the hackathon MVP.
- Keep OCR, drug lookup, schedule rendering, and reminders in separate JavaScript modules so each part can be replaced independently.
- Run Tesseract.js in the browser where practical. Show the recognized source text and confidence, then require the user to review and confirm every schedule-driving field.
- Use RxNorm/RxNav only for name normalization and concept lookup. RxNav's drug–drug interaction feature was discontinued in 2024.
- For a hackathon demo, use fictional prescriptions and a clearly labeled sample warning dataset. openFDA label text is not a complete, patient-specific interaction checker or clinical decision tool.
- Use browser storage only for fictional demo data. A real service needs a reviewed backend, access controls, encryption, retention rules, and privacy review before handling real prescriptions.
- Use the browser Notifications API for the demo where supported. WhatsApp/Twilio is an optional later integration requiring explicit opt-in, opt-out handling, and approved templates for business-initiated messages outside the service window.

### Core data model

`Prescription` → image reference, capture time, OCR text, processing status  
`MedicationInstruction` → recognized name, normalized concept, strength, dose, route, frequency, duration, special instructions, confidence, user-confirmed fields  
`Warning` → involved medication(s), source, source date, warning text, match status, limitation statement  
`Reminder` → confirmed instruction reference, chosen time, channel, consent status, enabled/paused state  
`FollowUp` → appointment text, date/time, confirmation status

## 10. Success measures

Hackathon evaluation should focus on safe task completion, not medical outcomes.

- **Task completion:** Share of test users who can produce a reviewed schedule from a readable sample prescription.
- **Review quality:** Share of extracted required fields explicitly confirmed or marked unclear before schedule generation.
- **Extraction quality:** Field-level accuracy on a small, labeled set of sample prescriptions, reported separately for printed and handwritten text.
- **Comprehension:** Share of users who can correctly explain the next dose time from the generated schedule.
- **Reminder control:** Users can enable, pause, snooze, and disable reminders without assistance.
- **Safety:** No schedule is generated from an unconfirmed dose or an unresolved ambiguous instruction; no unsupported “safe/no interaction” claims.

## 11. Acceptance criteria

- User can upload/capture a sample prescription and see extracted medicine/instruction fields.
- Each field can be edited; low-confidence, missing, and ambiguous values are visibly flagged.
- User must review and confirm each schedule-driving field before reminders are created.
- A confirmed schedule shows medicine, dose as written, route/timing as written, and user-selected reminder time distinctly.
- Warning results identify the data source and state that coverage is incomplete; unavailable checks are not reported as clear.
- User can disable reminders and delete the scan.
- WhatsApp reminders cannot be enabled until the user explicitly opts in; the prototype explains channel availability.
- A screen-reader user can complete the scan-review-schedule flow using labels and status text.

## 12. Risks and mitigations

| Risk | Mitigation |
|---|---|
| OCR misreads handwriting, abbreviations, decimal points, or units | Field-level review, source text display, uncertainty blocking, no guessed values |
| A name resolves to the wrong brand, ingredient, or formulation | Show the match; require confirmation of name, strength, and form; allow “not sure” |
| Interaction data misses a risk or is outdated | Identify source/date and coverage limits; never declare a patient safe; maintain a source review plan |
| Reminder time is mistaken for prescriber instruction | Visually separate prescribed directions from user-selected alert time |
| Sensitive prescription data is exposed | Minimize retention, encrypt, restrict access, avoid notification details, support deletion |
| Users treat the app as medical advice | Clear scope statements, professional escalation for uncertainty, no clinical recommendations |
| Messaging channel is unavailable or non-compliant | Keep local notifications as baseline; use WhatsApp only with opt-in and template compliance |

## 13. Hackathon build plan

1. Build capture/upload and OCR with one printed sample prescription.
2. Create editable structured medication cards with confidence/uncertainty states.
3. Build the confirmation gate and visual daily schedule.
4. Add local reminders and pause/snooze controls.
5. Add terminology lookup and a source-attributed warning demo only if a current, suitable source is available; label demo data clearly.
6. Run a usability walkthrough using synthetic prescriptions, including a blurry image, ambiguous dose, and unmatched medicine.

**Demo narrative:** A caregiver scans a sample discharge prescription, corrects one OCR mistake, confirms the instructions, sees a simple timetable, and turns on a local reminder. An ambiguous instruction is held for pharmacist clarification rather than guessed.

## 14. Open decisions before production

- Which country/region and languages are in scope?
- Which OCR provider can reliably handle the target prescription styles, and what are its image-retention terms?
- Which supported, clinically governed interaction source will be used, and what licenses or fees apply?
- What health-data privacy/security obligations apply to the operator and its vendors?
- Who is responsible for reviewing safety content, incident reports, and data-source updates?
- Is WhatsApp necessary, or are local push notifications sufficient for the first release?

## 15. Sources checked

- Apple Vision text recognition can return recognized text and confidence information; its documented processing is on-device. [Apple Vision: Recognizing Text in Images](https://developer.apple.com/documentation/vision/recognizing-text-in-images)
- RxNav's drug–drug interaction feature was discontinued on 2 January 2024; RxNorm APIs remain useful for drug terminology and normalization. [NLM RxNav FAQ](https://lhncbc.nlm.nih.gov/RxNav/information/FAQs.html) · [NLM RxNav APIs](https://lhncbc.nlm.nih.gov/RxNav/APIs/)
- openFDA drug-label data carries a warning not to rely on it for medical-care decisions. [openFDA API overview](https://open.fda.gov/apis/) · [Drug labels API](https://open.fda.gov/apis/drug/label/)
- Twilio requires explicit WhatsApp opt-in and approved templates for outbound messages outside the user-initiated service window. [Twilio WhatsApp documentation](https://www.twilio.com/docs/whatsapp/api) · [Session definitions](https://www.twilio.com/docs/content/session-definitions)
