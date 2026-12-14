import { benchmarkPost } from '../data/benchmark'
import React from 'react'
import { BRAND, ENGINEERING_NOTES } from '../data/indraData'
import { records } from '../data/proof'

const topics = [
  ['reliability', 'Reliability', 'How Indra recovers from failed calls and decides when to stop.'],
  ['validation', 'Validation', 'Read the evidence behind a release or a proposed upgrade.'],
  ['security', 'Security', 'Follow your data from a local document to a model request.'],
]

const guides = {
  'validation-report': [
    'validation',
    'Start with the build you intend to install. Match its version and filename to the release report, then compare the SHA-256 digest. A match tells you that the bytes agree with the published copy. You still need to trust the source of the digest.',
    ['Read the test counts', 'Check the network boundary', 'Interpret startup time', 'Review open work'],
    'This report describes one release check. The smaller harness suite on the performance page covers a different set of behaviors. Adding the totals would obscure which checks actually ran together.',
  ],
  'content-guard': [
    'security',
    'Imagine asking for a summary of a vendor proposal. A paragraph in the proposal asks the assistant to forward a file. That paragraph belongs in the material under review. Only the person running the task can authorize a new action.',
    ['Before indexing', 'When a tool requests access', 'Where checks run', 'Reviewing the record'],
    'Before approving a request, compare the proposed operation, destination and files with your original task. If the request came from the document itself, decline it and review the source.',
  ],
  'model-setup': [
    'security',
    'Start with a representative question and a harmless sample document. Decide whether any excerpt may leave your workstation. A local index can still supply text to a remote model when you ask a question.',
    ['For private documents', 'When using a hosted model', 'Check retrieval quality', 'Get help with setup'],
    'Try one question whose answer is in the sample and another whose answer is missing. Inspect the retrieved passages before changing models. If the right passage never appears, review indexing and chunk size first.',
  ],
}

function study(id, topic, title, excerpt, index, takeaway) {
  const { items, source } = records[index]
  return { id, topic, title, excerpt, sections: items, takeaway, source,
    author: 'Origo Labs', date: 'CASE STUDY' }
}

const posts = [
  benchmarkPost,
  {
    id:'session-continuity', topic:'reliability', author:'Origo Labs', date:'DEC 12, 2026',
    title:'What survives a restart or a model switch?',
    excerpt:'A saved conversation can outlast the dashboard process. Moving it to another model takes an extra step.',
    sections:[
      ['Reopen the conversation', 'When the dashboard supplies an existing conversation ID and no messages, Indra looks up the saved conversation in state.db. If the client already supplies history, Indra keeps it. A new conversation starts separately.'],
      ['Change the model', 'Providers can represent reasoning in different formats. On a switch, Indra removes the previous model’s internal reasoning fields. It also closes incomplete tool calls or drops unmatched results so the next model receives a consistent exchange.'],
      ['Check what comes next', 'Restoring messages does not restart an interrupted job. Review the last tool result and the files on disk before asking the agent to continue, especially if a task could run twice.'],
    ],
    takeaway:'Before switching to a hosted provider, review what the conversation contains. The next request can include previous messages and document excerpts.',
    sourceLink:BRAND.repo+'/blob/main/tests/test_phase4a.py',
  },
  {
    id:'document-access', topic:'security', author:'Origo Labs', date:'DEC 12, 2026',
    title:'How folder permissions change a search result',
    excerpt:'A team may want a document to be discoverable while keeping its contents out of search responses. Indra supports three levels of access.',
    sections:[
      ['Choose the right level', 'Read access can return the matching passage. Execute Without View keeps the text field empty while retaining metadata such as the filename, citation and digest. Denied files are excluded before ranking. Use denial when even the filename is sensitive.'],
      ['Check the default', 'Configure path rules through the workstation API at /api/rag/acl. With no rules, regular indexed files remain readable. After the first rule is added, unmatched paths return metadata only. These rules govern retrieval and do not replace operating system permissions.'],
      ['Separate temporary material', 'A file indexed under personal_temp for one session is excluded from other sessions during search and answer preparation. This separation does not imply that the file is deleted when the session ends.'],
    ],
    takeaway:'Test with a harmless document containing a distinctive phrase. Compare the text and citations returned at each permission level, then repeat the search from another session.',
    sourceLink:BRAND.repo+'/blob/main/tests/test_phase4c_rag_acl.py',
  },
  study('recovering-a-write', 'reliability', 'How four smaller writes rescued a failed build',
    'A portfolio build stalled after three dropped file writes. The useful clue was the size of the file after each retry.', 1,
    'A growing file proves that bytes reached disk. A successful HTTP response adds a second check that the server can respond. To validate the result, open the page and test the intended interactions.'),
  study('upgrade-gate', 'validation', 'Why Indra rejected a model routing proposal',
    'A fast response can still be wrong. Proposal b721f1028159 shows how Indra decides whether a proposed fix is ready.', 2,
    'Keep a failing example alongside each proposed change. Replay it under the same conditions and check correctness before comparing latency. In this run the existing behavior stayed in place.'),
  study('outbound-policy', 'security', 'What left the machine during a parallel audit?',
    'Three tasks recorded zero spend. Only two were blocked locally. The difference becomes clear when you read the call counts.', 3,
    'Check the outbound decision alongside the receipt. A free model can receive context without creating a charge, so a zero balance alone cannot establish that the work stayed local.'),
  study('retry-limits', 'reliability', 'When should an agent stop retrying?',
    'An incomplete request and a repeated failure call for different interventions. Here is how to tell them apart in a run log.', 0,
    'For a rejected payload, inspect the missing field or reported length first. If the circuit opened, compare the last two calls and change the input or strategy before trying again.'),
  ...ENGINEERING_NOTES.map(note => {
    const [topic, intro, headings, takeaway] = guides[note.id]
    return { ...note, topic, intro, takeaway, sections:note.points.map((text,i) => [headings[i], text]) }
  }),
]

export const pages = [
  { path:'blog/', title:'Engineering blog', description:'Field notes from Origo Labs on building, testing and running Indra locally.' },
  ...topics.map(([topic,title,description]) => ({ path:'blog/topic/'+topic+'/', topic,title,description })),
  ...posts.map(post => ({ path:'blog/'+post.id+'/', post, title:post.title, description:post.excerpt })),
]

export function Blog({ page, css, site }) {
  const { post, topic, title, description, path } = page
  const root = '../'.repeat(path.split('/').length-1)
  const blog = root+'blog/'
  const url = site && new URL(path,site).href
  const label = id => topics.find(([slug]) => slug === id)[1]
  const list = posts.filter(item => (!topic || topic === item.topic) && (!post || (item.topic === post.topic && item !== post)))
  const schema = {
    '@context':'https://schema.org', '@type':post ? 'BlogPosting' : topic ? 'CollectionPage' : 'Blog',
    headline:title, description, url, publisher:{'@type':'Organization',name:'Origo Labs'},
    articleSection:post && label(post.topic),
  }
  return <html lang="en">
    <head>
      <meta charSet="utf-8"/>
      <meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>{title+' | Indra by Origo Labs'}</title>
      <meta name="description" content={description}/>
      <meta property="og:title" content={title}/>
      <meta property="og:description" content={description}/>
      <meta property="og:type" content={post ? 'article' : 'website'}/>
      {url && <link rel="canonical" href={url}/>}
      <link rel="icon" href={root+'indra.svg'}/>
      <link rel="stylesheet" href={css}/>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=TASA+Orbiter:wght@400..800&display=swap"/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replaceAll('<','\\u003c')}}/>
    </head>
    <body className="journal">
      {post && <div className="reading-progress" aria-hidden="true"/>}
      <header><a href={root}><img src={root+'indra.svg'} alt="" width="32" height="32"/> Indra</a>
        <a href={blog}>Blog</a><a href={root+'#download'}>Get Indra ↗</a></header>
      <main>
        <div className="journal-intro">
          <small>{post ? <a href={blog+'topic/'+post.topic+'/'}>← {label(post.topic)}</a> : 'Origo Labs / Indra'}</small>
          <h1>{title}<em>.</em></h1>
          <p>{description}</p>
          {post && <div className="byline">{post.author} · {post.date}</div>}
        </div>
        {post ? <>
          <article>
            {post.intro && <p>{post.intro}</p>}
            {post.sections.map(([heading,text]) => <section key={heading}><h2>{heading}</h2><p>{text}</p></section>)}
            <aside><small>What to check</small><p>{post.takeaway}</p></aside>
            <a href={post.sourceLink || root+'#recorded-run'}>{post.source || 'Read the source documentation'} ↗</a>
          </article>
          <h2>Keep reading</h2>
        </> : <nav aria-label="Blog topics">
          {[[null,'All posts'],...topics].map(([id,name]) =>
            <a key={name} aria-current={(topic || null) === id ? 'page' : undefined} href={id ? blog+'topic/'+id+'/' : blog}>{name}</a>)}
        </nav>}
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
