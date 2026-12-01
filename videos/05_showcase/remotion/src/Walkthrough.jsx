import React from 'react';
import {CanvasImage} from 'remotion';
import {Beat, Caption, Click, Film, Laser, Screen, Surface, Title, Trace, ease, img, lerp, mono, theme, useTime} from './visuals.jsx';

export function Guide(){
  return <Surface chapter={3}>
    <Beat title="Open the campaign" length={5.4}>
      <Screen file="castle" size={[1400,830]} camera={[500,656,1.26,.3,2]}>
        <Laser x={370} y={641} width={251} height={57} at={3.4} label="Begin campaign" click/>
      </Screen>
      <Click at={3.88}/>
    </Beat>
    <Beat title="Pick Mission 1" start={5.4} length={5.8}>
      <Screen file="map" size={[1400,830]} camera={[202,300,1.32,.3,1.6]}>
        <Laser x={22} y={239} width={299} height={52} at={4.5} label="Mission 1" click/>
      </Screen>
      <Click at={4.98}/>
    </Beat>
    <Beat title="Open Inside a computer" start={11.2} length={2}>
      <Screen file="mission" size={[1400,830]} camera={[494,271,1.21,0,1.2]}>
        <Laser x={119} y={221} width={509} height={69} at={.4} pointer={false}/>
      </Screen>
    </Beat>
    <Beat title="Read the mission objectives" start={13.2} length={1.8}>
      <Screen file="mission-objectives" size={[846,298]} x={120} y={224} w={1680} h={656} camera={[423,147,1.03,0,1.8]}>
        <Laser x={18} y={15} width={282} height={37} at={.3} pointer={false} color={theme.mint}/>
      </Screen>
    </Beat>
    <Beat title="Guardian appears and fights" start={15} length={8}>
      <div style={{position:'absolute',left:80,top:117,width:1760,height:848,overflow:'hidden',borderRadius:16}}><Film name="fight" trim={.4}/></div>
    </Beat>
    <Beat title="Answer the guardian question" start={23} length={4.2}>
      <Screen file="fightquestion" size={[1280,720]} camera={[649,454,1.20,0,1.2]}>
        <Laser x={269} y={325} width={727} height={85} at={.3} pointer={false}/>
        <Laser x={284} y={613} width={715} height={68} at={2.6} click color={theme.mint}/>
      </Screen>
      <Click at={3.08}/>
    </Beat>
    <Beat title="Perfect dodge and feedback" start={27.2} length={3.3}>
      <Screen file="dodge" size={[1280,720]} camera={[648,493,1.2,0,1.2]}>
        <Laser x={332} y={212} width={609} height={70} at={.25} pointer={false} color={theme.yellow}/>
        <Laser x={283} y={514} width={713} height={115} at={1.0} pointer={false} color={theme.mint}/>
      </Screen>
      <Caption at={1.1} text="Correct answer → dodge the attack"/>
    </Beat>
  </Surface>;
}

function RuleFlow(){
  const t=useTime();
  return <Surface chapter={4}>
    <Title eyebrow="TF17 · Why the answer is false" size={77}>A rule can send it home</Title>
    <div style={{position:'absolute',left:100,top:350,width:697,height:286,border:'2px solid #d7a15d',borderRadius:15,background:'#35291e',padding:40,opacity:ease(t,.2,.8)}}>
      <div style={{...mono,fontSize:25,color:'#e9b776'}}>IF</div><div style={{fontSize:66,fontWeight:720,marginTop:17}}>Battery is low</div>
      <div style={{width:210,height:33,border:'3px solid #e9b776',borderRadius:5,marginTop:24,padding:4}}><div style={{width:50,height:19,background:'#e9b776'}}/></div>
    </div>
    <div style={{position:'absolute',left:1090,top:350,width:697,height:286,border:'2px solid #85d5ae',borderRadius:15,background:'#20382f',padding:40,opacity:ease(t,2.35,3)}}>
      <div style={{...mono,fontSize:25,color:theme.mint}}>THEN</div><div style={{fontSize:66,fontWeight:720,marginTop:17}}>Return to dock</div>
    </div>
    <svg width="1920" height="1080" style={{position:'absolute',inset:0}}>
      <Trace points={[[820,497],[1060,497],[1031,476],[1060,497],[1031,518]]} at={1.15} duration={1.25} width={7}/>
    </svg>
    <div style={{position:'absolute',left:100,top:744,fontSize:42,color:theme.muted,opacity:ease(t,2.7,3.3)}}>The programmer can write that instruction in advance.</div>
  </Surface>;
}

export function Bank(){
  return <>
    <Surface chapter={4}>
      <Beat title="Browse 46 test questions" length={6}>
        <Screen file="bank" size={[1400,830]} camera={[703,317,1.25,.2,1.3]}>
          <Laser x={244} y={120} width={575} height={46} at={1.0} pointer={false}/>
          <Laser x={235} y={383} width={90} height={38} at={3.9} pointer={false} color={theme.mint}/>
        </Screen>
      </Beat>
      <Beat title="Find TF17" start={6} length={2}>
        <Screen file="bank-scroll" size={[1440,900]} camera={[698,457,1.35,0,.9]}>
          <Laser x={243} y={342} width={955} height={212} at={.35} pointer={false}/>
        </Screen>
      </Beat>
      <Beat title="Read the vacuum question and select False" start={8} length={7}>
        <Screen file="question" size={[948,205]} x={130} y={320} w={1660} h={390} camera={[475,103,1.05,0,6]}>
          <Laser x={16} y={72} width={595} height={33} at={.3} pointer={false}/>
          <Laser x={99} y={112} width={81} height={45} at={4.9} click/>
        </Screen>
        <Title eyebrow="Test bank · TF17" y={145} size={65}>Did the vacuum learn?</Title>
        <Click at={5.38}/>
      </Beat>
      <Beat title="Read the answer explanation" start={15} length={5.2}>
        <Screen file="answer" size={[948,293]} x={130} y={221} w={1660} h={652} camera={[475,198,1.04,1,4]}>
          <Laser x={17} y={171} width={904} height={80} at={.5} label="Read the feedback" color={theme.mint} pointer={false}/>
        </Screen>
      </Beat>
    </Surface>
    <Beat title="Visualize the fixed rule" start={20.2} length={4.2}><RuleFlow/></Beat>
  </>;
}

function GridRoute(){
  const t=useTime();
  const cells=[['Start','(0,0)'],['Dirt','+5'],['Wall','Blocked'],['Dock','+10']];
  const n=t<1.5?0:t<2.9?1:3;
  const reward=ease(t,5.3,5.8);
  return <Surface chapter={5}>
    <Title eyebrow="After training" size={75}>Read the arrows</Title>
    <div style={{position:'absolute',left:104,top:344,width:617,fontSize:44,lineHeight:1.4,fontWeight:620}}>
      <div style={{opacity:ease(t,.1,.6),borderLeft:'5px solid '+theme.yellow,paddingLeft:23}}>Start in the top-left.</div>
      <div style={{opacity:ease(t,1.0,1.5),borderLeft:'5px solid '+theme.yellow,paddingLeft:23,marginTop:29}}>Go right to collect dirt.</div>
      <div style={{opacity:ease(t,2.2,2.7),borderLeft:'5px solid '+theme.mint,paddingLeft:23,marginTop:29}}>Go down to reach the dock.</div>
      <div style={{opacity:ease(t,10.8,11.4),color:theme.mint,fontSize:36,marginTop:44}}>Learned from rewards, not a written rule.</div>
    </div>
    <div style={{position:'absolute',left:760,top:246,display:'grid',gridTemplateColumns:'410px 410px',gap:22}}>
      {cells.map(([label,value],i)=><div key={label} style={{height:270,padding:'45px 42px',borderRadius:14,border:'3px solid '+(i===3&&reward>0?theme.mint:n===i?theme.yellow:theme.line),
        boxShadow:i===3?`0 0 ${50*reward}px ${theme.mint}55`:'none',
        background:i===2?'repeating-linear-gradient(135deg,#293230 0px,#293230 12px,#242b2b 12px,#242b2b 24px)':'#233631'}}>
        <div style={{fontSize:53,fontWeight:700}}>{label}</div>
        <div style={{...mono,marginTop:13,fontSize:26,color:i===3?theme.mint:theme.muted}}>{i===3&&reward>.5?'+10 reward':value}</div>
      </div>)}
    </div>
    <svg width="1920" height="1080" style={{position:'absolute',inset:0}}>
      <Trace points={[[973,451],[1400,451]]} at={1.2} duration={.8}/>
      <circle cx="973" cy="451" r="10" fill={theme.yellow} opacity={ease(t,.9,1.2)}/>
      <path d="M 1381 437 L 1400 451 L 1381 465" fill="none" stroke={theme.yellow} strokeWidth="8" strokeLinecap="round"
        opacity={ease(t,1.9,2.05)*(1-ease(t,2.2,2.4))}/>
      <Trace points={[[1400,451],[1400,740],[1385,719],[1400,740],[1415,719]]} at={2.3} duration={.8} color={theme.mint}/>
    </svg>
  </Surface>;
}

export function Armoury(){
  return <>
    <Surface chapter={5}>
      <Beat title="Find the Q-learning rig" length={5}>
        <Screen file="rig-zero" size={[1132,609]} camera={[401,257,1.09,.2,1.6]}>
          <Laser x={21} y={53} width={425} height={38} at={.6} pointer={false}/>
          <Laser x={24} y={177} width={562} height={353} at={3.2} pointer={false} color={theme.mint}/>
        </Screen>
      </Beat>
      <Beat title="Wander at first" start={5} length={2.6}>
        <Screen file="rig-step" size={[1132,629]} camera={[183,381,1.25,0,1.2]}>
          <Laser x={30} y={177} width={550} height={344} at={.5} pointer={false} color={theme.mint}/>
        </Screen>
        <Caption at={.7} text="At first, it wanders and gets feedback."/>
      </Beat>
      <Beat title="Select Train 100" start={7.6} length={1.8}>
        <Screen file="rig-zero" size={[1132,609]} camera={[977,79,1.55,0,.5]}>
          <Laser x={914} y={20} width={117} height={40} at={.45} label="Train 100" side="below" click/>
        </Screen>
        <Click at={.93}/>
      </Beat>
      <Beat title="Watch training" start={9.4} length={2.1}>
        <div style={{position:'absolute',left:80,top:117,width:1760,height:848,overflow:'hidden',borderRadius:16}}><Film name="train" trim={1.1}/></div>
        <Caption at={.3} text="100 training episodes update the values for each move."/>
      </Beat>
      <Beat title="Compare the learned values" start={11.5} length={1.5}>
        <Screen file="rig-trained" size={[1132,649]} camera={[881,327,1.35,0,.8]}>
          <Laser x={597} y={263} width={508} height={126} at={.2} label="Updated action values" side="below" pointer={false} color={theme.mint}/>
        </Screen>
      </Beat>
    </Surface>
    <Beat title="Trace the learned route" start={13} length={15.2}><GridRoute/></Beat>
  </>;
}

export function StartHere(){
  const t=useTime();
  const steps=[
    [3.0,'Open Lexue → Learning Center','Find the DOOM thread and its Stage 2 Complete Release reply.'],
    [5.6,'Download and extract the ZIP','DOOM_Stage2_StudyGuide_TestBank_V1.zip'],
    [10.5,'Open the guide and choose Mission 1','Open DOOM_Stage2_Study_Guide_Interactive.html in Chrome or Edge.'],
  ];
  return <Surface chapter={6}>
    <Title eyebrow="Hardware, Networks & Behaviorist AI" size={97}>Start with Mission 1</Title>
    <div style={{position:'absolute',left:106,top:320,width:1190}}>
      {steps.map(([at,label,detail],i)=>{
        const p=ease(t,at,at+.63);
        return <div key={label} style={{display:'flex',alignItems:'center',gap:28,borderBottom:'1px solid '+theme.line,
          opacity:p,translate:'0 '+(17*(1-p))+'px',minHeight:162,padding:'20px 0'}}>
          <span style={{...mono,display:'grid',placeItems:'center',fontSize:28,borderRadius:50,width:53,height:53,flexShrink:0,background:theme.yellow,color:theme.black,fontWeight:800}}>{i+1}</span>
          <div><div style={{fontSize:43,fontWeight:760}}>{label}</div><div style={{fontSize:29,marginTop:7,color:theme.muted}}>{detail}</div></div>
        </div>;
      })}
    </div>
    <div style={{position:'absolute',left:1290,top:321,width:520,textAlign:'center',opacity:ease(t,.25,.9)}}>
      <CanvasImage src={img('lexue-qr')} style={{width:360,height:360}}/>
      <div style={{fontSize:29,marginTop:16,color:theme.muted}}>Scan for the DOOM thread</div>
      <div style={{fontFamily:'Consolas, monospace',fontSize:26,marginTop:12,color:theme.yellow,lineHeight:1.35}}>
        lexue.bit.edu.cn/<br/>mod/forum/discuss.php?d=280875
      </div>
    </div>
    <div style={{position:'absolute',left:188,top:854,color:theme.mint,fontSize:28,opacity:ease(t,13.4,14.1)}}>The extracted guide works offline.</div>
  </Surface>;
}
