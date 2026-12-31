import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { Group } from 'three';
import { LayerModel } from './DeviceLayers';
import { layerHeight, LAYERS } from './layers';
import { readSceneColors } from './sceneColors';
import { StageProps } from './StageProps';
import { sceneAt } from './stages';

export interface DeviceSceneProps {
  /** Scroll progress through the pinned section, 0 to 1. */
  progress: MutableRefObject<number>;
  /** Receives a function that asks for one new frame. */
  onInvalidator: (invalidate: () => void) => void;
  onReady: () => void;
  onLost: () => void;
}

/** Stage width to height at which the device is shown at full size. The stills are captured at it. */
const FULL_SIZE_ASPECT = 1.1;
/** Height the camera sees, in scene units. */
const VIEW_HEIGHT = 6.2;

function Device({ progress, onInvalidator, onReady }: Omit<DeviceSceneProps, 'onLost'>) {
  const colors = useMemo(readSceneColors, []);
  const rig = useRef<Group>(null);
  const layers = useRef<(Group | null)[]>([]);
  const hasDrawn = useRef(false);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    onInvalidator(() => invalidate());
    invalidate();
  }, [invalidate, onInvalidator]);

  useFrame(({ size }) => {
    const group = rig.current;
    if (!group) return;
    const { open, lidOff, emc } = sceneAt(progress.current);
    const pxPerUnit = size.height / VIEW_HEIGHT;
    const fit = Math.min(1, size.width / size.height / FULL_SIZE_ASPECT);
    // Smaller and aside when something else has to share the stage: the other layers, or the antenna.
    group.scale.setScalar(fit * (1.22 - 0.54 * open - 0.14 * lidOff - 0.5 * emc));
    // The stage names sit along the bottom, so the device rides above centre.
    const lift = 70 / pxPerUnit;
    group.position.set(-0.5 * emc * fit, lift - 0.1 - 0.45 * open - 0.25 * lidOff - 0.05 * emc, 0);
    // The turntable turns the device through the chamber stage.
    const turn = Math.max(0, progress.current - 0.8) * 8;
    group.rotation.set(0.16 + 0.1 * lidOff, -0.45 + turn * emc, 0);
    layers.current.forEach((layer, i) => layer?.position.setY(layerHeight(LAYERS[i], open, lidOff)));
    if (!hasDrawn.current) {
      hasDrawn.current = true;
      onReady();
    }
  });

  return (
    <group ref={rig}>
      {LAYERS.map((layer, i) => (
        <group key={layer.id} ref={(node) => void (layers.current[i] = node)}>
          <LayerModel id={layer.id} colors={colors} />
        </group>
      ))}
    </group>
  );
}

/** The device with everything the four labs bring to it. The props stay still while the device moves. */
function Stage(props: Omit<DeviceSceneProps, 'onLost'>) {
  const colors = useMemo(readSceneColors, []);
  const lift = useRef<Group>(null);
  useFrame(({ size }) => {
    const fit = Math.min(1, size.width / size.height / FULL_SIZE_ASPECT);
    lift.current?.scale.setScalar(fit * 0.92);
    lift.current?.position.set(0, (70 * VIEW_HEIGHT) / size.height, 0);
  });
  return (
    <>
      <Device {...props} />
      <group ref={lift}>
        <StageProps progress={props.progress} colors={colors} />
      </group>
    </>
  );
}

/** The canvas draws only when asked, so an idle page costs nothing. */
export default function DeviceScene({ onLost, ...device }: DeviceSceneProps) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ position: [0, 3.2, 11], fov: 30 }}
      gl={{ antialias: true, alpha: true }}
      onCreated={({ camera, gl }) => {
        camera.lookAt(0, 0, 0);
        gl.domElement.addEventListener('webglcontextlost', onLost, { once: true });
      }}
    >
      <hemisphereLight args={['white', 'black', 1.1]} />
      <directionalLight position={[4, 7, 5]} intensity={2.2} />
      <directionalLight position={[-6, 3, 2]} intensity={0.9} />
      <directionalLight position={[0, 2, -6]} intensity={0.8} />
      <Stage {...device} />
    </Canvas>
  );
}
