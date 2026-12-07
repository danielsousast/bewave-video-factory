import React from "react";
import {Composition} from "remotion";
import {BlitzLawVideo} from "./BlitzLawVideo";

export const Root: React.FC = () => (
  <Composition
    id="BlitzLawVideo"
    component={BlitzLawVideo}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
  />
);
