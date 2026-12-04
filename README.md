# German Cover Letter Skill (`german-cover-letter`)

An AI agent skill for writing non-repetitive, single-page **German cover letters (*Anschreiben*)** following DIN 5008 conventions and exporting them as verified A4 PDFs.

## What This Skill Solves

Most AI-generated cover letters fail in Germany because they:
- Repeat the CV line-by-line (GPAs, job timelines, tool lists, bullet counts)
- Over-fit to the job description by cramming every keyword into one paragraph
- Use American-style hype, generic flattery, or em-dashes (`—`)
- Spill onto a second page when exported to PDF

This skill enforces:
- **Automatic Resume Extraction:** Reads `{{CANDIDATE_NAME}}`, `{{CANDIDATE_EMAIL}}`, `{{CANDIDATE_PHONE}}`, `{{CANDIDATE_LOCATION}}`, and all shared links/websites (portfolio, personal website, GitHub, LinkedIn, ORCID, Google Scholar) directly from the candidate's resume, omitting any missing links cleanly.
- **Configurable Output Directory (`{{OUTPUT_DIR}}`):** Saves generated HTML and PDF files to the user's chosen directory (defaulting to `./cover_letters/`).
- **The Golden Test:** If a paragraph just repeats facts already on the CV, rewrite it.
- **DIN 5008 & Research Institute Standards:** Exact reference/vacancy ID, institute/department, named contact, `DD.MM.YYYY` date, transparent relocation/visa/availability note, and *Attachments (Anlagen)*.
- **Strict Single-Page A4 PDF Export:** Uses a clean HTML/CSS A4 template rendered via headless Chrome and verified for `Pages: 1`. 

## Installation

Copy the skill folder into your agent's global or workspace skills directory:

```bash
# Global (Antigravity / Gemini)
cp -r . ~/.gemini/config/skills/german-cover-letter

# Or workspace-local
cp -r . .agents/skills/german-cover-letter
```

## Files

- `SKILL.md` — Core instructions, resume-extraction rules, DIN 5008 structure, and PDF verification steps.
- `resources/template.html` — Single-page A4 HTML/CSS template with dynamic placeholders (`{{CANDIDATE_NAME}}`, `{{CANDIDATE_EMAIL}}`, `{{CANDIDATE_LINKS_HTML}}`, etc.).
