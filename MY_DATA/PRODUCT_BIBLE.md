# AI Life OS - Product Bible (Single Source of Truth)

## 1. Vision: "WhatsApp for AI"
AI Life OS is designed to feel as natural, ubiquitous, and effortless as WhatsApp, turning any AI provider and local data store into a seamless daily interface for personal and professional life.

## 2. Zero-Knowledge Local-First Privacy
- **100% Local Storage:** All user data, memories, tasks, and credentials (`MY_DATA/`, `SECRETS.json`) reside strictly on the user's machine.
- **Zero Data Leakage:** No intermediary cloud servers store user secrets or conversation logs.
- **Provider Agnostic:** Connect any AI provider (OpenAI, Anthropic, Groq, Google Gemini API, local Ollama, or consumer web wrappers) without vendor lock-in.

## 3. "Dummy-Proof" 1-Click UX (Wix / Base44 Style)
- Zero technical friction. Connecting an AI provider or setting up storage takes a single click via preset visual cards.
- Clean, intuitive dashboard with instant visual status badges, 1-click wizards, and automated background helpers.

## 4. SMB & Personal Productivity Focus
- Designed for individuals, freelancers, and small businesses to manage tasks (`TASKS_DB.json`), automated local backups, document RAG (`DOCS/`), and daily productivity without administrative overhead.

## 5. Agentic Task Decomposition & Smart Router
- Intelligent routing (`ENGINE/adapters/router.js`) automatically analyzes user intent (`code_dev`, `web_search`, `deep_analysis`, `product_manager`, `general_chat`) and dispatches tasks to the best available provider with automatic fallback and rolling context windows.

## 6. The Built-In `#PM` Persona
- Triggered by `#pm`, `pm`, `מוצר`, `אסטרטגיה`, `עדיפויות`, `roadmap`, or `backlog`.
- Evaluates ideas and features strictly against this Product Bible, prioritizes the roadmap and tasks, and outputs ready-to-paste Cline prompts (`Plan` or `Act`).

## 7. Universal Tool Calling & MCP (Model Context Protocol)
- **Universal Tool Executor:** Replaces hardcoded manual checks with a universal tool/plugin architecture (`ENGINE/adapters/mcp_tools.js`).
- **Dynamic Capabilities:** Enables the AI to dynamically call local PC/Office tools, Google Drive/Gmail, and Smart Home / Home Assistant webhooks securely and reliably.

## 8. Sovereign Virtual Enterprise & Life OS Doctrine
- **Law #1: "I Am the System, and the System Is Me"**
  - **100% User-Owned Encrypted Vault:** Complete user sovereignty; no vendor lock-in, external dependencies, or unencrypted central clouds.
  - **Zero-Knowledge & Zero-Trust Architecture:** Every entity, human, agent, or vendor operates on explicit, granular least-privilege permissions.
  - **Glass-Box Transparency:** Full visibility into model reasoning, data lineage, automated decisions, and cost metrics.

- **Universal Modular Entity Registry (`ENTITY_REGISTRY.json`)**
  - Taxonomy supporting 10 entity types: Human, AI Agent, LLM Model, Robot/IoT, Sensor/Telemetry, Storage, Standing Vendor, Ephemeral/Time-Bound Vendor (with TTL & auto-revoke), Workflow/MCP, Regulator/Institution.

- **Per-Item Access Passport (`DATA_LINEAGE_LEDGER.json`)**
  - Per-item granularity tracking Past Exposure and Future Allowed Exposure.
  - 1-Click instant Access Revocation across all vendors and agents.

- **Historical Engagement Dossiers (`ENGAGEMENTS_ARCHIVE.json`)**
  - Complete history of engagements including invoices, original documents, financial/bank links, security deposits tracking, and 1-Click Re-Engage functionality.

- **Transparent Legal Contracts & SHA-256 Tamper-Evident Regulatory Audit (`LEGAL_CONTRACTS.json` & `REGULATORY_AUDIT_LOG.json`)**
  - Lifecycle management of digital & paper contracts.
  - Immutable cryptographic SHA-256 hash chains for all administrative actions and compliance audits.

- **3 Unified Operational Layers**
  1. **Business Orgs:** Full E2E SDLC, Finance, HR, Procurement, Legal Firm operations.
  2. **Multi-CEO Personal/Household Orgs:** Co-CEOs structure for family and personal life governance.
  3. **On-Demand Life Advisors & Specialist Marketplace:** Specialized AI advisors (Medical, Legal, Career) with direct upsell bridge to vetted Human Specialists.

- **Tri-Modal Seats & Continuous Kaizen**
  - **Tri-Modal Seats:** Every organizational seat supports execution by `Human + AI Co-Pilot + Robotic/IoT Executor`.
  - **Organizational Kaizen Team (`IMPROVEMENT_REQUESTS.json`):** System-wide autonomous process audit and continuous optimization.
  - **Objective KPI Metrics (`KPI_METRICS.json`):** Quantitative metrics measuring efficiency, SLA adherence, and operational ROI.

