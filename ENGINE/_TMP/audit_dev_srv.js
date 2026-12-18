const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT';
const lines=fs.readFileSync(path.join(R,'ENGINE','server.js'),'utf8').split(/\r?\n/);
const out=lines.slice(59,195).map((l,i)=>(60+i)+': '+l).join('\n');
const af=path.join(R,'ENGINE','_TMP','server_dev_task_audit.txt');fs.writeFileSync(af,out,'utf8');exec(`explorer.exe /select,"${af}"`);