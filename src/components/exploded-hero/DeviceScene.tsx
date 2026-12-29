import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Vector3, type Group } from 'three';
import { LayerModel } from './DeviceLayers';
import { LABEL_COLUMN_PX, LABELLED_LAYERS, LAYERS, timeline } from './layers';
import { readSceneColors } from './sceneColors';

export interface ScreenPoint {
  x: number;
  y: number;
}

export interface DeviceSceneProps {
  /** Scroll progress through the pinned section, 0 to 1. */
  progress: MutableRefObject<number>;
  /** Receives a function that asks for one new frame. */
  onInvalidator: (invalidate: () => void) => void;
  /** Where each labelled layer's anchor landed on screen, in the order of LABELLED_LAYERS. */
  onFrame: (points: ScreenPoint[], reveal: number) => void;
  onReady: () => void;
  onLost: () => void;
}

/** Stage width to height at which the device is shown at full size. The stills are captured at it. */
const FULL_SIZE_ASPECT = 1.1;
/** Widest the open device gets, and the height the camera sees, in scene units. */
const OPEN_WIDTH = 5.2;
const VIEW_HEIGHT = 6.2;

function Device({ progress, onInvalidator, onFrame, onReady }: Omit<DeviceSceneProps, 'onLost'>) {
  const colors = useMemo(readSceneColors, []);
  const rig = useRef<Group>(null);
  const layers = useRef<(Group | null)[]>([]);
  const hasDrawn = useRef(false);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    onInvalidator(() => invalidate());
    invalidate();
  }, [invalidate, onInvalidator]);

  useFrame(({ camera, size }) => {
    const group = rig.current;
    if (!group) return;
    const { tilt, open, callouts } = timeline(progress.current);
    const pxPerUnit = size.height / VIEW_HEIGHT;
    const closedFit = Math.min(1, size.width / size.height / FULL_SIZE_ASPECT);
    // Opened up, the device moves left and shrinks as needed to leave the labels their column.
    const openFit = Math.min(1, (size.width - LABEL_COLUMN_PX) / (OPEN_WIDTH * pxPerUnit));
    const fit = closedFit + (openFit - closedFit) * open;
    group.scale.setScalar(fit * (1.25 - 0.41 * open));
    group.position.set((-LABEL_COLUMN_PX / 2 / pxPerUnit) * open, -0.1 - 0.3 * open, 0);
    group.rotation.set(0.06 + 0.1 * tilt, -0.35 - 0.2 * tilt, 0);
    layers.current.forEach((layer, i) => layer?.position.setY(LAYERS[i].lift * open));
    group.updateMatrixWorld(true);

    const points = LABELLED_LAYERS.map((layer) => {
      const [x, y, z] = layer.anchor;
      const at = group.localToWorld(new Vector3(x, y + layer.lift * open, z)).project(camera);
      return { x: ((at.x + 1) / 2) * size.width, y: ((1 - at.y) / 2) * size.height };
    });
    onFrame(points, callouts);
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
      <Device {...device} />
    </Canvas>
  );
}
