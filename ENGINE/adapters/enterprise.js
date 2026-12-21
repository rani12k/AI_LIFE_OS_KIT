const fs = require('fs');
const path = require('path');

const DATA_DIR = path.resolve(__dirname, '../../MY_DATA');

function readJsonSafe(filename, fallback = []) {
  try {
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    return fallback;
  }
}

function writeJsonSafe(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 4), 'utf8');
}

function getOrgStructure() {
  return {
    orgs: readJsonSafe('ORGS_DB.json', []),
    teams: readJsonSafe('TEAMS_DB.json', []),
    roles: readJsonSafe('TEAM_ROLES.json', [])
  };
}

function logAudit(entry) {
  const log = readJsonSafe('REGULATORY_AUDIT_LOG.json', []);
  log.unshift({
    timestamp: new Date().toISOString(),
    ...entry
  });
  writeJsonSafe('REGULATORY_AUDIT_LOG.json', log.slice(0, 500));
}

function enforceRolePolicy(roleId, requestedTool, targetPath) {
  const roles = readJsonSafe('TEAM_ROLES.json', []);
  const role = roles.find(r => r.id === roleId);

  if (!role) {
    return { allowed: true, reason: 'Default legacy mode (no strict role selected)' };
  }

  if (Array.isArray(role.allowedTools) && requestedTool) {
    if (!role.allowedTools.includes(requestedTool)) {
      const reason = `BLOCKED: Role "${role.roleName}" is not permitted to use tool "${requestedTool}". Allowed: [${role.allowedTools.join(', ')}]`;
      logAudit({ status: 'DENIED', roleId, requestedTool, targetPath, reason });
      return { allowed: false, reason };
    }
  }

  if (Array.isArray(role.allowedPaths) && targetPath) {
    const normalizedTarget = targetPath.replace(/\\/g, '/');
    const pathOk = role.allowedPaths.some(p => normalizedTarget.startsWith(p.replace(/\\/g, '/')));
    if (!pathOk) {
      const reason = `BLOCKED: Role "${role.roleName}" cannot access path "${targetPath}". Allowed: [${role.allowedPaths.join(', ')}]`;
      logAudit({ status: 'DENIED', roleId, requestedTool, targetPath, reason });
      return { allowed: false, reason };
    }
  }

  logAudit({ status: 'ALLOWED', roleId, requestedTool, targetPath });
  return { allowed: true, role };
}

module.exports = {
  getOrgStructure,
  enforceRolePolicy
};
