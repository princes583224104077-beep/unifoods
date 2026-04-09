import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, TrendingUp, ArrowRight, Sparkles, Utensils, History, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import dishesData from '../data/dishes.json';

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const trending = ['Biryani', 'Sushi', 'Pasta', 'Premium Burger', 'Mexican Tacos'];

  useEffect(() => {
    if (query.trim().length > 1) {
      const filtered = dishesData.filter(d => 
        d.name.toLowerCase().includes(query.toLowerCase()) || 
        d.cuisine?.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleSelect = (dish) => {
    onClose();
    navigate(`/explore?category=${dish?.cuisine || dish?.category || ''}&search=${dish?.name || dish}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
           key="elite-search"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 0.1 }}
           className="fixed inset-0 z-[300] flex items-center justify-center px-4 sm:px-6"
        >
          {/* Extremely deep background blur like macOS Spotlight */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050505]/80 backdrop-blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: -40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-5xl bg-[#0A0A0A]/95 backdrop-blur-[40px] rounded-[2rem] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col"
          >
            {/* ─── Premium Search Header (Linear-style) ─── */}
            <div className="flex items-center px-8 py-7 md:py-8 relative z-20">
               <Search className="w-8 h-8 text-brand animate-pulse drop-shadow-[0_0_15px_rgba(255,107,0,0.5)]" />
               <input
                  autoFocus
                  type="text"
                  placeholder="Craving something specific?"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-6 pr-4 bg-transparent outline-none font-black text-3xl md:text-5xl text-white placeholder:text-zinc-700 tracking-tighter"
               />
               <div className="hidden md:flex items-center gap-3">
                  <button 
                     onClick={() => setQuery('')}
                     className={`p-2 rounded-full hover:bg-white/10 transition-opacity ${query ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                  >
                     <X className="w-6 h-6 text-zinc-400 hover:text-white" />
                  </button>
                  <button 
                     onClick={onClose}
                     className="inline-flex items-center justify-center px-4 py-2 bg-white/5 hover:bg-white/10 transition-colors rounded-xl border border-white/10 text-zinc-500 hover:text-white font-black text-[10px] tracking-widest uppercase shadow-inner"
                  >
                     ESC
                  </button>
               </div>
            </div>

            {/* Seamless glowing separator */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent relative z-20" />
            <div className="absolute top-[100px] left-1/2 -translate-x-1/2 w-[300px] h-[2px] bg-brand/50 blur-[3px] z-20" />

            {/* ─── Main Body ─── */}
            <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-black/40 relative z-10 w-full min-h-[400px]">
               {/* Blurred backdrops inside body */}
               <div className="absolute top-0 right-0 w-96 h-96 bg-brand/5 rounded-full blur-[120px] pointer-events-none" />

               {/* Left Column: Results */}
               <div className="col-span-1 lg:col-span-7 flex flex-col">
                  <div className="flex items-center gap-3 mb-6">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand shadow-[0_0_10px_#FF6B00]" />
                      <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">
                         {results.length > 0 ? 'Search Results' : 'Trending Now'}
                      </span>
                  </div>

                  <div className="space-y-2">
                     {(results.length > 0 ? results : trending).map((item, i) => (
                         <motion.button
                            key={typeof item === 'string' ? item : item.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.04 }}
                            onClick={() => handleSelect(item)}
                            className="w-full flex items-center justify-between p-4 rounded-[1.5rem] group transition-all duration-300 hover:bg-white/[0.03] border border-transparent hover:border-white/[0.08]"
                         >
                            <div className="flex items-center gap-6">
                               <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center group-hover:bg-brand group-hover:border-brand transition-all duration-500 shadow-inner group-hover:shadow-[0_0_30px_rgba(255,107,0,0.3)]">
                                  {typeof item === 'string' ? <Search className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" /> : <Utensils className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors" />}
                               </div>
                               <div className="flex flex-col items-start gap-1">
                                  <span className="text-xl font-black text-zinc-300 group-hover:text-white transition-colors duration-300 tracking-tight">
                                      {typeof item === 'string' ? item : item.name}
                                  </span>
                                  <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">
                                      {typeof item === 'string' ? 'Popular Keyword' : `${item.cuisine} • ₹${item.price}`}
                                  </span>
                               </div>
                            </div>
                            <ArrowUpRight className="w-6 h-6 text-zinc-600 group-hover:text-brand transition-colors duration-300" />
                         </motion.button>
                     ))}
                  </div>
               </div>

               {/* Right Column: AI & History */}
               <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
                  {/* Holographic AI Card */}
                  <div className="relative p-[1px] rounded-[2rem] bg-gradient-to-br from-brand/40 via-white/5 to-transparent overflow-hidden group shadow-2xl">
                     <div className="absolute inset-0 bg-brand/20 blur-3xl pointer-events-none group-hover:bg-brand/40 transition-all duration-700" />
                     <div className="relative bg-[#0A0A0A] rounded-[2rem] p-8 h-full flex flex-col items-start shadow-2xl overflow-hidden backdrop-blur-3xl">
                        {/* Decorative internal blur */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-rose-600/20 blur-[50px] pointer-events-none" />
                        
                        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl mb-6 group-hover:border-brand/40 group-hover:bg-brand/10 transition-colors duration-500 shadow-inner">
                            <Sparkles className="w-7 h-7 text-brand" />
                        </div>
                        
                        <h3 className="text-3xl font-black text-white leading-tight mb-2 tracking-tighter">
                           AI Chef <br /><span className="text-zinc-600 italic font-medium">Integration</span>
                        </h3>
                        
                        <p className="text-xs font-bold text-zinc-500 leading-relaxed mb-8 mt-2 max-w-[200px]">
                           Skip the browsing. Tell us your mood or macros, and we'll craft the perfect meal just for you.
                        </p>
                        
                        <button 
                           onClick={() => { onClose(); navigate('/ai-recommendations'); }}
                           className="mt-auto w-full py-5 rounded-[1.2rem] font-black text-[10px] uppercase tracking-[0.3em] text-white flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] group/btn overflow-hidden relative border border-white/10 hover:border-white/20 shadow-[0_15px_30px_rgba(255,107,0,0.3)]" 
                           style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #D4380D 100%)' }}
                        >
                           <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
                           <Sparkles className="w-4 h-4" /> Initialize Agent
                        </button>
                     </div>
                  </div>

                  {/* History Section */}
                  <div className="p-6 rounded-[2rem] bg-white/[0.02] border border-white/5 shadow-inner">
                      <div className="flex items-center gap-2 mb-5 border-b border-white/5 pb-4 text-zinc-500">
                         <History className="w-4 h-4" />
                         <span className="text-[10px] font-black uppercase tracking-[0.2em] relative top-px">Search History</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                         {['Protein Bowls', 'Neapolitan Pizza', 'Ice Cream'].map(tag => (
                            <button 
                               key={tag}
                               onClick={() => setQuery(tag)}
                               className="px-4 py-2 rounded-xl bg-black/60 border border-white/5 text-[10px] font-black tracking-[0.1em] text-zinc-400 hover:text-white hover:border-brand/40 hover:bg-brand/10 transition-all shadow-md"
                            >
                              {tag}
                            </button>
                         ))}
                      </div>
                  </div>
               </div>
            </div>
            
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
