const fs = require('fs'), path = require('path');

function syncLivingBrain(cwd) {
  const engDir = path.join(cwd, 'ENGINE');
  const nodes = fs.existsSync(engDir) ? fs.readdirSync(engDir).filter(f => /\.(js|html)$/i.test(f)) : [];
  const graph = {
    updatedAt: new Date().toISOString(),
    branches: ['stable-v2-org', 'main'],
    nodeCount: nodes.length,
    nodes
  };
  fs.mkdirSync(path.join(cwd, 'MY_DATA'), { recursive: true });
  fs.writeFileSync(path.join(cwd, 'MY_DATA/SYSTEM_GRAPH.json'), JSON.stringify(graph, null, 2), 'utf8');
  return graph;
}

module.exports = { syncLivingBrain };
