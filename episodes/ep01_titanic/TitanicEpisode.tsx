import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@react-three/fiber';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { EP01_WIDTH, EP01_HEIGHT } from './Root';
import { EP01_CAST, type CharacterCastSpec } from './cast';
import { EP01_SETS, TITANIC_MATERIALS, type HistoricalSetSpec } from './sets';
import { EP01_ACT_LIGHTING, getActForFrame } from './lights';
import { EP01_CAMERA_BEATS } from './layout';

export interface TitanicEpisodeProps {
  showSubtitles: boolean;
  enablePbrDetail: boolean;
  rimLightStrength: number;
  contactShadowOpacity: number;
}

function getActiveSetForFrame(frame: number): HistoricalSetSpec {
  const f = Math.floor(frame);
  if (f < 6300) return EP01_SETS.e_deck_gate;
  if (f < 12600) return EP01_SETS.bridge_wheelhouse;
  return EP01_SETS.boat_deck_starboard;
}

const CharacterCard25D: React.FC<{
  spec: CharacterCastSpec;
  position: [number, number, number];
  rimColorHex: string;
  contactShadowOpacity: number;
  showIqScan?: boolean;
}> = ({ spec, position, rimColorHex, contactShadowOpacity, showIqScan }) => {
  const headR = spec.headWidthMeters * 0.5;
  const bodyH = spec.headWidthMeters * (spec.heightHeads - 1.1);
  const bodyW = spec.headWidthMeters * 0.72;

  return (
    <group position={position}>
      {/* Ground Contact Shadow (50% dark ambient occlusion directly under boots) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <circleGeometry args={[bodyW * 0.68, 24]} />
        <meshBasicMaterial color="#090D16" transparent opacity={contactShadowOpacity} depthWrite={false} />
      </mesh>

      {/* Pill Torso with Era & Class Fabric Color */}
      <mesh position={[0, bodyH * 0.55, 0]} castShadow>
        <capsuleGeometry args={[bodyW * 0.48, bodyH * 0.55, 8, 16]} />
        <meshStandardMaterial color={spec.dressRule.primaryHex} roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Directional 15% Rim-Light Backing Card */}
      <mesh position={[0.012, bodyH + headR * 0.85, -0.006]}>
        <circleGeometry args={[headR * 1.05, 32]} />
        <meshBasicMaterial color={rimColorHex} transparent opacity={spec.rimLightRatio} />
      </mesh>

      {/* Plum Ink Outline (#321D26) */}
      <mesh position={[0, bodyH + headR * 0.85, -0.003]}>
        <circleGeometry args={[headR * 1.04, 32]} />
        <meshBasicMaterial color={spec.inkHex} />
      </mesh>

      {/* Signature Stylized Oval Head */}
      <mesh position={[0, bodyH + headR * 0.85, 0]}>
        <circleGeometry args={[headR, 32]} />
        <meshStandardMaterial color={spec.faceWhiteHex} roughness={0.65} />
      </mesh>

      {/* Expressive Eyes + Optional Cyan IQ Scan Ring */}
      <mesh position={[-headR * 0.28, bodyH + headR * 0.9, 0.004]}>
        <circleGeometry args={[headR * 0.13, 16]} />
        <meshBasicMaterial color={showIqScan && spec.iqEyeGlowHex ? spec.iqEyeGlowHex : spec.inkHex} />
      </mesh>
      <mesh position={[headR * 0.28, bodyH + headR * 0.9, 0.004]}>
        <circleGeometry args={[headR * 0.13, 16]} />
        <meshBasicMaterial color={showIqScan && spec.iqEyeGlowHex ? spec.iqEyeGlowHex : spec.inkHex} />
      </mesh>
    </group>
  );
};

const SceneRig: React.FC<TitanicEpisodeProps> = ({ contactShadowOpacity }) => {
  const frame = Math.floor(useCurrentFrame());
  const { camera } = useThree();
  const act = getActForFrame(frame);
  const lighting = EP01_ACT_LIGHTING[act];
  const activeSet = getActiveSetForFrame(frame);

  // Camera interpolation with 4-6s visual beat cadence & impact-only shake
  useMemo(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const beat =
      EP01_CAMERA_BEATS.find((b) => frame >= b.startFrame && frame < b.endFrame) ??
      EP01_CAMERA_BEATS[0];
    const span = Math.max(1, beat.endFrame - beat.startFrame);
    const t = Math.min(1, Math.max(0, (frame - beat.startFrame) / span));

    let cx = interpolate(t, [0, 1], [beat.camStartPos[0], beat.camEndPos[0]]);
    const cy = interpolate(t, [0, 1], [beat.camStartPos[1], beat.camEndPos[1]]);
    const cz = interpolate(t, [0, 1], [beat.camStartPos[2], beat.camEndPos[2]]);

    // Impact-only single-axis shake
    if (beat.impactShakeFrames && frame >= beat.impactShakeFrames[0] && frame <= beat.impactShakeFrames[1]) {
      const shakePhase = frame - beat.impactShakeFrames[0];
      cx += Math.sin(shakePhase * 2.4) * 0.045;
    }

    cam.fov = beat.fovDeg;
    cam.position.set(cx, cy, cz);
    cam.lookAt(beat.lookAt[0], beat.lookAt[1], beat.lookAt[2]);
    cam.rotation.z += THREE.MathUtils.degToRad(beat.dutchRollDeg);
    cam.updateProjectionMatrix();
  }, [camera, frame]);

  const showIqScan = (frame >= 495 && frame < 750) || (frame >= 3300 && frame < 3600);

  return (
    <>
      <color attach="background" args={[lighting.dominantBgHex]} />
      <fogExp2 attach="fog" args={[activeSet.fogColorHex, activeSet.fogDensity]} />

      {/* Three-Point Moody Lighting (Warm Lantern vs Cold Moonlight) */}
      <ambientLight color={lighting.shadowTintHex} intensity={lighting.ambientIntensity} />
      <directionalLight
        color={lighting.keyLightColorHex}
        intensity={2.1}
        position={[2.5, 4.2, 2.8]}
        castShadow
      />
      <pointLight
        color={lighting.rimLightColorHex}
        intensity={1.4}
        position={[-2.2, 2.4, -1.8]}
      />

      {/* Textured PBR Floor Deck */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, activeSet.floorY, 0]} receiveShadow>
        <planeGeometry args={[14, 14]} />
        <meshStandardMaterial
          color={TITANIC_MATERIALS.weatheredTeak.baseHex}
          roughness={TITANIC_MATERIALS.weatheredTeak.roughness}
          metalness={TITANIC_MATERIALS.weatheredTeak.metalness}
        />
      </mesh>

      {/* 3-Layer Depth Prop Clusters (Foreground Parallax, Midground Action, Background Depth) */}
      {activeSet.propClusters.map((cluster) => {
        const mat = TITANIC_MATERIALS[cluster.materialId] ?? TITANIC_MATERIALS.rivetedIron;
        return (
          <mesh key={cluster.id} position={cluster.position} castShadow receiveShadow>
            <boxGeometry args={cluster.size} />
            <meshStandardMaterial
              color={mat.baseHex}
              roughness={mat.roughness}
              metalness={mat.metalness}
            />
          </mesh>
        );
      })}

      {/* Rule-of-Thirds Historical Cast Blocking */}
      <CharacterCard25D
        spec={EP01_CAST.protagonist}
        position={[-0.55, activeSet.floorY, 0.0]}
        rimColorHex={lighting.rimLightColorHex}
        contactShadowOpacity={contactShadowOpacity}
        showIqScan={showIqScan}
      />
      {act === 1 && (
        <>
          <CharacterCard25D
            spec={EP01_CAST.tommy}
            position={[-1.05, activeSet.floorY, -0.25]}
            rimColorHex={lighting.rimLightColorHex}
            contactShadowOpacity={contactShadowOpacity}
          />
          <CharacterCard25D
            spec={EP01_CAST.miller}
            position={[0.55, activeSet.floorY, -0.05]}
            rimColorHex={lighting.rimLightColorHex}
            contactShadowOpacity={contactShadowOpacity}
          />
        </>
      )}
    </>
  );
};

export const TitanicEpisode: React.FC<TitanicEpisodeProps> = (props) => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0B192C' }}>
      <ThreeCanvas width={EP01_WIDTH} height={EP01_HEIGHT} shadows>
        <SceneRig {...props} />
      </ThreeCanvas>
      {props.showSubtitles && (
        <div
          style={{
            position: 'absolute',
            bottom: '7%',
            width: '100%',
            textAlign: 'center',
            color: '#FFFFFF',
            fontFamily: 'Montserrat, sans-serif',
            fontWeight: 800,
            fontSize: 44,
            textShadow: '0 3px 10px rgba(0,0,0,0.95)',
            pointerEvents: 'none',
          }}
        >
          {/* Word-by-word synced subtitles mount here from words_en.json */}
        </div>
      )}
    </AbsoluteFill>
  );
};
