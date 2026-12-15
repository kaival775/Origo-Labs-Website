import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'

const html=readFileSync('dist/index.html','utf8')
assert.equal(html.match(/<h1>/g)?.length,1)
assert.match(html,/Indra by Origo Labs/)
assert.match(html,/Windows release &amp; checksums/)
const contact = html.match(/<form[^>]+aria-label="Contact Origo Labs"[^>]*>[\s\S]*?<\/form>/)?.[0]
assert.ok(contact, 'Missing contact form')
assert.match(contact, /action="https:\/\/formsubmit\.co\/origolabsbusiness@gmail\.com"/)
assert.match(contact, /method="post"/i)
for (const field of ['name','email','message','interest','_honey']) {
  assert.ok(contact.includes('name="'+field+'"'), 'Missing contact field '+field)
}
assert.ok(html.includes('href="#pilot-form"'))
const [app,faq]=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph']
assert.equal(app['@type'],'SoftwareApplication')
assert.ok(html.includes(app.downloadUrl))
assert.equal(faq.mainEntity.length,html.match(/<section[^>]*id="questions"[\s\S]*?<\/section>/)[0].match(/<summary>/g).length)
for(const {name,acceptedAnswer} of faq.mainEntity){
  assert.ok(html.includes(name) && html.includes(acceptedAnswer.text))
}
for(const [,id] of html.matchAll(/href="#([^"]+)"/g))assert.ok(html.includes('id="'+id+'"'),id)
for(const [,file] of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g))assert.ok(existsSync('dist/'+file),file)
if(app.url){
  assert.ok(html.includes('rel="canonical" href="'+app.url+'"'))
  assert.ok(readFileSync('dist/sitemap.xml','utf8').includes(app.url.replaceAll('&','&amp;')))
}



assert.doesNotMatch(html, /vllm|baseten|minilm|ollama|llama\.cpp|384d|12\/12|\[INTERACTIVE BOUNDARY PLANNER\]/i)
assert.match(html, /Get local setup help/)
assert.match(html, /ESTIMATED RAG INDEX SIZE/)

const report = html.match(/<section[^>]*id="recorded-run"[\s\S]*?<\/section>/)[0]
assert.equal(report.match(/<summary>/g).length, 5)
for (const value of ['1,686,255','217,354','$1.23','1.90M','b721f1028159','keep=False','deleg_a398ef13','Planned · Commercial tier','VaGPMDl_C1Q']) {
  assert.ok(report.includes(value), 'Missing proof content ' + value)
}
console.log('Static content, proof records, structured data, local assets and navigation passed.')

const blog = readFileSync('dist/blog/index.html','utf8')
const links = new Set([...blog.matchAll(/href="\.\.\/(blog\/[^"]*)"/g)].map(m=>m[1]))
assert.ok(links.has('blog/'))
const { posts } = await import('./src/data/posts.js')
assert.equal(posts.length,4)
assert.equal(links.size,9)
for (const {id:slug} of posts) {
  assert.ok(links.has('blog/'+slug+'/'))
  assert.ok(html.includes('href="./blog/'+slug+'/"'))
}
const { scopes, percent, cacheShare } = await import('./src/data/benchmark.js')
assert.deepEqual(scopes.map(scope=>percent(scope)),['50%','66.7%','42.9%'])
assert.deepEqual(scopes.map(scope=>percent(scope,'baseline')),['40%','0%','57.1%'])
assert.equal(cacheShare,'74.7%')
assert.ok(report.includes(cacheShare) && html.includes('50% vs 40%'))
assert.match(html,/10-task sample/)
assert.doesNotMatch(report,/Origo Labs tested 10 of 89 tasks/)
assert.ok(html.includes('href="#benchmark"'))
assert.match(report,/59(?:<!-- -->)? passed/)
assert.doesNotMatch(html.split('id="recorded-run"')[0], /59(?:<!-- -->)? passed/)
assert.match(html, /<h1>A harness that[\s\S]*?heals itself\./)
assert.match(html,/Preview folder permission/)
assert.ok(links.has('blog/topic/reliability/'))
assert.ok(html.includes('href="./blog/"'))
for (const path of links) {
  const page = readFileSync('dist/'+path+'index.html','utf8')
  const data = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])
  assert.ok(data.headline && data.description)
  if(data['@type']==='BlogPosting') assert.ok(page.includes('<article class="prose">'))
  if(app.url) {
    assert.equal(data.url,new URL(path,app.url).href)
    assert.ok(readFileSync('dist/sitemap.xml','utf8').includes(data.url.replaceAll('&','&amp;')))
  }
  for(const [,file] of page.matchAll(/(?:src|href)="(\.\.\/[^"#]+)/g)) assert.ok(existsSync('dist/'+path+file),file)
}
console.log(links.size+' blog pages checked.')
