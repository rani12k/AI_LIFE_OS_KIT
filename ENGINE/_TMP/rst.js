setTimeout(()=>fetch('http://localhost:3456/api/restart',{method:'POST'}).catch(()=>{}),1500);
console.log('RESTART_SCHEDULED');