import React from 'react';
import { motion } from 'motion/react';
import CircularTimeline from '../components/CircularTimeline';
import { Shield, Target, Eye, Award, Globe, Users, Quote, Calendar, MapPin, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-24 bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-brand-secondary">
        <div className="absolute inset-0 data-grid opacity-20" />
        <div className="relative z-10 text-center px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-sans text-xs font-bold uppercase tracking-[0.5em] text-brand-highlight mb-8"
          >
            Since 1980
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-9xl font-display font-black tracking-tighter uppercase text-white leading-none"
          >
            Our <br /> Legacy.
          </motion.h1>
        </div>
      </section>

      {/* Vision & Mission - Enhanced */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-16 bg-brand-surface rounded-[60px] border border-slate-100 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-bl-[100px] group-hover:w-40 group-hover:h-40 transition-all" />
              <Eye className="w-16 h-16 text-brand-primary mb-12" />
              <h3 className="text-4xl font-display font-black tracking-tighter uppercase mb-8 text-brand-secondary">Our Vision</h3>
              <p className="text-slate-600 font-light leading-relaxed text-xl italic">
                "To empower every farmer and industrialist with high-precision engineering solutions, making Pakistan a global hub for sustainable agro-processing technology."
              </p>
              <div className="mt-12 flex items-center space-x-4">
                 <Globe className="w-5 h-5 text-brand-primary" />
                 <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Global Impact Strategy 2030</span>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="p-16 bg-brand-primary rounded-[60px] text-white relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-[100px] group-hover:w-40 group-hover:h-40 transition-all" />
              <Target className="w-16 h-16 text-brand-highlight mb-12" />
              <h3 className="text-4xl font-display font-black tracking-tighter uppercase mb-8">Our Mission</h3>
              <p className="text-white/70 font-light leading-relaxed text-xl">
                "We are committed to manufacturing durable, efficient, and affordable machinery that ensures 100% purity in food processing, while providing world-class technical support to our clients."
              </p>
              <div className="mt-12 flex items-center space-x-4">
                 <Shield className="w-5 h-5 text-brand-highlight" />
                 <span className="text-[10px] uppercase tracking-widest font-bold text-white/40">Quality Assurance ISO 9001</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Circular Timeline Section */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.5em] text-brand-primary mb-8">Our Evolution</h2>
            <h3 className="text-5xl md:text-8xl font-display font-black tracking-tighter uppercase text-brand-secondary leading-none">
              Engineering <br /> Through Time.
            </h3>
          </div>
          <CircularTimeline />
        </div>
      </section>

      {/* Current Position Section */}
      <section className="py-32 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="font-sans text-xs font-bold uppercase tracking-[0.5em] text-brand-primary mb-8">Current Position 2026</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase mb-12 leading-[0.9] text-brand-secondary">
                Leading <br />
                The Market <br />
                With Trust.
              </h3>
              <p className="text-slate-600 font-light leading-relaxed text-xl mb-12">
                As of 2026, MMEC stands as a leading cold press oil machine manufacturer in Pakistan. We combine 50+ years of engineering roots with modern innovation and customer-centered service, serving SMEs and industrial clients globally.
              </p>
              
              <div className="space-y-6 mb-12">
                <h4 className="text-sm font-bold uppercase tracking-widest text-brand-primary">Competitive Strengths</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    "Affordable Pricing",
                    "Heavy-duty Durability",
                    "Startup Guidance",
                    "Wide Product Range",
                    "Long-term Reliability"
                  ].map((strength, i) => (
                    <div key={i} className="flex items-center space-x-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                      <Shield className="w-5 h-5 text-brand-highlight" />
                      <span className="text-sm font-bold text-brand-secondary">{strength}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
                  <div className="text-4xl font-black text-brand-primary mb-2">SECP</div>
                  <div className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Registered Privately</div>
                </div>
                <div className="p-8 bg-white rounded-3xl shadow-sm border border-slate-100">
                  <div className="text-4xl font-black text-brand-primary mb-2">10k+</div>
                  <div className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Machines Sold</div>
                </div>
              </div>

              <button 
                onClick={() => document.getElementById('events-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full bg-brand-primary text-white px-10 py-6 rounded-3xl font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-brand-highlight transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center space-x-4 group"
              >
                <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>View Upcoming Events & Expos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-[60px] overflow-hidden shadow-3xl">
                <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000" alt="Factory" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand-highlight rounded-full flex items-center justify-center text-white text-center p-6 shadow-2xl rotate-12">
                <span className="text-sm font-black uppercase tracking-tighter">Pakistan's #1 Choice</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Events Section - Integrated */}
      <section id="events-section" className="py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 data-grid opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-24">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.5em] text-brand-primary mb-8">Global Presence</h2>
            <h3 className="text-5xl md:text-8xl font-display font-black tracking-tighter uppercase text-brand-secondary leading-none">
              Events & <br /> Expos.
            </h3>
          </div>

          <div className="space-y-24">
            {[
              {
                title: "Agro Tech Expo 2026",
                date: "March 15-18, 2026",
                location: "Expo Center, Lahore",
                desc: "Showcasing our latest Cold Press technology to the national agricultural community.",
                image: "https://images.unsplash.com/photo-1540575861501-7ad060e39fe5?auto=format&fit=crop&q=80&w=800"
              },
              {
                title: "Gulf Food Manufacturing",
                date: "May 10-12, 2026",
                location: "DWTC, Dubai",
                desc: "Presenting MMEC's international-grade oil filtration systems to the global market.",
                image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?auto=format&fit=crop&q=80&w=800"
              }
            ].map((event, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 relative group">
                  <div className="aspect-[16/9] rounded-[60px] overflow-hidden shadow-2xl">
                    <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
                  </div>
                  <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-brand-highlight rounded-full flex items-center justify-center text-white shadow-xl">
                    <Calendar className="w-10 h-10" />
                  </div>
                </div>
                <div className="flex-1 space-y-8">
                  <div className="flex items-center space-x-4 text-brand-primary">
                    <MapPin className="w-5 h-5" />
                    <span className="font-bold uppercase tracking-widest text-xs">{event.location}</span>
                  </div>
                  <h3 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-brand-secondary leading-none">{event.title}</h3>
                  <p className="text-2xl font-bold text-brand-primary uppercase tracking-tight">{event.date}</p>
                  <p className="text-slate-600 font-light leading-relaxed text-xl">{event.desc}</p>
                  <button className="inline-flex items-center space-x-4 bg-brand-surface text-brand-primary px-10 py-4 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-primary hover:text-white transition-all border border-brand-primary/10">
                    <span>Register Interest</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
