import React, { useRef, Suspense, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, ContactShadows, Text, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { BookOpen, Clock, User, ArrowRight, Settings, ArrowLeft, MessageCircle, Search } from 'lucide-react';
import { useParams, Link } from 'react-router-dom';

const FloatingBlogCard = ({ position, rotation, color, title }: any) => {
  const mesh = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
      mesh.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh position={position} rotation={rotation} ref={mesh}>
        <boxGeometry args={[3, 4, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.1} metalness={0.8} />
        <Text
          position={[0, 1.5, 0.06]}
          fontSize={0.2}
          color="white"
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mQoQDjQSkFtoMM3T6r8E7mF71Q-g.woff"
          maxWidth={2.5}
          textAlign="center"
        >
          {title}
        </Text>
      </mesh>
    </Float>
  );
};

const BlogScene = () => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
      
      <Suspense fallback={null}>
        <FloatingBlogCard position={[-4, 1, 0]} rotation={[0, 0.2, 0]} color="#004A99" title="The Future of Cold Press Technology" />
        <FloatingBlogCard position={[0, -1, 2]} rotation={[0, 0, 0]} color="#007BFF" title="Health Benefits of Pure Mustard Oil" />
        <FloatingBlogCard position={[4, 1, 0]} rotation={[0, -0.2, 0]} color="#002D5E" title="Industrial Maintenance Guide 2026" />
        
        <Sparkles count={100} scale={15} size={2} speed={0.4} opacity={0.2} color="#004A99" />
        <ContactShadows position={[0, -4.5, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
        <Environment preset="city" />
      </Suspense>
    </>
  );
};

export default function Blog() {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState('');
  
  const posts = [
    {
      id: 1,
      title: "The Future of Cold Press Technology",
      excerpt: "How modern engineering is revolutionizing traditional oil extraction methods for higher yield and purity.",
      content: `
        The industrial landscape is shifting rapidly, and oil extraction is no exception. Traditional methods, while effective for centuries, often rely on chemical solvents or high heat that can degrade the quality of the final product. 
        
        At MMEC, we are pioneering the next generation of cold press technology. Our latest machines utilize precision-engineered screws and advanced temperature monitoring systems to ensure that seeds are processed at optimal conditions. This not only increases the yield but also preserves 100% of the natural nutrients, enzymes, and flavor profiles that consumers demand today.
        
        Key innovations include:
        - Real-time thermal sensors
        - High-torque, low-RPM motors
        - Food-grade SS 316 contact parts
        
        As we look towards 2026, our goal is to make this high-end technology accessible to small and medium enterprises across Pakistan and beyond.
      `,
      category: "Machinery",
      author: "MMEC Engineering Team",
      date: "March 01, 2026",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: 2,
      title: "Health Benefits of Pure Mustard Oil",
      excerpt: "Discover why cold-pressed mustard oil is becoming a global superfood for heart health and immunity.",
      content: `
        Mustard oil has been a staple in South Asian kitchens for generations, but its global reputation is currently undergoing a massive transformation. Modern nutritional science is finally catching up to what traditional wisdom always knew: pure, cold-pressed mustard oil is a nutritional powerhouse.
        
        Unlike refined oils that are stripped of their benefits during processing, cold-pressed mustard oil retains its high levels of monounsaturated fatty acids (MUFA) and polyunsaturated fatty acids (PUFA), which are essential for heart health.
        
        Benefits include:
        - Rich in Omega-3 and Omega-6 fatty acids
        - Natural anti-inflammatory properties
        - High smoke point for safe cooking
        - Promotes skin and hair health
        
        By using MMEC's cold press machinery, producers can guarantee a product that is free from argemone oil and other common adulterants, providing a truly healthy choice for families.
      `,
      category: "Health",
      author: "Nutrition Desk",
      date: "Feb 25, 2026",
      image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=1200"
    },
    {
      id: 3,
      title: "Industrial Maintenance Guide 2026",
      excerpt: "Essential tips for maintaining your oil press machinery to ensure 24/7 operation and longevity.",
      content: `
        Maintaining industrial machinery is not just about fixing things when they break; it's about preventing the break in the first place. For oil press operators, downtime can mean significant financial loss.
        
        Our 2026 maintenance guide focuses on predictive care. By monitoring the sound and vibration patterns of your machine, you can often identify issues before they become critical.
        
        Daily Checklist:
        1. Clean the pressing chamber after every shift.
        2. Check all lubrication points.
        3. Inspect electrical connections for wear.
        
        Monthly Deep Dive:
        - Calibrate temperature sensors.
        - Check gear oil levels.
        - Inspect the pressing screw for signs of pitting.
        
        MMEC provides full technical support and genuine spare parts to ensure your investment continues to perform at its peak for decades.
      `,
      category: "Maintenance",
      author: "Technical Support",
      date: "Feb 20, 2026",
      image: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=1200"
    }
  ];

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedPost = id ? posts.find(p => p.id === parseInt(id)) : null;

  if (selectedPost) {
    return (
      <div className="pt-24 bg-white min-h-screen">
        {/* Top Featured Image (Full Width) */}
        <section className="relative h-[50vh] md:h-[70vh] overflow-hidden">
          <img 
            src={selectedPost.image} 
            alt={selectedPost.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-secondary/40" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-16">
              <Link to="/blog" className="inline-flex items-center space-x-2 text-white font-bold uppercase tracking-widest text-xs mb-8 hover:-translate-x-2 transition-transform">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Insights</span>
              </Link>
              <div className="space-y-4">
                <span className="bg-brand-highlight text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {selectedPost.category}
                </span>
                <h1 className="text-4xl md:text-7xl font-display font-black tracking-tighter uppercase text-white leading-none max-w-4xl">
                  {selectedPost.title}
                </h1>
                <div className="flex items-center space-x-6 text-white/80 text-[10px] font-bold uppercase tracking-widest pt-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span>{selectedPost.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{selectedPost.author}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full Blog Content */}
        <section className="py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-xl prose-slate max-w-none">
              <div className="text-slate-600 font-light leading-relaxed whitespace-pre-line">
                {selectedPost.content}
              </div>
            </div>

            {/* Contact Now CTA */}
            <div className="mt-24 p-12 bg-brand-surface rounded-[40px] border border-slate-100 text-center">
              <h3 className="text-3xl font-black tracking-tighter uppercase text-brand-secondary mb-4">Interested in our technology?</h3>
              <p className="text-slate-500 font-light mb-8">Get in touch with our experts for a personalized consultation.</p>
              <a 
                href="https://wa.me/923056893557"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-4 bg-brand-primary text-white px-12 py-5 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-highlight transition-all shadow-2xl shadow-brand-primary/20"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Contact Now</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-24 bg-white min-h-screen">
      {/* 3D Hero Section */}
      <section className="relative h-[60vh] bg-brand-secondary overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
        <div className="absolute inset-0 z-0">
          <Canvas>
            <BlogScene />
          </Canvas>
        </div>
        
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.5em] text-brand-highlight">Knowledge Hub</h2>
            <h1 className="text-6xl md:text-9xl font-display font-black tracking-tighter uppercase text-white leading-none">
              MMEC <br /> Insights.
            </h1>
            <p className="text-white/60 font-light max-w-xl mx-auto text-lg">
              Exploring the intersection of engineering excellence, industrial innovation, and sustainable health.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="py-12 bg-brand-surface border-b border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-primary transition-colors" />
            <input 
              type="text" 
              placeholder="Search articles by title, category, or keyword..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-full pl-16 pr-8 py-5 focus:outline-none focus:border-brand-primary transition-all shadow-lg shadow-slate-200/50"
            />
          </div>
        </div>
      </section>

      {/* Blog Feed */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post, idx) => (
                  <motion.article
                    key={post.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="group flex flex-col"
                  >
                    <div className="aspect-[4/5] rounded-[40px] overflow-hidden mb-8 relative shadow-2xl">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-6 left-6 bg-brand-primary text-white px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {post.category}
                      </div>
                    </div>
                    
                    <div className="space-y-4 px-4 flex-1 flex flex-col">
                      <div className="flex items-center space-x-4 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="w-3 h-3" />
                          <span>{post.author}</span>
                        </div>
                      </div>
                      <h3 className="text-3xl font-display font-black tracking-tighter uppercase text-brand-secondary group-hover:text-brand-primary transition-colors leading-none">
                        {post.title}
                      </h3>
                      <p className="text-slate-500 font-light leading-relaxed flex-1">
                        {post.excerpt}
                      </p>
                      <div className="pt-6">
                        <Link 
                          to={`/blog/${post.id}`}
                          className="inline-flex items-center space-x-2 text-brand-primary font-bold uppercase tracking-widest text-[10px] hover:translate-x-2 transition-transform"
                        >
                          <span>View Article</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-24">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                <Search className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-2xl font-black tracking-tighter uppercase text-brand-secondary mb-4">No articles found</h3>
              <p className="text-slate-500 font-light">Try searching for something else or browse our categories.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="mt-8 text-brand-primary font-bold uppercase tracking-widest text-xs hover:underline"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Admin Section (Mock) */}
      <section className="py-32 bg-brand-surface relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-[60px] p-16 shadow-3xl border border-slate-100 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <div className="w-16 h-16 bg-brand-highlight rounded-2xl flex items-center justify-center mb-8">
                <Settings className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-4xl font-display font-black tracking-tighter uppercase text-brand-secondary mb-6">Author Access Only</h3>
              <p className="text-slate-600 font-light text-lg leading-relaxed">
                The MMEC Blog is curated exclusively by our engineering and health experts. Only authorized administrators can publish new insights to ensure technical accuracy and quality.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-brand-primary text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-brand-highlight transition-all shadow-xl shadow-brand-primary/20">
                Admin Login
              </button>
              <button className="bg-white text-brand-primary border border-brand-primary/20 px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-brand-surface transition-all">
                Request Contribution
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
