const fs=require('fs'),path=require('path'),{exec}=require('child_process');
const f=path.join('G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT','ENGINE','dashboard.js');
const lines=fs.readFileSync(f,'utf8').split(/\r?\n/);
const out=lines.slice(95,225).map((l,i)=>`${96+i}: ${l}`).join('\n');
const af=path.join('G:\\\u05d4\u05d0\u05d7\u05e1\u05d5\u05df \u05e9\u05dc\u05d9\\AI_LIFE_OS_KIT','ENGINE','_TMP','render_check.txt');
fs.writeFileSync(af,out,'utf8');exec(`explorer.exe /select,"${af}"`);