import React from 'react';
import {AbsoluteFill, CanvasImage, Easing, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Video} from '@remotion/media';
import {Html5Audio} from 'remotion';

export const theme = {black:'#101616', panel:'#192324', white:'#f6f3e8', muted:'#bbc9c4', yellow:'#f4df65', mint:'#95efc4', line:'#3d514c'};
export const chapters = ['Intro', 'Slides', 'Tutorial', 'Study guide', 'Test bank', 'Armoury', 'Start here'];
const smooth = Easing.bezier(.22,.61,.36,1);
export const lerp = (a,b,p) => a + (b-a)*p;
export const useTime = () => useCurrentFrame() / useVideoConfig().fps;
export const ease = (t, start, end) => interpolate(t,[start,end],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:smooth});
export const textStyle = {fontFamily:'"Segoe UI", Arial, sans-serif', color:theme.white};
export const mono = {fontFamily:'Consolas, monospace', letterSpacing:2, textTransform:'uppercase'};
export const img = name => staticFile(name+'.png');

export function Beat({title, start=0, length, children}) {
  const {fps} = useVideoConfig();
  return <Sequence name={title} from={Math.round(start*fps)} durationInFrames={Math.round(length*fps)} premountFor={fps}>{children}</Sequence>;
}

export function Click({at}) {
  const {fps} = useVideoConfig();
  return <Sequence name="Pointer click" from={Math.round(at*fps)} durationInFrames={2} layout="none" premountFor={fps}><Html5Audio src={staticFile('click.wav')} volume={.43}/></Sequence>;
}

export function Film({name, trim=0, style={}, speed=1}) {
  const {fps} = useVideoConfig();
  return <Video src={staticFile(name+'.mp4')} trimBefore={trim*fps} playbackRate={speed} premountFor={fps} muted objectFit="cover"
    style={{position:'absolute',width:'100%',height:'100%',...style}}/>;
}

export function Surface({chapter, children}) {
  return <AbsoluteFill style={{...textStyle,background:'radial-gradient(ellipse at 80% 10%, #23312e, #101616 70%)'}}>
    {children}
    <div style={{position:'absolute',left:82,right:82,top:42,display:'flex',alignItems:'center',gap:20}}>
      <span style={{...mono,fontSize:23,fontWeight:800,background:theme.yellow,color:theme.black,padding:'7px 12px'}}>Team DOOM</span>
      <span style={{fontSize:24,color:theme.muted}}>Hardware, Networks & Behaviorist AI</span>
    </div>
    <div style={{position:'absolute',left:82,right:82,bottom:34,display:'flex',justifyContent:'space-between',borderTop:'1px solid #465952',paddingTop:14}}>
      {chapters.map((c,i)=><span key={c} style={{...mono,fontSize:19,color:i===chapter?theme.yellow:theme.muted,fontWeight:i===chapter?800:400}}>
        {i===chapter?'● ':''}{c}
      </span>)}
    </div>
  </AbsoluteFill>;
}

export function Title({eyebrow, children, x=96,y=132,size=72}) {
  const t=useTime(), p=ease(t,0,.55);
  return <div style={{position:'absolute',left:x,top:y,opacity:p,translate:'0 '+(18*(1-p))+'px'}}>
    {eyebrow&&<div style={{...mono,fontSize:23,color:theme.yellow,marginBottom:15}}>{eyebrow}</div>}
    <div style={{fontSize:size,letterSpacing:-size*.046,fontWeight:740,lineHeight:1.02}}>{children}</div>
  </div>;
}

export function Laser({x,y,width,height,at=1,label, side='above',click=false,color=theme.yellow,pointer=true}) {
  const t=useTime();
  const p=ease(t,at,at+.45), travel=ease(t,at-.65,at+.25);
  const impact=at+.48, radius=ease(t,impact,impact+.57), pulse=t>=impact&&radius<1;
  const tx=x+width*(click ? .56 : .78),ty=y+height*(click ? .53 : .78);
  const cx=tx+(1-travel)*75,cy=ty+(1-travel)*80;
  const labelWidth=label ? label.length*13+30 : 0;
  const lx=Math.max(4,Math.min(x,1900-labelWidth));
  return <>
    <rect x={x} y={y} width={width} height={height} rx="9" fill={color} fillOpacity={.08*p}
      stroke={color} strokeWidth="4" pathLength="1" strokeDasharray={`${p} 1`} opacity={p}/>
    {label&&<g opacity={ease(t,at+.2,at+.55)} transform={`translate(${lx} ${side==='below'?y+height+10:y-44})`}>
      <rect width={labelWidth} height="35" fill={color} rx="5"/>
      <text x="13" y="24" fill={theme.black} fontSize="20" fontWeight="750">{label}</text>
    </g>}
    {pointer&&<g transform={`translate(${cx} ${cy})`} opacity={ease(t,at-.52,at-.28)*(1-ease(t,impact+1.1,impact+1.7))}>
      <path d="M0 0 L8 27 L14 17 L27 15 Z" fill="#fff" stroke="#0a1211" strokeWidth="2.4"/>
    </g>}
    {click&&pulse&&<circle cx={tx} cy={ty} r={7+20*radius} fill="none" stroke={color} strokeWidth="3" opacity={1-radius}/>}
  </>;
}

export function Screen({file, size, camera, children, x=80,y=117,w=1760,h=848, fill=false}) {
  const t=useTime();
  const [sw,sh]=size;
  const fit= (fill?Math.max:Math.min)(w/sw,h/sh);
  const [zx,zy,zoom,when=0,over=1.4]=camera||[sw/2,sh/2,1.045,0,7];
  const p=ease(t,when,when+over);
  const scale=fit*lerp(1,zoom,p);
  const frameOffset=(dest,src,anchor)=>{
    const shift=dest/2-lerp(src/2,anchor,p)*scale;
    return src*scale>dest ? Math.max(dest-src*scale,Math.min(0,shift)) : (dest-src*scale)/2;
  };
  const dx=frameOffset(w,sw,zx),dy=frameOffset(h,sh,zy);
  return <div style={{position:'absolute',left:x,top:y,width:w,height:h,overflow:'hidden',borderRadius:16,background:'#111b1c',boxShadow:'0 0 0 1px #59706870, 0 22px 60px #0007'}}>
    <div style={{position:'absolute',width:sw,height:sh,left:dx,top:dy,transformOrigin:'top left',scale}}>
      <CanvasImage src={img(file)} style={{width:sw,height:sh}}/>
      {children&&<svg width={sw} height={sh} style={{position:'absolute',inset:0,overflow:'visible'}}>{children}</svg>}
    </div>
  </div>;
}

export function Caption({text, at=0, color=theme.yellow}) {
  const t=useTime(),p=ease(t,at,at+.38);
  return <div style={{position:'absolute',left:115,bottom:142,background:'#101818f5',borderLeft:'5px solid '+color,
    padding:'12px 23px',fontWeight:650,fontSize:29,boxShadow:'0 8px 24px #0008',opacity:p,translate:'0 '+(10*(1-p))+'px'}}>{text}</div>;
}

export function TextOutline({path, at, color}) {
  const p=ease(useTime(),at,at+.7);
  return <path d={path} fill={color} fillOpacity={.10*p} stroke={color} strokeWidth="4"
    strokeLinejoin="round" pathLength="1" strokeDasharray={p+' 1'} opacity={p}/>;
}

export function Trace({points, at=0, duration=1.5, color=theme.yellow,width=8}) {
  const t=useTime(),p=ease(t,at,at+duration);
  const path=points.map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ');
  return <path d={path} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round"
    pathLength="1" strokeDasharray={`${p} 1`} opacity={p===0?0:1}/>;
}
