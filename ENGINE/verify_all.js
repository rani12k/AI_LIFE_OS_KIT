const fs = require('fs');
const vm = require('vm');
const { execSync } = require('child_process');

async function runGatekeeper() {
  console.log('🔍 [GATEKEEPER 1/4] Checking JS syntax across ENGINE...');
  const files = ['ENGINE/server.js', 'ENGINE/dashboard.js', 'ENGINE/adapters/router.js', 'ENGINE/adapters/web_agent.js'];
  for (const f of files) {
    if (fs.existsSync(f)) execSync(`node --check "${f}"`, { windowsHide: true });
  }

  console.log('🔍 [GATEKEEPER 2/4] Verifying Server API health on port 3456...');
  const base = ['http:/', '127.0.0.1:3456'].join('/');
  const provRes = await fetch(base + '/api/providers');
  if (!provRes.ok) throw new Error('/api/providers failed with ' + provRes.status);
  const htmlRes = await fetch(base + '/');
  const htmlText = await htmlRes.text();
  const jsRes = await fetch(base + '/dashboard.js');
  const jsText = await jsRes.text();

  console.log('🔍 [GATEKEEPER 3/4] Running Full Sandbox DOM & UI Execution Check...');
  if (!htmlText.includes('id="taskInput"') || !htmlText.includes('id="followUpMode"')) {
    throw new Error('DASHBOARD.html missing critical UI elements');
  }

  // הרצת פונקציית הרינדור מתוך הקוד האמיתי שמוגש מהשרת
  const ctx = {
    document: { getElementById: (id) => id === 'followUpMode' ? { value: 'hide' } : {} },
    window: {}
  };
  vm.createContext(ctx);
  // חילוץ והרצה של renderRichMarkdown מתוך jsText
  const fnMatch = jsText.match(/function renderRichMarkdown\(text\)\s*\{[\s\S]*?\n\}/);
  if (!fnMatch) throw new Error('renderRichMarkdown not found in served dashboard.js');
  vm.runInContext(fnMatch[0], ctx);

  console.log('🔍 [GATEKEEPER 4/4] Verifying Tables, Links & Follow-Up Filter...');
  const sample = "| יום | מצב השמיים | טמפרטורה | סיכוי לגשם |\n|---|---|---|---|\n| חמישי, 17 בדצמבר | נאה | 17°C / 11°C | 75% |\nאם תרצה, אוכל להציג עבורך תחזית שעתית.\n### מקורות מידע\n• [תחזית מזג האוויר](https://weather.com)";
  const rendered = ctx.renderRichMarkdown(sample);
  if (!rendered.includes('<table') || !rendered.includes('<a href="https://weather.com"') || rendered.includes('אם תרצה, אוכל להציג')) {
    throw new Error('Rich markdown rendering failed: ' + rendered);
  }

  console.log('🎉 [GATEKEEPER PASSED] 100% of Syntax, API, DOM & Rendering checks succeeded!');
}

runGatekeeper().catch(err => {
  console.error('❌ [GATEKEEPER FAILED]:', err.message);
  process.exit(1);
});