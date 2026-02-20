import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// Recursive Branch Component
const Branch = React.memo(({ position, rotation, length, thickness, depth, color }) => {
    const meshRef = useRef();

    // Store initial rotation to apply offsets relative to it
    const initialRotation = useMemo(() => rotation, [rotation]);

    useFrame(({ clock }) => {
        if (meshRef.current) {
            const t = clock.getElapsedTime();
            // Gentle wind effect: oscillate rotation slightly using sine waves
            // The sway increases with depth (outer branches move more) or accumulation just happens naturally
            const sway = Math.sin(t * 0.3 + depth) * 0.03;

            meshRef.current.rotation.x = initialRotation[0] + sway * 0.5;
            meshRef.current.rotation.z = initialRotation[2] + sway;
        }
    });

    // Base case: Stop recursion
    if (depth === 0) return null;

    const nextLength = length * 0.8;
    const nextThickness = thickness * 0.7;

    return (
        <group ref={meshRef} position={position} rotation={initialRotation}>
            {/* The Branch Segment */}
            <mesh position={[0, length / 2, 0]}>
                <cylinderGeometry args={[nextThickness, thickness, length, 16]} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.4}
                    metalness={0.6}
                    emissive={color}
                    emissiveIntensity={0.1}
                    transparent
                    opacity={0.8}
                />
            </mesh>

            {/* Child Branches */}
            <Branch
                position={[0, length, 0]}
                rotation={[0.4, 0, 0.3]} // Angled out
                length={nextLength}
                thickness={nextThickness}
                depth={depth - 1}
                color={color}
            />
            <Branch
                position={[0, length, 0]}
                rotation={[-0.3, 0, -0.4]} // Angled out differently
                length={nextLength}
                thickness={nextThickness}
                depth={depth - 1}
                color={color}
            />
        </group>
    );
});

// Scene Content with Responsive Logic
const TreeScene = () => {
    const { viewport } = useThree();
    const isMobile = viewport.width < 8;

    const position = isMobile ? [0, -2, -2] : [4, -3, 0];
    const scale = isMobile ? 0.6 : 1;

    return (
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <group position={position} rotation={[0, -0.5, 0]} scale={scale}>
                <Branch
                    position={[0, 0, 0]}
                    rotation={[0, 0, 0]}
                    length={2.5}
                    thickness={0.2}
                    depth={6} // Depth of recursion
                    color="#d1d1d1"
                />
            </group>
        </Float>
    );
};

// Camera Rig for Mouse Parallax
const CameraRig = () => {
    useFrame((state) => {
        state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 1.5, 0.05);
        state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 2 + state.pointer.y * 0.5, 0.05);
        state.camera.lookAt(0, 0, 0);
    });
    return null;
};

const Tree3D = () => {
    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
            <Canvas camera={{ position: [0, 2, 12], fov: 45 }}>
                {/* Lighting */}
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#10B981" />
                <pointLight position={[-10, 5, -10]} intensity={0.5} color="#059669" />

                {/* Mist/Fog for depth */}
                <fog attach="fog" args={['#000000', 5, 20]} />

                {/* Responsive Tree Scene */}
                <TreeScene />
                <CameraRig />

                {/* Background Particles */}
                <Sparkles count={50} scale={10} size={2} speed={0.4} opacity={0.5} color="#10B981" />
            </Canvas>
        </div>
    );
};

export default Tree3D;
