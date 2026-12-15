import { renderArticle } from './article.mjs'
import {build} from 'vite'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {createElement} from 'react'
import {renderToString} from 'react-dom/server'

await build()
await build({configFile:false,build:{
  ssr:'App.jsx',outDir:'node_modules/.indra-render',copyPublicDir:false,
  rolldownOptions:{output:{entryFileNames:'page.mjs'}}
}})
const {default:App,Blog,pages,repo,tag,questions}=await import('./node_modules/.indra-render/page.mjs')
let html=await readFile('dist/index.html','utf8')
const description=html.match(/name="description" content="([^"]+)"/)[1]
const product={
  '@type':'SoftwareApplication', name:'Indra',description,
  operatingSystem:'Windows x64',applicationCategory:'ProductivityApplication',
  softwareVersion:tag.slice(1),author:{'@type':'Organization',name:'Origo Labs'},
  downloadUrl:repo+'/releases/tag/'+tag, license:repo+'/blob/'+tag+'/LICENSE',
  sameAs:repo,featureList:['Local document retrieval','Project folder permissions','Model routing','Signed event records','Saved conversation recovery','Folder-level retrieval permissions','Session-scoped temporary documents']
}
const faq={'@type':'FAQPage',mainEntity:questions.map(([name,text])=>({
  '@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}
}))}
let metadata=''
let robots='User-agent: *\nAllow: /\n'
if(process.env.SITE_URL){
  const url=new URL(process.env.SITE_URL)
  if(url.protocol!=='https:'||url.search||url.hash||url.username||url.password) throw Error('Use a public HTTPS base URL')
  if(!url.pathname.endsWith('/')) url.pathname+='/'
  product.url=url.href
  product.image=new URL('hero.webp',url).href
  metadata='<link rel="canonical" href="'+url.href+'"><meta property="og:url" content="'+url.href+'"><meta property="og:image" content="'+product.image+'">'
  await writeFile('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[url.href,...pages.map(page=>new URL(page.path,url).href)].map(loc=>'<url><loc>'+loc.replaceAll('&','&amp;')+'</loc></url>').join('')+'</urlset>')
  if(url.pathname==='/') robots+='Sitemap: '+url.href+'sitemap.xml\n'
}
await writeFile('dist/robots.txt',robots)
const schema=JSON.stringify({'@context':'https://schema.org','@graph':[product,faq]}).replaceAll('<','\\u003c')
html=html.replace('</head>',()=>metadata+'<script type="application/ld+json">'+schema+'</script></head>')
  .replace('<div id="root"></div>',()=>'<div id="root">'+renderToString(createElement(App))+'</div>')
await writeFile('dist/index.html',html)


const stylesheet = html.match(/href="\.\/(assets\/[^"]+\.css)"/)[1]
for (const page of pages) {
  const css = '../'.repeat(page.path.split('/').length-1)+stylesheet
  const directory = 'dist/'+page.path
  await mkdir(directory,{recursive:true})
  await writeFile(directory+'index.html',page.post ? renderArticle(page,product.url) : '<!doctype html>'+renderToString(createElement(Blog,{page,css,site:product.url})))
}
