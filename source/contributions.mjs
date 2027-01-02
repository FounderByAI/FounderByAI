// Profile graphics. Run after the passport job to reuse its verified public totals.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

import { groups, collectGroups, indexPage } from './groups.mjs'

const asset = name => new URL('../assets/' + name, import.meta.url)
const chrome = ['#191c17','#aaaead','#fcfffc','#717470','#171a16','#030403','#878c84','#fff','#373932']
const stops = colors => colors.map((color,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+color+'"/>').join('')
const font = [500,600].map(w=>'@font-face{font-family:Geist;font-weight:'+w+';src:url(data:font/woff2;base64,'+
  readFileSync(new URL('./fonts/geist-'+w+'.woff2',import.meta.url),'base64')+')}').join('')
const disc = (x,y,r,fill='silver') => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="url(#'+fill+')"/>'
const tube = (d,width) => '<path d="'+d+'" stroke="#090a09" stroke-width="'+(width+1)+'"/><path d="'+d+'" stroke="url(#steel)" stroke-width="'+width+'"/><path d="'+d+'" stroke="#fff" opacity=".57" stroke-width="1.2" transform="translate(0 -'+(width*.31)+')"/>'
const orbit = '<ellipse rx="87" ry="30" fill="none" stroke="url(#steel)" stroke-width="7"/>'
const gyro = '<g class="spin">'+orbit+'<g transform="rotate(58)">'+orbit+'</g><g transform="rotate(-58)">'+orbit+'</g>'+
  disc(0,0,28)+disc(86,0,8,'black')+'</g>'
// Four extruded strokes echo the Markdown heading marks fixed in Astryx.
const rails=[-33,33].map(x=>`<rect x="${x-12}" y="-86" width="24" height="172" rx="8" fill="url(#bar)"/>`).join('')
const hash='<g class="float"><g transform="rotate(-12) skewX(-12)">'+
  '<g opacity=".65" transform="translate(5 5)">'+rails+'<g transform="rotate(90)">'+rails+'</g></g>'+
  rails+'<g transform="rotate(90)">'+rails+'</g></g>'+disc(0,0,17,'lime')+'</g>'

export const highlights = {
 google:{...groups.google,project:'Open Source',lines:['Contributor'],action:'View contributions',art:gyro,bg:'#aff51b',href:'https://github.com/FounderByAI/FounderByAI/tree/main/google'},
 meta:{...groups.meta,project:'Open Source',lines:['Contributor'],action:'View contributions',art:hash,bg:'#111210',href:'https://github.com/FounderByAI/FounderByAI/tree/main/meta'}
}
export function totals(s) {
 const m=s.match(/aria-label="FounderByAI · ([\d,]+) merged PRs · ([\d,]+) projects"/)
 if(!m || !Number(m[1].replaceAll(',','')) || !Number(m[2].replaceAll(',',''))) throw Error('Missing passport totals')
 return m.slice(1)
}
function svg({title,project,lines,art,bg,action},width,height,heading,scale=1) {
 const dark=bg==='#111210',ink=dark?'#f6f7f4':'#0c0d0b',sub=dark?'#b4b8af':bg==='#aff51b'?'#243308':'#50524d'
 const arrow=width-41, foot=height-31, lineY=project?150:heading+39
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${title} ${project||''}. ${lines.join(' ')} ${action}">
<defs>
<linearGradient id="bar" x2="1" y2=".1">${stops(chrome)}</linearGradient>
<linearGradient id="steel" x2=".28" y2="1">${stops(chrome)}</linearGradient>
<radialGradient id="silver" cx=".28" cy=".2" r=".85">${stops(['#fff','#c8cdc3','#333733','#040603','#232622','#fff'])}</radialGradient>
<radialGradient id="black" cx=".36" cy=".27" r=".8">${stops(['#686963','#12140f','#060806'])}</radialGradient>
<radialGradient id="lime" cx=".3" cy=".25" r=".82">${stops(['#efffa5','#c6ff32','#a6f000','#5d9700'])}</radialGradient>
<radialGradient id="shadow">${stops([dark?'#000':'#515846',bg])}</radialGradient>
<clipPath id="frame"><rect x="6" y="6" width="${width-12}" height="${height-12}" rx="24"/></clipPath>
</defs>
<style>${font}
text{font-family:Geist,Arial,sans-serif;fill:${ink};font-weight:600;letter-spacing:-.3px}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes float{0%,100%{transform:translateY(4px) rotate(0)}50%{transform:translateY(-6px) rotate(8deg)}}
@keyframes roll{0%,12%{offset-distance:0%}75%,100%{offset-distance:100%}}
@media(prefers-reduced-motion:no-preference){
.spin{animation:spin 15s linear infinite}.float{animation:float 6s ease-in-out infinite}
.roll{animation:roll 4s ease-in-out infinite alternate}}
</style>
<g clip-path="url(#frame)"><rect width="100%" height="100%" fill="${bg}"/>
<g transform="translate(${project?width-115:width/2} ${project?163:height-132}) scale(${scale})">
<ellipse cy="${project?112:91}" rx="117" ry="10" opacity=".36" fill="url(#shadow)"/>${art}</g>
<text x="30" y="${heading+24}" style="letter-spacing:-.045em;font-size:${heading}px">${title}</text>
${project?`<text x="32" y="135" font-size="25">${project}</text>`:''}
${lines.map((l,i)=>`<text x="31" y="${lineY+12+i*22}" style="fill:${project?ink:sub};font-size:${project?25:18}px;font-weight:${project?600:500}">${l}</text>`).join('')}
<text x="31" y="${foot}" font-size="16">${action}</text>
<path d="M${arrow} ${foot}l11 -11m-10 0h10v10" fill="none" stroke="${ink}" stroke-width="2.1"/>
</g></svg>\n`
}

function metrics([prs,projects],phone){
 const d='M-155 27H-99C-46 27 -61 -52 0 -52S46 27 99 27H155'
 const art='<g fill="none" stroke-linecap="round">'+tube('M-310 27H310',11)+tube(d,11)+'</g>'+
   disc(-155,27,15)+disc(155,27,15)+'<g class="roll" style="offset-path:path(\''+d+'\')">'+disc(0,0,16,'lime')+'</g>'
 return svg({title:prs+' PRs merged',lines:['Across '+projects+' open-source projects,','including Google Filament and','Meta Astryx.'],action:'See the pull requests',art,bg:'#111210'},phone?390:564,phone?340:360,phone?36:46,phone ? .94 : 1.15)
}

export async function build(request=fetch){
 const counts=totals(readFileSync(asset('passport.svg'),'utf8'))
 const current=await collectGroups(request)
 for(const phone of [false,true]){
   const suffix=phone?'-phone.svg':'.svg'
   writeFileSync(asset('fixes'+suffix),metrics(counts,phone))
   for(const [key,card] of Object.entries(highlights)){
     writeFileSync(asset(key+suffix),svg(card,phone?390:423,310,64,phone ? .85 : 1))
   }
 }
 for(const key of Object.keys(highlights)){
   const notes=readFileSync(new URL('./'+key+'.md',import.meta.url),'utf8')
   const dir=new URL('../'+key+'/',import.meta.url)
   mkdirSync(dir,{recursive:true})
   writeFileSync(new URL('README.md',dir),indexPage(key,current[key],notes))
 }
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) await build()
