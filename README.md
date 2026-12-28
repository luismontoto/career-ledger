# Career Ledger

> A portable, evidence-backed record of my goals, achievements and skills. **My data is the product:** everything lives in versioned JSON/Markdown and exports to open standards. No lock-in.

Most career tools sit in one silo: brag apps log past wins, job trackers log applications, resume builders render a document, learning trackers log hours, credential wallets hold badges. None of them cleanly connects **plan → evidence → export → AI access**. This ledger is that connection, for one person first (me), built to be reusable later.

Every claim links to its evidence, with a verification level (`declared` / `self-verified` / `third-party`).

## Status / roadmap

- **A — now (0 build):** data is real and editable; `node export.mjs` → `resume.json` + `brag-doc.md`.
- **B — repo + Astro:** rendered as a public page on my site ([luismontoto.dev/ledger](https://luismontoto.dev/ledger)). Git is the history.
- **C — app capstone:** React/TS + Supabase, with RAG over my own evidence, evals on the export, an agent that tailors applications, and an MCP server exposing the ledger.
- **Later:** productize for other people (multi-user). The data model is portable from day one.

## Quickstart

```bash
git clone <this-repo> && cd career-ledger
node export.mjs        # → resume.json (JSON Resume) + brag-doc.md
```

Edit any `data/*.json` and re-export. Each commit is a snapshot of progress. No dependencies for the export (Node ≥ 18).

## Structure

```
career-ledger/
├── data/            # source of truth (edit here)
│   ├── profile.json       # CV facts (basics, work, education, projects, languages)
│   ├── goals.json         # goals
│   ├── steps.json         # plan steps, by week
│   ├── achievements.json  # achievements / merits
│   ├── evidence.json      # linked evidence (repo, demo, post, cert, metric, testimonial)
│   ├── skills.json        # skills, current → target level (1–5)
│   └── log.json           # weekly log (hours, applications, interviews) — private
├── schema/ledger.schema.json   # JSON Schema of the model
├── export.mjs       # generates resume.json + brag-doc.md (dependency-free)
├── astro/           # Astro component + page example (phase B)
├── resume.json      # generated export (JSON Resume)
├── brag-doc.md      # generated export (Markdown)
└── README.md
```

## Data model

`goals → steps`, and `achievements → evidence`, with `skills` referencing evidence. Full schema in [`schema/ledger.schema.json`](schema/ledger.schema.json). Evidence carries a `verification_level` so a reader knows how each claim is backed.

## Export (open standards, not invented)

| Format | Use | How |
|---|---|---|
| **JSON Resume** (`resume.json`) | CV as data; 228 themes, web/PDF | `export.mjs` · [jsonresume.org](https://jsonresume.org/) |
| **Markdown** (`brag-doc.md`) | Brag doc, Obsidian notes, reviews | `export.mjs` |
| **PDF / DOCX** | Applications | [RenderCV](https://github.com/rendercv/rendercv) or [Reactive Resume](https://github.com/reactive-resume/reactive-resume) importing `resume.json` |
| **Open Badges 3.0 / Europass EDC** | Verifiable credentials | [openbadges.org](https://openbadges.org/) · [Europass](https://europass.europa.eu/en/european-digital-credentials) |

## Reuse & license

The **schema, export script and Astro component** are reusable under the [MIT License](LICENSE). The **data** in `data/` is my personal record, shared openly as a working example — fork the tooling, replace the data with your own.

## Related

- My career plan: the ledger is the capstone that integrates RAG + evals + agents + MCP.
- Public page: [luismontoto.dev/ledger](https://luismontoto.dev/ledger) · Site: [luismontoto.dev](https://luismontoto.dev)