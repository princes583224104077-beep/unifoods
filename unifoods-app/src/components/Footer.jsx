import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { Mail, Phone, MapPin, Camera, MessageCircle, Share2, Video } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#160505] pt-24 pb-12 border-t border-ink-100 dark:border-ink-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Logo & About */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <img 
                src={logo} 
                alt="Unifoods Logo" 
                className="w-10 h-10 object-contain drop-shadow-lg group-hover:scale-110 transition-transform duration-500" 
              />
              <span className="text-2xl font-black tracking-tighter text-ink-900 dark:text-white">
                UNI<span className="text-brand">FOODS</span>
              </span>
            </Link>
            <p className="text-ink-500 dark:text-ink-400 font-medium mb-8 leading-relaxed max-w-sm">
              The world's first AI-powered food delivery platform, bringing elite culinary experiences from 12+ countries directly to your doorstep.
            </p>
            <div className="flex gap-4">
              {[Camera, MessageCircle, Share2, Video].map((Icon, i) => (
                <a key={i} href="#" onClick={(e) => e.preventDefault()} className="w-10 h-10 rounded-full bg-ink-50 dark:bg-ink-900 flex items-center justify-center text-ink-600 dark:text-ink-300 hover:bg-brand hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-black text-ink-900 dark:text-white uppercase tracking-widest mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Explore Menu', 'Special Categories', 'AI Assistant', 'Our Story'].map((link) => (
                <li key={link}>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-ink-500 dark:text-ink-400 font-bold hover:text-brand transition-colors text-sm">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-black text-ink-900 dark:text-white uppercase tracking-widest mb-8">Get in Touch</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-brand/5 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-brand" />
                </div>
                <div>
                   <p className="text-[10px] font-black text-ink-400 uppercase tracking-widest mb-1">Email Us</p>
                   <p className="text-sm font-black text-ink-900 dark:text-white">hello@unifoods.com</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl bg-brand/5 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-brand" />
                </div>
                <div>
                   <p className="text-[10px] font-black text-ink-400 uppercase tracking-widest mb-1">Call Us</p>
                   <p className="text-sm font-black text-ink-900 dark:text-white">+91 98765 43210</p>
                </div>
              </li>
            </ul>
          </div>

          {/* App Download */}
          <div>
             <h4 className="text-sm font-black text-ink-900 dark:text-white uppercase tracking-widest mb-8">Experience on Mobile</h4>
             <p className="text-xs text-ink-500 mb-6 font-bold">Download the Unifoods app for the best experience and exclusive AI features.</p>
             <div className="space-y-4">
                <div className="bg-black text-white px-6 py-3 rounded-2xl flex items-center gap-3 border border-white/10 hover:scale-105 active:scale-95 transition-all cursor-pointer">
                   <div className="w-8 h-8 flex items-center justify-center">
                      <svg className="w-full h-full fill-current" viewBox="0 0 24 24"><path d="M17.05 20.28c-.96.95-2.18 1.78-3.04 1.72-1.01-.06-1.55-.71-2.92-.71-1.37 0-1.92.68-2.92.71-.86.06-2.08-.77-3.04-1.72-2.13-2.11-3.69-5.91-3.69-9.1 0-4.88 3.19-7.31 6.16-7.31 1.05 0 2.01.44 2.8.44s1.75-.44 2.8-.44c2.97 0 6.16 2.43 6.16 7.31 0 3.19-1.56 6.99-3.69 9.1zM14.65 4.96c-.66.86-1.62 1.41-2.61 1.41-.09-1.07.45-2.15 1.11-3.01.66-.86 1.75-1.41 2.74-1.41.09 1.07-.58 2.15-1.24 3.01z"/></svg>
                   </div>
                   <div>
                      <p className="text-[8px] font-black uppercase tracking-widest opacity-60">Buy it on</p>
                      <p className="text-sm font-black">App Store</p>
                   </div>
                </div>
                <div className="bg-black text-white px-6 py-3 rounded-2xl flex items-center gap-3 border border-white/10 hover:scale-105 active:scale-95 transition-all cursor-pointer">
                   <div className="w-8 h-8 flex items-center justify-center">
                     <svg className="w-full h-full fill-current" viewBox="0 0 24 24"><path d="M3 20.5v-17c0-.28.22-.5.5-.5.1 0 .19.03.27.08l15.5 8.5c.24.13.33.43.2.67-.04.09-.11.16-.2.2l-15.5 8.5c-.24.13-.54.04-.67-.2a.45.45 0 01-.1-.25z"/></svg>
                   </div>
                   <div>
                      <p className="text-[8px] font-black uppercase tracking-widest opacity-60">Get it on</p>
                      <p className="text-sm font-black">Google Play</p>
                   </div>
                </div>
             </div>
          </div>

        </div>

        <div className="pt-8 border-t border-ink-100 dark:border-ink-800 flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="text-[10px] font-black text-ink-400 uppercase tracking-widest">
             © 2026 UNIFOODS PLATFORM. All rights reserved.
           </p>
           <div className="flex gap-8">
              {['Terms', 'Privacy', 'Security', 'Sitemap'].map(item => (
                <a key={item} href="#" onClick={(e) => e.preventDefault()} className="text-[10px] font-black text-ink-400 uppercase tracking-widest hover:text-brand transition-colors">{item}</a>
              ))}
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
