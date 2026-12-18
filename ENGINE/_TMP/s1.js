const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',T=path.join(R,'ENGINE','_TMP'),D=path.join(R,'MY_DATA'),TF=path.join(D,'TASKS_DB.json');
fs.mkdirSync(T,{recursive:true});fs.mkdirSync(D,{recursive:true});
let db=[];try{db=JSON.parse(fs.readFileSync(TF,'utf8'))}catch(e){}
const task={id:'TASK_'+Date.now(),title:'\u05ea\u05d9\u05e7\u05d5\u05df \u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da \u05db\u05e4\u05d5\u05dc\u05d5\u05ea \u05d5\u05d2\u05e0\u05e8\u05d9\u05d5\u05ea',status:'in_progress',createdAt:new Date().toISOString(),completedAt:null};
Array.isArray(db)?db.push(task):(db&&Array.isArray(db.tasks)?db.tasks.push(task):db=[task]);
fs.writeFileSync(TF,JSON.stringify(db,null,2),'utf8');
const kw=['\u05d4\u05e6\u05e2\u05d5\u05ea \u05d4\u05de\u05e9\u05da','\u05e2\u05dd \u05d4\u05e6\u05e2\u05d5\u05ea','\u05d4\u05e8\u05d7\u05d1 \u05e2\u05d5\u05d3','suggestions'],skip=new Set(['node_modules','_TMP','.git','MY_DATA']),exts=new Set(['.js','.ts','.jsx','.tsx','.html','.mjs']),out=[];
(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){if(skip.has(e.name))continue;const f=path.join(d,e.name);if(e.isDirectory())w(f);else if(exts.has(path.extname(e.name).toLowerCase())){const lines=fs.readFileSync(f,'utf8').split(/\r?\n/),hits=[];lines.forEach((l,i)=>{if(kw.some(k=>l.includes(k)))hits.push([Math.max(0,i-12),Math.min(lines.length,i+25)])});if(hits.length){out.push('=== '+path.relative(R,f)+' ===\n'+hits.map(([s,e])=>lines.slice(s,e).map((l,idx)=>`${s+idx+1}: ${l}`).join('\n')).join('\n---\n'))}}}})(R);
const af=path.join(T,'suggestions_audit.txt');fs.writeFileSync(af,out.join('\n\n')||'NO_MATCH','utf8');
console.log('LOGGED:',task.id,'FILES:',out.length);exec(`explorer.exe /select,"${af}"`);