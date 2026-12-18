const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',df=path.join(R,'ENGINE','dashboard.js'),tf=path.join(R,'MY_DATA','TASKS_DB.json');
let c=fs.readFileSync(df,'utf8');
const s=c.indexOf('function splitFollowUps('),e=c.indexOf('function setFollowUpPref(');
c=c.slice(0,s)+`function splitFollowUps(t){
  let s=String(t||'').replace(/\\r\\n/g,'\\n').trim(),src='';
  let si=s.search(/\\n*###\\s*(?:\\uD83D\\uDD17\\s*)?\\u05de\\u05e7\\u05d5\\u05e8\\u05d5\\u05ea \\u05de\\u05d9\\u05d3\\u05e2/);
  if(si>=0){src='\\n\\n'+s.slice(si).trim();s=s.slice(0,si).trim();}
  let i=s.search(/\\n*###?\\s*(?:\\uD83D\\uDCA1\\s*)?(?:\\u05d4\\u05e6\\u05e2\\u05d5\\u05ea \\u05d4\\u05de\\u05e9\\u05da|\\u05e9\\u05d0\\u05dc\\u05d5\\u05ea \\u05d4\\u05de\\u05e9\\u05da)/);
  if(i>=0)return {mainText:(s.slice(0,i).trim()+src).trim(),sugText:s.slice(i).trim()};
  let m=s.match(/\\n+((?:[\\u2022*\\-]\\s+[^\\n]+\\s*){2,5})$/);
  if(m&&s.slice(0,m.index).trim().length>8)return {mainText:(s.slice(0,m.index).trim()+src).trim(),sugText:m[1].trim()};
  return {mainText:(s+src).trim(),sugText:''};
}
`+c.slice(e);
c=c.replace(/const body = bubble\.querySelector\('\.bubble-body'\);\s*if \(body\) body\.innerHTML = renderRichMarkdown\(rawText, mode\);/,'renderBubbleContent(bubble);');
c=c.replace(/body\.innerHTML=base\+sh;\}/,'body.innerHTML=base+sh;let tb=el.querySelector(\'button[onclick*="toggleBubble"]\');if(tb)tb.innerText=(fm===\'hide\')?\'\\uD83D\\uDCAC \\u05db\\u05dc\\u05d5\\u05dc \\u05d4\\u05e6\\u05e2\\u05ea \\u05d4\\u05de\\u05e9\\u05da\':\'\\uD83D\\uDEAB \\u05d4\\u05e1\\u05ea\\u05e8 \\u05d4\\u05e6\\u05e2\\u05ea \\u05d4\\u05de\\u05e9\\u05da\';}');
fs.writeFileSync(df,c,'utf8');execFileSync(process.execPath,['--check',df]);
let db=JSON.parse(fs.readFileSync(tf,'utf8')),ls=Array.isArray(db)?db:(db.tasks||[]);ls.forEach(x=>{if(x.status==='in_progress'){x.status='completed';x.completedAt=new Date().toISOString();}});fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
console.log('SOURCES_AND_FILTER_SYNC_FIXED');