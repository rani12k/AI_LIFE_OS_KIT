const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',tf=path.join(R,'MY_DATA','TASKS_DB.json');
let db=[];try{db=JSON.parse(fs.readFileSync(tf,'utf8'))}catch(e){}
const task={id:'TASK_'+Date.now(),title:'\u05d0\u05d9\u05de\u05d5\u05ea \u05d7\u05d9\u05d1\u05d5\u05e8 splitFollowUps \u05d5-runTask \u05d1-dashboard.js',status:'in_progress',createdAt:new Date().toISOString(),completedAt:null};
Array.isArray(db)?db.push(task):(db&&Array.isArray(db.tasks)?db.tasks.push(task):db=[task]);
fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
const lines=fs.readFileSync(path.join(R,'ENGINE','dashboard.js'),'utf8').split(/\r?\n/);
const out='=== 15-30 ===\n'+lines.slice(14,30).map((l,i)=>(15+i)+': '+l).join('\n')+'\n\n=== 190-240 ===\n'+lines.slice(189,240).map((l,i)=>(190+i)+': '+l).join('\n');
const af=path.join(R,'ENGINE','_TMP','dash_split_audit.txt');fs.writeFileSync(af,out,'utf8');exec(`explorer.exe /select,"${af}"`);