import React from "react";
import { Composition } from "remotion";
import { CharacterSheetV4 } from "./CharacterSheetV4";
import { TitanicFull, type TitanicFullProps } from "./TitanicFull";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./timeline_full";

export const Root: React.FC = () => (
  <>
    <Composition
      id="TitanicFullMaster"
      component={TitanicFull}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ captions: true } satisfies TitanicFullProps}
    />
    <Composition
      id="TitanicFullNoCap"
      component={TitanicFull}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{ captions: false } satisfies TitanicFullProps}
    />
    <Composition
      id="CharacterSheetV4"
      component={CharacterSheetV4}
      durationInFrames={1}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  </>
);
