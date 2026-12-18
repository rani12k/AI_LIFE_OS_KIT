const fs=require('fs'),path=require('path');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT';
const df=path.join(R,'ENGINE','dashboard.js'),tf=path.join(R,'MY_DATA','TASKS_DB.json');
let c=fs.readFileSync(df,'utf8');
const bt='\x60\x60\x60';
const oldStr='4. \u05e1\u05e4\u05e7 \u05e4\u05e7\u05d5\u05d3\u05ea # AI_OS_EXEC \u05d0\u05d7\u05ea \u05e7\u05d5\u05de\u05e4\u05e7\u05d8\u05d9\u05ea \u05dc\u05dc\u05d0 \u05e4\u05d9\u05e6\u05d5\u05dc.";';
const newStr='4. \u05d1\u05dc\u05d5\u05e7 \u05e7\u05d5\u05d3 \u05d0\u05d7\u05d3 \u05e9\u05dc\u05dd \u05d1\u05dc\u05d1\u05d3: \u05e1\u05e4\u05e7 \u05e4\u05e7\u05d5\u05d3\u05ea # AI_OS_EXEC \u05d0\u05d7\u05ea \u05e7\u05d5\u05de\u05e4\u05e7\u05d8\u05d9\u05ea \u05d1\u05ea\u05d5\u05da \u05d1\u05dc\u05d5\u05e7 '+bt+'powershell \u05d1\u05d5\u05d3\u05d3 \u2014 \u05d7\u05dc \u05d0\u05d9\u05e1\u05d5\u05e8 \u05de\u05d5\u05d7\u05dc\u05d8 \u05dc\u05e4\u05e6\u05dc \u05d1\u05dc\u05d5\u05e7 \u05e7\u05d5\u05d3 \u05dc\u05e9\u05e0\u05d9 \u05d7\u05dc\u05e7\u05d9\u05dd (\u05d0\u05dc \u05ea\u05db\u05e0\u05d9\u05e1 \u05e8\u05e6\u05e3 \u05e9\u05dc \u05e9\u05dc\u05d5\u05e9\u05d4 \u05ea\u05d5\u05d5\u05d9 \u05d2\u05e8\u05e9 \u05d4\u05e4\u05d5\u05da \u05d1\u05ea\u05d5\u05da \u05d4\u05e7\u05d5\u05d3).";';
if(!c.includes(oldStr))throw new Error('Target rule string not found');
c=c.replace(oldStr,newStr);
new Function(c);
fs.writeFileSync(df,c,'utf8');
let db=JSON.parse(fs.readFileSync(tf,'utf8'));
const list=Array.isArray(db)?db:(db.tasks||[]);
for(let i=list.length-1;i>=0;i--){if(list[i].status==='in_progress'){list[i].status='completed';list[i].completedAt=new Date().toISOString();break;}}
fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
console.log('RULES_UPDATED_AND_TASK_CLOSED');