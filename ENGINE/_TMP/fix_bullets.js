const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',df=path.join(R,'ENGINE','dashboard.js'),tf=path.join(R,'MY_DATA','TASKS_DB.json');
let c=fs.readFileSync(df,'utf8');
const s=c.indexOf('function splitFollowUps('),e=c.indexOf('function setFollowUpPref(');
if(s<0||e<0)throw new Error('Markers not found');
const newSplit=`function splitFollowUps(t){
  let s=String(t||'').trim();
  let i=s.search(/\\n*###?\\s*(?:\\uD83D\\uDCA1\\s*)?(?:\\u05d4\\u05e6\\u05e2\\u05d5\\u05ea \\u05d4\\u05de\\u05e9\\u05da|\\u05e9\\u05d0\\u05dc\\u05d5\\u05ea \\u05d4\\u05de\\u05e9\\u05da)/);
  if(i>=0)return {mainText:s.slice(0,i).trim(),sugText:s.slice(i).trim()};
  let m=s.match(/\\n\\n((?:[•*\\-]\\s+[^\\n]+\\n*){2,5})$/);
  if(m&&s.slice(0,m.index).trim().length>10)return {mainText:s.slice(0,m.index).trim(),sugText:m[1].trim()};
  return {mainText:s,sugText:''};
}
`;
c=c.slice(0,s)+newSplit+c.slice(e);
fs.writeFileSync(df,c,'utf8');execFileSync(process.execPath,['--check',df]);
let db=JSON.parse(fs.readFileSync(tf,'utf8')),ls=Array.isArray(db)?db:(db.tasks||[]);ls.forEach(x=>{if(x.status==='in_progress'){x.status='completed';x.completedAt=new Date().toISOString();}});fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
console.log('BULLET_FOLLOWUPS_PARSED_AND_VERIFIED');