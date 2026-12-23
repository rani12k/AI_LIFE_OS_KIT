# AI Life OS & PROD-001 — Research, Architecture & Decisions Log

## 1. Strategic Vision & Productization (PROD-001)
- **Dual Purpose:** The system serves both as a personal 24/7 AI Life OS and as a commercial White-Label SaaS Infrastructure Kit (`PROD-001`).
- **Zero Vendor Lock-In:** Decoupled from specific cloud hosting providers (Render, Railway, AWS, Local Windows/Linux). Migration across environments takes under 60 seconds.
- **White-Label Branding:** Centralized in `ENGINE/BRAND_CONFIG.json` (appName, logoText, colors, favicons, iconMap) with automatic `[CLOUD]` vs. `[LOCAL]` environment badges.

---

## 2. Cloud-Native Engineering & Cross-Platform Operations
- **Cloud-to-Git Auto-Sync:** Built `ENGINE/adapters/github_api_sync.js` using pure Node.js HTTPS REST API (`https://github.com`), eliminating reliance on local `git` binaries inside slim Docker containers.
- **Cross-Platform Patch Runner:** Intercepted `child_process` (`spawn`, `exec`, `execFile`) on Linux so `// NODE` scripts execute natively in cloud containers and auto-push changes to branch `stable-v2-org`.
- **Resilient UI Controls:** Fixed clipboard copy inside modal focus traps using relative DOM lookup and in-modal `textarea` selection; adapted local `Auto-restart` controls for cloud deployments.

---

## 3. Security, Key Vault & Zero-Knowledge Governance
- **Key Vault UI & Ledger (`ENGINE/key_vault_ui.js`):** Masked fingerprint display, rotation age alerts, direct deep-links to provider key issuers (Google AI Studio, GitHub, OpenAI, Groq), and 1-click key addition/rotation.
- **Browser Storage Security Policy:** Plaintext `localStorage` is restricted to UI preferences only. Sensitive keys and user data require `AES-256-GCM` encryption bound to hardware biometrics (`WebAuthn Passkey`) or personal cloud storage (`BYOC`).
- **Automated Secret Redaction:** The knowledge endpoint strips any exposed key patterns (`AIza...`, `ghp_...`, `sk-...`) before serving content.

---

## 4. Universal Identity, VPN, Citrix & Dual-Workspace Architecture
- **6 Passwordless Auth Tracks:**
  1. Personal Cloud OAuth (`Google Drive / OneDrive appDataFolder` BYOC).
  2. `Sign in with Apple` (Face ID + Private Email Relay).
  3. Custom Email `Magic Link` (10-min signed JWT) + Device Passkey.
  4. Mobile Messaging OTP (WhatsApp Business API / Telegram).
  5. Anonymous Privacy-First Mode (`WebAuthn Passkey` + portable `vault.keyos` file).
  6. Enterprise SSO (`OIDC / SAML 2.0` via Entra ID / Google Workspace).
- **VPN & Dynamic IP Resilience:** No Geo-IP blocking; sessions bind to cryptographic device keys (`DPoP`/WebAuthn) rather than IP addresses; smart-home/LAN bridges route via public HTTPS tunnels when VPN is active.
- **Citrix & VDI Enterprise Support:**
  - *Inbound (Remote -> Citrix Gateway -> Internal App):* Seamless SSO via Citrix FAS/Entra ID; rate-limiting by JWT session ID instead of shared NAT IP.
  - *Outbound (Corporate Citrix VDI -> Public Cloud SaaS):* Disables local-only storage (due to non-persistent VDI wipes), prioritizes Enterprise SSO/TOTP over local biometric sensors, and falls back to HTTPS/SSE through SSL-inspecting proxies.
- **OneDrive-Style Dual-Workspace (Blue/Grey Cloud Model):**
  - Simultaneous Personal (Grey/Emerald) and Enterprise (Blue) workspaces with 1-click switching.
  - Strict cryptographic/storage partitioning (`vault_personal_<id>` vs. `vault_org_<id>`), zero corporate visibility into personal data, DLP protection against corporate-to-personal leakage, and selective remote wipe on employee offboarding.

---

## 5. Continuous Knowledge Sync with NotebookLM
- **Direct Secured App Endpoint (`/api/notebooklm/bundle.txt?key=...`)**: Dynamically compiles all architecture docs, decisions logs, and system state into a clean HTML/text endpoint protected by `KNOWLEDGE_READ_TOKEN` and secret redaction.
- **Workflow:** Any update pushed to `DOCS/` is immediately available in NotebookLM by clicking **"Refresh" (רענן)** on the `AI Life OS Knowledge` source.
