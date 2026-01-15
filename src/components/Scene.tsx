"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Grid, PerspectiveCamera } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function RotatingBox() {
    const meshRef = useRef<THREE.Mesh>(null);
    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += delta * 0.2;
            meshRef.current.rotation.y += delta * 0.3;
        }
    });

    return (
        <mesh ref={meshRef} position={[2, 0, 0]}>
            <icosahedronGeometry args={[1, 0]} />
            <meshStandardMaterial color={"#ff00ff"} wireframe />
        </mesh>
    );
}

function FloatingShapes() {
    const groupRef = useRef<THREE.Group>(null);
    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5;
        }
    });

    return (
        <group ref={groupRef}>
            <mesh position={[-3, 2, -5]}>
                <torusKnotGeometry args={[0.8, 0.3, 100, 16]} />
                <meshStandardMaterial color={"#00ffff"} wireframe />
            </mesh>
            <mesh position={[4, -2, -3]}>
                <sphereGeometry args={[1, 16, 16]} />
                <meshStandardMaterial color={"#ffff00"} wireframe />
            </mesh>
        </group>
    )
}

export default function Scene() {
    return (
        <div className="absolute inset-0 z-0 bg-[#008080]">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} />

                {/* Retro Grid Floor */}
                <Grid
                    position={[0, -2, 0]}
                    args={[20, 20]}
                    cellColor="#ffffff"
                    sectionColor="#ff00ff"
                    fadeDistance={15}
                    fadeStrength={1}
                    infiniteGrid
                />

                <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade />

                <RotatingBox />
                <FloatingShapes />

                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />

                {/* Fog for depth */}
                <fog attach="fog" args={['#008080', 5, 20]} />
            </Canvas>
        </div>
    );
}
