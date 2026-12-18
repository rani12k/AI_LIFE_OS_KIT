const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT';
const f=path.join(R,'ENGINE','dashboard.js'),tf=path.join(R,'MY_DATA','TASKS_DB.json');
let db=[];try{db=JSON.parse(fs.readFileSync(tf,'utf8'))}catch(e){}
const task={id:'TASK_'+Date.now(),title:'\u05d4\u05d5\u05e1\u05e4\u05ea \u05d7\u05d5\u05e7 \u05d0\u05d9\u05e1\u05d5\u05e8 \u05e4\u05d9\u05e6\u05d5\u05dc \u05d1\u05dc\u05d5\u05e7 \u05e7\u05d5\u05d3 \u05dc\u05de\u05ea\u05d5\u05d3\u05d5\u05dc\u05d5\u05d2\u05d9\u05d9\u05ea \u05d4\u05e4\u05d9\u05ea\u05d5\u05d7',status:'in_progress',createdAt:new Date().toISOString(),completedAt:null};
Array.isArray(db)?db.push(task):(db&&Array.isArray(db.tasks)?db.tasks.push(task):db=[task]);
fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
const lines=fs.readFileSync(f,'utf8').split(/\r?\n/);
const out=lines.slice(Math.max(0,lines.length-35)).map((l,i)=>`${Math.max(1,lines.length-34)+i}: ${l}`).join('\n');
const af=path.join(R,'ENGINE','_TMP','rules_btn_audit.txt');
fs.writeFileSync(af,out,'utf8');exec(`explorer.exe /select,"${af}"`);