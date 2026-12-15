import { BRAND } from '../data/indraData'
import React from 'react'
import { posts } from '../data/posts'
const topics = posts.map(post => [post.topic,post.category,post.excerpt])

export const pages = [
  { path:'blog/', title:'Engineering blog', description:'Field notes from Origo Labs on building, testing and running Indra locally.' },
  ...topics.map(([topic,title,description]) => ({ path:'blog/topic/'+topic+'/', topic,title,description })),
  ...posts.map(post => ({ path:'blog/'+post.id+'/', post, title:post.title, description:post.excerpt })),
]

export function Blog({ page, css, site }) {
  const { topic, title, description, path } = page
  const root = '../'.repeat(path.split('/').length-1)
  const blog = root+'blog/'
  const url = site && new URL(path,site).href
  const label = id => topics.find(([slug]) => slug === id)[1]
  const list = posts.filter(item => !topic || topic === item.topic)
  const schema = {
    '@context':'https://schema.org', '@type':topic ? 'CollectionPage' : 'Blog',
    headline:title, description, url, publisher:{'@type':'Organization',name:'Origo Labs'},
  }
  return <html lang="en">
    <head>
      <meta charSet="utf-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>{title+' | Indra by Origo Labs'}</title>
      <meta name="description" content={description}/>
      <meta property="og:title" content={title}/>
      <meta property="og:description" content={description}/>
      <meta property="og:type" content="website"/>
      {url && <link rel="canonical" href={url}/>}
      <link rel="icon" href={root+'indra.svg'}/>
      <link rel="stylesheet" href={css}/>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=TASA+Orbiter:wght@400..800&display=swap"/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replaceAll('<','\\u003c')}}/>
    </head>
    <body className="journal">
      <header><a href={root}><img src={root+'indra.svg'} alt="" width="32" height="32"/> Indra</a>
        <a href={blog}>Blog</a><a href={root+'#download'}>Get Indra ↗</a></header>
      <main>
        <div className="journal-intro">
          <small>Origo Labs / Indra</small>
          <h1>{title}<em>.</em></h1>
          <p>{description}</p>
        </div>
        <nav aria-label="Blog topics">
          {[[null,'All posts'],...topics].map(([id,name]) =>
            <a key={name} aria-current={(topic || null) === id ? 'page' : undefined} href={id ? blog+'topic/'+id+'/' : blog}>{name}</a>)}
        </nav>
        <div className="journal-list">
          {list.map((item,i) => <a key={item.id} href={blog+item.id+'/'} style={{'--order':i}}>
            <small>{label(item.topic)} / {item.date}</small>
            <div><h2>{item.title}</h2><p>{item.excerpt}</p></div>
            <span aria-hidden="true">↗</span>
          </a>)}
        </div>
      </main>
      <footer><a href={root}>← Indra by Origo Labs</a><a href={BRAND.handbookUrl}>Handbook ↗</a></footer>
    </body>
  </html>
}
