// Local users get the deployed browser app. Only deploy/web.mjs handles HTTP.
// Companion runs as a separate, explicitly paired process.
import {once} from 'node:events'
import {createHash} from 'node:crypto'
import {execFile} from 'node:child_process'
import {readFile,realpath,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {promisify} from 'node:util'
import {fileURLToPath} from 'node:url'
import {build,loadEnv} from 'vite'
import {localModelOnly} from './character-runtime/isolated.mjs'
import {localObjects} from '../services/library-preview.mjs'
import {webServer} from '../deploy/web.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const host='127.0.0.1'
const execFileAsync=promisify(execFile)
const companionEntry=resolve(process.env.HOME||'','Humanoit/Companion/a1be3bae11af2e46/install.mjs')
const companionInstallerHash='f2c6137e04de9db279a1641e1df5252d58fb9e76352013a6ac908a7bcec7b8b0'

async function installLocalIdleHeartbeat(){
  const page=resolve(root,'output/web/editor.html')
  const tag='<script defer src="/humanoit-idle-heartbeat.js"></script>'
  const html=await readFile(page,'utf8')
  if(!html.includes(tag)){
    const updated=html.replace('</body>',tag+'\n</body>')
    if(updated===html)throw Error('Could not add the local idle heartbeat to editor.html.')
    await writeFile(page,updated)
  }
  const client=await readFile(resolve(root,'scripts/local-idle-heartbeat.js'))
  await writeFile(resolve(root,'output/web/humanoit-idle-heartbeat.js'),client)
}

async function stopVerifiedCompanion(){
  if(process.platform!=='darwin')return
  let installer
  try{installer=await readFile(companionEntry)}
  catch(error){console.error('Companion release is missing; no process was stopped.');return}
  if(createHash('sha256').update(installer).digest('hex')!==companionInstallerHash){
    console.error('Companion release verification failed; no process was stopped.')
    return
  }
  let stdout=''
  try{
    ({stdout}=await execFileAsync('/usr/sbin/lsof',['-nP','-t','-iTCP:5868','-sTCP:LISTEN'],{timeout:5000}))
  }catch(error){
    if(error.code==='ENOENT')console.error('lsof is unavailable; Companion was left running.')
    return
  }
  const pids=[...new Set(stdout.trim().split(/\s+/).filter(pid=>/^\d+$/.test(pid)))]
  for(const pid of pids){
    let command=''
    try{
      ({stdout:command}=await execFileAsync('/bin/ps',['-ww','-p',pid,'-o','command='],{timeout:5000}))
    }catch{continue}
    if(!command.includes(companionEntry)){
      console.error('Port 5868 is owned by another process; it was left running.')
      continue
    }
    try{
      process.kill(Number(pid),'SIGTERM')
      console.log('Sent SIGTERM to the verified Humanoit Companion process.')
    }catch(error){
      if(error.code!=='ESRCH')console.error('Could not stop the verified Companion process',error.code||error.message)
    }
  }
}

export function editorPort(args){
  if(!args.length)return 5848
  const value=args.length===2&&args[0]==='--port'?args[1]:
    args.length===1?args[0].match(/^--port=(\d+)$/)?.[1]:null
  if(!['5850','5848','5872'].includes(value))
    throw Error('Run npm run dev or npm run dev -- --port 5850, 5848 or 5872.')
  return Number(value)
}

export async function serveEditor(port,{server=webServer(),request=fetch,read=readFile}={}){
  const url='http://'+host+':'+port+'/'
  try{
    server.listen(port,host)
    await once(server,'listening')
  }catch(error){
    if(error.code!=='EADDRINUSE')throw error
    // A second launch refreshes the existing static editor. Do not mistake
    // an unrelated app or a Vite backend for the same site.
    for(const file of ['editor.html','pack-worker.js']){
      const expected=await read('output/web/'+file)
      const response=await request(url+file,{redirect:'error',signal:AbortSignal.timeout(2500)}).catch(()=>null)
      if(!response?.ok||response.headers.get('content-length')!==String(expected.length)||
         !expected.equals(new Uint8Array(await response.arrayBuffer())))
        throw Error('Port '+port+' is occupied by another server. Choose a different editor port with --port.')
    }
  }
  return url
}

export async function localEditor(localOptions){
  const home=process.env.HUMANOIT_HOME||loadEnv('web',root,'HUMANOIT_PREVIEW_HOME').HUMANOIT_PREVIEW_HOME
  if(!home)throw Error('Set HUMANOIT_HOME to the prepared private preview directory.')
  const {api}=await localModelOnly(home,true)
  return webServer({...api,library:localObjects(home)},undefined,undefined,undefined,localOptions)
}

async function main(){
  const preview=process.argv[2]==='--preview'
  const args=process.argv.slice(preview?3:2)
  const port=preview&&!args.length?5850:editorPort(args)
  process.chdir(root)
  for(const dir of ['output','output/web']){
    try{if(await realpath(dir)!==resolve(dir))throw Error('Unexpected linked output directory '+dir)}
    catch(error){if(error.code!=='ENOENT')throw error}
  }
  // A local build must not inherit a deployment-specific remote editor grant.
  process.env.HUMANOIT_EDITOR_ORIGIN=''
  // Use the web asset allowlist and verified downloads. Never mount public/
  // or serve the checkout, and remove stale files from the generated site.
  const server=await localEditor(process.platform==='darwin'?{
    idleAfterMs:60_000,port,onIdle:stopVerifiedCompanion
  }:undefined)
  if(!preview)await build({mode:'web',build:{outDir:'output/web',emptyOutDir:true,copyPublicDir:false}})
  if(process.platform==='darwin')await installLocalIdleHeartbeat()
  await serveEditor(port,{server})
  console.log('Humanoit Editor at http://localhost:'+port+'/editor')
}

if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  main().catch(error=>{console.error(error.message);process.exitCode=1})
}
