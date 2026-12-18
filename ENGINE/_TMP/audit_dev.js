const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',tf=path.join(R,'MY_DATA','TASKS_DB.json');
let db=[];try{db=JSON.parse(fs.readFileSync(tf,'utf8'))}catch(e){}
const task={id:'TASK_'+Date.now(),title:'\u05ea\u05d9\u05e7\u05d5\u05df \u05e9\u05d2\u05d9\u05d0\u05ea Invalid or unexpected token \u05d1\u05e1\u05d5\u05db\u05df \u05d4\u05e4\u05d9\u05ea\u05d5\u05d7 (Dev Agent)',status:'in_progress',createdAt:new Date().toISOString(),completedAt:null};
Array.isArray(db)?db.push(task):(db&&Array.isArray(db.tasks)?db.tasks.push(task):db=[task]);
fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
const eng=path.join(R,'ENGINE'),out=[];
for(const n of fs.readdirSync(eng)){const fp=path.join(eng,n);if(fs.statSync(fp).isFile()&&/\.(js|mjs)$/.test(n)){const txt=fs.readFileSync(fp,'utf8');if(txt.includes('dev-task')||txt.includes('AI_OS_EXEC')||txt.includes('Gatekeeper')){const lines=txt.split(/\r?\n/);lines.forEach((l,i)=>{if(/dev-task|AI_OS_EXEC|Gatekeeper|new Function|vm\.|execSync|spawnSync/.test(l))out.push(n+':'+(i+1)+': '+l.trim());});}}}
const af=path.join(R,'ENGINE','_TMP','dev_agent_audit.txt');fs.writeFileSync(af,out.join('\n')||'NONE','utf8');exec(`explorer.exe /select,"${af}"`);