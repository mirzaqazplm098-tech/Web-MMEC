import React from 'react';
import ThreeSlider from '../components/ThreeSlider';
import { motion } from 'motion/react';
import { ArrowRight, Settings, Shield, Zap, Globe, MessageCircle, Quote, Star, CheckCircle2, Droplets, Leaf, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const testimonials = [
    {
      name: "Ahmed Khan",
      role: "SME Owner, Lahore",
      quote: "The Mini Oil Machine from MMEC transformed my small business. The quality of oil extraction is unmatched.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Sarah Williams",
      role: "Organic Producer, UK",
      quote: "International standards met perfectly. Their cold press machines are robust and very easy to maintain.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    },
    {
      name: "Mohammad Ali",
      role: "Industrialist, Dubai",
      quote: "MMEC's engineering precision is world-class. We've been using their filter machines for 3 years without issues.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
    }
  ];

  const products = [
    { id: 'cold-press', title: "Mini Oil Press Machine", desc: "Industrial-grade extraction for pure organic oils.", img: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800" },
    { id: 'juicer', title: "Commercial Juicer Press", desc: "High-efficiency juicing for all fruits and vegetables.", img: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&q=80&w=800" },
    { id: 'filter', title: "Industrial Oil Filter", desc: "Delivers clean, clear, and residue-free premium oil.", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800" }
  ];

  const oils = [
    { name: "Mustard Oil", desc: "100% pure, cold-pressed mustard seeds.", icon: Droplets, color: "bg-yellow-500/10 text-yellow-600" },
    { name: "Coconut Oil", desc: "Organic, extra virgin coconut extraction.", icon: Leaf, color: "bg-emerald-500/10 text-emerald-600" },
    { name: "Sesame Oil", desc: "Rich aroma, nutrient-dense sesame oil.", icon: Droplets, color: "bg-orange-500/10 text-orange-600" },
    { name: "Sunflower Oil", desc: "Light, healthy, and chemical-free.", icon: Leaf, color: "bg-amber-500/10 text-amber-600" },
  ];

  const parts = [
    { name: "High-Pressure Cylinder", code: "MM-CYL-01", img: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=400" },
    { name: "Precision Gearbox", code: "MM-GBX-45", img: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=400" },
    { name: "Oil Extraction Screw", code: "MM-SCR-99", img: "https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=400" },
    { name: "Digital Control Panel", code: "MM-DCP-X1", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400" },
  ];

  return (
    <div className="w-full bg-white">
      {/* Hero Section with 3D Slider */}
      <section className="relative">
        <ThreeSlider />
      </section>

      {/* Trust Section / Seal of Quality */}
      <section className="py-16 bg-brand-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
          <div className="space-y-6">
            <h4 className="text-3xl font-black uppercase tracking-tighter">Certified Excellence</h4>
            <div className="w-32 h-1 bg-brand-highlight mx-auto" />
            <p className="text-white font-display text-2xl md:text-4xl uppercase tracking-[0.3em] font-black">ASAP registered company</p>
          </div>
        </div>
      </section>

      {/* About Us Summary Section */}
      <section className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-surface skew-x-12 translate-x-1/2 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-primary mb-8">Mughal Engineering Company</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase mb-12 leading-[0.9] text-brand-secondary">
                Engineering <br />
                Pakistan's <br />
                Future.
              </h3>
              <p className="text-slate-600 font-light leading-relaxed text-xl mb-12">
                Since 1980, Maqbool Mughal Engineering Company has been at the forefront of industrial innovation. We don't just build machines; we build the backbone of Pakistan's agro-industrial self-reliance.
              </p>
              <Link to="/about" className="inline-flex items-center space-x-4 bg-brand-primary text-white px-10 py-4 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-highlight transition-all shadow-xl shadow-brand-primary/20">
                <span>Our Full History</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-4">
                  <div className="aspect-[4/5] bg-slate-100 rounded-3xl overflow-hidden shadow-2xl">
                     <img src="https://images.unsplash.com/photo-1565608438257-fac3c27beb34?auto=format&fit=crop&q=80&w=800" alt="Industrial Engineering" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                  </div>
                  <div className="p-8 bg-brand-highlight rounded-3xl text-white">
                     <span className="text-4xl font-black tracking-tighter">50+</span>
                     <p className="font-sans text-[10px] uppercase tracking-widest font-bold opacity-60">Years Experience</p>
                  </div>
               </div>
               <div className="pt-12 space-y-4">
                  <div className="p-8 bg-brand-secondary rounded-3xl text-white">
                     <span className="text-4xl font-black tracking-tighter">15+</span>
                     <p className="font-sans text-[10px] uppercase tracking-widest font-bold opacity-60">Global Markets</p>
                  </div>
                  <div className="aspect-[4/5] bg-slate-100 rounded-3xl overflow-hidden shadow-2xl">
                     <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" alt="Modern Manufacturing" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Section - Clickable Mini Versions */}
      <section className="py-32 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-primary mb-4">Our Products</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase text-brand-secondary">Precision Machinery</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <Link to={`/product/${product.id}`} key={idx}>
                <motion.div 
                  whileHover={{ y: -15, scale: 1.02 }}
                  className="bg-white rounded-[40px] overflow-hidden border border-slate-100 shadow-xl group cursor-pointer"
                >
                  <div className="h-72 overflow-hidden relative">
                    <img src={product.img} alt={product.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors" />
                    <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <ArrowRight className="w-5 h-5 text-brand-primary" />
                    </div>
                  </div>
                  <div className="p-12">
                    <h4 className="text-3xl font-black tracking-tighter uppercase mb-4 text-brand-secondary leading-none">{product.title}</h4>
                    <p className="text-slate-500 font-light mb-8 leading-relaxed text-lg">{product.desc}</p>
                    <div className="flex items-center space-x-4">
                       <div className="flex -space-x-2">
                          {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />)}
                       </div>
                       <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">1.2k+ Satisfied Users</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product Parts Slider */}
      <section className="py-32 bg-brand-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div>
               <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-highlight mb-4">Genuine Components</h2>
               <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase text-white leading-none">Spare Parts <br /> & Accessories.</h3>
            </div>
            <p className="max-w-md text-white/60 font-light leading-relaxed">
               We provide 100% genuine spare parts for all our machinery, ensuring longevity and peak performance of your industrial assets.
            </p>
          </div>

          <div className="flex space-x-8 overflow-x-auto pb-12 no-scrollbar">
            {parts.map((part, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="min-w-[300px] bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-8 group"
              >
                <div className="aspect-square rounded-3xl overflow-hidden mb-8">
                   <img src={part.img} alt={part.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                </div>
                <h4 className="text-xl font-bold text-white uppercase tracking-tight mb-2">{part.name}</h4>
                <p className="font-mono text-[10px] uppercase tracking-widest text-brand-highlight font-bold">{part.code}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Oils Available Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative">
               <div className="aspect-square rounded-[60px] overflow-hidden shadow-3xl">
                  <img src="https://images.pexels.com/photos/4294734/pexels-photo-4294734.jpeg?auto=compress&cs=tinysrgb&w=1000" alt="Pure Oils Available Natural" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
               </div>
               <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-brand-highlight rounded-full flex flex-col items-center justify-center text-white p-8 text-center shadow-2xl animate-pulse">
                  <Droplets className="w-12 h-12 mb-4" />
                  <span className="text-2xl font-black uppercase tracking-tighter">100% Pure Organic</span>
               </div>
            </div>
            <div>
              <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-primary mb-8">Pure Oils Available</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase mb-12 leading-[0.9] text-brand-secondary">
                Nature's <br />
                Essence <br />
                Extracted.
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {oils.map((oil, idx) => (
                  <div key={idx} className="flex items-start space-x-6 p-8 rounded-[32px] bg-brand-surface border border-slate-50 hover:border-brand-primary transition-all group hover:shadow-xl">
                    <div className={`w-16 h-16 rounded-2xl ${oil.color} flex items-center justify-center shadow-sm transition-all group-hover:scale-110`}>
                      <oil.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold uppercase tracking-tight text-brand-secondary mb-1">{oil.name}</h4>
                      <p className="text-sm text-slate-500 font-light leading-relaxed">{oil.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - Separated from Footer */}
      <section className="py-32 bg-brand-secondary relative overflow-hidden">
        <div className="absolute inset-0 data-grid opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-highlight mb-4">Testimonials</h2>
            <h3 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase text-white">Trusted Globally</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 p-12 rounded-[40px] flex flex-col justify-between hover:bg-white/10 transition-all"
              >
                <div>
                  <div className="flex space-x-1 mb-8">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-brand-highlight text-brand-highlight" />
                    ))}
                  </div>
                  <Quote className="w-12 h-12 text-brand-highlight mb-8 opacity-50" />
                  <p className="text-2xl font-light text-white leading-relaxed italic mb-12">"{t.quote}"</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-highlight/40">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white uppercase tracking-tight">{t.name}</h4>
                    <p className="font-sans text-[10px] uppercase tracking-widest text-white/40">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923056893557"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-slate-900 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          Chat with us
        </span>
      </a>
    </div>
  );
}
