import React from "react";
import {
  AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig
} from "remotion";
import {TransitionSeries, linearTiming} from "@remotion/transitions";
import {slide} from "@remotion/transitions/slide";
import {wipe} from "@remotion/transitions/wipe";
import timings from "../public/audio/timings.json";

const C = {
  night: "#07111d", sky: "#172c40", cyan: "#64e6dc", amber: "#ffd166",
  white: "#f7f5ed", muted: "#b9c6ce", red: "#e56d58", green: "#78d6a3"
};
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const Block: React.FC<{w:number;h:number;color:string;style?:React.CSSProperties;shadow?:string}> = ({w,h,color,style,shadow}) => (
  <div style={{width:w,height:h,background:color,boxShadow:shadow ?? "10px 10px 0 rgba(0,0,0,.22)",...style}}/>
);

const Character: React.FC<{kind:"resident"|"officer";x:number;y:number;action:"idle"|"walk"|"knock"|"talk"|"explain";delay?:number}> = ({kind,x,y,action,delay=0}) => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const walk=spring({frame:f-delay,fps,config:{damping:12,stiffness:90}});
  const arm=action==="knock" ? Math.sin(f/3)*18-42 : action==="explain" || action==="talk" ? Math.sin(f/8)*17-18 : 8;
  const bob=Math.sin((f+delay)/7)*2;
  const uniform=kind==="officer";
  const shirt=uniform?"#263e59":"#b56d43";
  const pants=uniform?"#182b40":"#35465a";
  const skin="#d69a70";
  return <div style={{position:"absolute",left:x,top:y, width:112,height:230,transform:`translateY(${bob}px) translateX(${(1-walk)*24}px)`,filter:"drop-shadow(12px 16px 8px rgba(0,0,0,.32))"}}>
    <div style={{position:"absolute",left:25,top:0,width:62,height:62,background:skin,boxShadow:"inset -9px -8px 0 rgba(75,37,25,.18), 7px 7px 0 rgba(0,0,0,.16)"}}/>
    <div style={{position:"absolute",left:19,top:0,width:74,height:15,background:uniform?"#172d45":"#3a2925",boxShadow:"0 -8px 0 "+(uniform?"#172d45":"#3a2925")}}/>
    <div style={{position:"absolute",left:40,top:27,width:7,height:7,background:"#17202a",boxShadow:"20px 0 0 #17202a"}}/>
    <div style={{position:"absolute",left:43,top:45,width:18,height:4,background:"#754a3b"}}/>
    <div style={{position:"absolute",left:22,top:67,width:68,height:77,background:shirt,boxShadow:"9px 8px 0 rgba(0,0,0,.18)"}}/>
    {uniform && <div style={{position:"absolute",left:46,top:82,width:19,height:18,background:C.amber,border:"2px solid #d9a93e"}}/>}
    <div style={{position:"absolute",left:6,top:74,width:20,height:66,background:shirt,transformOrigin:"top center",transform:`rotate(${arm}deg)`,boxShadow:"5px 5px 0 rgba(0,0,0,.15)"}}>
      <div style={{position:"absolute",left:0,bottom:-13,width:20,height:20,background:skin}}/>
    </div>
    <div style={{position:"absolute",right:4,top:74,width:20,height:66,background:shirt,transformOrigin:"top center",transform:`rotate(${action==="knock"?-52:action==="talk"?18:5}deg)`}}>
      <div style={{position:"absolute",left:0,bottom:-13,width:20,height:20,background:skin}}/>
    </div>
    <div style={{position:"absolute",left:27,top:144,width:26,height:67,background:pants,transform:`rotate(${Math.sin(f/6)*3}deg)`}}/>
    <div style={{position:"absolute",left:58,top:144,width:26,height:67,background:pants,transform:`rotate(${-Math.sin(f/6)*3}deg)`}}/>
    <div style={{position:"absolute",left:21,top:205,width:37,height:17,background:"#202a32"}}/>
    <div style={{position:"absolute",left:55,top:205,width:37,height:17,background:"#202a32"}}/>
    {uniform && <div style={{position:"absolute",left:14,top:-7,width:85,height:13,background:"#1c3550",boxShadow:"0 -5px 0 #1c3550"}}/>}
  </div>;
};

const House: React.FC = () => <div style={{position:"absolute",left:80,top:340,width:920,height:720}}>
  <div style={{position:"absolute",left:0,top:110,width:920,height:500,background:"#c5a77c",boxShadow:"inset -28px 0 #92795d, 22px 25px 0 rgba(0,0,0,.2)"}}/>
  <div style={{position:"absolute",left:-35,top:65,width:990,height:85,background:"#713f35",clipPath:"polygon(0 100%,50% 0,100% 100%)",filter:"drop-shadow(0 14px 9px rgba(0,0,0,.25))"}}/>
  <div style={{position:"absolute",left:80,top:230,width:170,height:160,background:"#27485b",border:"12px solid #e4d1ad",boxShadow:"inset 0 0 30px #8ed4d0"}}/>
  <div style={{position:"absolute",left:475,top:220,width:155,height:390,background:"#604331",border:"12px solid #e0c8a1"}}/>
  <div style={{position:"absolute",left:585,top:410,width:12,height:12,background:C.amber}}/>
  <div style={{position:"absolute",left:720,top:260,width:130,height:120,background:"#27485b",border:"10px solid #e4d1ad"}}/>
</div>;

const Gate: React.FC = () => <div style={{position:"absolute",left:410,top:770,width:560,height:240,display:"flex",gap:14,alignItems:"stretch"}}>
  <div style={{width:16,background:"#d7d6cb",boxShadow:"8px 8px 0 rgba(0,0,0,.2)"}}/>
  {Array.from({length:9},(_,i)=><div key={i} style={{width:38,background:"#344b5c",border:"5px solid #526c7d",boxShadow:"7px 7px 0 rgba(0,0,0,.2)"}}/>)}
  <div style={{position:"absolute",left:0,right:0,top:0,height:17,background:"#a9b9bd"}}/>
</div>;

const PatrolCar: React.FC = () => <div style={{position:"absolute",left:90,top:900,width:300,height:115,transform:"skewY(-3deg)",filter:"drop-shadow(15px 20px 8px rgba(0,0,0,.4))"}}>
  <div style={{position:"absolute",left:0,top:35,width:300,height:70,background:"#e5e9e7",borderTop:"12px solid #1e3953"}}/>
  <div style={{position:"absolute",left:75,top:0,width:145,height:58,background:"#233e55",clipPath:"polygon(18% 0,82% 0,100% 100%,0 100%)",borderTop:"8px solid #dce7e7"}}/>
  <div style={{position:"absolute",left:125,top:-14,width:55,height:14,background:C.red,boxShadow:"0 0 22px #ff5c57"}}/>
  <div style={{position:"absolute",left:40,top:92,width:52,height:52,borderRadius:"50%",background:"#111b25",border:"9px solid #82939a"}}/>
  <div style={{position:"absolute",right:35,top:92,width:52,height:52,borderRadius:"50%",background:"#111b25",border:"9px solid #82939a"}}/>
</div>;

const Backdrop: React.FC<{warm?:boolean}> = ({warm=false}) => {
  const f=useCurrentFrame();
  const glow=interpolate(Math.sin(f/22),[-1,1],[.12,.23]);
  return <AbsoluteFill style={{background:`linear-gradient(180deg,${warm?"#253b50":"#10283d"} 0%, #172a38 54%, #101b25 100%)`,overflow:"hidden"}}>
    <div style={{position:"absolute",left:-150,top:80,width:700,height:700,borderRadius:"50%",background:`radial-gradient(circle,rgba(255,196,126,${glow}) 0%,transparent 68%)`}}/>
    <div style={{position:"absolute",right:-180,top:180,width:650,height:650,borderRadius:"50%",background:"radial-gradient(circle,rgba(83,202,219,.16),transparent 70%)"}}/>
    <div style={{position:"absolute",bottom:0,left:0,right:0,height:650,background:"linear-gradient(180deg,#3d4a4c,#202e34)",clipPath:"polygon(0 15%,100% 0,100% 100%,0 100%)"}}/>
    {Array.from({length:22},(_,i)=><div key={i} style={{position:"absolute",left:(i*79)%1080,top:150+(i*47)%520,width:5,height:5,background:"#d7e4e6",opacity:.22}}/>)}
  </AbsoluteFill>;
};

const Title: React.FC<{children:string}> = ({children}) => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const p=spring({frame:f-5,fps,config:{damping:14,stiffness:110}});
  return <div style={{position:"absolute",top:105,left:65,right:65,zIndex:30,color:C.white,fontSize:58,fontWeight:950,letterSpacing:-1,lineHeight:1.04,textShadow:"0 5px 18px rgba(0,0,0,.5)",opacity:p,transform:`translateY(${interpolate(p,[0,1],[45,0])}px)`}}>{children}</div>;
};

const Caption: React.FC<{children:string;color?:string}> = ({children,color=C.cyan}) => {
  const f=useCurrentFrame(); const p=interpolate(f,[8,20],[0,1],clamp);
  return <div style={{position:"absolute",bottom:180,left:65,right:65,zIndex:40,padding:"18px 24px",background:"rgba(5,15,24,.78)",borderLeft:`8px solid ${color}`,color:C.white,fontSize:36,fontWeight:900,letterSpacing:1,opacity:p,transform:`translateY(${interpolate(p,[0,1],[25,0])}px)`,backdropFilter:"blur(8px)"}}>{children}</div>;
};

const SceneOne: React.FC = () => {
  const f=useCurrentFrame();
  const officerX=interpolate(f,[0,65],[1030,780],clamp);
  const zoom=interpolate(f,[0,100],[1,1.08],clamp);
  return <AbsoluteFill>
    <Backdrop warm/><House/><PatrolCar/><Gate/>
    <div style={{position:"absolute",left:0,right:0,bottom:0,height:380,background:"linear-gradient(180deg,transparent,#111c24 85%)"}}/>
    <div style={{position:"absolute",left:500,top:700,width:35,height:300,background:"#283d4a",boxShadow:"8px 0 #405969"}}/>
    <Character kind="resident" x={520} y={700} action="idle"/>
    <Character kind="officer" x={officerX} y={700} action={f>65?"knock":"walk"}/>
    <div style={{position:"absolute",inset:0,transform:`scale(${zoom})`,transformOrigin:"center",pointerEvents:"none"}}/>
    <Title>A POLÍCIA PODE ENTRAR NA SUA CASA?</Title>
    <Caption color={C.amber}>VOCÊ SABE QUANDO A ENTRADA É PERMITIDA?</Caption>
    <div style={{position:"absolute",right:60,top:55,color:C.white,fontSize:20,fontWeight:900,letterSpacing:4,zIndex:50}}>BLITZ • SIMULAÇÃO</div>
  </AbsoluteFill>;
};

const SceneTwo: React.FC = () => {
  const f=useCurrentFrame();
  const pulse=interpolate(f,[25,42,60],[0,1,.85],clamp);
  return <AbsoluteFill>
    <Backdrop/><House/><Gate/>
    <Character kind="resident" x={500} y={690} action="talk"/>
    <Character kind="officer" x={760} y={690} action="explain"/>
    <div style={{position:"absolute",left:350,top:560,width:360,height:130,background:"#e9dfc7",border:"9px solid #bda77f",transform:`rotate(-4deg) scale(${interpolate(f,[12,30],[.2,1],clamp)})`,boxShadow:"12px 18px 25px rgba(0,0,0,.35)",display:"grid",placeItems:"center",zIndex:20}}>
      <div style={{color:"#24394a",fontSize:26,fontWeight:950,letterSpacing:2}}>CONSTITUIÇÃO</div>
      <div style={{color:"#526b7b",fontSize:17,fontWeight:800}}>ART. 5º • INCISO XI</div>
    </div>
    <div style={{position:"absolute",left:70,right:70,top:350,display:"flex",justifyContent:"center",gap:18,opacity:pulse,transform:`translateY(${interpolate(pulse,[0,1],[35,0])}px)`}}>
      {["CASA","REGRA","EXCEÇÕES"].map((t,i)=><div key={t} style={{padding:"16px 23px",background:i===2?"#69473a":"#18374d",border:`3px solid ${i===2?C.amber:C.cyan}`,color:C.white,fontSize:25,fontWeight:950,boxShadow:"0 12px 24px #0005"}}>{t}</div>)}
    </div>
    <Title>A REGRA É A INVIOLABILIDADE DO DOMICÍLIO</Title>
    <Caption>A CONSTITUIÇÃO PREVÊ EXCEÇÕES.</Caption>
  </AbsoluteFill>;
};

const SceneThree: React.FC = () => {
  const f=useCurrentFrame(); const {fps}=useVideoConfig();
  const reveal=spring({frame:f-20,fps,config:{damping:13,stiffness:100}});
  const items=[["FLAGRANTE","A QUALQUER HORA"],["DESASTRE","A QUALQUER HORA"],["SOCORRO","A QUALQUER HORA"],["ORDEM JUDICIAL","DURANTE O DIA"]];
  return <AbsoluteFill>
    <Backdrop warm/>
    <div style={{position:"absolute",left:0,right:0,bottom:0,height:620,background:"linear-gradient(180deg,transparent,#101d26)"}}/>
    <Character kind="resident" x={110} y={760} action="idle"/>
    <Character kind="officer" x={800} y={760} action="explain"/>
    <Title>AS EXCEÇÕES CONSTITUCIONAIS</Title>
    <div style={{position:"absolute",left:70,right:70,top:380,display:"grid",gridTemplateColumns:"1fr 1fr",gap:18,zIndex:25}}>
      {items.map(([a,b],i)=><div key={a} style={{background:"rgba(8,25,37,.94)",border:`3px solid ${i===3?C.amber:C.cyan}`,padding:"23px 18px",opacity:reveal,transform:`translateY(${interpolate(reveal,[0,1],[55,0])}px) scale(${interpolate(reveal,[0,1],[.92,1])})`,boxShadow:"0 15px 25px rgba(0,0,0,.3)"}}>
        <div style={{fontSize:26,color:C.white,fontWeight:950}}>{a}</div>
        <div style={{fontSize:18,color:i===3?C.amber:C.cyan,fontWeight:900,marginTop:9}}>{b}</div>
      </div>)}
    </div>
    <Caption color={C.amber}>ORDEM JUDICIAL: SOMENTE DURANTE O DIA</Caption>
  </AbsoluteFill>;
};

export const BlitzVoxelSimulation: React.FC = () => {
  const scenes=[<SceneOne key="one"/>,<SceneTwo key="two"/>,<SceneThree key="three"/>];
  return <AbsoluteFill style={{background:C.night}}>
    <TransitionSeries>
      {scenes.flatMap((scene,index)=>{
        const seq=<TransitionSeries.Sequence key={index} durationInFrames={timings.sceneFrames[index]}>{scene}</TransitionSeries.Sequence>;
        if(index===scenes.length-1) return [seq];
        const transition=<TransitionSeries.Transition key={"t"+index} timing={linearTiming({durationInFrames:timings.transitionFrames})} presentation={index===0?slide({direction:"from-right"}):wipe({direction:"from-left"})}/>;
        return [seq,transition];
      })}
    </TransitionSeries>
    <Audio src={staticFile("audio/narration.wav")}/>
  </AbsoluteFill>;
};
