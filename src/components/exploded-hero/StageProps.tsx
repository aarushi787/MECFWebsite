import { useEffect, useMemo, useRef, type MutableRefObject, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import { BufferAttribute, BufferGeometry, Object3D, type Group, type InstancedMesh, type Material, type Mesh, type PointLight, type Points, type PointsMaterial } from 'three';
import { sceneAt } from './stages';
import type { SceneColors } from './sceneColors';

export interface StagePropsProps {
  progress: MutableRefObject<number>;
  colors: SceneColors;
}

type Scene = ReturnType<typeof sceneAt>;

/** Shows its children in proportion to one scene weight, and skips drawing them at zero. */
function Fade({ progress, weight, children }: { progress: MutableRefObject<number>; weight: (scene: Scene) => number; children: ReactNode }) {
  const group = useRef<Group>(null);
  useFrame(() => {
    const node = group.current;
    if (!node) return;
    const amount = weight(sceneAt(progress.current));
    node.visible = amount > 0.001;
    node.traverse((child) => {
      const material = (child as Mesh).material as Material | undefined;
      if (!material) return;
      material.userData.opacity ??= material.opacity;
      material.transparent = true;
      material.opacity = material.userData.opacity * amount;
    });
  });
  return <group ref={group}>{children}</group>;
}

/** Design: the drawing-board grid under the opened device. */
function BlueprintGrid({ progress, colors }: StagePropsProps) {
  return (
    <Fade progress={progress} weight={(s) => s.open * 0.45}>
      <gridHelper args={[7, 14, colors.line, colors.line]} position={[0, -1.75, 0]} />
    </Fade>
  );
}

const PROBES: readonly { tip: [number, number, number]; lean: number }[] = [
  { tip: [-0.75, 0.3, -0.1], lean: 0.55 },
  { tip: [0.75, 0.26, 0.35], lean: -0.55 },
];
const TRACE_POINTS = 90;

/** Test and measurement: two probes on the board and the signal they read. */
function Probes({ progress, colors }: StagePropsProps) {
  const probes = useRef<Group>(null);
  const trace = useMemo(() => {
    const points = new Float32Array(TRACE_POINTS * 3);
    for (let i = 0; i < TRACE_POINTS; i += 1) {
      const x = -1.3 + (i / (TRACE_POINTS - 1)) * 2.6;
      const y = Math.sign(Math.sin(x * 7)) * 0.16 + Math.sin(x * 23) * 0.04;
      points.set([x, y, 0], i * 3);
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(points, 3));
    return geometry;
  }, []);
  useEffect(() => () => trace.dispose(), [trace]);
  useFrame(() => {
    const { probes: weight } = sceneAt(progress.current);
    probes.current?.position.setY((1 - weight) * 1.2);
    trace.setDrawRange(0, Math.round(TRACE_POINTS * weight));
  });

  return (
    <Fade progress={progress} weight={(s) => s.probes}>
      <group ref={probes}>
        {PROBES.map(({ tip, lean }) => (
          <group key={lean} position={tip} rotation={[0, 0, lean]}>
            <mesh position={[0, 0.12, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.05, 0.24, 16]} />
              <meshStandardMaterial color={colors.ink} metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.72, 0]}>
              <cylinderGeometry args={[0.09, 0.07, 0.96, 20]} />
              <meshStandardMaterial color={colors.accent} roughness={0.4} />
            </mesh>
          </group>
        ))}
      </group>
      <group position={[0, 1.2, -0.9]}>
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[2.9, 0.8]} />
          <meshBasicMaterial color={colors.chip} />
        </mesh>
        <points geometry={trace}>
          <pointsMaterial color={colors.accent} size={0.05} />
        </points>
      </group>
    </Fade>
  );
}

const PARTICLES = 220;
const CLIMATE_HEIGHT = 3.4;

/** Environmental: frost settling, then heat rising, with light to match. */
function Climate({ progress, colors }: StagePropsProps) {
  const points = useRef<Points>(null);
  const light = useRef<PointLight>(null);
  const seeds = useMemo(
    () => Array.from({ length: PARTICLES }, (_, i) => [((i * 0.618) % 1) * 5.4 - 2.7, (i * 0.414) % 1, ((i * 0.732) % 1) * 3.6 - 1.8] as const),
    [],
  );
  const geometry = useMemo(() => {
    const buffer = new BufferGeometry();
    buffer.setAttribute('position', new BufferAttribute(new Float32Array(PARTICLES * 3), 3));
    return buffer;
  }, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(() => {
    const { climate, heat } = sceneAt(progress.current);
    const drift = progress.current * 14 * (heat > 0.5 ? 1 : -1);
    const position = geometry.getAttribute('position') as BufferAttribute;
    seeds.forEach(([x, y, z], i) => {
      const height = (((y + drift * 0.18) % 1) + 1) % 1;
      position.setXYZ(i, x, height * CLIMATE_HEIGHT - 1.2, z);
    });
    position.needsUpdate = true;
    const color = colors.cold.clone().lerp(colors.accent, heat);
    (points.current?.material as PointsMaterial | undefined)?.color.copy(color);
    if (light.current) {
      light.current.color.copy(color);
      light.current.intensity = climate * 22;
    }
  });

  return (
    <>
      {/* Stays in the scene at zero intensity, so lighting never has to be recompiled mid-scroll. */}
      <pointLight ref={light} position={[0, 1.6, 1.4]} intensity={0} distance={9} />
      <Fade progress={progress} weight={(s) => s.climate}>
        <points ref={points} geometry={geometry} frustumCulled={false}>
          <pointsMaterial size={0.055} />
        </points>
      </Fade>
    </>
  );
}

const CONES_X = 16;
const CONES_Y = 8;
const RINGS = 4;

/** Radio waves leaving the device. A child of Fade, so its opacity is set before Fade applies it. */
function Waves({ progress, colors }: StagePropsProps) {
  const rings = useRef<(Mesh | null)[]>([]);
  useFrame(() => {
    rings.current.forEach((ring, i) => {
      if (!ring) return;
      const phase = (Math.max(0, progress.current - 0.76) * 16 + i / RINGS) % 1;
      ring.scale.setScalar(1.2 + phase * 1.7);
      (ring.material as Material).userData.opacity = 1 - phase * 0.75;
    });
  });
  return (
    <>
      {Array.from({ length: RINGS }, (_, i) => (
        <mesh key={i} ref={(node) => void (rings.current[i] = node)} position={[-0.5, 0.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1, 0.016, 8, 96]} />
          <meshBasicMaterial color={colors.accent} />
        </mesh>
      ))}
    </>
  );
}

/** EMI/EMC: absorber cones, turntable, antenna mast and the waves between device and antenna. */
function Chamber({ progress, colors }: StagePropsProps) {
  const cones = useRef<InstancedMesh>(null);
  const antenna = useRef<Group>(null);

  useEffect(() => {
    const mesh = cones.current;
    if (!mesh) return;
    const marker = new Object3D();
    for (let i = 0; i < CONES_X * CONES_Y; i += 1) {
      marker.position.set(((i % CONES_X) - (CONES_X - 1) / 2) * 0.55, (Math.floor(i / CONES_X) - (CONES_Y - 1) / 2) * 0.55 + 0.6, -3.4);
      marker.rotation.set(Math.PI / 2, Math.PI / 4, 0);
      marker.updateMatrix();
      mesh.setMatrixAt(i, marker.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame(() => {
    const p = progress.current;
    // The mast climbs while the waves travel out from the device.
    antenna.current?.position.setY(-0.2 + Math.min(1, Math.max(0, (p - 0.8) / 0.18)) * 1.5);
  });

  return (
    <Fade progress={progress} weight={(s) => s.emc}>
      <instancedMesh ref={cones} args={[undefined, undefined, CONES_X * CONES_Y]} frustumCulled={false}>
        <coneGeometry args={[0.34, 0.6, 4]} />
        <meshStandardMaterial color={colors.chamber} roughness={0.9} flatShading />
      </instancedMesh>
      <mesh position={[-0.5, -0.32, 0]}>
        <cylinderGeometry args={[2.05, 2.05, 0.14, 72]} />
        <meshStandardMaterial color={colors.metal} metalness={0.3} roughness={0.6} />
      </mesh>
      <group position={[2.75, 0, 0]}>
        <mesh position={[0, 0.55, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.7, 16]} />
          <meshStandardMaterial color={colors.ink} metalness={0.4} roughness={0.4} />
        </mesh>
        <group ref={antenna}>
          {[0.62, 0.48, 0.34, 0.2].map((length, i) => (
            <mesh key={length} position={[-0.1 - i * 0.15, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.022, 0.022, length * 1.5, 8]} />
              <meshStandardMaterial color={colors.accent} />
            </mesh>
          ))}
          <mesh position={[-0.33, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.025, 0.025, 0.66, 8]} />
            <meshStandardMaterial color={colors.ink} />
          </mesh>
        </group>
      </group>
      <Waves progress={progress} colors={colors} />
    </Fade>
  );
}

export function StageProps(props: StagePropsProps) {
  return (
    <>
      <BlueprintGrid {...props} />
      <Probes {...props} />
      <Climate {...props} />
      <Chamber {...props} />
    </>
  );
}
