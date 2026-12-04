---
name: german-cover-letter
description: >-
  Write and export tailored, single-page German cover letters (Anschreiben) for
  engineering, robotics, AI, and research positions (including DLR, Fraunhofer,
  universities, and German industry). Automatically extracts candidate details,
  contact info, and shared website/portfolio/profile links from the user's
  resume, applies DIN 5008 standards without repeating the CV, and exports a
  verified single-page A4 PDF.
---

# German Cover Letter (Anschreiben) Workflow

This skill encodes the writing principles, anti-patterns, resume-extraction
rules, and PDF generation pipeline for German engineering and research
applications.

## 1. Extract Candidate Details & Shared Links from the Resume

Before writing, inspect the candidate's resume/CV (provided by the user or
located in the workspace) and extract only verified values for these
placeholders:

- `{{CANDIDATE_NAME}}` — Full name.
- `{{CANDIDATE_TAGLINE}}` — Short role/degree summary (e.g., `Robotics & AI Engineer · M.Sc.`).
- `{{CANDIDATE_CITY}}`, `{{CANDIDATE_COUNTRY}}` — Current city and country.
- `{{CANDIDATE_PHONE}}` — Phone number with country code.
- `{{CANDIDATE_EMAIL}}` — Professional email address.
- `{{CANDIDATE_SHARED_LINKS}}` — All shared links and website URLs found on the
  resume (such as personal website/portfolio, GitHub, LinkedIn, ORCID, Google
  Scholar, or live project links).
  - **Rule:** Include every relevant shared/website link present on the resume,
    and **omit** any link slot that is not present on the resume or provided by
    the user. Never invent URLs or leave empty `ORCID:` / `GitHub:` labels.
- `{{OUTPUT_DIR}}` — Target directory for saving the generated `.html` and
  `.pdf` files (use the user-specified directory if given, otherwise default to
  `./cover_letters/`).

## 2. Core Philosophy: Cover Letter vs. CV

The CV (*Lebenslauf*) is already attached and lists **what** the candidate did
(degrees, grades, job timelines, tool lists, and publications). The cover letter
exists to answer what the CV **cannot**:

1. **Why this exact team and problem?** Why this group's methodology or mission?
2. **How do you think as an engineer/researcher?** One cohesive technical theme
   or lesson learned (decisions, trade-offs, physical vs. simulation reality),
   never a chronological prose summary of the CV.
3. **Honest bridge:** Connect real adjacent foundations to specialized role
   requirements without exaggerating or pretending to have done something new.
4. **Logistics:** Relocation, visa sponsorship, availability, and languages.

**The Golden Test:** If you can delete a paragraph in the cover letter, look at
the CV, and find the exact same facts, rewrite that paragraph.

## 3. Hard Rules (What NOT to Do)

- **NO em-dashes (`—`) anywhere.** Also avoid en-dashes (`–`) in prose; use
  standard hyphens (`-`), commas, colons, or parentheses.
- **NO over-fitting or keyword stuffing.** Never cram every JD bullet or every
  resume project into one paragraph. Pick 1-2 focused threads.
- **NO CV repetition.** Do not list grades, full company timelines, paper counts,
  or test counts unless a single number is essential to a non-CV story.
- **NO redundant opening.** Avoid *"I hereby apply for..."*, as the Subject line
  already states the role. Open with a direct hook.
- **NO generic flattery or hype.** Avoid *"world-leading"*, *"passionate fast
  learner"*, or overly casual buzzwords. Keep the tone factual and direct.
- **NO personal metadata.** Never include a photo, age, or marital status.

## 4. Structure & DIN 5008 / German Standards

Keep the letter strictly **one A4 page** (~300-380 words of body text, 4-5 short
paragraphs):

1. **Sender Header:** `{{CANDIDATE_NAME}}`, `{{CANDIDATE_TAGLINE}}`,
   `{{CANDIDATE_CITY}}, {{CANDIDATE_COUNTRY}}`, `{{CANDIDATE_PHONE}}`,
   `{{CANDIDATE_EMAIL}}`, and `{{CANDIDATE_SHARED_LINKS}}` (website, portfolio,
   GitHub, LinkedIn, ORCID, etc., extracted from the resume).
2. **Recipient & Date Block:** Organization, Institute/Department, named contact
   person (look up exact street address via web search if missing from JD), and
   `{{CANDIDATE_CITY}}, {{DD.MM.YYYY}}` on the right.
3. **Subject (*Betreff*):** Exact job title and Reference / Vacancy-ID /
   *Kennzahl* (wrap the ID in `white-space: nowrap` so it never splits across lines).
4. **Salutation:** Named contact (`Dear Prof. Dr. <Last Name>,` or `Dear Mr./Ms. <Last Name>,`).
5. **Paragraph 1 - Hook:** Core identity + exact role + what specifically drew
   you to the research/engineering loop in the posting.
6. **Paragraph 2 - Engineering Perspective (Non-CV Narrative):** One focused
   story on *how* you approach problems and why that leads you toward this role.
7. **Paragraph 3 - Why This Group & Honest Bridge:** Specific technical
   methodology or mission of the group (research the group briefly if needed) +
   honest bridge from your real background to what you will contribute and deepen.
8. **Paragraph 4 - Logistics (Relocation & Visa):**
   - Current city/country and readiness to relocate to the target city.
   - Visa / EU Blue Card / Chancenkarte status and availability window.
   - Language levels (e.g., English and German proficiency).
9. **Closing & Attachments (*Anlagen*):** `Kind regards,` + `{{CANDIDATE_NAME}}` +
   one-line `ATTACHMENTS (ANLAGEN): Curriculum Vitae · Academic Transcripts & Degree Certificates · Publication List & Code Repositories` (tailor to what the candidate actually attaches).

## 5. Draft Review & User Confirmation (Before PDF Export)

**MANDATORY GATE:** Do **not** generate the HTML or export the PDF immediately after drafting.

1. Present the complete cover letter draft in plain text / markdown to the user first (including Recipient block, Date, Subject, Salutation, all body paragraphs, Closing, and Attachments line).
2. Ask the user to review the text and confirm it (or request edits).
3. Only after the user explicitly confirms the draft (or gives the go-ahead after revisions), proceed to Section 6 to generate the HTML and export the PDF.

## 6. Generating and Verifying the PDF

1. Read [the A4 HTML template](./resources/template.html) and populate all
   placeholders (`{{CANDIDATE_NAME}}`, `{{CANDIDATE_EMAIL}}`,
   `{{CANDIDATE_LINKS_HTML}}`, `{{OUTPUT_DIR}}`, etc.).
2. Save the HTML and PDF inside `{{OUTPUT_DIR}}` using clean naming:
   `Cover_Letter_<Org>_<ID>_<Candidate_Name>.html` and `.pdf`.
3. Export to PDF with headless Chrome (adjust the Chrome binary path for the
   host OS: Windows, macOS, or Linux):
   ```powershell
   & "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="<pdf_path>" "<html_path>"
   ```
4. **Mandatory Verification:**
   - Check page count in Python to confirm `Pages: 1`:
     ```powershell
     python -c "import re; data=open(r'<pdf_path>','rb').read(); print('Pages:', len(re.findall(rb'/Type\s*/Page\b', data)))"
     ```
   - Inspect the generated PDF visually to confirm there is no page-2 spillover,
     no clipping, and no awkward line breaks.
