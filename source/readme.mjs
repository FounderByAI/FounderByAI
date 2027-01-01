// Writes README.md and nintendo/README.md. node readme.mjs   The words under the tiles live in products.md and about.md. In nintendo/README.md only the pictures on top are written here
import fs from 'node:fs';import{tiles}from'./tiles.mjs';import{nintendo}from'./nintendo.mjs'
const me='FounderByAI',gh='https://github.com/',X='https://x.com/FounderByAI',demo=n=>`https://founderbyai.github.io/${n}/`
const links={hero:X,relosale:'https://www.relosale.com/en',optimizer:'#user-content-optimizer',crm:'#user-content-agency-crm',auction:demo('openrtb-simulator'),keyproof:demo('keyproof'),seo:demo('seo-opportunity-finder'),inspector:demo('openrtb-inspector'),passport:demo('open-source-passport'),fixes:`${gh}search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3A${me}+-user%3A${me}&amp;type=pullrequests`,games:`${gh}${me}/${me}/tree/main/nintendo`,birthday:demo('issue-birthday'),follow:X}
const nxLinks={play:'#user-content-switch-projects'}
const text=h=>h.replace(/<br>/g,' ').replace(/<\/(h1|h2|p)>/g,'. ').replace(/<[^>]+>/g,'').replace(/([.?])\. /g,'$1 ').replace(/"/g,'&quot;').trim()
const small='(max-width: 640px), (min-width: 768px) and (max-width: 950px)'
const pics=(tiles,links,dir)=>'<p>'+Object.keys(tiles).map(n=>{const t=tiles[n],w=(Math.floor(t.w/846*1e4)/100)+'%',s=(media,type,f,wide)=>`<source${media?` media="${media}"`:''}${type?` type="image/${type}"`:''} srcset="${dir}${n}${f}"${wide?' width="100%"':''}>`
 return`<a href="${links[n]}"><picture>${s(small,'heic','-phone.webp',1)}${s(small,'avif','-phone.avif',1)}${s(small,'','-phone.webp',1)}${s('','heic','.webp')}${s('','avif','.avif')}<img src="${dir}${n}.webp" width="${w}" align="top" alt="${text(t.html)}"></picture></a>`}).join('')+'</p>'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8').trim()
fs.writeFileSync(new URL('../README.md',import.meta.url),`<!-- Rendered by source/render.mjs. Safari stutters on moving AVIF, so the image/heic lines give it WebP -->
${pics(tiles,links,'assets/')}

[X](${X}) · [Telegram](https://t.me/FounderByAI) · [ReloSale](https://www.relosale.com/en)

${read('products.md')}

<details>
<summary><b>Everything I’m building, in words</b></summary>

${read('about.md')}

</details>
`)
const nx=new URL('../nintendo/README.md',import.meta.url);fs.writeFileSync(nx,fs.readFileSync(nx,'utf8').replace(/<p><a[\s\S]*?<\/p>/,()=>pics(nintendo,nxLinks,'../assets/')))
