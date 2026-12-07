import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import {TransitionSeries, linearTiming} from "@remotion/transitions";
import {slide} from "@remotion/transitions/slide";
import {wipe} from "@remotion/transitions/wipe";
import video from "../content/video.json";
import timings from "../public/audio/timings.json";

type Scene = {
  eyebrow: string;
  headline: string;
  support: string;
  kind: "hook" | "timeline" | "answer";
  accent: string;
};

const C = {
  bg: "#07111f",
  panel: "#102238",
  white: "#f7f8fb",
  muted: "#aab8ca",
  cyan: "#53e0d0",
  yellow: "#ffd166",
  red: "#ff7272",
  green: "#8be28b"
};

const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 900], [0, 150], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: C.bg, overflow: "hidden"}}>
      <div style={{
        position: "absolute", width: 900, height: 900, borderRadius: 900,
        border: "2px solid #18334a", top: -380 + drift * 0.25, right: -380 + drift * 0.3
      }}/>
      <div style={{
        position: "absolute", width: 700, height: 700, borderRadius: 700,
        border: "2px solid #18334a", bottom: -300 + drift * 0.18, left: -350 + drift * 0.2
      }}/>
      <div style={{
        position: "absolute", inset: 0, opacity: 0.2,
        backgroundImage: "linear-gradient(#24445b 1px, transparent 1px), linear-gradient(90deg, #24445b 1px, transparent 1px)",
        backgroundSize: "72px 72px"
      }}/>
      <div style={{
        position: "absolute", width: 620, height: 620, borderRadius: "50%",
        background: "radial-gradient(circle, #53e0d014 0%, transparent 70%)",
        top: 420 + drift * 0.4, left: -260
      }}/>
    </AbsoluteFill>
  );
};

const Header: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 18, stiffness: 110}});
  return (
    <div style={{
      position: "absolute", top: 74, left: 72, display: "flex", alignItems: "center", gap: 15,
      opacity: enter, transform: `translateY(${interpolate(enter, [0, 1], [-45, 0])}px)`
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 14, background: C.cyan,
        display: "grid", placeItems: "center", color: C.bg, fontSize: 28, fontWeight: 950
      }}>B</div>
      <div style={{color: C.white, fontSize: 27, fontWeight: 900, letterSpacing: 5}}>BLITZ</div>
      <div style={{color: C.muted, fontSize: 17, letterSpacing: 2}}>CONCURSOS</div>
    </div>
  );
};

const Kicker: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{color: C.cyan, fontSize: 21, fontWeight: 900, letterSpacing: 3.5, marginBottom: 30}}>
    {children}
  </div>
);

const AnimatedTitle: React.FC<{text: string; size?: number}> = ({text, size = 78}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(" ");
  return (
    <div style={{display: "flex", flexWrap: "wrap", columnGap: 18, rowGap: 4, maxWidth: 930}}>
      {words.map((word, index) => {
        const progress = spring({
          frame: frame - index * 3,
          fps,
          config: {damping: 15, stiffness: 115, mass: 0.7}
        });
        return (
          <span key={index} style={{
            display: "inline-block", color: C.white, fontSize: size, lineHeight: 1.04,
            fontWeight: 950, letterSpacing: -3,
            opacity: progress,
            transform: `translateY(${interpolate(progress, [0, 1], [55, 0])}px) scale(${interpolate(progress, [0, 1], [0.94, 1])})`
          }}>{word}</span>
        );
      })}
    </div>
  );
};

const Support: React.FC<{text: string}> = ({text}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [18, 32], [0, 1], clamp);
  const x = interpolate(frame, [18, 32], [35, 0], clamp);
  return (
    <div style={{fontSize: 31, color: C.muted, lineHeight: 1.35, maxWidth: 850, marginTop: 34, opacity, transform: `translateX(${x}px)`}}>
      {text}
    </div>
  );
};

const HookScene: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame / 11) * 0.012;
  const bar = interpolate(frame, [18, 42], [0, 260], clamp);
  const flash = interpolate(frame, [0, 7, 13], [0, 0.16, 0], clamp);
  return (
    <AbsoluteFill style={{justifyContent: "center", padding: "170px 76px"}}>
      <div style={{position: "absolute", inset: 0, background: `rgba(83,224,208,${flash})`}}/>
      <Kicker>{scene.eyebrow}</Kicker>
      <div style={{transform: `scale(${pulse})`, transformOrigin: "left center"}}>
        <AnimatedTitle text={scene.headline} size={91}/>
      </div>
      <div style={{height: 8, width: bar, background: C.cyan, borderRadius: 10, marginTop: 36}}/>
      <Support text={scene.support}/>
      <div style={{
        position: "absolute", right: 82, bottom: 300, width: 210, height: 210,
        border: `3px solid ${C.cyan}`, borderRadius: "50%",
        opacity: interpolate(frame, [25, 45], [0, 0.65], clamp),
        transform: `scale(${interpolate(frame, [25, 45], [0.5, 1], clamp)})`
      }}>
        <div style={{position: "absolute", inset: 26, border: "2px solid #53e0d077", borderRadius: "50%"}}/>
        <div style={{position: "absolute", top: 82, left: 88, color: C.cyan, fontSize: 52, fontWeight: 900}}>?</div>
      </div>
    </AbsoluteFill>
  );
};

const TimelineScene: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const titleProgress = spring({frame, fps, config: {damping: 16, stiffness: 110}});
  const lineProgress = interpolate(frame, [45, 90], [0, 1], clamp);
  const card1 = spring({frame: frame - 55, fps, config: {damping: 16, stiffness: 100}});
  const card2 = spring({frame: frame - 82, fps, config: {damping: 16, stiffness: 100}});
  const move = interpolate(frame, [0, 360], [0, -28], clamp);
  return (
    <AbsoluteFill style={{justifyContent: "center", padding: "170px 72px"}}>
      <div style={{opacity: titleProgress, transform: `translateY(${interpolate(titleProgress, [0,1], [35,0])}px)`}}>
        <Kicker>{scene.eyebrow}</Kicker>
        <AnimatedTitle text={scene.headline} size={75}/>
        <Support text={scene.support}/>
      </div>
      <div style={{position: "relative", marginTop: 115, height: 350}}>
        <div style={{
          position: "absolute", left: 90, right: 90, top: 42, height: 6,
          background: "#2c4358", borderRadius: 10
        }}/>
        <div style={{
          position: "absolute", left: 90, top: 42, height: 6,
          width: `calc((100% - 180px) * ${lineProgress})`,
          background: C.cyan, borderRadius: 10
        }}/>
        <div style={{
          position: "absolute", left: 64, top: 18, width: 54, height: 54,
          borderRadius: "50%", background: C.cyan, transform: `scale(${card1})`,
          boxShadow: "0 0 35px #53e0d066"
        }}/>
        <div style={{
          position: "absolute", right: 64, top: 18, width: 54, height: 54,
          borderRadius: "50%", background: C.red, transform: `scale(${card2})`,
          boxShadow: "0 0 35px #ff727266"
        }}/>
        <div style={{
          position: "absolute", left: 0, top: 112, width: 400, padding: 30,
          borderRadius: 24, background: C.panel, border: `2px solid ${C.cyan}`,
          opacity: card1, transform: `translateY(${interpolate(card1,[0,1],[65,0])}px)`
        }}>
          <div style={{color: C.cyan, fontSize: 19, fontWeight: 900, letterSpacing: 2}}>PRIMEIRO</div>
          <div style={{color: C.white, fontSize: 39, fontWeight: 950, marginTop: 10}}>A LEI</div>
          <div style={{color: C.muted, fontSize: 22, marginTop: 8}}>Define o crime</div>
        </div>
        <div style={{
          position: "absolute", right: 0, top: 112, width: 400, padding: 30,
          borderRadius: 24, background: C.panel, border: `2px solid ${C.red}`,
          opacity: card2, transform: `translateY(${interpolate(card2,[0,1],[65,0])}px)`
        }}>
          <div style={{color: C.red, fontSize: 19, fontWeight: 900, letterSpacing: 2}}>DEPOIS</div>
          <div style={{color: C.white, fontSize: 39, fontWeight: 950, marginTop: 10}}>O FATO</div>
          <div style={{color: C.muted, fontSize: 22, marginTop: 8}}>Pode ser punido</div>
        </div>
        <div style={{
          position: "absolute", left: "50%", top: 28, color: C.yellow,
          fontSize: 37, fontWeight: 900, opacity: lineProgress,
          transform: `translateX(-50%) translateY(${move}px)`
        }}>→</div>
      </div>
      <div style={{
        position: "absolute", bottom: 250, left: 76, right: 76,
        color: C.yellow, fontSize: 25, fontWeight: 850, letterSpacing: 1,
        opacity: interpolate(frame, [130, 155], [0, 1], clamp)
      }}>LEI POSTERIOR MAIS GRAVE? NÃO VOLTA NO TEMPO.</div>
    </AbsoluteFill>
  );
};

const AnswerScene: React.FC<{scene: Scene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const reveal = spring({frame: frame - 48, fps, config: {damping: 13, stiffness: 90}});
  const checkScale = spring({frame: frame - 105, fps, config: {damping: 10, stiffness: 150}});
  const sweep = interpolate(frame, [75, 112], [-100, 0], clamp);
  return (
    <AbsoluteFill style={{justifyContent: "center", padding: "170px 76px"}}>
      <Kicker>{scene.eyebrow}</Kicker>
      <AnimatedTitle text={scene.headline} size={76}/>
      <Support text={scene.support}/>
      <div style={{
        marginTop: 75, background: "#0d2b31", border: `2px solid ${C.cyan}`,
        borderRadius: 30, padding: 38, opacity: reveal,
        transform: `translateY(${interpolate(reveal,[0,1],[65,0])}px)`,
        overflow: "hidden", position: "relative"
      }}>
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.max(0, sweep)}%`,
          background: "#53e0d018"
        }}/>
        <div style={{color: C.cyan, fontSize: 22, fontWeight: 900, letterSpacing: 3}}>REGRA DE OURO</div>
        <div style={{color: C.white, fontSize: 43, fontWeight: 950, marginTop: 18}}>BENEFICIO AO RÉU = RETROATIVIDADE</div>
        <div style={{color: C.muted, fontSize: 24, lineHeight: 1.35, marginTop: 14}}>
          A lei mais favorável pode alcançar fatos anteriores, inclusive após condenação definitiva.
        </div>
      </div>
      <div style={{
        position: "absolute", right: 80, bottom: 230, width: 112, height: 112,
        borderRadius: "50%", background: C.cyan, color: C.bg, display: "grid", placeItems: "center",
        fontSize: 64, fontWeight: 900, transform: `scale(${checkScale})`,
        boxShadow: "0 0 55px #53e0d055"
      }}>✓</div>
    </AbsoluteFill>
  );
};

const SceneView: React.FC<{scene: Scene}> = ({scene}) => {
  if (scene.kind === "hook") return <HookScene scene={scene}/>;
  if (scene.kind === "timeline") return <TimelineScene scene={scene}/>;
  return <AnswerScene scene={scene}/>;
};

export const BlitzLawVideo: React.FC = () => {
  const scenes = video.scenes as Scene[];
  return (
    <AbsoluteFill>
      <Backdrop/>
      <Header/>
      <TransitionSeries>
        {scenes.flatMap((scene, index) => {
          const sequence = (
            <TransitionSeries.Sequence key={scene.kind} durationInFrames={timings.sceneFrames[index]}>
              <SceneView scene={scene}/>
            </TransitionSeries.Sequence>
          );
          if (index === scenes.length - 1) return [sequence];
          const transition = (
            <TransitionSeries.Transition
              key={`transition-${scene.kind}`}
              timing={linearTiming({durationInFrames: timings.transitionFrames})}
              presentation={index === 0 ? slide({direction: "from-right"}) : wipe({direction: "from-left"})}
            />
          );
          return [sequence, transition];
        })}
      </TransitionSeries>
      <Audio src={staticFile("audio/narration.wav")}/>
    </AbsoluteFill>
  );
};
