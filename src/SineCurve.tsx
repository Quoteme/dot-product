import { Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { cos, pi } from "mathjs";
import { Vector3 } from "three";

export default function SineCurve() {
  // Move the line backward as camera/player moves forward
  useFrame(() => {});

  const points = (x0: number, x1: number, n: number) =>
    [...Array(n).keys()].map((i) => {
      const x = ((x1 - x0) / n) * i + x0;
      return new Vector3(x, cos(x), 0);
    });

  return (
    <>
      <group>
        <Line
          points={points(-2 * pi, 2 * pi, 100)}
          color="lightgray"
          lineWidth={2}
        />
      </group>
    </>
  );
}
