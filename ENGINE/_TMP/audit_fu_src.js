const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',tf=path.join(R,'MY_DATA','TASKS_DB.json');
let db=[];try{db=JSON.parse(fs.readFileSync(tf,'utf8'))}catch(e){}
const task={id:'TASK_'+Date.now(),title:'\u05ea\u05d9\u05e7\u05d5\u05df \u05d7\u05d9\u05dc\u05d5\u05e5 \u05d4\u05e6\u05e2\u05d5\u05ea \u05dc\u05e4\u05e0\u05d9 \u05de\u05e7\u05d5\u05e8\u05d5\u05ea \u05de\u05d9\u05d3\u05e2 \u05d5\u05e1\u05e0\u05db\u05e8\u05d5\u05df \u05db\u05e4\u05ea\u05d5\u05e8 \u05d4\u05d1\u05d5\u05e2\u05d4',status:'in_progress',createdAt:new Date().toISOString(),completedAt:null};
Array.isArray(db)?db.push(task):(db&&Array.isArray(db.tasks)?db.tasks.push(task):db=[task]);
fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
const runs=JSON.parse(fs.readFileSync(path.join(R,'MY_DATA','RUN_LOG.json'),'utf8'));
const dLines=fs.readFileSync(path.join(R,'ENGINE','dashboard.js'),'utf8').split(/\r?\n/).slice(220,295).map((l,i)=>(221+i)+': '+l).join('\n');
const out='=== LAST_RAW_RESULT ===\n'+(runs[0]?.result||'')+'\n\n=== DASHBOARD_221_295 ===\n'+dLines;
const af=path.join(R,'ENGINE','_TMP','followup_sources_audit.txt');fs.writeFileSync(af,out,'utf8');exec(`explorer.exe /select,"${af}"`);