import { useState } from "react";
import "./App.css";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Vector3 } from "three";
import { cos, sin, chain } from "mathjs";
import { Text } from "@react-three/drei";
import SineCurve from "./SineCurve";
import { MathJax } from "better-react-mathjax";

function App() {
  const [angle, setAngle] = useState(0);
  const v1 = new Vector3(1, 0, 0);
  const v2 = new Vector3(cos(angle), 0, sin(angle));
  const innerProduct: number = v1.dot(v2);
  const calcArcCos = chain(innerProduct).acos().re().done();

  return (
    <>
      <div id="parameter-view">
        Angle:
        <input
          type="range"
          min={0}
          max={2 * Math.PI}
          step={0.01}
          value={angle}
          onChange={(e) => setAngle(parseFloat(e.target.value))}
        />
      </div>
      <div id="vector-view">
        <Canvas camera={{ position: [-4, 5, 10], fov: 45 }}>
          <group scale={[1, 1, -1]}>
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
            <arrowHelper args={[v1, new Vector3(0, 0, 0), 1, "gray", 1, 0.2]} />
            <arrowHelper
              args={[v2, new Vector3(0, 0, 0), 1, "black", 1, 0.2]}
            />
          </group>
        </Canvas>
      </div>
      <div id="graph-view">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <gridHelper
            args={[20, 20, "gray", "lightgray"]}
            rotation-x={Math.PI / 2}
          />
          <SineCurve />
          <group position={new Vector3(0, innerProduct, 0)}>
            <Text
              color="red"
              anchorX="left"
              anchorY="bottom"
              scale={[0.5, 0.5, 0.5]}
            >
              ⟨⋅, ⋅⟩
            </Text>
            <mesh>
              <sphereGeometry args={[0.15, 4, 4]} />
              <meshBasicMaterial color="red" />
            </mesh>
          </group>

          <group position={new Vector3(calcArcCos, 0, 0)}>
            <Text
              color="blue"
              anchorX="left"
              anchorY="top"
              scale={[0.5, 0.5, 0.5]}
            >
              arccos(⟨⋅, ⋅⟩)/(|⋅||⋅|)
            </Text>
            <mesh>
              <sphereGeometry args={[0.15, 4, 4]} />
              <meshBasicMaterial color="blue" />
            </mesh>
          </group>
          <mesh position={new Vector3(calcArcCos, innerProduct, 0)}>
            <sphereGeometry args={[0.15, 4, 4]} />
            <meshBasicMaterial color="gray" />
          </mesh>
        </Canvas>
      </div>
      <span>
        <MathJax>{`\\(\\frac{\\langle v_1, v_2 \\rangle}{\\||v_1\\||\\||v_2\\||}\\)`}</MathJax>{" "}
        = {innerProduct}
      </span>
      <span>
        <MathJax>{`\\(\\arccos\\left(\\frac{\\langle v_1, v_2 \\rangle}{\\||v_1\\||\\||v_2\\||}\\right)\\)`}</MathJax>{" "}
        = {calcArcCos}
      </span>
    </>
  );
}

export default App;
