import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, ContactShadows, Environment, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { motion, useScroll, useTransform } from 'motion/react';

const TimelinePoint = ({ year, title, description, position, active, onHover }: any) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = React.useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += hovered ? 0.05 : 0.01;
      meshRef.current.position.y = Math.sin(state.clock.getElapsedTime() + year) * 0.2;
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, hovered ? 1.5 : 1, 0.1));
    }
  });

  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh 
          ref={meshRef}
          onPointerOver={() => {
            setHovered(true);
            onHover();
          }}
          onPointerOut={() => setHovered(false)}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial 
            color={active || hovered ? "#007BFF" : "#004A99"} 
            metalness={0.8} 
            roughness={0.2} 
            emissive={active || hovered ? "#007BFF" : "#000000"}
            emissiveIntensity={0.5}
          />
        </mesh>
      </Float>
      
      <Text
        position={[0, 2, 0]}
        fontSize={0.8}
        color={active || hovered ? "#007BFF" : "#FFFFFF"}
        font="https://fonts.gstatic.com/s/jetbrainsmono/v13/tDbY2oWUg02qKp-9mmZ82E0.woff2"
      >
        {year}
      </Text>
    </group>
  );
};

const historyData = [
  { year: 1970, title: "Early Foundation", desc: "Mr. Manzoor Ahmed lays the foundation as a small-scale mechanical workshop focused on craftsmanship." },
  { year: 1980, title: "Formal Establishment", desc: "Official beginning of MMEC's professional journey, expanding into machinery manufacturing." },
  { year: 2000, title: "Modernization", desc: "Leadership transitions to Mr. Maqbool Ahmed Mughal, shifting focus to specialized Cold Press systems." },
  { year: 2015, title: "Diversification", desc: "Expansion of product lines including filter machines, blenders, and juice extractors." },
  { year: 2022, title: "Digital Expansion", desc: "Entering a new growth phase with strong digital presence and international export vision." },
  { year: 2026, title: "Market Leader", desc: "Standing as Pakistan's leading cold press manufacturer with 50+ years of engineering roots." }
];

export default function Timeline3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activeIndex, setActiveIndex] = React.useState(0);

  // Map scroll progress to active index
  React.useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      const index = Math.min(Math.floor(v * historyData.length), historyData.length - 1);
      setActiveIndex(index);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-brand-secondary">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Canvas shadows dpr={[1, 2]}>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          
          <group position={[0, 0, 0]}>
            {historyData.map((item, idx) => (
              <TimelinePoint
                key={idx}
                year={item.year}
                title={item.title}
                description={item.desc}
                position={[(idx - activeIndex) * 8, 0, 0]}
                active={idx === activeIndex}
                onHover={() => setActiveIndex(idx)}
              />
            ))}
          </group>
          
          <ContactShadows position={[0, -4, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
          <Environment preset="night" />
        </Canvas>

        {/* Overlay Content */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center max-w-xl px-4">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h2 className="text-white text-4xl font-black uppercase tracking-tighter">
              {historyData[activeIndex].title}
            </h2>
            <p className="text-white/60 text-lg font-light leading-relaxed">
              {historyData[activeIndex].desc}
            </p>
          </motion.div>
        </div>

        {/* Progress Bar */}
        <div className="absolute left-12 top-1/2 -translate-y-1/2 flex flex-col space-y-4">
          {historyData.map((_, idx) => (
            <div 
              key={idx}
              className={`w-1 h-8 rounded-full transition-all duration-500 ${
                idx === activeIndex ? "bg-brand-highlight h-16" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
