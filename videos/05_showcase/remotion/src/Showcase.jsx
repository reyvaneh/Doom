import React from 'react';
import {AbsoluteFill, interpolate, staticFile, useVideoConfig} from 'remotion';
import {Html5Audio} from 'remotion';
import {Beat} from './visuals.jsx';
import {Intro, Slides, Tutorial} from './Intro.jsx';
import {Guide, Bank, Armoury, StartHere} from './Walkthrough.jsx';

// Pieces of the camera recording (seconds in the recording -> seconds in the showcase).
// The one gap is a one-second hold on the guardian-fight feedback before the test bank.
export const VOICE = [
  {from:1.4, to:88.2, at:0},
  {from:88.2, to:160.1, at:87.8},
];
export const TOTAL = 162.4;

function VoicePiece({from, to, last}){
  const {fps}=useVideoConfig();
  const len=to-from;
  return <Html5Audio src={staticFile('cam-voice.wav')} trimBefore={Math.round(from*fps)}
    volume={f=>{const s=f/fps;return interpolate(s,[0,.08,len-(last?1.2:.08),len],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});}}/>;
}

export function Showcase(){
  return <AbsoluteFill style={{background:'#101616'}}>
    <Beat title="Opening and resource preview" start={0} length={16}><Intro/></Beat>
    <Beat title="Slides: body, voice, and brain" start={16} length={18}><Slides/></Beat>
    <Beat title="Tutorial: RAM and storage" start={34} length={23.5}><Tutorial/></Beat>
    <Beat title="Study guide: Mission 1" start={57.5} length={30.5}><Guide/></Beat>
    <Beat title="Test bank: TF17" start={88} length={24.4}><Bank/></Beat>
    <Beat title="Armoury: train the robot" start={112.4} length={28.2}><Armoury/></Beat>
    <Beat title="Start here: Lexue and Mission 1" start={140.6} length={21.8}><StartHere/></Beat>
    {VOICE.map((v,i)=><Beat key={i} title={'Camera voice '+(i+1)} start={v.at} length={v.to-v.from}><VoicePiece {...v} last={i===VOICE.length-1}/></Beat>)}
  </AbsoluteFill>;
}
