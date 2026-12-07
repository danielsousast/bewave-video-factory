import React from "react";
import {Composition} from "remotion";
import {BlitzLawVideo} from "./BlitzLawVideo";
import {BlitzVoxelSimulation} from "./BlitzVoxelSimulation";
import timings from "../public/audio/timings.json";

export const Root: React.FC = () => (
  <>
    <Composition
      id="BlitzLawVideo"
      component={BlitzLawVideo}
      durationInFrames={timings.durationInFrames}
      fps={timings.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="BlitzVoxelSimulation"
      component={BlitzVoxelSimulation}
      durationInFrames={timings.durationInFrames}
      fps={timings.fps}
      width={1080}
      height={1920}
    />
  </>
);
