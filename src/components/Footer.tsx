import React from 'react';
import { motion } from 'motion/react';
import { Facebook, Instagram, Youtube, Mail, MapPin, Phone, ArrowRight, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/mmec.pk", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com/mmec.pk", label: "Instagram" },
    { icon: Youtube, href: "https://youtube.com/@mmecpk", label: "YouTube" },
    { icon: MessageCircle, href: "https://wa.me/923056893557", label: "WhatsApp" },
  ];

  return (
    <footer className="bg-brand-secondary text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 blueprint-grid opacity-5 pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-highlight/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-8">
            <Link to="/" className="flex items-center space-x-4 group">
              <Logo iconSize={48} variant="light" />
              <div className="flex flex-col">
                <span className="font-display font-black text-3xl tracking-tighter uppercase leading-none">MMEC</span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-highlight">Maqbool Mughal Engineering Company</span>
              </div>
            </Link>
            <p className="text-white/60 font-light leading-relaxed max-w-md text-lg">
              Maqbool Mughal Engineering Company (MMEC) is Pakistan's premier manufacturer of high-precision cold press oil machinery and industrial solutions since 1980.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand-highlight hover:border-brand-highlight hover:text-brand-secondary transition-all group"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-brand-highlight mb-10">Navigation</h4>
            <ul className="space-y-6">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Products', path: '/oil' },
                { name: 'Blog', path: '/blog' },
                { name: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-white/40 hover:text-white transition-colors font-bold uppercase tracking-widest text-[11px] flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-3 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-sans text-xs font-bold uppercase tracking-[0.3em] text-brand-highlight mb-10">Contact Us</h4>
            <ul className="space-y-8">
              <li className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-brand-highlight shrink-0 mt-1" />
                <span className="text-white/60 font-light text-sm leading-relaxed">
                  Main Bypass Road, Kassowal,<br />District Sahiwal, Punjab, Pakistan
                </span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="w-5 h-5 text-brand-highlight shrink-0" />
                <span className="text-white/60 font-light text-sm">+92 305 6893557</span>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="w-5 h-5 text-brand-highlight shrink-0" />
                <span className="text-white/60 font-light text-sm">info@mmec.pk</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/20 font-mono text-[10px] uppercase tracking-[0.2em]">
            © {currentYear} Maqbool Mughal Engineering Company. All rights reserved.
          </p>
          <div className="flex space-x-8 text-white/20 font-mono text-[10px] uppercase tracking-[0.2em]">
            <span className="hover:text-brand-highlight cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-brand-highlight cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-brand-highlight cursor-pointer transition-colors">SECP Registered</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
