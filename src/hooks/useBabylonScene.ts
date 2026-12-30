import { FreeCamera } from '@babylonjs/core/Cameras/freeCamera';
import { Engine } from '@babylonjs/core/Engines/engine';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { CreateGround } from '@babylonjs/core/Meshes/Builders/groundBuilder';
import { CreateSphere } from '@babylonjs/core/Meshes/Builders/sphereBuilder';
import { Scene } from '@babylonjs/core/scene';
import { type RefObject, useEffect, useRef, useState } from 'react';
import type { ColorPreset } from '../components/Sidebar.tsx';

const initialCameraPosition = new Vector3(0, 5, -10);

const colorLookup: Record<ColorPreset, Color3> = {
  red: Color3.Red(),
  green: Color3.Green(),
  blue: Color3.Blue(),
};

interface Options {
  color: ColorPreset;
}

/** Shows the 3D scene in a canvas and keeps it in sync with the state of the React component. */
export function useBabylonScene(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  { color }: Options,
) {
  // Shown in the UI, so it is state: a change renders the component again
  const [fps, setFps] = useState(0);

  // BabylonJS draws these itself, so they are refs: a change does not render the component again
  const cameraRef = useRef<FreeCamera>(null);
  const sphereMaterialRef = useRef<StandardMaterial>(null);

  // Creates the scene once. In development, StrictMode runs this twice to check the cleanup function.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = new Engine(canvas, true);
    const scene = new Scene(engine);

    const camera = new FreeCamera(
      'camera1',
      initialCameraPosition.clone(),
      scene,
    );
    camera.setTarget(Vector3.Zero());
    camera.attachControl(canvas, true);
    cameraRef.current = camera;

    const light = new HemisphericLight('light1', new Vector3(0, 1, 0), scene);
    light.intensity = 0.7;

    // The effect below sets the color of the sphere
    const sphere = CreateSphere('sphere', { diameter: 2, segments: 32 }, scene);
    sphere.position.y = 1;
    const sphereMaterial = new StandardMaterial('sphereMaterial', scene);
    sphere.material = sphereMaterial;
    sphereMaterialRef.current = sphereMaterial;

    CreateGround('ground', { width: 6, height: 6 }, scene);

    engine.runRenderLoop(() => scene.render());

    const resizeObserver = new ResizeObserver(() => {
      engine.resize(true);
      scene.render();
    });
    resizeObserver.observe(canvas);

    const fpsInterval = setInterval(
      () => setFps(Math.round(engine.getFps())),
      1000,
    );

    // Runs when the component is unmounted
    return () => {
      clearInterval(fpsInterval);
      resizeObserver.disconnect();
      engine.dispose();
      cameraRef.current = null;
      sphereMaterialRef.current = null;
    };
  }, [canvasRef]);

  // Must stay below the effect that creates the sphere, because effects run in order
  useEffect(() => {
    if (sphereMaterialRef.current) {
      sphereMaterialRef.current.diffuseColor = colorLookup[color];
    }
  }, [color]);

  function resetCamera() {
    const camera = cameraRef.current;
    if (!camera) return;
    camera.position = initialCameraPosition.clone();
    camera.setTarget(Vector3.Zero());
  }

  return { fps, resetCamera };
}
