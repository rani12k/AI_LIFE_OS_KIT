# BYOC Cloud Deployment Guide (1-Click Stateless Container)

1. Push this repository to your private GitHub account.
2. Connect the repo to **Render**, **Railway**, or **Google Cloud Run** (Docker runtime).
3. Set Environment Variables: PUBLIC_URL (your HTTPS domain), MCP_ACCESS_TOKEN, and GEMINI_API_KEY.
4. Open your HTTPS URL on mobile (iOS/Android) and tap **Add to Home Screen** for full PWA mode.
5. Connect external AI agents (Claude, ChatGPT, Cline) to https://<your-domain>/mcp via OAuth 2.1.