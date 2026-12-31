const fs = require("fs");
const path = require("path");

function getMcpMarketManifest(cwd) {
  const capPath = path.join(cwd, "MY_DATA", "CAPABILITIES_CATALOG.json");
  const raw = fs.existsSync(capPath) ? JSON.parse(fs.readFileSync(capPath, "utf8")) : [];
  const list = Array.isArray(raw) ? raw : (raw.capabilities || []);
  return {
    protocol: "MCP-1.0",
    marketName: "AI Life OS Agent Market",
    toolsCount: list.length,
    tools: list.slice(0, 30).map((c, i) => ({
      name: c.id || ("agent_tool_" + (i + 1)),
      description: c.title || c.description || "AI Life OS Capability",
      inputSchema: { type: "object", properties: { query: { type: "string" } } }
    }))
  };
}

module.exports = { getMcpMarketManifest };
