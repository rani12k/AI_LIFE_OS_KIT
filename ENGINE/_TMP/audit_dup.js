const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT';
const tf=path.join(R,'MY_DATA','TASKS_DB.json');
let db=[];try{db=JSON.parse(fs.readFileSync(tf,'utf8'))}catch(e){}
const task={id:'TASK_'+Date.now(),title:'\u05d1\u05d3\u05d9\u05e7\u05ea \u05de\u05e7\u05d5\u05e8 \u05d4\u05db\u05e4\u05d9\u05dc\u05d5\u05ea \u05d5\u05d4\u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05d2\u05e0\u05e8\u05d9\u05d5\u05ea \u05d1\u05e9\u05e8\u05ea \u05d5\u05d1\u05e7\u05dc\u05d9\u05d9\u05e0\u05d8',status:'in_progress',createdAt:new Date().toISOString(),completedAt:null};
Array.isArray(db)?db.push(task):(db&&Array.isArray(db.tasks)?db.tasks.push(task):db=[task]);
fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
const eng=path.join(R,'ENGINE'),hits=[];
for(const name of fs.readdirSync(eng)){
  const fp=path.join(eng,name);
  if(fs.statSync(fp).isFile()&&/\.(js|html|mjs)$/.test(name)){
    const lines=fs.readFileSync(fp,'utf8').split(/\r?\n/);
    lines.forEach((l,i)=>{if(l.includes('\u05d4\u05e8\u05d7\u05d1 \u05e2\u05d5\u05d3')||l.includes('\u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da')||l.includes('controlled-sug-box'))hits.push(`${name}:${i+1}: ${l.trim()}`);});
  }
}
const af=path.join(R,'ENGINE','_TMP','duplicate_sources_audit.txt');
fs.writeFileSync(af,hits.join('\n')||'NONE','utf8');
exec(`explorer.exe /select,"${af}"`);