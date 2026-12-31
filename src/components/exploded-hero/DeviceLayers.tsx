import { useEffect, useMemo, type ReactNode } from 'react';
import { BoxGeometry, EdgesGeometry, type Color } from 'three';
import type { LayerId } from './layers';
import type { SceneColors } from './sceneColors';
import { createTraceTexture } from './traceTexture';

type Vec3 = [number, number, number];

interface BoxProps {
  size: Vec3;
  position?: Vec3;
  color: Color;
  /** Colour of the drawn edges; leave out for a plain solid. */
  edge?: Color;
  metalness?: number;
  roughness?: number;
}

/** A solid block with optional blueprint hairlines on its edges. */
function Box({ size, position = [0, 0, 0], color, edge, metalness = 0.25, roughness = 0.55 }: BoxProps) {
  const [width, height, depth] = size;
  const [geometry, edges] = useMemo(() => {
    const box = new BoxGeometry(width, height, depth);
    return [box, new EdgesGeometry(box)];
  }, [width, height, depth]);
  useEffect(() => () => {
    geometry.dispose();
    edges.dispose();
  }, [geometry, edges]);

  return (
    <group position={position}>
      <mesh geometry={geometry}>
        <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
      </mesh>
      {edge && (
        <lineSegments geometry={edges}>
          <lineBasicMaterial color={edge} transparent opacity={0.55} />
        </lineSegments>
      )}
    </group>
  );
}

/** Four walls of the enclosure, centred on height `y`. */
function Walls({ y, height, colors }: { y: number; height: number; colors: SceneColors }) {
  const wall = { color: colors.shell, edge: colors.line };
  return (
    <>
      <Box size={[4, height, 0.08]} position={[0, y, 1.26]} {...wall} />
      <Box size={[4, height, 0.08]} position={[0, y, -1.26]} {...wall} />
      <Box size={[0.08, height, 2.44]} position={[1.96, y, 0]} {...wall} />
      <Box size={[0.08, height, 2.44]} position={[-1.96, y, 0]} {...wall} />
    </>
  );
}

const CORNERS: readonly [number, number][] = [[-1.7, -1.02], [1.7, -1.02], [-1.7, 1.02], [1.7, 1.02]];
const CHIPS: readonly { size: Vec3; at: Vec3 }[] = [
  { size: [0.72, 0.12, 0.72], at: [-0.75, 0.23, -0.1] },
  { size: [0.46, 0.09, 0.46], at: [0.35, 0.215, -0.55] },
  { size: [0.6, 0.08, 0.34], at: [0.75, 0.21, 0.35] },
  { size: [0.3, 0.07, 0.3], at: [-1.45, 0.205, 0.55] },
  { size: [0.24, 0.07, 0.4], at: [0.05, 0.205, 0.65] },
];
const CAPACITORS: readonly [number, number][] = [
  [1.3, -0.65], [1.55, -0.65], [1.3, -0.38], [1.55, -0.38], [-1.55, -0.6], [-1.55, -0.33], [0.95, -0.15], [1.6, 0.2],
];

function Components({ colors }: { colors: SceneColors }) {
  return (
    <>
      {CHIPS.map(({ size, at }) => (
        <Box key={at.join()} size={size} position={at} color={colors.chip} edge={colors.line} roughness={0.35} />
      ))}
      {CAPACITORS.map(([x, z]) => (
        <mesh key={`${x},${z}`} position={[x, 0.27, z]}>
          <cylinderGeometry args={[0.09, 0.09, 0.2, 24]} />
          <meshStandardMaterial color={colors.metal} metalness={0.45} roughness={0.35} />
        </mesh>
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <Box key={i} size={[0.07, 0.05, 0.12]} position={[-1.1 + i * 0.13, 0.195, -0.98]} color={colors.trace} metalness={0.5} />
      ))}
      {/* Edge connectors */}
      <Box size={[0.34, 0.22, 0.62]} position={[1.8, 0.28, 0.6]} color={colors.metal} edge={colors.ink} metalness={0.5} />
      <Box size={[0.3, 0.14, 0.4]} position={[1.8, 0.24, -0.1]} color={colors.accent} edge={colors.ink} metalness={0.5} />
      <Box size={[0.9, 0.16, 0.22]} position={[0.55, 0.25, 1.02]} color={colors.chip} edge={colors.ink} />
    </>
  );
}

/** Radio-frequency shield can: a rimmed cover with rows of vent holes. */
function Shield({ colors }: { colors: SceneColors }) {
  const metal = { color: colors.metal, edge: colors.ink, metalness: 0.5, roughness: 0.38 };
  return (
    <group position={[-0.55, 0, -0.1]}>
      <Box size={[1.5, 0.05, 1.3]} position={[0, 0.42, 0]} {...metal} />
      <Box size={[1.5, 0.14, 0.04]} position={[0, 0.34, 0.63]} {...metal} />
      <Box size={[1.5, 0.14, 0.04]} position={[0, 0.34, -0.63]} {...metal} />
      <Box size={[0.04, 0.14, 1.22]} position={[0.73, 0.34, 0]} {...metal} />
      <Box size={[0.04, 0.14, 1.22]} position={[-0.73, 0.34, 0]} {...metal} />
      {Array.from({ length: 30 }, (_, i) => (
        <Box key={i} size={[0.09, 0.01, 0.09]} position={[-0.5 + (i % 6) * 0.2, 0.448, -0.4 + Math.floor(i / 6) * 0.2]} color={colors.chip} />
      ))}
    </group>
  );
}

function Board({ colors }: { colors: SceneColors }) {
  const texture = useMemo(() => createTraceTexture(colors.board, colors.trace), [colors]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <>
      <Box size={[3.76, 0.08, 2.36]} position={[0, 0.13, 0]} color={colors.board} edge={colors.line} />
      <mesh position={[0, 0.172, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.72, 2.32]} />
        <meshStandardMaterial map={texture} metalness={0.3} roughness={0.5} />
      </mesh>
      {CORNERS.map(([x, z]) => (
        <mesh key={`${x},${z}`} position={[x, 0.175, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.045, 0.085, 24]} />
          <meshStandardMaterial color={colors.trace} metalness={0.5} roughness={0.35} />
        </mesh>
      ))}
    </>
  );
}

export function LayerModel({ id, colors }: { id: LayerId; colors: SceneColors }): ReactNode {
  switch (id) {
    case 'lid':
      return (
        <>
          <Box size={[4, 0.07, 2.6]} position={[0, 0.54, 0]} color={colors.shell} edge={colors.line} />
          <Walls y={0.38} height={0.25} colors={colors} />
          {Array.from({ length: 9 }, (_, i) => (
            <Box key={i} size={[0.07, 0.012, 1.1]} position={[0.5 + i * 0.15, 0.58, -0.35]} color={colors.chip} />
          ))}
          <Box size={[0.9, 0.012, 0.3]} position={[-1.1, 0.58, 0.75]} color={colors.shell} edge={colors.ink} />
          {/* Antenna, status lights and ports, so the closed case reads as a product. */}
          <Box size={[0.16, 0.14, 0.16]} position={[-1.7, 0.62, -1]} color={colors.chip} />
          <mesh position={[-1.7, 1.08, -1]}>
            <cylinderGeometry args={[0.035, 0.05, 0.85, 16]} />
            <meshStandardMaterial color={colors.chip} roughness={0.5} />
          </mesh>
          {[-1.55, -1.38, -1.21].map((x, i) => (
            <mesh key={x} position={[x, 0.39, 1.31]}>
              <boxGeometry args={[0.08, 0.06, 0.02]} />
              <meshBasicMaterial color={i === 0 ? colors.accent : colors.ink} />
            </mesh>
          ))}
          {[0.2, 0.75, 1.3].map((x) => (
            <Box key={x} size={[0.36, 0.13, 0.03]} position={[x, 0.37, 1.31]} color={colors.chip} edge={colors.accent} />
          ))}
        </>
      );
    case 'shield':
      return <Shield colors={colors} />;
    case 'components':
      return <Components colors={colors} />;
    case 'board':
      return <Board colors={colors} />;
    case 'base':
      return (
        <>
          <Box size={[4, 0.07, 2.6]} position={[0, -0.04, 0]} color={colors.shell} edge={colors.line} />
          <Walls y={0.11} height={0.23} colors={colors} />
          {CORNERS.map(([x, z]) => (
            <Box key={`${x},${z}`} size={[0.14, 0.09, 0.14]} position={[x, 0.045, z]} color={colors.metal} metalness={0.5} />
          ))}
        </>
      );
  }
}
