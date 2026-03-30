import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/oil' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-brand-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <Logo iconSize={40} />
            <div className="flex flex-col">
              <span className="font-sans font-black text-xl tracking-tighter uppercase text-brand-primary leading-none">
                MMEC
              </span>
              <span className="text-[8px] uppercase tracking-[0.2em] font-bold text-brand-secondary">
                Maqbool Mughal Engineering Company
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "font-sans text-xs font-bold uppercase tracking-widest transition-colors hover:text-brand-highlight",
                  location.pathname === link.path ? "text-brand-primary" : "text-slate-500"
                )}
              >
                {link.name}
              </Link>
            ))}
            <a 
              href="https://wa.me/923056893557" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-brand-primary text-white px-6 py-2.5 rounded-full font-sans text-xs font-bold uppercase tracking-widest hover:bg-brand-highlight transition-all flex items-center space-x-2 shadow-lg shadow-brand-primary/20"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-brand-primary">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-brand-primary/10 px-4 pt-2 pb-6"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="block py-4 font-sans text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-brand-primary"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://wa.me/923056893557"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full mt-4 bg-brand-primary text-white px-6 py-4 rounded-xl font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Contact</span>
          </a>
        </motion.div>
      )}
    </nav>
  );
}
