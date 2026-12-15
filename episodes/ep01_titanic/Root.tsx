import React from 'react';
import { Composition } from 'remotion';
import { TitanicEpisode } from './TitanicEpisode';

export const EP01_FPS = 30;
export const EP01_WIDTH = 1920;
export const EP01_HEIGHT = 1080;
export const EP01_DURATION_FRAMES = 26100; // 14 minutes 30 seconds at 30 fps

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TitanicInfiniteIQNoCap"
        component={TitanicEpisode}
        durationInFrames={EP01_DURATION_FRAMES}
        fps={EP01_FPS}
        width={EP01_WIDTH}
        height={EP01_HEIGHT}
        defaultProps={{
          showSubtitles: false,
          enablePbrDetail: true,
          rimLightStrength: 0.15,
          contactShadowOpacity: 0.52,
        }}
      />
      <Composition
        id="TitanicInfiniteIQMaster"
        component={TitanicEpisode}
        durationInFrames={EP01_DURATION_FRAMES}
        fps={EP01_FPS}
        width={EP01_WIDTH}
        height={EP01_HEIGHT}
        defaultProps={{
          showSubtitles: true,
          enablePbrDetail: true,
          rimLightStrength: 0.15,
          contactShadowOpacity: 0.52,
        }}
      />
    </>
  );
};
