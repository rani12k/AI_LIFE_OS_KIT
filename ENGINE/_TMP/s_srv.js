const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',tf=path.join(R,'MY_DATA','TASKS_DB.json');
let db=[];try{db=JSON.parse(fs.readFileSync(tf,'utf8'))}catch(e){}
const task={id:'TASK_'+Date.now(),title:'\u05d4\u05d5\u05e1\u05e4\u05ea \u05d4\u05e0\u05d7\u05d9\u05d9\u05ea \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da \u05dc-AI \u05d1\u05e9\u05e8\u05ea',status:'in_progress',createdAt:new Date().toISOString(),completedAt:null};
Array.isArray(db)?db.push(task):(db&&Array.isArray(db.tasks)?db.tasks.push(task):db=[task]);
fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
const eng=path.join(R,'ENGINE'),out=[];
for(const n of fs.readdirSync(eng)){const fp=path.join(eng,n);if(fs.statSync(fp).isFile()&&/\.(js|mjs)$/.test(n)&&n!=='dashboard.js'){const lines=fs.readFileSync(fp,'utf8').split(/\r?\n/);lines.forEach((l,i)=>{if(/\/api\/run|system|prompt|follow/i.test(l))out.push(n+':'+(i+1)+': '+l.trim());});}}
const af=path.join(R,'ENGINE','_TMP','server_prompt_audit.txt');fs.writeFileSync(af,out.join('\n')||'NONE','utf8');exec(`explorer.exe /select,"${af}"`);