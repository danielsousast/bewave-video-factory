import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import video from "../content/video.json";

type Scene = {
  eyebrow: string;
  headline: string;
  support: string;
  kind: "hook" | "timeline" | "answer";
};

const C = {
  bg: "#07111f",
  panel: "#102238",
  white: "#f7f8fb",
  muted: "#aab8ca",
  cyan: "#53e0d0",
  yellow: "#ffd166",
  red: "#ff7272"
};

const Backdrop: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: C.bg, overflow: "hidden"}}>
    <div style={{
      position: "absolute", width: 900, height: 900, borderRadius: 900,
      border: "2px solid #18334a", top: -380, right: -380
    }}/>
    <div style={{
      position: "absolute", width: 700, height: 700, borderRadius: 700,
      border: "2px solid #18334a", bottom: -300, left: -350
    }}/>
    <div style={{
      position: "absolute", inset: 0, opacity: 0.22,
      backgroundImage: "linear-gradient(#24445b 1px, transparent 1px), linear-gradient(90deg, #24445b 1px, transparent 1px)",
      backgroundSize: "72px 72px"
    }}/>
  </AbsoluteFill>
);

const Header: React.FC = () => (
  <div style={{position: "absolute", top: 76, left: 72, display: "flex", alignItems: "center", gap: 15}}>
    <div style={{
      width: 48, height: 48, borderRadius: 14, background: C.cyan,
      display: "grid", placeItems: "center", color: C.bg, fontSize: 28, fontWeight: 950
    }}>B</div>
    <div style={{color: C.white, fontSize: 27, fontWeight: 900, letterSpacing: 5}}>BLITZ</div>
    <div style={{color: C.muted, fontSize: 17, letterSpacing: 2}}>CONCURSOS</div>
  </div>
);

const SceneView: React.FC<{scene: Scene; index: number}> = ({scene, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const opacity = interpolate(frame, [0, 16], [0, 1], {extrapolateRight: "clamp"});
  const rise = interpolate(frame, [0, 18], [48, 0], {extrapolateRight: "clamp"});
  const pulse = 1 + Math.sin(frame / 13) * 0.012;

  return (
    <AbsoluteFill style={{justifyContent: "center", padding: "160px 76px", opacity}}>
      <div style={{color: C.cyan, fontSize: 22, fontWeight: 900, letterSpacing: 4, marginBottom: 38}}>
        {scene.eyebrow}
      </div>
      <div style={{transform: `translateY(${rise}px) scale(${scene.kind === "hook" ? pulse : 1})`}}>
        <div style={{
          color: C.white, fontSize: scene.kind === "hook" ? 92 : 78,
          lineHeight: 1.04, fontWeight: 950, letterSpacing: -3, maxWidth: 900
        }}>{scene.headline}</div>
        <div style={{height: 8, width: 150, background: C.cyan, borderRadius: 8, marginTop: 42}}/>
        <div style={{color: C.muted, fontSize: 35, lineHeight: 1.35, marginTop: 36, maxWidth: 850, fontWeight: 550}}>
          {scene.support}
        </div>
      </div>

      {scene.kind === "timeline" && (
        <div style={{display: "flex", alignItems: "center", gap: 18, marginTop: 100}}>
          <div style={{flex: 1, background: C.panel, border: `2px solid ${C.cyan}`, borderRadius: 24, padding: 28}}>
            <div style={{color: C.cyan, fontSize: 18, fontWeight: 900}}>ETAPA 1</div>
            <div style={{color: C.white, fontSize: 31, fontWeight: 900, marginTop: 14}}>FATO</div>
            <div style={{color: C.muted, fontSize: 21, marginTop: 8}}>Acontece</div>
          </div>
          <div style={{color: C.yellow, fontSize: 44, fontWeight: 900}}>→</div>
          <div style={{flex: 1, background: C.panel, border: `2px solid ${C.red}`, borderRadius: 24, padding: 28}}>
            <div style={{color: C.red, fontSize: 18, fontWeight: 900}}>ETAPA 2</div>
            <div style={{color: C.white, fontSize: 31, fontWeight: 900, marginTop: 14}}>LEI NOVA</div>
            <div style={{color: C.muted, fontSize: 21, marginTop: 8}}>Mais gravosa</div>
          </div>
        </div>
      )}

      {scene.kind === "answer" && (
        <div style={{marginTop: 84, background: "#0d2b31", border: `2px solid ${C.cyan}`, borderRadius: 28, padding: 36}}>
          <div style={{color: C.cyan, fontSize: 22, fontWeight: 900, letterSpacing: 3}}>REGRA DE OURO</div>
          <div style={{color: C.white, fontSize: 43, fontWeight: 950, marginTop: 18}}>RETROAGE PARA BENEFICIAR</div>
          <div style={{color: C.muted, fontSize: 25, marginTop: 14}}>Mesmo que já exista condenação transitada em julgado.</div>
        </div>
      )}

      <div style={{
        position: "absolute", bottom: 150, left: 76, right: 76,
        display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <div style={{color: C.muted, fontSize: 20, letterSpacing: 2}}>APRENDA EM MINUTOS</div>
        <div style={{display: "flex", gap: 10}}>
          {[0, 1, 2].map((n) => (
            <div key={n} style={{
              width: n === index ? 42 : 12, height: 12, borderRadius: 20,
              background: n === index ? C.cyan : "#405267"
            }}/>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BlitzLawVideo: React.FC = () => {
  const {fps} = useVideoConfig();
  const scenes = video.scenes as Scene[];
  return (
    <AbsoluteFill>
      <Backdrop/>
      <Header/>
      {scenes.map((scene, index) => (
        <Sequence key={scene.kind} from={index * 10 * fps} durationInFrames={10 * fps}>
          <SceneView scene={scene} index={index}/>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
