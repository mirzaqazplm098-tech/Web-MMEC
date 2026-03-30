import React from 'react';
import { motion } from 'motion/react';
import { Shield, Target, Eye, Award, Globe, Users, MessageSquare, Puzzle, User } from 'lucide-react';

const timelineData = [
  {
    year: "1970",
    title: "The Foundation",
    desc: "Mr. Manzoor Ahmed establishes a small mechanical workshop focused on reliability and craftsmanship.",
    icon: User,
    color: "bg-slate-500",
    textColor: "text-slate-500"
  },
  {
    year: "1980",
    title: "Formal Brand",
    desc: "MMEC begins operating commercially, shifting focus to agricultural and food-processing machinery.",
    icon: MessageSquare,
    color: "bg-brand-highlight",
    textColor: "text-brand-highlight"
  },
  {
    year: "2000",
    title: "Modernization",
    desc: "Mr. Maqbool Ahmed Mughal takes leadership, introducing specialized cold press oil machines.",
    icon: Puzzle,
    color: "bg-orange-600",
    textColor: "text-orange-600"
  },
  {
    year: "2015",
    title: "Diversification",
    desc: "Expansion into filters, blenders, and juice extractors with structured after-sales support.",
    icon: Users,
    color: "bg-teal-600",
    textColor: "text-teal-600"
  },
  {
    year: "2026",
    title: "Global Vision",
    desc: "Leading the market with digital presence and international exports across four continents.",
    icon: Globe,
    color: "bg-brand-primary",
    textColor: "text-brand-primary"
  }
];

export default function CircularTimeline() {
  return (
    <div className="w-full max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Circular Visual with 3D Layering */}
        <div className="relative aspect-square flex items-center justify-center perspective-1000">
          <motion.div 
            initial={{ rotateY: -10, rotateX: 5 }}
            animate={{ rotateY: 0, rotateX: 0 }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Central Circle - Elevated */}
            <div className="absolute z-30 w-1/2 h-1/2 bg-white rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center p-12 text-center border border-slate-50">
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase text-brand-secondary mb-4">Timeline</h2>
              <div className="w-12 h-1 bg-brand-primary mb-4" />
              <p className="text-slate-400 text-[10px] uppercase tracking-widest font-bold leading-relaxed hidden md:block">
                Mughal Engineering Company <br /> Since 1970
              </p>
            </div>

            {/* Fan Segments - Layered with Depth */}
            <div className="absolute inset-0 flex items-center justify-center">
              {timelineData.map((item, idx) => {
                const rotation = (idx * 32) - 65; // Tighter fan spread
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8, rotate: rotation - 20 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: rotation }}
                    transition={{ delay: idx * 0.1, duration: 0.8, ease: "easeOut" }}
                    className="absolute w-full h-full origin-center pointer-events-none"
                    style={{ zIndex: 20 - idx }}
                  >
                    <div 
                      className={`absolute top-0 left-1/2 -translate-x-1/2 w-[55%] h-full ${item.color} rounded-t-full origin-bottom transition-transform hover:scale-105 pointer-events-auto cursor-pointer`}
                      style={{ 
                        clipPath: 'polygon(50% 50%, 0% 0%, 100% 0%)',
                        transform: `rotate(16deg)`,
                        boxShadow: `${idx * 2}px -10px 30px rgba(0,0,0,0.3)`,
                        filter: `brightness(${100 - idx * 5}%)` // Gradient effect across segments
                      }}
                    >
                      <div className="absolute top-20 left-1/2 -translate-x-1/2 -rotate-[16deg] text-white text-center">
                        <span className="text-2xl md:text-4xl font-black tracking-tighter drop-shadow-2xl">{item.year}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Decorative Outer Rings */}
            <div className="absolute inset-0 rounded-full border border-slate-100 scale-95 z-0" />
            <div className="absolute inset-0 rounded-full border border-dashed border-slate-200 scale-[0.82] z-0" />
            
            {/* Decorative Dots on Arc */}
            <div className="absolute inset-0 rounded-full scale-[0.82] z-10">
              {timelineData.map((_, idx) => {
                const rotation = (idx * 32) - 65 + 16;
                return (
                  <div 
                    key={idx}
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full origin-center pointer-events-none"
                    style={{ transform: `rotate(${rotation}deg)` }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-2 border-brand-primary rounded-full shadow-lg" />
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right Side: Descriptions - Infographic Style */}
        <div className="space-y-10">
          <div className="mb-12">
            <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-primary mb-2">Milestones</h3>
            <p className="text-slate-400 font-light text-sm">Tracing our evolution from a local workshop to a global engineering powerhouse.</p>
          </div>
          {timelineData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center space-x-8 group"
            >
              <div className={`shrink-0 w-14 h-14 rounded-2xl ${item.color} bg-opacity-10 flex items-center justify-center group-hover:scale-110 transition-all duration-500 group-hover:bg-opacity-100`}>
                <item.icon className={`w-6 h-6 ${item.textColor} group-hover:text-white transition-colors`} />
              </div>
              <div className="flex-1 border-b border-slate-100 pb-6 group-last:border-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-brand-secondary">{item.title}</h4>
                  <span className={`text-xs font-mono font-bold ${item.textColor}`}>{item.year}</span>
                </div>
                <p className="text-slate-500 font-light leading-relaxed text-sm max-w-md">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
