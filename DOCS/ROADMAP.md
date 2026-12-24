# AI_LIFE_OS_KIT — Strategic Architecture & Execution Roadmap

## 1. Core Vision: Personal Context & Orchestration Hub
- **Context Sovereignty & Zero Lock-in:** User owns memory, rules, tasks, and workflows across all AI models.
- **Official Protocols Only:** Built on MCP (JSON-RPC 2.0), OAuth 2.1 + PKCE, official APIs, and Home Assistant webhooks.
- **BYOC (Bring Your Own Cloud) + Stateless Container:** Zero central data liability for the creator; runs in user's isolated cloud container synced with user's private Google Drive / OneDrive.

## 2. Execution Phases
### Phase 0: Standard MCP Server & OAuth 2.1 Auth [COMPLETED]
- [x] Standard MCP Server endpoint (/mcp) with Tools & Resources.
- [x] OAuth 2.1 + PKCE + RFC 9728/8414 Discovery + Bearer Token Vault.

### Phase 1: Product Polish & Governance (Clean Hub vs. Dev Mode)
- [ ] Implement UI Mode Toggle separating Clean Hub Mode (4 spaces: Chat, Tasks, Memory/Files, Smart Home) from Dev Mode.
- [ ] Enforce Soft-Delete / Archive policy across all storage operations.
- [ ] Add Human-in-the-Loop approval gate for sensitive actions.

### Phase 2: Full Mobile-First PWA
- [ ] Complete Service Worker (sw.js) and manifest.json for iOS/Android Home Screen installation.
- [ ] Optimize mobile RTL layout, voice input, and camera/file upload.

### Phase 3: Stateless Storage & Drive Vault Sync
- [ ] Build cloud_drive_sync.js adapter using OAuth 2.0 to sync USER_MEMORY, TASKS_DB, and LIVE_SYSTEM_CONTEXT with user's private Google Drive.
- [ ] Upgrade mcp_auth.js to Stateless signed tokens / Vault persistence (surviving cloud container restarts).

### Phase 4: BYOC Docker Container & 1-Click Cloud Deploy
- [ ] Create Linux-compatible Dockerfile (decoupling Windows-specific paths/PowerShell).
- [ ] Add 1-Click Deploy templates for Cloud Run / Railway / Fly.io with HTTPS Proxy & PUBLIC_URL MCP Discovery.
### Phase 5: Commercial SaaS Boilerplate Packaging (PROD-001)
- [ ] Extract core engine (ENGINE/, Dockerfile, ender.yaml, MCP + OAuth 2.1, Encrypted Drive Sync, Mobile PWA) into a standalone white-label repository.
- [ ] Build 1-command branding & initialization CLI (init-brand.js) for buyers.
- [ ] Prepare documentation, licensing structure, and version update pipeline.
- [ ] **TSK-RUNNERS-QA-ALL4 (P1):** בדיקת QA מקצה-לקצה של 4 ה-Workflows הנוספים ב-System Runners (Health QA, New User Setup, Google Drive Setup, White-Label Branding Wizard).
