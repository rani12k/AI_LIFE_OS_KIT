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