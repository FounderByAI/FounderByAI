// Writes README.md. node readme.mjs   The long text at the bottom lives in about.md
import fs from 'node:fs';import{tiles}from'./tiles.mjs'
const me='FounderByAI',gh='https://github.com/',X='https://x.com/FounderByAI',demo=n=>`https://founderbyai.github.io/${n}/`
const links={hero:X,relosale:'https://www.relosale.com/en',auction:demo('openrtb-simulator'),keyproof:demo('keyproof'),seo:demo('seo-opportunity-finder'),inspector:demo('openrtb-inspector'),passport:demo('open-source-passport'),fixes:`${gh}search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3A${me}+-user%3A${me}&amp;type=pullrequests`,games:`${gh}Wivi2013/prostreet-nx/issues/7#issuecomment-8262593470`,birthday:demo('issue-birthday'),follow:X}
const text=h=>h.replace(/<br>/g,' ').replace(/<\/(h1|h2|p)>/g,'. ').replace(/<[^>]+>/g,'').replace(/([.?])\. /g,'$1 ').replace(/"/g,'&quot;').trim()
const small='(max-width: 640px), (min-width: 768px) and (max-width: 950px)',calm='(prefers-reduced-motion: reduce)'
const pic=n=>{const t=tiles[n],w=(Math.floor(t.w/846*1e4)/100)+'%',s=(media,type,f,wide)=>`<source${media?` media="${media}"`:''}${type?` type="image/${type}"`:''} srcset="assets/${n}${f}"${wide?' width="100%"':''}>`
 return`<a href="${links[n]}"><picture>${s(small.split(', ').map(m=>`${calm} and ${m}`).join(', '),'','-phone-still.webp',1)}${s(calm,'','-still.webp')}${s(small,'heic','-phone.webp',1)}${s(small,'avif','-phone.avif',1)}${s(small,'','-phone.webp',1)}${s('','heic','.webp')}${s('','avif','.avif')}<img src="assets/${n}.webp" width="${w}" align="top" alt="${text(t.html)}"></picture></a>`}
const words=fs.readFileSync(new URL('about.md',import.meta.url),'utf8').trim()
fs.writeFileSync(new URL('../README.md',import.meta.url),`<!-- Rendered by source/render.mjs. Safari stutters on moving AVIF, so the image/heic lines give it WebP -->
<p>${Object.keys(tiles).map(pic).join('')}</p>

[X](${X}) · [Telegram](https://t.me/FounderByAI) · [ReloSale](https://www.relosale.com/en)

<details>
<summary><b>Everything I’m building, in words</b></summary>

${words}

</details>
`)
