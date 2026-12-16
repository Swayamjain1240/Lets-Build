import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line } from "@react-three/drei";
import { useEffect, useRef, useState } from "react";

/* ========================================
   NETWORK STRUCTURE
   Existing node positions preserved.
======================================== */

const nodes = [
  [-2.1, 1.1, 0],
  [-0.7, 1.8, -0.5],
  [0.8, 1.2, 0.4],
  [2.0, 0.7, -0.2],
  [-1.7, -0.6, 0.3],
  [-0.2, -0.2, -0.4],
  [1.3, -0.7, 0.5],
  [0.1, -1.6, 0],
];

/* ========================================
   NETWORK CONNECTIONS
   Existing connections preserved.
======================================== */

const connections = [
  [0, 1],
  [0, 4],
  [1, 2],
  [1, 5],
  [2, 3],
  [2, 5],
  [2, 6],
  [3, 6],
  [4, 5],
  [4, 7],
  [5, 6],
  [5, 7],
  [6, 7],
];

/* ========================================
   FLUID FUSION NETWORK PALETTE
======================================== */

const connectionColors = ["#087EF5", "#28E4E2", "#1748DA", "#00C7B7"];

const nodeColors = [
  "#087EF5",
  "#28E4E2",
  "#00C7B7",
  "#1748DA",
  "#087EF5",
  "#28E4E2",
  "#00C7B7",
  "#1748DA",
];

/* ========================================
   NETWORK 3D COMPONENT
======================================== */

const Network = ({ reducedMotion = false }) => {
  const groupRef = useRef(null);

  /* Network movement */

  useFrame((state, delta) => {
    if (reducedMotion || !groupRef.current) return;

    groupRef.current.rotation.y += delta * 0.035;

    groupRef.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.18) * 0.05;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 0.45}
      floatIntensity={reducedMotion ? 0 : 0.15}
      rotationIntensity={reducedMotion ? 0 : 0.05}
    >
      <group ref={groupRef}>
        {/* Network connections */}

        {connections.map(([start, end], index) => {
          const isCenterConnection = start === 5 || end === 5;

          return (
            <Line
              key={`${start}-${end}`}
              points={[nodes[start], nodes[end]]}
              color={
                isCenterConnection
                  ? "#28E4E2"
                  : connectionColors[index % connectionColors.length]
              }
              transparent
              opacity={isCenterConnection ? 0.3 : 0.18}
              lineWidth={isCenterConnection ? 1 : 0.7}
            />
          );
        })}

        {/* Network nodes */}

        {nodes.map((position, index) => {
          const isCenterNode = index === 5;

          return (
            <mesh key={index} position={position}>
              <sphereGeometry args={[isCenterNode ? 0.12 : 0.075, 16, 16]} />

              <meshBasicMaterial
                color={nodeColors[index]}
                transparent
                opacity={isCenterNode ? 0.95 : 0.72}
              />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
};

/* ========================================
   LANDING NETWORK SCENE
======================================== */

const LandingNetworkScene = () => {
  /* Detect reduced-motion preference */

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return false;
    }

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  /* Listen for preference changes */

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreference = (event) => {
      setPrefersReducedMotion(event.matches);
    };

    setPrefersReducedMotion(mediaQuery.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", updatePreference);

      return () => {
        mediaQuery.removeEventListener("change", updatePreference);
      };
    }

    /* Fallback for older browsers */

    mediaQuery.addListener(updatePreference);

    return () => {
      mediaQuery.removeListener(updatePreference);
    };
  }, []);

  return (
    <div
      className="
        absolute
        inset-0
        pointer-events-none
      "
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={prefersReducedMotion ? "demand" : "always"}
        camera={{
          position: [0, 0, 6],
          fov: 42,
        }}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        <Network reducedMotion={prefersReducedMotion} />
      </Canvas>
    </div>
  );
};

export default LandingNetworkScene;
