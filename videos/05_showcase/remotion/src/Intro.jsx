import React from 'react';
import {AbsoluteFill, CanvasImage, staticFile} from 'remotion';
import {Video} from '@remotion/media';
import {Beat, Caption, Film, Laser, Screen, Surface, Title, Trace, TextOutline, ease, img, lerp, mono, textStyle, theme, useTime} from './visuals.jsx';

function Hook(){
  const t=useTime();
  const reveal=ease(t,.32,1.08);
  return <Surface chapter={0}>
    <div style={{position:'absolute',left:1040,top:144,width:750,height:750,borderRadius:'50%',background:'radial-gradient(circle,#e9da68 0%,#cdb44c 61%,#a28730 100%)',
      opacity:reveal,scale:lerp(.9,1,reveal),boxShadow:'0 0 100px #ffe16c21'}}>
      <CanvasImage src={img('vacuum')} style={{position:'absolute',left:141,top:87,width:460,height:492,rotate:(-12+17*ease(t,.4,8))+'deg',filter:'drop-shadow(22px 30px 24px #30260088)'}}/>
    </div>
    <svg width="1920" height="1080" style={{position:'absolute',inset:0}}>
      <Trace points={[[1246,761],[1326,761],[1326,797],[1526,797],[1507,784],[1526,797],[1507,810]]} at={2.35} duration={1.45} width={6} color="#28302a"/>
      <circle cx="1246" cy="761" r="7" fill="#28302a" opacity={ease(t,2.05,2.35)}/>
      <g opacity={ease(t,1.6,2.15)}>
        <rect x="1544" y="762" width="99" height="65" rx="13" fill="#202823"/>
        <path d="M1597 776L1581 798H1593L1589 813L1607 792H1594Z" fill="#f4df65"/>
      </g>
    </svg>
    <Title eyebrow="A beginner’s tour" x={85} y={245} size={104}>How does a robot<br/>vacuum <span style={{color:theme.yellow}}>get home?</span></Title>
    <div style={{position:'absolute',left:92,top:634,fontSize:37,color:theme.muted,opacity:ease(t,1.3,2.1)}}>Follow one machine through<br/>the Team DOOM materials.</div>
  </Surface>;
}

function Preview({name, title, file, size, footage}){
  const t=useTime();
  return <Surface chapter={0}>
    <div style={{position:'absolute',left:86,top:182,display:'grid',gap:20}}>
      {['Slides','Tutorial','Study guide','Test bank'].map(item=>
        <div key={item} style={{fontSize:38,color:name===item?theme.yellow:theme.muted,
          borderLeft:'5px solid '+(name===item?theme.yellow:'transparent'),padding:'9px 18px',fontWeight:name===item?800:400}}>{item}</div>)}
    </div>
    {footage?
      <div style={{position:'absolute',left:510,top:134,width:1306,height:735,borderRadius:16,overflow:'hidden'}}><Film name="tutorial" trim={1}/></div>
      :<Screen file={file} size={size} x={510} y={134} w={1306} h={735} fill camera={[size[0]/2,size[1]/2,1.05,0,3]}/>}
    <div style={{position:'absolute',left:510,top:885,fontSize:32,opacity:ease(t,.15,.6)}}>{title}</div>
  </Surface>;
}

function Camera(){
  const t=useTime();
  const p=ease(t,8.55,9.25);
  const box={left:lerp(0,86,p),top:lerp(0,560,p),width:lerp(1920,380,p),height:lerp(1080,214,p)};
  const tag=ease(t,.7,1.3)*(1-ease(t,7.6,8.3));
  return <>
    <div style={{position:'absolute',...box,overflow:'hidden',borderRadius:lerp(0,14,p),boxShadow:p>0?'0 0 0 2px '+theme.yellow+', 0 16px 40px #0009':'none',background:'#000'}}>
      <Video src={staticFile('cam.mp4')} trimBefore={Math.round(1.4*24)} muted objectFit="cover" style={{position:'absolute',width:'100%',height:'100%'}}/>
    </div>
    <div style={{position:'absolute',left:86,bottom:96,opacity:tag,translate:'0 '+(14*(1-tag))+'px',...textStyle}}>
      <span style={{...mono,fontSize:23,fontWeight:800,background:theme.yellow,color:theme.black,padding:'7px 12px'}}>Team DOOM</span>
      <div style={{marginTop:12,fontSize:44,fontWeight:760,textShadow:'0 2px 14px #000c'}}>Justin</div>
      <div style={{fontSize:26,color:theme.white,textShadow:'0 2px 12px #000c'}}>Hardware, Networks & Behaviorist AI</div>
    </div>
  </>;
}

export function Intro(){
  return <>
    <Beat title="Preview the slides" start={8.9} length={1.8}><Preview name="Slides" title="The robot is the example across all three units." file="slide3" size={[1600,900]}/></Beat>
    <Beat title="Preview the tutorials" start={10.7} length={1.8}><Preview name="Tutorial" title="See concepts illustrated step by step." footage/></Beat>
    <Beat title="Preview Castle Doom" start={12.5} length={1.8}><Preview name="Study guide" title="Explore the chapters in Castle Doom." file="map" size={[1400,830]}/></Beat>
    <Beat title="Preview the test bank" start={14.3} length={1.7}><Preview name="Test bank" title="Check what you understood." file="bank" size={[1400,830]}/></Beat>
    <Beat title="Camera introduction" length={16}><Camera/></Beat>
  </>;
}

export function Slides(){
  return <Surface chapter={1}>
    <Beat title="Body, voice and brain" length={2.5}>
      <Screen file="slide3" size={[1600,900]}><Laser x={59} y={86} width={929} height={71} at={.4} pointer={false}/></Screen>
    </Beat>
    <Beat title="Body: sensors and motors" start={2.5} length={6.5}>
      <Screen file="slide3" size={[1600,900]} camera={[310,353,1.42,.1,1.2]}>
        <TextOutline path="M 58 230 H 496 V 348 H 551 V 472 H 58 Z" at={.9} color="#296596"/>
      </Screen>
    </Beat>
    <Beat title="Voice: the network" start={9} length={5.5}>
      <Screen file="slide3" size={[1600,900]} camera={[1280,355,1.45,.05,1.2]}>
        <TextOutline path="M 1065 230 H 1533 V 434 H 1065 V 337 L 1092 324 V 321 H 1065 Z" at={.6} color="#2f7549"/>
      </Screen>
    </Beat>
    <Beat title="Brain: how it decides" start={14.5} length={3.5}>
      <Screen file="slide3" size={[1600,900]} camera={[350,652,1.39,.05,1.1]}>
        <TextOutline path="M 57 515 H 485 V 756 H 57 Z" at={.7} color="#79499e"/>
      </Screen>
    </Beat>
  </Surface>;
}

const photoFrames=[
  {name:'SSD storage',sub:'The saved file',x:1030,color:'#95c6f3'},
  {name:'RAM',sub:'The working copy',x:98,color:'#f3c069'},
];
function PhotoGraphic({left,top,alternate=false,opacity=1}){
  return <div style={{position:'absolute',left,top,width:205,height:131,borderRadius:8,border:'7px solid #f4f3e5',opacity,
    background:alternate?'linear-gradient(145deg,#70a0bb 40%,#466253 41%,#7bb772 65%,#384f52 66%)':'linear-gradient(140deg,#6aa2c2 46%,#33685e 47%,#89bd78 67%,#31534a 68%)',boxShadow:'0 8px 20px #0007'}}>
    <div style={{position:'absolute',top:19,left:29,width:22,height:22,borderRadius:100,background:'#f5df6a'}}/>
  </div>;
}
function FileDemo(){
  const t=useTime();
  const both=ease(t,2.5,3.1)*(1-ease(t,4.5,4.9));
  const ssd=Math.max(ease(t,4.8,5.5),both), save=ease(t,7.3,8.0);
  const off=ease(t,8.4,8.75)*(1-ease(t,10.0,10.5)), survived=t>10.1;
  const ram=Math.max(ease(t,12.1,12.8),both,ease(t,17.6,18.2)), copy=ease(t,15.0,15.7), edit=ease(t,16.6,17.2);
  return <Surface chapter={2}>
    <Title eyebrow="Hardware tutorial" size={80}>Where did the photo go?</Title>
    {photoFrames.map(({name,sub,x,color})=>{
      const saved=x>300, p=saved?ssd:ram, photo=saved?save:copy;
      const label=saved?(survived?'Still there after power off':save>.5?'Photo saved to disk':'Keeps files when the power is off')
        :(copy>.5?(edit>.5?'Editing the working copy':'Photo open for editing'):'Holds what you are working on now');
      return <div key={name} style={{position:'absolute',left:x,top:310,width:792,height:560,padding:43,borderRadius:16,
        background:saved?'#203347':'#3b3021',border:'2px solid '+color,opacity:lerp(.52,1,p)}}>
        <div style={{...mono,fontSize:24,color}}>{name}</div>
        <div style={{fontSize:57,fontWeight:780,marginTop:14}}>{sub}</div>
        <PhotoGraphic left={82} top={229+22*(1-photo)} alternate={!saved&&edit>.5} opacity={photo}/>
        <div style={{position:'absolute',left:86,top:397,fontSize:33,opacity:p}}>{label}</div>
      </div>;
    })}
    <svg width="1920" height="1080" style={{position:'absolute',inset:0}}>
      <Trace points={[[1010,610],[956,610],[956,670],[910,670]]} at={14.4} duration={1.1} width={6} color={theme.mint}/>
      <path d="M921 658L908 670L921 682" fill="none" stroke={theme.mint} strokeWidth="6" opacity={ease(t,15.3,15.6)}/>
    </svg>
    <AbsoluteFill style={{background:'#050909',opacity:.74*off,display:'grid',placeItems:'center'}}>
      <div style={{...mono,fontSize:44,fontWeight:800,color:theme.white}}>Power off</div>
    </AbsoluteFill>
  </Surface>;
}

export function Tutorial(){
  return <>
    <Beat title="RAM and SSD animation" length={19}><FileDemo/></Beat>
    <Beat title="Same colours in the tutorial videos" start={19} length={4.5}>
      <Surface chapter={2}>
        <div style={{position:'absolute',left:80,top:117,width:1760,height:848,overflow:'hidden',borderRadius:16,boxShadow:'0 0 0 1px #59706870, 0 22px 60px #0007'}}><Film name="tutorial"/></div>
        <Caption at={.3} text="Blue is storage, amber is memory, in every tutorial."/>
      </Surface>
    </Beat>
  </>;
}
