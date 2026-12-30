import { useRef, useState } from 'react';
import styles from './App.module.css';
import Sidebar, { type ColorPreset } from './components/Sidebar.tsx';
import { useBabylonScene } from './hooks/useBabylonScene.ts';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState<ColorPreset>('red');
  const { fps, resetCamera } = useBabylonScene(canvasRef, { color });

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} />
      <Sidebar
        color={color}
        onColorChange={setColor}
        fps={fps}
        onResetCamera={resetCamera}
      />
    </>
  );
}
