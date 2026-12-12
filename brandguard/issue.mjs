import {openSync,writeFileSync,readFileSync,mkdirSync,closeSync,readdirSync} from 'node:fs'
import {join} from 'node:path'
const [topic,title,...files]=process.argv.slice(2)
const sections={AI:'观察',BUSINESS:'观察',MARKETS:'观察',ATLAS:'理解',CITY:'探索',JOURNEY:'探索',BUILD:'创造'}
if(!Object.hasOwn(sections,topic)||!title?.trim()||!files.length)throw Error('node issue.mjs AI 标题 01.png [02.png …]')
const seen=new Set()
for(const file of files){
 const bytes=readFileSync(file)
 if(bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||bytes.readUInt32BE(16)!==1080||bytes.readUInt32BE(20)!==1440)throw Error('Expected 1080×1440 PNG '+file)
 const key=bytes.toString('base64')
 if(seen.has(key))throw Error('Duplicate page')
 seen.add(key)
}
const dir=join(process.env.DL_REGISTRY||'issues',topic)
mkdirSync(dir,{recursive:true})
let i=Math.max(0,...readdirSync(dir).filter(x=>/^\d+\.json$/.test(x)).map(x=>parseInt(x)))+1
for(;;i++){
 const num=String(i).padStart(3,'0'),id=topic+' / '+num
 let fd
 try{fd=openSync(join(dir,num+'.json'),'wx')}catch(e){if(e.code==='EEXIST')continue;throw e}
 try{writeFileSync(fd,JSON.stringify({id,title,section:sections[topic],pages:files.map((file,k)=>({file,page:k+1})),visual_review:'NOT VERIFIED'},null,2))}finally{closeSync(fd)}
 console.log(id);break
}
