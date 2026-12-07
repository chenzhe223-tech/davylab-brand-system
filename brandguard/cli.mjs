import {readFileSync} from 'node:fs';
import {checkBrand} from './check.mjs';
try{const [manifest,evidence,...rest]=process.argv.slice(2);if(!manifest||rest.length)throw Error('Usage: node brandguard/cli.mjs manifest.json [artifact-text.txt]');const m=JSON.parse(readFileSync(manifest,'utf8'));const p=checkBrand(m);const r=p.status==='SKIP'||!evidence?p:checkBrand(m,readFileSync(evidence,'utf8'));console.log(JSON.stringify(r,null,2));process.exitCode=r.status==='FAIL'?1:r.status==='NOT VERIFIED'?2:0;}catch(e){console.error(e.message);process.exitCode=1;}
