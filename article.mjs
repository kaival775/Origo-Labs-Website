import { readFileSync } from 'node:fs'
import { createElement as h } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

// Only render checked-in series documents selected by the shared page registry.
export function renderArticle({post,path},site) {
  const html = readFileSync('src/articles/'+post.id+'.html','utf8')
  const url = site && new URL(path,site).href
  const image = site && new URL(post.image,site).href
  const data = {
    '@context':'https://schema.org','@type':'BlogPosting',
    headline:post.title,description:post.excerpt,articleSection:post.category,
    author:{'@type':'Organization',name:'Origo Labs'},url,image,
  }
  const tags = [
    url && h('link',{rel:'canonical',href:url}),
    h('meta',{property:'og:type',content:'article'}),
    h('meta',{property:'og:title',content:post.title}),
    h('meta',{property:'og:description',content:post.excerpt}),
    image && h('meta',{property:'og:image',content:image}),
  ].filter(Boolean).map(tag=>renderToStaticMarkup(tag)).join('\n')
  const schema = JSON.stringify(data).replaceAll('<','\\u003c')
  return html.replace('</head>',()=>tags+'<script type="application/ld+json">'+schema+'</script></head>')
}
