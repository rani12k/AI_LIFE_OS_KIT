# AI LIFE OS KIT - User & Maintenance Guide

## System Structure & Installation Tracks
1. **`ENGINE/` (Shareable Product Core):** Contains `00_MASTER_OS.md` and `TOOLS_AND_COSTS.csv`. Clean of personal data.
2. **`MY_DATA/` (Private Vault):** Contains `USER_PROFILE.json` and your personal domain folders (`CURRENT.md` + `ARCHIVE/`).

When running `SETUP_NEW_USER.ps1`, new users can choose between two installation tracks:
1. **End-User (משתמש קצה):** Clean installation of VS Code + Cline extension only, plus life folders `02-04` (Health, Home, Life & Ideas), without GitHub/CLI/Creator tools.
2. **Creator (מפתח מוצרים):** Full system including Node.js, Gemini CLI, VS Code, Cline, and folder `01_WORK_AND_BIZ` (plus `02-04`).

## Daily Workflow
- **Standard Task:** Open Gemini (or ChatGPT as Router), attach `ENGINE/00_MASTER_OS.md` + the relevant `CURRENT.md` file.
- **Sensitive / Private Question:** Always use a **Temporary Chat**. Nothing is saved.
- **Local PC File Task:** Open **Windows Terminal**, navigate to `AI_LIFE_OS_KIT`, run `gemini`, and give instructions (Creator track).

## Share with a Friend (1-Click Clean Export)
Right-click `SHARE_WITH_FRIEND.ps1` -> **Run with PowerShell**.
This creates `AI_LIFE_OS_KIT_FOR_FRIEND.zip` on your Desktop with zero personal data.

## Emergency Reset / Health Check
Attach `ENGINE/00_MASTER_OS.md` and `ENGINE/TOOLS_AND_COSTS.csv` to any AI chat and type:
`בדוק > Run a full system health check, review tools and costs, and tell me the next step.`


