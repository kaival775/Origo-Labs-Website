import React,{useEffect,useRef,useState} from 'react'

export function Opening(){
  return <div className="opening" aria-hidden="true">
    <div className="shutters">{[0,1,2,3,4].map(i=><i key={i} style={{'--i':i}}/>)}</div>
    <div className="signature">
      <div>{[...'INDRA'].map((letter,i)=><b key={letter} style={{'--i':i}}>{letter}</b>)}</div>
      <div className="mono">By Origo Labs<span>Windows / x64</span></div>
    </div>
  </div>
}

// Project a twisted, elliptical ribbon around a closed ring.
// The rear paths are drawn first so the front edge reads against the city.
function draw(ctx,size,time,x,y){
  const {sin,cos,PI}=Math
  const tilt=.56+sin(time*.41)*.27+y*.42
  const turn=-.45+sin(time*.32)*.32+x*.55
  const ct=cos(tilt),st=sin(tilt),cr=cos(turn),sr=sin(turn)
  ctx.clearRect(0,0,size,size)
  ctx.save()
  ctx.translate(size*.5,size*(.5+.022*sin(time*1.1)))
  ctx.scale(size/440,size/440)
  const strands=size<450?42:68
  for(let layer=0;layer<2;layer++){
    for(let j=0;j<strands;j++){
      const phase=2*PI*j/strands
      const wide=54*cos(phase),thin=19*sin(phase)
      ctx.beginPath()
      let pen=false
      for(let i=0;i<=160;i++){
        const a=i*PI/80
        const twist=2*a+time*.46
        const radius=132+wide*cos(twist)-thin*sin(twist)+9*sin(3*a+time*.52)
        const height=wide*sin(twist)+thin*cos(twist)+32*cos(3*a+time*.52)
        const u=radius*cos(a),v=radius*sin(a)*ct-height*st
        const depth=radius*sin(a)*st+height*ct
        if((depth>0)!==Boolean(layer)){pen=false;continue}
        const scale=850/(900-depth)
        const px=(u*cr-v*sr)*scale,py=(u*sr+v*cr)*scale
        if(pen)ctx.lineTo(px,py)
        else ctx.moveTo(px,py)
        pen=true
      }
      const light=(1+cos(phase*2+time*.8))*.5
      ctx.strokeStyle=layer?'#e1ff48':'#afff46'
      ctx.globalAlpha=(layer ? .33 : .13)+light**3*(layer ? .61 : .42)
      ctx.lineWidth=.65+light*.65
      ctx.stroke()
    }
  }
  ctx.restore()
}

export function Sculpture(){
  const ref=useRef(null)
  const [paused,setPaused]=useState(false)
  const elapsed=useRef(0)
  useEffect(()=>{
    const canvas=ref.current,hero=canvas.closest('section')
    const ctx=canvas.getContext('2d')
    if(!ctx)return
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let frame=0,last=0,visible=true,x=0,y=0,tx=0,ty=0
    function tick(now){
      frame=requestAnimationFrame(tick)
      if(now-last<32)return
      elapsed.current+=Math.min(now-last,60)/1000
      last=now
      x+=(tx-x)*.095
      y+=(ty-y)*.095
      draw(ctx,canvas.width,elapsed.current,x,y)
    }
    function sync(){
      cancelAnimationFrame(frame)
      if(!paused && !motion.matches && visible && !document.hidden)frame=requestAnimationFrame(tick)
    }
    function move(event){
      const rect=canvas.getBoundingClientRect()
      tx=Math.tanh((event.clientX-rect.left)/rect.width*2-1)
      ty=Math.tanh((event.clientY-rect.top)/rect.height*2-1)
    }
    function reset(){tx=ty=0}
    const resize=new ResizeObserver(()=>{
      canvas.width=canvas.height=Math.min(960,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)))
      draw(ctx,canvas.width,elapsed.current,x,y)
    })
    const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()})
    resize.observe(canvas)
    view.observe(canvas)
    hero.addEventListener('pointermove',move)
    hero.addEventListener('pointerleave',reset)
    document.addEventListener('visibilitychange',sync)
    motion.addEventListener('change',sync)
    return ()=>{
      cancelAnimationFrame(frame)
      resize.disconnect()
      view.disconnect()
      hero.removeEventListener('pointermove',move)
      hero.removeEventListener('pointerleave',reset)
      document.removeEventListener('visibilitychange',sync)
      motion.removeEventListener('change',sync)
    }
  },[paused])
  return <>
    <canvas className="sculpture" ref={ref} aria-hidden="true"/>
    <button className="motion-toggle mono" onClick={()=>setPaused(v=>!v)}
      aria-label={paused?'Resume animation':'Pause animation'}>{paused?'▶':'Ⅱ'}</button>
  </>
}
