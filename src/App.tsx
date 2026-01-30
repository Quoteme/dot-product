import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { GridHelper } from "three";

function App() {
  return (
    <div id="canvas-container">
      <Canvas>
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={1}
          maxDistance={10}
          autoRotate={false}
          rotateSpeed={0.5}
        />
        <gridHelper args={[20, 20, "gray", "lightgray"]} />
        <gridHelper
          args={[20, 20, "gray", "lightgray"]}
          rotation-x={Math.PI / 2}
        />
        <gridHelper
          args={[20, 20, "gray", "lightgray"]}
          rotation-z={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}

export default App;
