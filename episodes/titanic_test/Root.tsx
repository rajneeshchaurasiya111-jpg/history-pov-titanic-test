// titanic_test · Remotion Root registering Master, NoCap, CharacterSheet16x9, and PropsSheet16x9.
import React from "react";
import { Composition } from "remotion";
import { TitanicTest } from "./TitanicTest";
import { CharacterSheet16x9 } from "./CharacterSheet16x9";
import { PropsSheet16x9 } from "./PropsSheet16x9";
import { FPS, FRAMES, HEIGHT, WIDTH } from "./layout";

export const Root: React.FC = () => (
  <>
    <Composition
      id="TitanicTestMaster"
      component={TitanicTest}
      durationInFrames={FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ captions: true }}
    />
    <Composition
      id="TitanicTestNoCap"
      component={TitanicTest}
      durationInFrames={FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ captions: false }}
    />
    <Composition
      id="CharacterSheet16x9"
      component={CharacterSheet16x9}
      durationInFrames={1}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
    <Composition
      id="PropsSheet16x9"
      component={PropsSheet16x9}
      durationInFrames={1}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  </>
);
