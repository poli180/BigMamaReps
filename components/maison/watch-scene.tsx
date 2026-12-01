"use client";
import {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Group, MeshStandardMaterial, PMREMGenerator } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { MotionValue } from "framer-motion";
class SceneBoundary extends Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const texture = pmrem.fromScene(room, 0.04);
    scene.environment = texture.texture;
    return () => {
      scene.environment = null;
      texture.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}
// Original abstract placeholder. Replace this group with an optimized GLB when supplied.
function PlaceholderWatch({ progress }: { progress: MotionValue<number> }) {
  const group = useRef<Group>(null);
  const metal = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#b7a17d",
        metalness: 1,
        roughness: 0.23,
      }),
    [],
  );
  const dark = useMemo(
    () =>
      new MeshStandardMaterial({
        color: "#141a19",
        metalness: 0.65,
        roughness: 0.37,
      }),
    [],
  );
  useEffect(
    () => () => {
      metal.dispose();
      dark.dispose();
    },
    [metal, dark],
  );
  useFrame(({ clock, pointer }) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    group.current.rotation.y +=
      ((progress.get() - 0.5) * 1.1 +
        Math.sin(t * 0.18) * 0.09 +
        pointer.x * 0.1 -
        group.current.rotation.y) *
      0.035;
    group.current.rotation.x +=
      (0.12 + pointer.y * 0.06 - group.current.rotation.x) * 0.035;
  });
  return (
    <group ref={group} rotation={[0.12, -0.25, -0.24]}>
      <mesh material={metal} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.13, 1.13, 0.22, 96]} />
      </mesh>
      <mesh material={metal} position={[0, 0, 0.14]}>
        <torusGeometry args={[1.025, 0.09, 16, 96]} />
      </mesh>
      <mesh material={dark} position={[0, 0, 0.15]}>
        <circleGeometry args={[0.98, 96]} />
      </mesh>
      {Array.from({ length: 60 }, (_, i) => {
        const a = (i * Math.PI) / 30;
        return (
          <mesh
            key={i}
            material={metal}
            position={[Math.sin(a) * 0.88, Math.cos(a) * 0.88, 0.18]}
            rotation={[0, 0, -a]}
          >
            <boxGeometry
              args={[
                i % 5 === 0 ? 0.026 : 0.009,
                i % 5 === 0 ? 0.12 : 0.035,
                0.015,
              ]}
            />
          </mesh>
        );
      })}
      <group position={[0, 0, 0.21]} rotation={[0, 0, Math.PI / 3]}>
        <mesh material={metal} position={[0, 0.24, 0]}>
          <boxGeometry args={[0.045, 0.56, 0.025]} />
        </mesh>
      </group>
      <group position={[0, 0, 0.24]} rotation={[0, 0, -Math.PI / 3]}>
        <mesh material={metal} position={[0, 0.33, 0]}>
          <boxGeometry args={[0.028, 0.78, 0.02]} />
        </mesh>
      </group>
      <mesh material={metal} position={[0, 0, 0.27]}>
        <sphereGeometry args={[0.055, 16, 16]} />
      </mesh>
      <mesh
        material={metal}
        rotation={[0, 0, Math.PI / 2]}
        position={[1.19, 0, 0]}
      >
        <cylinderGeometry args={[0.1, 0.1, 0.16, 24]} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          {[-0.65, 0.65].map((x) => (
            <mesh
              key={x}
              material={metal}
              position={[x, side * 1.07, -0.03]}
              rotation={[0, 0, side * x * 0.2]}
            >
              <boxGeometry args={[0.16, 0.45, 0.2]} />
            </mesh>
          ))}
          <mesh position={[0, side * 1.76, -0.06]}>
            <boxGeometry args={[1.14, 1.38, 0.13]} />
            <meshStandardMaterial color="#161514" roughness={0.86} />
          </mesh>
          <mesh material={metal} position={[0, side * 1.16, 0.02]}>
            <boxGeometry args={[1.2, 0.075, 0.18]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
export default function WatchScene({
  progress,
}: {
  progress: MotionValue<number>;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    let inView = true;
    const update = () => setActive(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <SceneBoundary>
      <div ref={container} className="v-canvas" aria-hidden="true">
        {!lost && (
          <Canvas
            dpr={[1, 1.5]}
            frameloop={active ? "always" : "never"}
            camera={{ position: [0, 0, 6.8], fov: 38 }}
            gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener(
                "webglcontextlost",
                () => setLost(true),
                { once: true },
              );
            }}
            fallback={null}
          >
            <Suspense fallback={null}>
              <color attach="background" args={["#111512"]} />
              <Environment />
              <ambientLight intensity={0.4} />
              <directionalLight position={[3, 4, 5]} intensity={2} />
              <PlaceholderWatch progress={progress} />
            </Suspense>
          </Canvas>
        )}
      </div>
    </SceneBoundary>
  );
}
