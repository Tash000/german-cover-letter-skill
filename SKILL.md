---
name: german-cover-letter
description: >-
  Write and export tailored, single-page German cover letters (Anschreiben) for
  engineering, robotics, AI, and research positions (including DLR, Fraunhofer,
  universities, and German industry). Use this skill whenever the user asks for
  a cover letter, Anschreiben, or motivation letter for a German/EU role or
  provides a job description (JD) to apply with.
---

# German Cover Letter (Anschreiben) Workflow

This skill encodes the writing principles, anti-patterns, and PDF generation
pipeline for German engineering and research applications.

## 1. Core Philosophy: Cover Letter vs. CV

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

## 2. Hard Rules (What NOT to Do)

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

## 3. Structure & DIN 5008 / German Standards

Keep the letter strictly **one A4 page** (~300-380 words of body text, 4-5 short
paragraphs):

1. **Sender Header:** `{{CANDIDATE_NAME}}`, `{{CANDIDATE_TAGLINE}}`,
   `{{CANDIDATE_CITY}}, {{CANDIDATE_COUNTRY}}`, `{{PHONE}}`, `{{EMAIL}}`,
   `{{LINKEDIN}}`, `{{GITHUB}}`, `{{ORCID}}`.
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
   one-line `ATTACHMENTS (ANLAGEN): Curriculum Vitae · Academic Transcripts & Degree Certificates · Publication List & Code Repositories`.

## 4. Generating and Verifying the PDF

1. Read [the A4 HTML template](./resources/template.html) and populate all
   placeholders with the candidate's details and tailored letter content.
2. Save the HTML and PDF in `{{OUTPUT_DIR}}` (defaulting to `./cover_letters/`
   or the user-specified directory) using clean naming:
   `Cover_Letter_<Org>_<ID>_<Candidate_Name>.html` and `.pdf`.
3. Export to PDF with headless Chrome:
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
