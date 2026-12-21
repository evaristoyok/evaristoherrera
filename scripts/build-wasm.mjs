import {spawnSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
const compiler=process.env.WASM_CXX||'clang++';
mkdirSync('public',{recursive:true});
const result=spawnSync(compiler,['--target=wasm32','-O2','-nostdlib','-Wl,--no-entry','-Wl,--export=arbitrate','native/can.cpp','-o','public/can.wasm'],{stdio:'inherit'});
if(result.status!==0){console.error('WASM build failed: install clang and lld. The TypeScript reference remains available without WASM.');process.exit(1);}
