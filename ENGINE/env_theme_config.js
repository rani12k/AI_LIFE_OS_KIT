// Central Infrastructure & Design System Config (Single Source of Truth)
const ENV_DESIGN_SYSTEM = {
  shells: {
    CLOUD: { id: 'CLOUD', label: 'CLOUD', color: '#38bdf8', bg: 'rgba(56,189,248,0.12)', targetEnv: 'LOCAL' },
    LOCAL: { id: 'LOCAL', label: 'LOCAL', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', targetEnv: 'CLOUD' }
  },
  actionCTAs: {
    primaryGreen: '#10b981', // כפתורי הרצה ופעולה (Apply Patch) לעולם אינם נצבעים בצבע מעטפת הסביבה
    excludedFromEnvShell: ['Apply Patch', 'Run Diagnostic', 'gSidePatchBtn']
  },
  infraRules: {
    syncBranch: 'stable-v2-org',
    secretsExcludedFromSync: true
  }
};

if (typeof module !== 'undefined') module.exports = ENV_DESIGN_SYSTEM;
if (typeof window !== 'undefined') window.ENV_DESIGN_SYSTEM = ENV_DESIGN_SYSTEM;
