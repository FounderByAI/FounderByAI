// Collect both contribution pages in one public GitHub search.
// Group by project ecosystem, not by employer. bazel-contrib is independent.
export const groups = {
  google: {
    title: 'Google', owners: ['google','GoogleChrome','google-deepmind','google-labs-code','firebase','angular','bazelbuild','puppeteer'],
    projects: ['Filament', 'SentencePiece', 'Bazel', 'Angular']
  },
  meta: {
    title: 'Meta', owners: ['meta','facebook','facebookresearch'],
    projects: ['Astryx', 'Hermes', 'Prophet', 'Lexical']
  }
}
const names = {
  'google/filament':'Filament', 'google/sentencepiece':'SentencePiece', 'google/closure-compiler':'Closure Compiler',
  'google/model-viewer':'Model Viewer', 'google/mono_repo.dart':'mono_repo.dart', 'googlechrome/lighthouse':'Lighthouse',
  'angular/angular':'Angular', 'angular/angular-cli':'Angular CLI', 'bazelbuild/bazel':'Bazel', 'puppeteer/puppeteer':'Puppeteer',
  'firebase/flutterfire':'FlutterFire', 'google-labs-code/stitch-skills':'Stitch Skills',
  'meta/astryx':'Astryx','meta/lexical':'Lexical','meta/hermes':'Hermes','meta/prophet':'Prophet'
}
const topics = {
  'google/filament': {11023:'Keep a 3D object from snapping to zero rotation between identical poses'},
  'google/sentencepiece': {1452:'Train with normalization rules loaded from a TSV file',1453:'Handle missing values and reject unsupported collections in Python trainer options'},
  'bazelbuild/bazel': {34233:'Avoid a crash when string separators overlap',34234:'Handle numbers and incomplete literals in the JSON formatter',34241:'Use the attribute default when comparing matching select branches'},
  'angular/angular': {72832:'Ignore empty query segments in HTTP parameters',72831:'Keep notifying URL listeners when one removes itself',72806:'Propagate form state changes to parent forms'},
  'angular/angular-cli': {35008:'Pick up edited stylesheets after a rebuild',35013:'Avoid encoding script URLs twice'},
  'googlechrome/lighthouse':{17841:'Keep errors visible until dismissed',17842:'Hide the browser tooltip when the value is missing',17843:'Collapse the sidebar on narrow screens'},
  'google/closure-compiler':{4442:'Preserve regular expressions in string concatenation',4443:'Return infinity from Math.hypot for infinite inputs'},
  'google/model-viewer':{5286:'Align hotspots with the selected point on a 3D model'},
  'google/mono_repo.dart':{545:'Skip hidden folders when finding packages'},
  'google-labs-code/stitch-skills':{160:'Read Lab and LCH colors from live pages'},
  'puppeteer/puppeteer':{16111:'Reject truncated browser version responses',16113:'Report failed browser launches in pipe mode'},
  'firebase/flutterfire':{19112:'Preserve encoded path characters in Storage URLs',19113:'Decode paths in Realtime Database URLs'},
  'meta/astryx':{15772:'Remove trailing hash marks from Markdown headings and the outline',15774:'Recognize single-line backtick spans as inline code',15776:'Parse empty list items correctly in streamed Markdown'},
  'meta/lexical':{10258:'Detect email links that appear before a URL'},
  'meta/hermes':{2467:'Interpret two-digit years in dates as 1950–2049'},
  'meta/prophet':{2859:'Keep numeric holiday names as text when reloading JSON models'}
}
const profile='https://github.com/FounderByAI'
const orgMap = new Map(Object.entries(groups).flatMap(([key,g])=>g.owners.map(o=>[o.toLowerCase(),key])))
const query = 'is:public is:pr author:FounderByAI '+[...orgMap.keys()].map(o=>'org:'+o).join(' ')

export async function collectGroups(request=fetch){
  const found={google:[],meta:[]}, seen=new Set()
  let expected
  for(let page=1; page<=10; page++){
    const params=new URLSearchParams({q:query,per_page:100,page,sort:'created',order:'asc'})
    const headers={Accept:'application/vnd.github+json'}
    if(process.env.GITHUB_TOKEN) headers.Authorization='Bearer '+process.env.GITHUB_TOKEN
    const response=await request('https://api.github.com/search/issues?'+params,{headers,signal:AbortSignal.timeout(25000)})
    if(!response.ok) throw Error('GitHub search failed: '+response.status)
    const data=await response.json()
    expected ??= data.total_count
    if(!expected || data.incomplete_results!==false || data.total_count!==expected || expected>1000) throw Error('Incomplete GitHub search')
    for(const item of data.items){
      const repo=item.repository_url?.match(/^https:\/\/api\.github\.com\/repos\/([a-z0-9._-]+\/[a-z0-9._-]+)$/i)?.[1]
      const key=orgMap.get(repo?.split('/')[0].toLowerCase()), id=item.number
      if(!key || !item.pull_request || item.user?.login!=='FounderByAI' || !Number.isSafeInteger(id) ||
         !['open','closed'].includes(item.state) || item.html_url!=='https://github.com/'+repo+'/pull/'+id || seen.has(item.html_url))
        throw Error('Unexpected or duplicate GitHub result')
      seen.add(item.html_url)
      const slug=repo.toLowerCase()
      const status=item.pull_request.merged_at?'merged':item.state
      // Only our curated descriptions become Markdown. Newly discovered PRs get a link.
      found[key].push({project:names[slug]||repo,repo,id,url:item.html_url,status,topic:topics[slug]?.[id]})
    }
    if(seen.size===expected)break
  }
  if(seen.size!==expected || !found.google.some(p=>p.repo==='google/filament' && p.id===11023 && p.status==='merged') ||
     !found.meta.some(p=>p.repo==='meta/astryx' && p.id===15772 && p.status==='merged')) throw Error('Missing public contributions')
  return found
}

export function indexPage(key,items,notes){
  const group=groups[key]
  const rank=p=>group.projects.indexOf(p.project)<0?100:group.projects.indexOf(p.project)
  const sorted=[...items].sort((a,b)=>rank(a)-rank(b)||a.repo.localeCompare(b.repo,'en')||a.id-b.id)
  function table(status){
    const rows=sorted.filter(p=>p.status===status)
    if(!rows.length)return ''
    return ['| Project | Pull request |','| --- | --- |', ...rows.map(p=>
      '| **'+p.project+'** | [#'+p.id+']('+p.url+')'+(p.topic?' · '+p.topic:'')+' |')].join('\n')
  }
  const link=key==='google'?'[Meta](../meta/)':'[Google](../google/)'
  return ['# '+group.title,
    'My open-source contributions to projects in the '+group.title+' ecosystem.',
    '[Profile]('+profile+') &nbsp; / &nbsp; '+link+' &nbsp; / &nbsp; [Open pull requests](#open-pull-requests)',
    '## Merged', table('merged'), notes.trim(),
    '## Open pull requests', table('open')||'No open pull requests.',
    table('closed')?'<details>\n<summary>Closed without merging</summary>\n\n'+table('closed')+'\n\n</details>':'',
    '---','[Back to my profile]('+profile+') · '+link].filter(Boolean).join('\n\n')+'\n'
}
