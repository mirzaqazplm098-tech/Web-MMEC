import React, { Suspense } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, Send, Globe, Clock, Shield } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Float, MeshDistortMaterial, ContactShadows } from '@react-three/drei';

const LocationPin3D = () => {
  return (
    <Canvas shadows dpr={[1, 2]}>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
      <ambientLight intensity={0.7} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} />
      <Suspense fallback={null}>
        <Float speed={3} rotationIntensity={1} floatIntensity={1}>
          <mesh>
            <octahedronGeometry args={[1.5, 0]} />
            <MeshDistortMaterial
              color="#004A99"
              speed={2}
              distort={0.4}
              radius={1}
              roughness={0.1}
              metalness={0.9}
            />
          </mesh>
        </Float>
        <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
};

export default function Contact() {
  return (
    <div className="pt-24 bg-white min-h-screen">
      {/* Hero */}
      <section className="py-24 bg-brand-secondary relative overflow-hidden">
        <div className="absolute inset-0 data-grid opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sans text-xs font-bold uppercase tracking-[0.5em] text-brand-highlight mb-8"
          >
            Get In Touch
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-9xl font-black tracking-tighter uppercase text-white leading-none mb-12"
          >
            Contact <br /> MMEC.
          </motion.h1>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="bg-brand-surface p-12 md:p-16 rounded-[60px] border border-slate-100 shadow-xl"
            >
              <h3 className="text-4xl font-black tracking-tighter uppercase mb-12 text-brand-secondary">Send a Message</h3>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 ml-4">Full Name</label>
                    <input type="text" className="w-full bg-white border border-slate-200 rounded-full px-8 py-4 focus:outline-none focus:border-brand-primary transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 ml-4">Email Address</label>
                    <input type="email" className="w-full bg-white border border-slate-200 rounded-full px-8 py-4 focus:outline-none focus:border-brand-primary transition-colors" placeholder="john@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 ml-4">Subject</label>
                  <select className="w-full bg-white border border-slate-200 rounded-full px-8 py-4 focus:outline-none focus:border-brand-primary transition-colors appearance-none">
                    <option>Product Inquiry</option>
                    <option>Technical Support</option>
                    <option>Spare Parts</option>
                    <option>International Export</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-slate-400 ml-4">Message</label>
                  <textarea rows={6} className="w-full bg-white border border-slate-200 rounded-[32px] px-8 py-6 focus:outline-none focus:border-brand-primary transition-colors" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full bg-brand-primary text-white py-6 rounded-full font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-4 hover:bg-brand-highlight transition-all shadow-xl shadow-brand-primary/20">
                  <span>Send Message</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>

            {/* Contact Info & Map */}
            <div className="space-y-12">
              <div className="h-[400px] bg-brand-surface rounded-[60px] overflow-hidden relative border border-slate-100 shadow-2xl group">
                 <iframe 
                   src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13714.444444444444!2d72.71666666666667!3d30.45!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3922b7b5b5b5b5b5%3A0x5b5b5b5b5b5b5b5b!2sKassowal%2C%20Sahiwal%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1710000000000!5m2!1sen!2s" 
                   width="100%" 
                   height="100%" 
                   style={{ border: 0 }} 
                   allowFullScreen 
                   loading="lazy" 
                   referrerPolicy="no-referrer-when-downgrade"
                   className="grayscale hover:grayscale-0 transition-all duration-700 hover:scale-110"
                 ></iframe>
                 <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-8 rounded-[32px] shadow-xl pointer-events-none">
                    <div className="flex items-start space-x-6">
                       <div className="w-12 h-12 rounded-2xl bg-brand-primary flex items-center justify-center text-white shrink-0">
                          <MapPin className="w-6 h-6" />
                       </div>
                       <div>
                          <h4 className="font-bold uppercase tracking-tight text-brand-secondary mb-2">Headquarters</h4>
                          <p className="text-slate-500 font-light leading-relaxed">
                             Maqbool Mughal Engineering Company,<br />
                             Main Bypass Road, Kassowal,<br />
                             District Sahiwal, Punjab, Pakistan.
                          </p>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="p-10 bg-white border border-slate-100 rounded-[40px] shadow-lg group hover:border-brand-primary transition-all">
                    <Phone className="w-10 h-10 text-brand-primary mb-6" />
                    <h4 className="font-bold uppercase tracking-tight text-brand-secondary mb-2">Phone</h4>
                    <p className="text-slate-500 font-light">+92 305 6893557</p>
                    <p className="text-slate-500 font-light">+92 345 7555557</p>
                 </div>
                 <div className="p-10 bg-white border border-slate-100 rounded-[40px] shadow-lg group hover:border-brand-primary transition-all">
                    <Mail className="w-10 h-10 text-brand-primary mb-6" />
                    <h4 className="font-bold uppercase tracking-tight text-brand-secondary mb-2">Email</h4>
                    <p className="text-slate-500 font-light">info@mmec.pk</p>
                    <p className="text-slate-500 font-light">sales@mmec.pk</p>
                 </div>
              </div>

              <div className="p-12 bg-brand-secondary rounded-[40px] text-white relative overflow-hidden">
                 <div className="absolute inset-0 blueprint-grid opacity-10" />
                 <div className="relative z-10">
                    <MessageCircle className="w-12 h-12 text-brand-highlight mb-8" />
                    <h4 className="text-3xl font-black tracking-tighter uppercase mb-4">Instant Support</h4>
                    <p className="text-white/60 font-light mb-8">Need a quick quote? Chat with our engineering team directly on WhatsApp.</p>
                    <a 
                      href="https://wa.me/923056893557"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-4 bg-[#25D366] text-white px-10 py-4 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform"
                    >
                       <span>Chat on WhatsApp</span>
                       <MessageCircle className="w-4 h-4" />
                    </a>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Support Section */}
      <section className="py-32 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex items-center space-x-6">
                 <Globe className="w-12 h-12 text-brand-primary" />
                 <div>
                    <h4 className="font-bold uppercase tracking-tight text-brand-secondary">Global Shipping</h4>
                    <p className="text-sm text-slate-500">Worldwide logistics support</p>
                 </div>
              </div>
              <div className="flex items-center space-x-6">
                 <Clock className="w-12 h-12 text-brand-primary" />
                 <div>
                    <h4 className="font-bold uppercase tracking-tight text-brand-secondary">24/7 Support</h4>
                    <p className="text-sm text-slate-500">Technical assistance anytime</p>
                 </div>
              </div>
              <div className="flex items-center space-x-6">
                 <Shield className="w-12 h-12 text-brand-primary" />
                 <div>
                    <h4 className="font-bold uppercase tracking-tight text-brand-secondary">Secure Inquiry</h4>
                    <p className="text-sm text-slate-500">Data protection guaranteed</p>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
}
