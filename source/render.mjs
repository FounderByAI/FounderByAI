// Renders the tiles to looping pictures. node render.mjs [phone] [names…]   Needs Chrome, playwright-core, avifenc, img2webp and cwebp
import fs from 'node:fs';import http from 'node:http';import os from 'node:os';import path from 'node:path';import{execFileSync as run}from'node:child_process';import{createRequire}from'node:module'
import{tiles}from'./tiles.mjs'
const require=createRequire(import.meta.url),{chromium}=require(process.env.PLAYWRIGHT||'playwright-core'),here=path.dirname(new URL(import.meta.url).pathname)+'/',out=here+'../assets/',a=process.argv.slice(2),phone=a[0]==='phone'&&!!a.shift(),spp=+(process.env.SPP||360),K=2
const type={'.mjs':'text/javascript','.html':'text/html','.woff2':'font/woff2'},srv=http.createServer((q,r)=>{const f=path.join(here,q.url.split('?')[0]);if(!f.startsWith(here)||!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',type[path.extname(f)]||'');r.end(fs.readFileSync(f))})
await new Promise(r=>srv.listen(0,'127.0.0.1',r));const b=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']})
for(const n of a.length?a:Object.keys(tiles)){const t0=Date.now(),name=n+(phone?'-phone':''),dir=fs.mkdtempSync(path.join(os.tmpdir(),name+'-')),p=await b.newPage({viewport:{width:900,height:700},deviceScaleFactor:K});p.on('pageerror',e=>{console.error(n,String(e).slice(0,400));process.exitCode=1})
 await p.goto(`http://127.0.0.1:${srv.address().port}/tile.html?n=${n}&k=${K}${phone?'&phone':''}`);await p.waitForFunction('window.ready',null,{timeout:20000});const[w,h]=await p.evaluate('size'),N=tiles[n].frames,fr=[];await p.setViewportSize({width:w,height:h})
 for(let i=0;i<N;i++){await p.evaluate(([t,s])=>shot(t,s),[i/N,spp]);const f=`${dir}/${String(i).padStart(3,'0')}.png`;await p.screenshot({path:f,omitBackground:true});fr.push(f)}await p.close()
 run('avifenc',['-q','62','--qalpha','70','-s','6','-j','4','-y','420','--fps','24',...fr,out+name+'.avif'],{stdio:'ignore'})
 run('img2webp',['-loop','0','-lossy','-q','68','-m','4','-d','42',...fr,'-o',out+name+'.webp'],{stdio:'ignore'})
 run('cwebp',['-quiet','-q','88',fr[Math.round((tiles[n].still??.2)*N)],'-o',out+name+'-still.webp'])
 fs.rmSync(dir,{recursive:true});console.log(name,`${w}x${h}`,N+'f',((Date.now()-t0)/1000|0)+'s',...['.avif','.webp','-still.webp'].map(e=>(fs.statSync(out+name+e).size/1024|0)+'K'))}
await Promise.race([b.close(),new Promise(r=>setTimeout(r,3000))]);process.exit() // Chrome sometimes never confirms that it has closed
