// Entry point for Episode 01:
//   npx remotion studio episodes/ep01_titanic/index.ts
//   npx remotion still episodes/ep01_titanic/index.ts TitanicInfiniteIQNoCap out/ep01_still.png --frame=150 --scale=0.5 --gl=angle
import { registerRoot } from 'remotion';
import { RemotionRoot } from './Root';

registerRoot(RemotionRoot);
