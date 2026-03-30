import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Settings, Droplets, Filter, Zap, Wind } from 'lucide-react';

export default function Oil() {
  const products = [
    {
      id: "01",
      name: "Mini Oil Machine",
      desc: "Designed specially for small businesses, startups, and home-based oil production. Built with heavy-duty engineering.",
      icon: Settings,
      image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: "02",
      name: "Cold Press Oil MACHINE",
      desc: "A modern, high-performance machine designed to extract 100% pure and natural oil without using heat or chemicals.",
      icon: Droplets,
      image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800"
    },
    {
      id: "03",
      name: "Oil Filter Machine",
      desc: "Delivers clean, clear, and residue-free oil. High-pressure filtration for premium-quality output.",
      icon: Filter,
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "04",
      name: "Juicer Press Machine",
      desc: "Extracts pure juice from all fruits and vegetables. A heavy-duty design built for long, uninterrupted performance.",
      icon: Zap,
      image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: "05",
      name: "Masala Blender Machine",
      desc: "Ensures fast, uniform, and fine powder mixing. A heavy-duty design perfect for all types of spices.",
      icon: Wind,
      image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="w-full bg-white text-slate-900 min-h-screen">
      {/* Technical Header */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-24">
          <div>
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-primary mb-4">Our Catalog</h2>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.85] text-brand-secondary">
              Industrial <br />
              Machinery.
            </h1>
          </div>
          <p className="max-w-sm text-slate-500 font-light text-lg leading-relaxed">
            MMEC proudly stands as Pakistan's exclusive manufacturer of international-standard Cold Press Oil Machines and Agro & Food Processing Equipment.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-[32px] overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl transition-all group flex flex-col"
            >
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-secondary/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-brand-primary">
                  Model {product.id}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-2xl font-black tracking-tighter uppercase text-brand-secondary mb-4">
                  {product.name}
                </h3>
                <p className="text-slate-500 font-light text-sm leading-relaxed mb-8 flex-1">
                  {product.desc}
                </p>
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <Link 
                    to={`/product/${product.id === '02' ? 'cold-press' : product.id === '03' ? 'filter' : product.id === '04' ? 'juicer' : 'cold-press'}`}
                    className="bg-brand-primary text-white px-8 py-3 rounded-full font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-brand-highlight transition-all"
                  >
                    View Details
                  </Link>
                  <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center">
                    <product.icon className="w-4 h-4 text-slate-400" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-highlight mb-8">Our Commitment</h2>
            <h3 className="text-5xl font-black tracking-tighter uppercase mb-8 leading-tight">
              Beyond Just <br />
              Supplying Machines.
            </h3>
            <p className="text-white/60 font-light text-xl leading-relaxed mb-12">
              We offer readily available spare parts that can be custom-made to meet your specific needs. Our skilled team can repair and maintain your equipment to keep it running smoothly.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-brand-highlight uppercase mb-2">24/7 Support</h4>
                <p className="text-sm text-white/40">Always ready to assist you whenever you need.</p>
              </div>
              <div>
                <h4 className="font-bold text-brand-highlight uppercase mb-2">Custom Parts</h4>
                <p className="text-sm text-white/40">Tailored solutions for your specific requirements.</p>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-video bg-white/5 rounded-3xl border border-white/10 p-12 flex items-center justify-center">
                <Settings className="w-32 h-32 text-brand-highlight animate-spin-slow" />
             </div>
             <div className="absolute inset-0 data-grid opacity-20" />
          </div>
        </div>
      </section>
    </div>
  );
}
