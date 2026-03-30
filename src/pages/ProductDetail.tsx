import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, Play, Settings, Shield, Zap, MessageCircle, ShoppingCart } from 'lucide-react';

const coldPressModels: any = {
  'SPO-0110': {
    price: "PKR 450,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "50-100 kg/hr" },
      { label: "Power", value: "5.5 kW" },
      { label: "Weight", value: "450 kg" },
      { label: "Dimensions", value: "1200 x 800 x 1500 mm" }
    ]
  },
  'SPO-0130': {
    price: "PKR 580,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "100-150 kg/hr" },
      { label: "Power", value: "7.5 kW" },
      { label: "Weight", value: "520 kg" },
      { label: "Dimensions", value: "1300 x 850 x 1550 mm" }
    ]
  },
  'SPO-0140': {
    price: "PKR 720,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "150-200 kg/hr" },
      { label: "Power", value: "11 kW" },
      { label: "Weight", value: "650 kg" },
      { label: "Dimensions", value: "1400 x 900 x 1600 mm" }
    ]
  },
  'SPO-0150': {
    price: "PKR 850,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "200-300 kg/hr" },
      { label: "Power", value: "15 kW" },
      { label: "Weight", value: "800 kg" },
      { label: "Dimensions", value: "1500 x 1000 x 1700 mm" }
    ]
  },
  'SPO-0163': {
    price: "PKR 1,100,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "300-450 kg/hr" },
      { label: "Power", value: "18.5 kW" },
      { label: "Weight", value: "1100 kg" },
      { label: "Dimensions", value: "1600 x 1100 x 1800 mm" }
    ]
  },
  'SPO-0180': {
    price: "PKR 1,450,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "450-600 kg/hr" },
      { label: "Power", value: "22 kW" },
      { label: "Weight", value: "1400 kg" },
      { label: "Dimensions", value: "1800 x 1200 x 2000 mm" }
    ]
  },
  'SPO-0200': {
    price: "PKR 1,850,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "600-800 kg/hr" },
      { label: "Power", value: "30 kW" },
      { label: "Weight", value: "1800 kg" },
      { label: "Dimensions", value: "2000 x 1400 x 2200 mm" }
    ]
  },
  'SPO-0225': {
    price: "PKR 2,250,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "800-1000 kg/hr" },
      { label: "Power", value: "37 kW" },
      { label: "Weight", value: "2200 kg" },
      { label: "Dimensions", value: "2200 x 1500 x 2400 mm" }
    ]
  },
  'SPO-0500': {
    price: "PKR 4,500,000",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=800",
    specs: [
      { label: "Capacity", value: "2000-2500 kg/hr" },
      { label: "Power", value: "75 kW" },
      { label: "Weight", value: "4500 kg" },
      { label: "Dimensions", value: "3000 x 2000 x 3000 mm" }
    ]
  }
};

const productData: any = {
  'cold-press': {
    title: "Cold Press Oil Machine",
    tagline: "Industrial-grade extraction for 100% pure organic oils.",
    image: "https://images.pexels.com/photos/36402071/pexels-photo-36402071.png?auto=compress&cs=tinysrgb&w=1200",
    description: "Our Cold Press Oil Machine is engineered for maximum yield while preserving the natural nutrients and aroma of the seeds. With a robust stainless steel construction and advanced temperature control, it's the perfect choice for premium oil production.",
    features: [
      { name: "Zero Chemical Heat", desc: "Preserves natural enzymes and vitamins." },
      { name: "High Extraction Rate", desc: "Up to 98% oil recovery from seeds." },
      { name: "Low Noise Operation", desc: "Silent industrial-grade motor." },
      { name: "Easy Maintenance", desc: "Quick-release components for cleaning." }
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    isColdPress: true
  },
  'juicer': {
    title: "Commercial Juicer Press",
    tagline: "High-efficiency juicing for all fruits and vegetables.",
    price: "PKR 280,000",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&q=80&w=1200",
    description: "The MMEC Juicer Press is designed for high-volume commercial use. It handles everything from citrus to leafy greens with ease, ensuring maximum juice extraction and minimal waste.",
    specs: [
      { label: "Capacity", value: "100-300 L/hr" },
      { label: "Material", value: "Stainless Steel 316" },
      { label: "Power", value: "3.0 kW" },
      { label: "Weight", value: "280 kg" },
      { label: "Speed", value: "1440 RPM" }
    ],
    features: [
      { name: "Continuous Operation", desc: "Designed for 24/7 industrial use." },
      { name: "Easy-Clean Design", desc: "Fully washable food-contact parts." },
      { name: "High Torque Motor", desc: "Handles tough fibrous vegetables." },
      { name: "Safety Sensors", desc: "Auto-stop on lid opening." }
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  'filter': {
    title: "Industrial Oil Filter",
    tagline: "Advanced high-pressure filtration system.",
    price: "PKR 150,000",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200",
    description: "Ensure your oil meets international purity standards with our high-pressure filter machine. It removes even the smallest residues, leaving you with clear, premium-grade oil ready for bottling.",
    specs: [
      { label: "Filtration Area", value: "2-10 m²" },
      { label: "Pressure", value: "0.4 MPa" },
      { label: "Power", value: "1.5 kW" },
      { label: "Weight", value: "150 kg" },
      { label: "Efficiency", value: "99.9%" }
    ],
    features: [
      { name: "High Pressure Pump", desc: "Industrial grade for fast processing." },
      { name: "Durable Filter Cloth", desc: "Washable and reusable material." },
      { name: "Compact Design", desc: "Saves space in small production units." },
      { name: "Rapid Filtration", desc: "Processes up to 500L per hour." }
    ],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  }
};

export default function ProductDetail() {
  const { id } = useParams();
  const product = productData[id || 'cold-press'];
  const [selectedModel, setSelectedModel] = useState('SPO-0110');

  if (!product) return <div>Product not found</div>;

  const currentModelData = product.isColdPress ? coldPressModels[selectedModel] : null;
  const displayPrice = product.isColdPress ? currentModelData.price : product.price;
  const displaySpecs = product.isColdPress ? currentModelData.specs : product.specs;
  const displayImage = product.isColdPress ? currentModelData.image : product.image;

  const spareParts = [
    { name: "High-Pressure Cylinder", img: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&q=80&w=400" },
    { name: "Precision Gearbox", img: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&q=80&w=400" },
    { name: "Oil Extraction Screw", img: "https://images.unsplash.com/photo-1581092335397-9583ee92d0bb?auto=format&fit=crop&q=80&w=400" },
    { name: "Digital Control Panel", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=400" },
  ];

  const handleAddToCart = () => {
    alert(`Added ${product.title} ${product.isColdPress ? selectedModel : ''} to cart. Proceeding to secure payment...`);
    // In a real app, this would redirect to a checkout page or open a payment modal
  };

  return (
    <div className="pt-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/oil" className="inline-flex items-center space-x-2 text-brand-primary font-bold uppercase tracking-widest text-xs mb-12 hover:-translate-x-2 transition-transform">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Products</span>
        </Link>

        {/* Top Section (Above the Fold) */}
        <div className="flex flex-col items-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-4xl aspect-video rounded-[40px] overflow-hidden shadow-2xl border border-slate-100 mb-12"
          >
            <img src={product.image} alt={product.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
            <button 
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center space-x-4 bg-brand-primary text-white px-12 py-5 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-highlight transition-all shadow-2xl shadow-brand-primary/20"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Add to Cart</span>
            </button>
            <a 
              href="https://wa.me/923056893557"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center space-x-4 bg-white text-brand-primary border-2 border-brand-primary px-12 py-5 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-surface transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Contact Now</span>
            </a>
          </div>
        </div>

        {/* Models Thumbnail Row (For Cold Press Only) */}
        {product.isColdPress && (
          <section className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black tracking-tighter uppercase text-brand-secondary">Select Model</h2>
              <p className="text-slate-500 font-light mt-2">Choose an SPO series model to view detailed specifications.</p>
            </div>
            <div className="flex justify-start md:justify-center items-center space-x-4 overflow-x-auto pb-6 no-scrollbar px-4">
              {Object.keys(coldPressModels).map((model) => (
                <button
                  key={model}
                  onClick={() => setSelectedModel(model)}
                  className={`flex-shrink-0 w-24 h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedModel === model ? "border-brand-primary scale-110 shadow-xl" : "border-slate-100 opacity-60 hover:opacity-100"
                  }`}
                >
                  <div className="w-full h-full bg-brand-surface flex flex-col items-center justify-center p-2">
                    <img src={coldPressModels[model].image} alt={model} className="w-10 h-10 object-cover mb-2 rounded-lg" referrerPolicy="no-referrer" />
                    <span className="text-[8px] font-bold uppercase tracking-widest text-brand-secondary">{model}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Two Column Layout for Selected Model (Cold Press) or General Info */}
        <section className="mb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedModel}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
            >
              {/* LEFT SIDE: Selected Model Image */}
              <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl border border-slate-100">
                <img src={displayImage} alt={selectedModel} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>

              {/* RIGHT SIDE: Specs Table + Price + Buttons */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-sans text-xs font-bold uppercase tracking-[0.4em] text-brand-primary mb-4">Technical Specifications</h2>
                  <h3 className="text-4xl font-black tracking-tighter uppercase text-brand-secondary mb-8">
                    {product.isColdPress ? selectedModel : product.title}
                  </h3>
                  
                  <div className="bg-brand-surface rounded-3xl overflow-hidden border border-slate-100 shadow-lg mb-8">
                    <table className="w-full text-left border-collapse">
                      <tbody className="divide-y divide-slate-200">
                        {displaySpecs.map((spec: any, idx: number) => (
                          <tr key={idx} className="hover:bg-white transition-colors">
                            <td className="px-6 py-4 text-slate-400 uppercase tracking-widest text-[10px] font-bold">{spec.label}</td>
                            <td className="px-6 py-4 font-bold text-brand-secondary">{spec.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center justify-between p-8 bg-brand-secondary rounded-3xl text-white mb-8">
                    <span className="text-sm font-bold uppercase tracking-widest opacity-60">Model Price</span>
                    <span className="text-3xl font-black tracking-tighter">{displayPrice}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      onClick={handleAddToCart}
                      className="flex-1 flex items-center justify-center space-x-4 bg-brand-primary text-white px-8 py-4 rounded-full font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-brand-highlight transition-all shadow-xl shadow-brand-primary/20"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </button>
                    <a 
                      href="https://wa.me/923056893557"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-4 bg-brand-secondary text-white px-8 py-4 rounded-full font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-brand-highlight transition-all shadow-xl shadow-brand-secondary/20"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Contact Now</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Product Video Section */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black tracking-tighter uppercase text-brand-secondary">Product Demonstration</h2>
            <div className="w-24 h-1 bg-brand-primary mx-auto mt-4" />
          </div>
          <div className="aspect-video bg-brand-secondary rounded-[40px] overflow-hidden shadow-2xl relative group">
            <iframe 
              className="w-full h-full"
              src={product.videoUrl}
              title="Product Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </section>

        {/* Spare Parts Slider Section */}
        <section className="mb-12">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl font-black tracking-tighter uppercase text-brand-secondary">Genuine Spare Parts</h2>
              <p className="text-slate-500 font-light mt-2">Maintain your machine with original MMEC components.</p>
            </div>
          </div>
          <div className="flex space-x-6 overflow-x-auto pb-8 no-scrollbar">
            {spareParts.map((part, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="min-w-[280px] bg-white border border-slate-100 rounded-3xl p-6 shadow-lg group"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-6">
                  <img src={part.img} alt={part.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                </div>
                <h4 className="text-sm font-bold text-brand-secondary uppercase tracking-tight">{part.name}</h4>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">In Stock</span>
                  <Settings className="w-4 h-4 text-slate-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
