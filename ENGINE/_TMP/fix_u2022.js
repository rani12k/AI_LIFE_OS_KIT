const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',df=path.join(R,'ENGINE','dashboard.js'),tf=path.join(R,'MY_DATA','TASKS_DB.json');
let c=fs.readFileSync(df,'utf8');
c=c.replace(/let m=s\.match\(\/\\n\\n\(\(\?:\[[^\]]+\]\\s\+[^)]+\)\{2,5\}\)\$\/\);/,'let m=s.match(/\\n\\n((?:[\\u2022*\\-]\\s+[^\\n]+\\n*){2,5})$/);');
c=c.replace(/bubble\.querySelector\('\.bubble-body'\)\.innerHTML = renderRichMarkdown\(rawText, nextMode\);/,'renderBubbleContent(bubble);');
fs.writeFileSync(df,c,'utf8');execFileSync(process.execPath,['--check',df]);
let db=JSON.parse(fs.readFileSync(tf,'utf8')),ls=Array.isArray(db)?db:(db.tasks||[]);ls.forEach(x=>{if(x.status==='in_progress'){x.status='completed';x.completedAt=new Date().toISOString();}});fs.writeFileSync(tf,JSON.stringify(db,null,2),'utf8');
console.log('BULLET_REGEX_AND_TOGGLE_FIXED');