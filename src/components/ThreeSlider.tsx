import React, { useRef, useState, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, ContactShadows, Environment, MeshDistortMaterial, PerspectiveCamera, Torus, Box, Cylinder, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

const MinimalBackground = () => {
  const group = useRef<THREE.Group>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, mousePos.y * 0.05, 0.05);
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, mousePos.x * 0.05, 0.05);
    }
  });

  return (
    <group ref={group}>
      <gridHelper args={[100, 50, "#222222", "#111111"]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -10]} />
      {[...Array(20)].map((_, i) => (
        <Float key={i} speed={0.3} rotationIntensity={0.05} floatIntensity={0.05}>
          <mesh position={[Math.random() * 40 - 20, Math.random() * 30 - 15, -15]}>
            <boxGeometry args={[0.1, 0.1, 0.1]} />
            <meshStandardMaterial color="#ffffff" opacity={0.05} transparent />
          </mesh>
        </Float>
      ))}
    </group>
  );
};

const MachineModel = ({ type, active }: any) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      meshRef.current.scale.setScalar(THREE.MathUtils.lerp(meshRef.current.scale.x, active ? 1.2 : 0, 0.05));
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        {type === 'cold-press' && <cylinderGeometry args={[0.8, 0.8, 2.5, 6]} />}
        {type === 'juicer' && <torusGeometry args={[1, 0.2, 8, 50]} />}
        {type === 'filter' && <boxGeometry args={[1.2, 1.2, 1.2]} />}
        <meshStandardMaterial
          color="#ffffff"
          wireframe
          opacity={active ? 0.1 : 0}
          transparent
        />
      </mesh>
    </group>
  );
};

const slides = [
  {
    id: 'cold-press',
    title: "Mini Oil Press Machine",
    description: "Industrial-grade extraction for 100% pure organic oils. Engineered for maximum yield and zero chemical residue.",
    color: "#004A99",
    type: 'cold-press'
  },
  {
    id: 'juicer',
    title: "Commercial Juicer Press",
    description: "High-efficiency juicing for all fruits and vegetables. Built with heavy-duty stainless steel for continuous operation.",
    color: "#007BFF",
    type: 'juicer'
  },
  {
    id: 'filter',
    title: "Industrial Oil Filter",
    description: "Advanced high-pressure filtration system. Delivers crystal clear, residue-free premium oil for international markets.",
    color: "#002D5E",
    type: 'filter'
  }
];

export default function ThreeSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[70vh] md:h-[90vh] bg-[#050505] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.03] pointer-events-none" />
      
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <MinimalBackground />
          <Sparkles count={40} scale={15} size={1} speed={0.2} opacity={0.1} color="#FFFFFF" />
          <group position={[0, 0, 0]}>
            {slides.map((slide, idx) => (
              <group key={idx} position={[(idx - activeIndex) * 6, 0, 0]}>
                <MachineModel
                  type={slide.type}
                  color={slide.color}
                  active={idx === activeIndex}
                />
              </group>
            ))}
          </group>
          <ContactShadows position={[0, -3.5, 0]} opacity={0.4} scale={20} blur={2.5} far={4.5} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex space-x-4 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`w-16 h-1.5 rounded-full transition-all duration-500 ${
              idx === activeIndex ? "bg-brand-primary w-32" : "bg-brand-primary/20"
            }`}
          />
        ))}
      </div>

      <div className="absolute top-1/2 left-8 md:left-24 -translate-y-1/2 max-w-lg pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-highlight mb-4">
              Featured Machinery 0{activeIndex + 1}
            </h2>
            <h1 className="text-5xl md:text-8xl font-display font-black tracking-tighter uppercase mb-8 leading-[0.85] text-white">
              {slides[activeIndex].title}
            </h1>
            <p className="text-white/60 font-light leading-relaxed text-xl max-w-md">
              {slides[activeIndex].description}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 pointer-events-auto">
              <a 
                href="https://wa.me/923056893557"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-primary text-white px-10 py-4 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-highlight transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center space-x-2"
              >
                <span>Contact Now</span>
              </a>
              <Link 
                to="/oil"
                className="bg-white text-brand-primary border border-brand-primary/20 px-10 py-4 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-surface transition-all shadow-xl flex items-center justify-center space-x-2"
              >
                <span>View Products</span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right Side Image for First Slide */}
      <AnimatePresence>
        {activeIndex === 0 && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="absolute top-1/2 right-8 md:right-24 -translate-y-1/2 hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-primary/20 blur-3xl rounded-full" />
              <img 
                src="https://images.pexels.com/photos/36401983/pexels-photo-36401983.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="MMEC Logo Large" 
                className="w-96 h-96 object-contain relative z-10 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
