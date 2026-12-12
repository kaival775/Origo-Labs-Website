import React, {useEffect,useRef,useState} from 'react'
import {Opening,Sculpture} from './Motion.jsx'

export const repo='https://github.com/Artyfowl1710/indra_Origo-Labs'
export const tag='v1.8.0-rc.1'
const source=repo+'/tree/'+tag
const guide=repo+'/blob/'+tag+'/docs/handbook/'
const film=repo+'/releases/download/'+tag+'/Indra-real-footage-3min.mp4'
const sections=['Overview','Product tour','Workflows','Recorded run','Origo Labs','Questions','Download']
const tour=[
  ['projects','Project access','Grant access to a specific folder. Review proposed actions and decide which changes to allow.'],
  ['knowledge','Local knowledge','Index a collection of project files on your PC. Refresh the index after editing the originals.'],
  ['retrieval','Source review','Ask a question across documents. Compare the retrieved passages with the answer before you share it.'],
  ['routing','Model routing','Choose a local endpoint such as Ollama, llama.cpp or vLLM, or configure a hosted provider with your own credentials.'],
  ['artifacts','File previews','Review generated files in the workbench before handing a report or presentation to a colleague.'],
  ['voice-teal','Voice controls','Explore conversation mode and microphone settings. Voice availability depends on your setup.']
]
export const questions=[
  ['What is Indra by Origo Labs?','Indra is an open-source AI workstation for Windows x64. Teams can search project documents, review proposed actions and inspect the files and test results a task produces.'],
  ['Can I use Indra offline?','Yes, with a local model server, downloaded weights and the required runtimes. Hosted models and online connectors need internet access.'],
  ['Do my documents stay on my PC?','Indra can index documents locally. If you choose a hosted model, excerpts included in the request leave your computer. Use a local model and keep online connectors off for offline work.'],
  ['Can Indra change my files?','Yes. You choose a project folder and review actions according to your permission settings. Approved changes can affect real files. Start with a copy of the sample project.'],
  ['What does Indra cost?','The Indra integration is open source under the MIT license. Hosted providers may charge for usage. You supply the hardware for local models.'],
  ['Can I connect my phone?','Telegram and WhatsApp are optional and require your own accounts and setup. The handbook covers pairing and access controls.'],
  ['What comes with the installer?','The Windows x64 installer bundles Python, Node and the desktop runtime. Offline document retrieval also needs the Microsoft Visual C++ v14 x64 runtime. Model weights are separate.']
]
const workflows=[
  ['Operations','Which policy applies?','Compare the current refund policy with a customer note. Cite both sources and flag anything that conflicts.','Index the relevant documents. Check each citation against the original before replying.','knowledge'],
  ['Developers','What broke at checkout?','Run the checkout tests, explain the failures and propose a minimal fix. Leave the original tests intact.','Review the proposed edits, rerun the checks and inspect the resulting files. Command execution depends on your setup and permissions.','projects'],
  ['Team leads','What changed this week?','Draft a handoff from these project notes. Separate decisions, open questions and owners. Flag missing names.','Review the draft against the notes, then inspect the generated file before sending it to your team.','artifacts']
]
function Brand(){
  return <a href="#overview" className="brand flex items-center"><img width="25" height="25" src="./mark.svg" alt=""/>INDRA</a>
}
function Label({n,children}){
  return <div className="label mono"><span>[0{n}]</span> {children}<i aria-hidden="true">_</i></div>
}
function Link({href,children}){
  return <a className="action inline-flex justify-between items-center" href={href}>{children}<b aria-hidden="true">↗</b></a>
}
function Tour(){
  const [active,set]=useState(0)
  const [file,title]=tour[active]
  const zoom=useRef(null)
  const touch=useRef(null)
  const advance=step=>set(i=>(i+step+tour.length)%tour.length)
  function finishSwipe(event){
    const start=touch.current
    touch.current=null
    if(!start || event.touches.length)return
    const end=event.changedTouches[0]
    const dx=end.clientX-start.clientX
    if(Math.abs(dx)>50 && Math.abs(dx)>2*Math.abs(end.clientY-start.clientY)){
      advance(dx<0?1:-1)
    }
  }
  return <section id="product-tour">
    <Label n={2}>Product tour</Label><h2>Inside Indra.</h2>
    <div className="tour grid lg:grid-cols-3 items-start">
      <div className="topics">{tour.map(([id,name,desc],i)=><div className="topic" key={id}>
        <button className="flex justify-between w-full text-left" aria-pressed={i===active} onClick={()=>set(i)}><small>0{i+1}</small>{name}<span aria-hidden="true">↗</span></button>
        <p hidden={active!==i}>{desc}</p>
      </div>)}</div>
      <figure className="lg:col-span-2">
        <button className="block w-full cursor-zoom-in frame"
          onTouchStart={e=>{touch.current=e.touches.length===1?e.touches[0]:null}}
          onTouchEnd={finishSwipe} onTouchCancel={()=>{touch.current=null}}
          onClick={()=>zoom.current.showModal()} aria-label={'Enlarge '+title}>
          <img key={file} className="shot" src={'./'+file+'.webp'} alt={'Indra · '+title}/>
        </button>
        <figcaption className="flex justify-between items-center mono">
          <span aria-live="polite">0{active+1} / 06 · {title}<span className="sr-only">{tour[active][2]}</span></span>
          <div><button aria-label="Previous screenshot" onClick={()=>advance(-1)}>←</button><button aria-label="Next screenshot" onClick={()=>advance(1)}>→</button><button aria-label="Expand screenshot" onClick={()=>zoom.current.showModal()}>⛶</button></div>
        </figcaption>
      </figure>
    </div>
    <dialog ref={zoom} aria-label={title}><button onClick={()=>zoom.current.close()}>Close ×</button><img src={'./'+file+'.webp'} alt={title}/><a href={'./'+file+'.webp'}>Open full resolution ↗</a></dialog>
  </section>
}
function Workflows(){
  const [choice,select]=useState(0)
  const [,heading,prompt,review,file]=workflows[choice]
  return <section id="workflows">
    <Label n={3}>Workflows</Label><h2>Bring a real task.</h2>
    <div className="choices flex flex-wrap">{workflows.map(([team],i)=><button key={team} aria-pressed={choice===i} onClick={()=>select(i)}>{team}</button>)}</div>
    <div aria-live="polite"><div key={file} className="brief grid md:grid-cols-2 gap-8 items-center">
      <div><h3>{heading}</h3><small>Example prompt</small><blockquote>“{prompt}”</blockquote><p>{review}</p></div>
      <img loading="lazy" className="shot" src={'./'+file+'.webp'} alt={'Indra workspace for '+workflows[choice][0]}/>
    </div></div>
  </section>
}
function Hero(){
  const demo=useRef(null)
  function play(){
    demo.current.showModal()
    const video=demo.current.querySelector('video')
    video.currentTime=0
    video.play().catch(()=>{})
  }
  return <>
    <section id="overview">
      <div className="city"><img fetchPriority="high" src="./city-poster.webp" alt=""/></div>
      <Sculpture/>
      <div className="hero-copy">
        <Label n={1}>Local-first AI workstation</Label>
        <h1><span>AI for your files. </span><span>[You decide] </span><span>what changes.</span></h1>
        <p><strong>Indra by Origo Labs</strong> is an open-source AI workstation for Windows. Search project documents, check sources and approve changes with a local or hosted model.</p>
        <div className="actions flex items-center flex-wrap"><Link href="#download">Get Indra for Windows</Link><a href="#product-tour">Explore the product ↓</a></div>
      </div>
      <button className="play mono flex items-center text-left" onClick={play}><b aria-hidden="true">▶</b><span>Voice preview<br/><em>00:08 / Silent</em></span></button>
      <div className="status mono flex justify-between"><span>Windows x64 &nbsp; / &nbsp; {tag}</span><a href={repo}>Open source · GitHub ↗</a></div>
    </section>
    <dialog ref={demo} aria-label="Indra demo" onClose={()=>demo.current.querySelector('video').pause()}>
      <button onClick={()=>demo.current.close()}>Close ×</button>
      <video controls muted playsInline preload="none" poster="./voice-teal.webp" src="./voice-interface-real.mp4"/>
      <p>Voice interface · 8-second silent preview</p>
      <Link href={film}>Full checkout demo · MP4</Link>
    </dialog>
  </>
}
export default function App(){
  const menu=useRef(null)
  useEffect(()=>{
    if(!window.IntersectionObserver)return
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('shown');observer.unobserve(entry.target)}
    }))
    document.querySelectorAll('h2,.brief,.evidence,.tour,.row').forEach(h=>observer.observe(h))
    return ()=>observer.disconnect()
  },[])
  return <>
    <a className="skip" href="#product-tour">Skip to product tour</a>
    <Opening/>
    <header className="flex justify-between items-center"><Brand/><span className="mono hidden md:block">By Origo Labs</span>
      <div className="hidden lg:flex gap-9"><a href="#product-tour">Product tour</a><a href="#workflows">Workflows</a><a href="#questions">FAQ</a></div>
      <a className="get" href="#download">Download ↓</a>
      <button className="menu mono" onClick={()=>menu.current.showModal()} aria-haspopup="dialog">☰ &nbsp; Menu</button>
    </header>
    <dialog ref={menu} className="drawer" aria-label="Navigation">
      <button onClick={()=>menu.current.close()}>Close ×</button>
      <nav>{sections.map((s,i)=><a key={s} href={'#'+s.toLowerCase().replace(' ','-')} onClick={()=>menu.current.close()}><small>[0{i+1}]</small> {s}</a>)}</nav>
    </dialog>
    <noscript><p>Interactive previews require JavaScript. <a href={guide+'evidence.md'}>Browse the screenshot gallery ↗</a></p></noscript>
    <main>
      <Hero/><Tour/><Workflows/>
      <section id="recorded-run">
        <Label n={4}>Recorded run / Atlas Checkout</Label><h2>From bug to fix.</h2>
        <div className="evidence grid md:grid-cols-2 gap-10 items-center">
          <a href="./real-tests.webp"><img loading="lazy" className="shot" src="./real-tests.webp" alt="Recorded test output from the checkout exercise"/><small>Inspect test output ↗</small></a>
          <div><h3>3 failing tests → 12 passing</h3><p>The fictional checkout project started with eight tests and two defects. The recording shows the repaired version with regression tests added. You can rerun the checks yourself.</p>
          <Link href={film}>Watch the 3-minute demo</Link>
          <div className="links"><a href={source+'/examples/atlas-checkout'}>Starter files ↗</a><a href={source+'/examples/recorded-run'}>Completed run ↗</a></div></div>
        </div>
      </section>
      <section id="origo-labs">
        <Label n={5}>Origo Labs</Label><h2>Built in the open.</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div><p>We built Indra on Nous Research’s Hermes agent framework. You can follow a task from the first permission request to the changed files and signed event records.</p><p>Testing Indra on another Windows PC? Tell us which model you used and where you got stuck. Leave private files and credentials out of public reports.</p></div>
          <div>{[['Explore the source',repo],['Meet the contributors',repo+'/graphs/contributors'],['Report an issue',repo+'/issues'],['Check the evidence',guide+'evidence.md'],['Read the project credits',source+'/NOTICE.md']].map(([name,url])=><a className="row flex justify-between" key={name} href={url}>{name}<span>↗</span></a>)}</div>
        </div>
      </section>
      <section id="questions"><Label n={6}>Questions</Label><h2>Before you install.</h2>
        {questions.map(([q,a])=><details className="row" key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <section id="download"><Label n={7}>Windows x64 / {tag}</Label><h2>Try Indra on your PC.</h2>
        <div className="grid md:grid-cols-2 gap-10">
          <div><p>This release candidate is unsigned. Check the installer against SHA256SUMS.txt before running it. Validation on a second Windows PC is still pending.</p>
          <Link href={repo+'/releases/tag/'+tag}>Windows release & checksums</Link></div>
          <ol>{[['Install the desktop app','installation'],['Connect your model','providers'],['Try the checkout walkthrough','judges']].map(([text,page],i)=><li key={page}><a className="row flex items-center gap-4" href={guide+page+'.md'}><small>0{i+1}</small>{text} ↗</a></li>)}</ol>
        </div>
      </section>
    </main>
    <footer className="flex flex-wrap gap-6 items-center justify-between mono"><Brand/>Origo Labs <a href="https://Artyfowl1710.github.io/indra_Origo-Labs/">Handbook ↗</a><a href={source+'/SECURITY.md'}>Security ↗</a><a href="#overview">Back to top ↑</a></footer>
  </>
}

