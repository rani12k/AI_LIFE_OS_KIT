const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const R='G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT',df=path.join(R,'ENGINE','dashboard.js');
let c=fs.readFileSync(df,'utf8');
const s=c.indexOf('function splitFollowUps('),e=c.indexOf('function setFollowUpPref(');
c=c.slice(0,s)+`function splitFollowUps(t){
  let s=String(t||'').replace(/\\r\\n/g,'\\n').trim();
  let i=s.search(/\\n*###?\\s*(?:\\uD83D\\uDCA1\\s*)?(?:\\u05d4\\u05e6\\u05e2\\u05d5\\u05ea \\u05d4\\u05de\\u05e9\\u05da|\\u05e9\\u05d0\\u05dc\\u05d5\\u05ea \\u05d4\\u05de\\u05e9\\u05da)/);
  if(i>=0)return {mainText:s.slice(0,i).trim(),sugText:s.slice(i).trim()};
  let m=s.match(/\\n+((?:[\\u2022*\\-]\\s+[^\\n]+\\s*){2,5})$/);
  if(m&&s.slice(0,m.index).trim().length>8)return {mainText:s.slice(0,m.index).trim(),sugText:m[1].trim()};
  return {mainText:s,sugText:''};
}
`+c.slice(e);
fs.writeFileSync(df,c,'utf8');execFileSync(process.execPath,['--check',df]);console.log('SPLIT_FIXED_V2');