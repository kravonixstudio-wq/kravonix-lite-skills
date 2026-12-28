# Kravonix Lite Skills + MCP Checks (Free)

Two free lite agent skills and a tiny MCP server, published by **Kravonix Studio**.

> **Disclosure:** we sell the full products these lite tools point to. The lite versions
> are checklists/heuristics only. Work sold is AI-assisted and human-reviewed where manual.
> **No outcome is guaranteed** — no job, interview, ATS pass, ranking, approval, or sales.
> Fictional examples are labelled fictional. Nothing here invents experience or claims.

## What's inside
| Path | What |
|---|---|
| `skills/cv-gap-check/SKILL.md` | Honest CV vs job-posting gap checklist (never invents experience) |
| `skills/kdp-keyword-waste/SKILL.md` | Amazon KDP backend-keyword waste checklist |
| `mcp-server/` | Zero-dependency Node MCP server (stdio) exposing both checks as tools |

## Install the skills
```bash
npx skills add kravonixstudio-wq/kravonix-lite-skills
```
(or copy either `SKILL.md` folder into your agent's skills directory.)

## Run the MCP server
```bash
cd mcp-server && node src/index.js   # Node >= 18, no dependencies to install
```
MCP client config:
```json
{ "mcpServers": { "kravonix-lite-checks": {
  "command": "node", "args": ["/absolute/path/to/mcp-server/src/index.js"] } } }
```
Tools: `cv_gap_check {cv_text, job_description}`,
`kdp_keyword_waste {title, subtitle, slots[7], description?}`.
The server makes no network calls and stores nothing.

## Full versions (paid, optional)
- **Honest Tailor CV Skill — $9** · Bundle $19 · Manual Tailoring $49 · Rush $74/48h
  https://whop.com/kravonix-studio/honest-tailor-cv-skill/
- **ShelfReady KDP Metadata Skill — $12** · Manual Metadata Service $79
  https://whop.com/kravonix-studio/shelfready-kdp-metadata-skill/
- Free CV gap-check form: https://honest-tailor.kit.com/free-gap-check
- All offers + FAQ: https://honest-tailor.kit.com/offers-faq
- Affiliates earn 40% on paid products via Whop (disclose your affiliate relationship).

Support: honesttailor.cv@gmail.com · License: MIT (see LICENSE).
