import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, SoftShadows, Environment, ContactShadows } from '@react-three/drei';
import { SceneLayout, SceneObject, ObjectType } from '../types';
import * as THREE from 'three';

// --- Procedural Low-Poly Models ---

const Desk: React.FC<{ data: SceneObject }> = ({ data }) => {
  return (
    <group position={[data.position.x, data.position.y, data.position.z]} rotation={[data.rotation.x * Math.PI / 180, data.rotation.y * Math.PI / 180, data.rotation.z * Math.PI / 180]}>
      {/* Table Top */}
      <mesh castShadow receiveShadow position={[0, 0.7, 0]}>
        <boxGeometry args={[1.2 * data.scale.x, 0.05, 0.6 * data.scale.z]} />
        <meshStandardMaterial color={data.color} roughness={0.8} />
      </mesh>
      {/* Legs */}
      {[-0.55, 0.55].map((x) => (
        <group key={x}>
          <mesh castShadow position={[x * data.scale.x, 0.35, -0.25 * data.scale.z]}>
             <cylinderGeometry args={[0.03, 0.03, 0.7]} />
             <meshStandardMaterial color="#333" />
          </mesh>
          <mesh castShadow position={[x * data.scale.x, 0.35, 0.25 * data.scale.z]}>
             <cylinderGeometry args={[0.03, 0.03, 0.7]} />
             <meshStandardMaterial color="#333" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

const Chair: React.FC<{ data: SceneObject }> = ({ data }) => {
  return (
    <group position={[data.position.x, data.position.y, data.position.z]} rotation={[data.rotation.x * Math.PI / 180, data.rotation.y * Math.PI / 180, data.rotation.z * Math.PI / 180]}>
      {/* Seat */}
      <mesh castShadow receiveShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[0.4, 0.05, 0.4]} />
        <meshStandardMaterial color={data.color} />
      </mesh>
      {/* Back */}
      <mesh castShadow receiveShadow position={[0, 0.9, -0.18]}>
        <boxGeometry args={[0.4, 0.4, 0.05]} />
        <meshStandardMaterial color={data.color} />
      </mesh>
      {/* Legs */}
       <mesh castShadow position={[-0.18, 0.225, 0.18]}> <cylinderGeometry args={[0.02, 0.02, 0.45]} /> <meshStandardMaterial color="#555" /> </mesh>
       <mesh castShadow position={[0.18, 0.225, 0.18]}> <cylinderGeometry args={[0.02, 0.02, 0.45]} /> <meshStandardMaterial color="#555" /> </mesh>
       <mesh castShadow position={[-0.18, 0.225, -0.18]}> <cylinderGeometry args={[0.02, 0.02, 0.45]} /> <meshStandardMaterial color="#555" /> </mesh>
       <mesh castShadow position={[0.18, 0.225, -0.18]}> <cylinderGeometry args={[0.02, 0.02, 0.45]} /> <meshStandardMaterial color="#555" /> </mesh>
    </group>
  );
};

const Blackboard: React.FC<{ data: SceneObject }> = ({ data }) => {
  return (
    <group position={[data.position.x, data.position.y, data.position.z]} rotation={[data.rotation.x * Math.PI / 180, data.rotation.y * Math.PI / 180, data.rotation.z * Math.PI / 180]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3 * data.scale.x, 1.5 * data.scale.y, 0.1]} />
        <meshStandardMaterial color="#2d332d" roughness={0.9} />
      </mesh>
      {/* Frame */}
      <mesh position={[0, 0, -0.06]}>
         <boxGeometry args={[3.1 * data.scale.x, 1.6 * data.scale.y, 0.05]} />
         <meshStandardMaterial color="#5c4033" />
      </mesh>
    </group>
  );
};

const Jerrycan: React.FC<{ data: SceneObject }> = ({ data }) => {
    // Distinctive yellow plastic container
  return (
    <group position={[data.position.x, data.position.y, data.position.z]} rotation={[data.rotation.x * Math.PI / 180, data.rotation.y * Math.PI / 180, data.rotation.z * Math.PI / 180]}>
       <mesh castShadow receiveShadow position={[0, 0.25, 0]}>
         <boxGeometry args={[0.2, 0.5, 0.2]} />
         <meshStandardMaterial color="#FACC15" roughness={0.4} />
       </mesh>
       {/* Handle */}
       <mesh castShadow position={[0, 0.55, 0]}>
           <torusGeometry args={[0.05, 0.02, 8, 12, Math.PI]} />
           <meshStandardMaterial color="#FACC15" />
       </mesh>
    </group>
  );
};

const WindowFrame: React.FC<{ data: SceneObject }> = ({ data }) => {
    return (
        <group position={[data.position.x, data.position.y, data.position.z]} rotation={[data.rotation.x * Math.PI / 180, data.rotation.y * Math.PI / 180, data.rotation.z * Math.PI / 180]}>
            {/* Cutout simulated by placement - this is just the frame on the wall */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[1.5 * data.scale.x, 1.5 * data.scale.y, 0.1]} />
                <meshStandardMaterial color="#87CEEB" transparent opacity={0.3} emissive="#87CEEB" emissiveIntensity={0.5} />
            </mesh>
            {/* Bars/Frame */}
            <mesh position={[0, 0, 0.02]}>
                <boxGeometry args={[1.5 * data.scale.x, 0.05, 0.12]} />
                <meshStandardMaterial color="#333" />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
                <boxGeometry args={[0.05, 1.5 * data.scale.y, 0.12]} />
                <meshStandardMaterial color="#333" />
            </mesh>
        </group>
    )
}

const Chart: React.FC<{ data: SceneObject }> = ({ data }) => {
    return (
        <mesh position={[data.position.x, data.position.y, data.position.z]} rotation={[data.rotation.x * Math.PI / 180, data.rotation.y * Math.PI / 180, data.rotation.z * Math.PI / 180]}>
            <planeGeometry args={[0.8 * data.scale.x, 1.0 * data.scale.y]} />
            <meshStandardMaterial color="#fefefe" side={THREE.DoubleSide} />
            {/* Simple visual representation of text lines */}
            <mesh position={[0,0,0.01]}>
                 <planeGeometry args={[0.6 * data.scale.x, 0.8 * data.scale.y]} />
                 <meshStandardMaterial color={data.color} />
            </mesh>
        </mesh>
    )
}

const Bookshelf: React.FC<{ data: SceneObject }> = ({ data }) => {
    return (
        <group position={[data.position.x, data.position.y, data.position.z]} rotation={[data.rotation.x * Math.PI / 180, data.rotation.y * Math.PI / 180, data.rotation.z * Math.PI / 180]}>
            <mesh castShadow receiveShadow position={[0, 0.75, 0]}>
                <boxGeometry args={[1.2, 1.5, 0.4]} />
                <meshStandardMaterial color={data.color} />
            </mesh>
            {/* Shelves */}
            <mesh position={[0, 0.4, 0]}> <boxGeometry args={[1.1, 0.02, 0.38]} /> <meshStandardMaterial color="#222" /> </mesh>
            <mesh position={[0, 0.8, 0]}> <boxGeometry args={[1.1, 0.02, 0.38]} /> <meshStandardMaterial color="#222" /> </mesh>
            <mesh position={[0, 1.2, 0]}> <boxGeometry args={[1.1, 0.02, 0.38]} /> <meshStandardMaterial color="#222" /> </mesh>
        </group>
    )
}

const GenericProp: React.FC<{ data: SceneObject }> = ({ data }) => {
     return (
        <mesh castShadow receiveShadow position={[data.position.x, data.position.y, data.position.z]} rotation={[data.rotation.x * Math.PI / 180, data.rotation.y * Math.PI / 180, data.rotation.z * Math.PI / 180]}>
            <boxGeometry args={[0.3 * data.scale.x, 0.3 * data.scale.y, 0.3 * data.scale.z]} />
            <meshStandardMaterial color={data.color} />
        </mesh>
    )
}

// --- Main Scene Component ---

const RenderObject: React.FC<{ data: SceneObject }> = ({ data }) => {
    switch (data.type) {
        case ObjectType.DESK: return <Desk data={data} />;
        case ObjectType.TEACHER_DESK: return <Desk data={{...data, scale: {x: 1.5, y: 1, z: 1.5}}} />;
        case ObjectType.CHAIR: return <Chair data={data} />;
        case ObjectType.BLACKBOARD: return <Blackboard data={data} />;
        case ObjectType.WINDOW: return <WindowFrame data={data} />;
        case ObjectType.JERRYCAN: return <Jerrycan data={data} />;
        case ObjectType.CHART: return <Chart data={data} />;
        case ObjectType.BOOKSHELF: return <Bookshelf data={data} />;
        default: return <GenericProp data={data} />;
    }
}

interface ClassroomSceneProps {
  layout: SceneLayout | null;
}

const RoomShell: React.FC<{ wallColor: string, floorColor: string }> = ({ wallColor, floorColor }) => {
    return (
        <group>
            {/* Floor */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                <planeGeometry args={[12, 12]} />
                <meshStandardMaterial color={floorColor} roughness={0.8} />
            </mesh>
            {/* Back Wall */}
            <mesh position={[0, 2.5, -6]} receiveShadow>
                <planeGeometry args={[12, 5]} />
                <meshStandardMaterial color={wallColor} />
            </mesh>
             {/* Left Wall */}
             <mesh position={[-6, 2.5, 0]} rotation={[0, Math.PI/2, 0]} receiveShadow>
                <planeGeometry args={[12, 5]} />
                <meshStandardMaterial color={wallColor} />
            </mesh>
             {/* Right Wall */}
             <mesh position={[6, 2.5, 0]} rotation={[0, -Math.PI/2, 0]} receiveShadow>
                <planeGeometry args={[12, 5]} />
                <meshStandardMaterial color={wallColor} />
            </mesh>
        </group>
    )
}

export const ClassroomScene: React.FC<ClassroomSceneProps> = ({ layout }) => {
  if (!layout) return null;

  return (
    <Canvas shadows camera={{ position: [8, 6, 8], fov: 45 }}>
      <color attach="background" args={['#e0f2fe']} />
      
      {/* Lighting */}
      <ambientLight intensity={layout.ambientLightIntensity} />
      <directionalLight
        castShadow
        position={[layout.sunPosition.x, layout.sunPosition.y, layout.sunPosition.z]}
        intensity={1.5}
        shadow-mapSize={[1024, 1024]}
      >
        <orthographicCamera attach="shadow-camera" args={[-10, 10, 10, -10]} />
      </directionalLight>

      <Environment preset="city" />
      
      {/* Room Structure */}
      <RoomShell wallColor={layout.wallColor} floorColor={layout.floorColor} />

      {/* Generated Objects */}
      {layout.objects.map((obj) => (
        <RenderObject key={obj.id} data={obj} />
      ))}
      
      <ContactShadows position={[0, 0.01, 0]} opacity={0.4} scale={20} blur={2} far={4} />
      <OrbitControls minPolarAngle={0} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
};
