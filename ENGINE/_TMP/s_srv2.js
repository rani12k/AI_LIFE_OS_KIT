const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',tf=path.join(R,'MY_DATA','TASKS_DB.json');
let db=[];try{db=JSON.parse(fs.readFileSync(tf,'utf8'))}catch(e){}
const task={id:'TASK_'+Date.now(),title:'\u05d1\u05d3\u05d9\u05e7\u05ea \u05e9\u05d5\u05e8\u05d5\u05ea 1-35 \u05d5-190-230 \u05d1-server.js \u05dc\u05d4\u05d6\u05e8\u05e7\u05ea \u05e4\u05e8\u05d5\u05de\u05e4\u05d8 \u05d4\u05e6\u05e2\u05d5\u05ea',status:'in_progress',createdAt:new Date().toISOString(),completedAt:null};
Array.isArray(db)?db.push(task):(db&&Array.isArray(db.tasks)?db.tasks.push(task):db=[task]);
fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
const lines=fs.readFileSync(path.join(R,'ENGINE','server.js'),'utf8').split(/\r?\n/);
const out='=== 1-35 ===\n'+lines.slice(0,35).map((l,i)=>(i+1)+': '+l).join('\n')+'\n\n=== 190-230 ===\n'+lines.slice(189,230).map((l,i)=>(190+i)+': '+l).join('\n');
const af=path.join(R,'ENGINE','_TMP','server_lines_audit.txt');fs.writeFileSync(af,out,'utf8');exec(`explorer.exe /select,"${af}"`);