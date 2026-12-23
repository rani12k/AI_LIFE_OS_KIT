# AI Life OS & PROD-001 Blueprint — Master Knowledge Base for NotebookLM
Generated at: 2026-12-23T16:50:08.340Z

---
## SOURCE FILE: DOCS/AUTH_AND_VAULT_ARCHITECTURE.md

# Universal Identity, Zero-Knowledge Key Vault & Enterprise Architecture (PROD-001 Blueprint)

## 1. Core Design Principles
- **Zero-Password UX:** Users never invent or memorize master passwords. Identity is bound to trusted providers, hardware biometrics (Passkeys), or one-time cryptographic links.
- **Zero-Knowledge & BYOC (Bring Your Own Cloud):** The server remains 100% stateless regarding user secrets. Keys and data reside in the user's personal/corporate cloud drive or encrypted locally via hardware-backed keys.
- **Zero Vendor Lock-In:** Decoupled from specific hosting APIs so any deployment migrates across Render, Railway, Cloud Run, AWS, or local hardware in under 60 seconds.

---

## 2. Six Universal Passwordless Authentication Tracks

| Track | Target Persona | Auth Mechanism (Passwordless) | Key Vault & Data Storage Location |
| :--- | :--- | :--- | :--- |
| **1. Personal Cloud (Google / Microsoft)** | Individual users with Google/MS accounts | OAuth 2.1 + PKCE (`Sign in with Google / Microsoft`) | Hidden `appDataFolder` in user's personal Google Drive / OneDrive (BYOC) |
| **2. Apple Ecosystem** | iOS / macOS users (App Store compliant) | `Sign in with Apple` (Face ID + Private Email Relay) | iCloud Keychain / Encrypted Client Vault + optional Cloud Drive |
| **3. Custom / Independent Email** | Users with Walla, Yahoo, ProtonMail, or custom domains | `Magic Link` (10-min signed JWT via email) + Device Passkey | Client-side encrypted IndexedDB + Zero-Knowledge Cloud Backup |
| **4. Mobile Messaging OTP** | Mobile-first users (Israel / Global) | 6-digit OTP via WhatsApp Business API / Telegram Bot | Device-bound WebAuthn Passkey + Encrypted Cloud Sync |
| **5. Anonymous / Privacy-First** | Users refusing any email or third-party account | Hardware Biometric `WebAuthn Passkey` (Fingerprint / FaceID) | Local Device Hardware Enclave + Portable Encrypted File (`vault.keyos`) |
| **6. Enterprise / Corporate (B2B)** | Organizational employees | Enterprise SSO (`OIDC / SAML 2.0` via Entra ID / Google Workspace) | Corporate SharePoint / Drive or IT-managed Secret Manager |

---

## 3. VPN & Dynamic IP Resilience Policy
1. **No Geo-IP Blocking:** Never block or invalidate active sessions solely due to country or IP changes caused by VPN tunnels.
2. **Device-Bound Session Continuity:** Bind refresh tokens to a cryptographic device key (`DPoP` / WebAuthn attestation) rather than client IP address.
3. **Smart Bot Challenge (WAF):** Present a non-intrusive cryptographic challenge (e.g., Cloudflare Turnstile) on shared VPN exit nodes instead of hard-blocking access.
4. **Cloud-First Local Bridge:** Route smart-home or LAN integrations through public HTTPS tunnels (e.g., Nabu Casa / Cloudflare Tunnel) when remote or VPN access is detected.

---

## 4. Citrix & VDI Enterprise Scenarios (Inbound & Outbound)
- **External-to-Internal (Remote -> Citrix Gateway -> Corporate App):** Leverage Citrix Federated Authentication Service (FAS) / Entra ID OIDC for seamless SSO without double-login prompts, binding rate-limits to signed JWT session IDs rather than shared gateway NAT IPs.
- **Internal-to-External (Corporate Citrix VDI -> Public Cloud SaaS):** Disable local-only key storage (since non-persistent VDI wipes browser storage on logoff), prioritize Enterprise SSO / TOTP over local biometric sensors, and fall back from WebSockets to HTTPS/SSE through corporate SSL inspection proxies.

---

## 5. Dual-Workspace Architecture (OneDrive Blue/Grey Cloud Model)
- **Simultaneous Multi-Profile Sessions:** A single user can hold both a **Personal Workspace** (Grey/Emerald badge) and an **Enterprise Workspace** (Blue badge) simultaneously and toggle between them in one click without logging out.
- **Cryptographic & Storage Partitioning:** Personal sessions read/write exclusively to `vault_personal_<userId>` and personal cloud storage; Enterprise sessions read/write exclusively to `vault_org_<tenantId>` and corporate storage.
- **Zero Corporate Visibility & DLP Enforcement:** Corporate IT has zero access to the Personal partition, while Data Loss Prevention (DLP) policies block automated data transfer from the Enterprise partition to the Personal partition.
- **Context-Aware Defaulting:** Inside Citrix VDI or corporate networks, the UI defaults to the Enterprise (Blue) workspace and warns before mounting personal data on monitored endpoints.

---

## 6. Production Edge Cases & Enterprise Governance
1. **Employee Offboarding & Selective Remote Wipe:** Revoking corporate SSO immediately terminates and wipes only the **Enterprise (Blue)** workspace cache while leaving the **Personal (Grey)** workspace intact.
2. **Device Loss & Recovery:** Anonymous/Passkey-only users are prompted to register a secondary device Passkey or export an encrypted recovery file (`vault.keyos`) to prevent lockout upon hardware loss.
3. **Offline PWA Continuity:** Service Worker caches an encrypted read-only snapshot of essential workspace state for flights or network outages, auto-syncing upon reconnection.
4. **Dual Quota & Billing Metering (BYOK vs. Managed):** Workspaces using user-supplied keys (BYOK) operate without platform rate limits, while Managed/Enterprise keys enforce per-user or per-department token quotas.


---
## SOURCE FILE: DOCS/APP_BLUEPRINT_TEMPLATE.md

# Universal App Starter Blueprint (Golden Template)

Use this repository structure as the baseline for all future web/mobile AI applications:
- **Compute (Stateless):** Node.js server (ENGINE/server.js) packaged via Dockerfile & ender.yaml for 1-click cloud deploy (0 ILS/month Free Tier).
- **User Data Sovereignty:** Encrypted AES-256-GCM sync (ENGINE/adapters/cloud_drive_sync.js) to the user's personal Google Drive (Pull, Don't Store Centrally).
- **AI & Agent Interoperability:** Built-in MCP Server (/mcp) + Stateless OAuth 2.1 (ENGINE/adapters/mcp_auth.js).
- **Mobile-First PWA:** Installable Home Screen app (manifest.json, sw.js) with single-row header, minimalist ⋮ action menus, and Clean Mode vs. Dev Mode toggle.
- **New App Checklist (5 Minutes):**
  1. Clone/Template this repo on GitHub.
  2. Update 
ame/short_name in ENGINE/manifest.json, <title> in DASHBOARD.html, and service name in ender.yaml.
  3. Connect repo to Render (Docker runtime) and set GEMINI_API_KEY.

---
## SOURCE FILE: ENGINE/BRAND_CONFIG.json

{
  "appName": "AI Life OS",
  "logoText": "AI OS",
  "primaryColor": "#3b82f6",
  "bgColor": "#0f172a",
  "faviconUrl": "/icon-192.png",
  "icon192": "/icon-192.png",
  "icon512": "/icon-512.png",
  "iconMap": {
    "vault": "🔐",
    "patch": "⚡",
    "drive": "📁",
    "tasks": "📋",
    "cloud": "☁️"
  }
}
