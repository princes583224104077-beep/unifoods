import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, Flame, Star, Sparkles, X, ChevronDown, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FoodCard from '../components/FoodCard';
import dishesData from '../data/dishes.json';

const CATEGORIES = [
  'Indian', 'American', 'Italian', 'Chinese', 'Mexican', 
  'Japanese', 'Korean', 'Arabic', 'Thai', 'Healthy', 
  'Desserts', 'Beverages'
];

const Explore = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialCategory = queryParams.get('category') || 'Indian';
  
  const [activeTab, setActiveTab] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Simulate loading for premium feel
    setTimeout(() => {
       setFoods(dishesData || []);
       setLoading(false);
    }, 800);
  }, []);

  const filteredFoods = foods.filter(food => {
    const matchesCategory = food.cuisine === activeTab || food.category === activeTab;
    const matchesSearch   = food.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (food.description && food.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-32 pb-24 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* ── Zomato-Style Premium Header ── */}
      <div className="relative w-full h-[400px] rounded-[3rem] overflow-hidden mb-12 flex flex-col items-center justify-center text-center mt-4">
        <motion.div 
           initial={{ scale: 1.1 }}
           animate={{ scale: 1 }}
           transition={{ duration: 15, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
           className="absolute inset-0 bg-cover bg-center"
           style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-[#ff6b00]/20 dark:from-black/80 dark:via-black/50 dark:to-[#ff6b00]/20" />
        
        <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white font-bold text-sm tracking-wide mb-4 shadow-xl"
            >
              <LayoutGrid className="w-4 h-4" /> Menu Explorer
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter text-white drop-shadow-2xl select-none">
              Explore <span className="text-yellow-400">Global</span> Flavors
            </h1>
            <p className="text-lg md:text-xl text-white font-semibold mb-8 max-w-2xl mx-auto tracking-wide drop-shadow-lg">
               Browse through our curated collection of 2,000+ premium dishes.
            </p>

            {/* Search Bar */}
            <div className="w-full max-w-2xl flex items-center gap-3">
              <div className="relative flex-1 group">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-500 group-focus-within:text-brand transition-colors" />
                <input 
                  type="text" 
                  placeholder="What are you craving today?" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full py-5 pl-14 pr-6 bg-white/95 backdrop-blur-xl border-2 border-transparent rounded-[2rem] focus:outline-none focus:border-brand focus:ring-4 focus:ring-brand/20 transition-all font-black text-ink-900 text-lg shadow-2xl"
                />
              </div>
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`p-5 rounded-2xl border-2 transition-all shadow-xl ${
                  showFilters ? 'bg-brand text-white border-brand shadow-brand/40' : 'bg-white/95 backdrop-blur-xl border-transparent text-ink-800 hover:text-brand hover:border-brand/30'
                }`}
              >
                <SlidersHorizontal className="w-7 h-7" />
              </button>
            </div>
        </div>
      </div>

      {/* ── Filter Expansion ── */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0 }}
            className="overflow-hidden origin-top mb-12"
          >
            <div className="bg-white dark:bg-ink-900 p-8 rounded-[3rem] border border-ink-100 dark:border-ink-800 shadow-2xl grid grid-cols-1 md:grid-cols-3 gap-10">
               <div>
                  <h4 className="font-black text-ink-900 dark:text-white mb-4 uppercase tracking-widest text-xs">Price Preference</h4>
                  <div className="flex gap-3">
                     {['Budget', 'Mid', 'Premium'].map(p => (
                        <button key={p} className="flex-1 py-3 px-4 rounded-xl border-2 border-ink-50 dark:border-ink-800 hover:border-brand hover:text-brand transition-all text-xs font-black uppercase tracking-tighter text-ink-500 dark:text-ink-400">
                           {p}
                        </button>
                     ))}
                  </div>
               </div>
               <div>
                  <h4 className="font-black text-ink-900 dark:text-white mb-4 uppercase tracking-widest text-xs">Sorting</h4>
                  <div className="flex gap-3">
                     <button className="flex-1 py-3 px-4 rounded-xl border-2 border-brand bg-brand/5 text-brand text-xs font-black uppercase flex items-center justify-center gap-2">
                        <Flame className="w-4 h-4" /> Trending
                     </button>
                     <button className="flex-1 py-3 px-4 rounded-xl border-2 border-ink-50 dark:border-ink-800 hover:border-brand text-ink-500 dark:text-ink-400 text-xs font-black uppercase flex items-center justify-center gap-2">
                        <Star className="w-4 h-4" /> Top Rated
                     </button>
                  </div>
               </div>
               <div className="flex flex-col justify-end">
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="w-full py-4 bg-ink-900 dark:bg-white text-white dark:text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-xl"
                  >
                    Apply Settings
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Category Pills ── */}
      <div className="flex gap-4 overflow-x-auto pb-6 mb-12 scrollbar-hide px-1">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveTab(category)}
            className={`px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest whitespace-nowrap transition-all duration-300 group ${
              activeTab === category 
                ? 'bg-brand text-white shadow-2xl shadow-brand/30 border-2 border-brand scale-105' 
                : 'bg-white dark:bg-ink-900 text-ink-400 dark:text-ink-600 border-2 border-ink-100 dark:border-ink-800 hover:border-brand/40 hover:text-brand transition-all'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* ── Grid ── */}
      {loading ? (
         <div className="py-32 flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full border-4 border-brand border-t-transparent animate-spin" />
            <p className="font-black text-brand uppercase tracking-[0.3em] animate-pulse">Loading Kitchen...</p>
         </div>
      ) : filteredFoods.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredFoods.slice(0, 40).map((food, idx) => (
            <FoodCard key={food.id} food={food} delay={idx * 0.05} />
          ))}
        </div>
      ) : (
        <div className="py-24 text-center bg-white dark:bg-ink-950 rounded-[4rem] border-2 border-dashed border-ink-100 dark:border-ink-800 max-w-2xl mx-auto px-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10"><Sparkles className="w-24 h-24 text-brand" /></div>
          <div className="w-40 h-40 bg-zinc-100 dark:bg-ink-900 rounded-full mb-8 flex items-center justify-center mx-auto shadow-inner">
            <span className="text-7xl">🥨</span>
          </div>
          <h3 className="text-3xl font-black text-ink-900 dark:text-white tracking-tighter mb-4 italic">No dishes found</h3>
          <p className="text-ink-500 dark:text-ink-400 max-w-sm mx-auto font-bold mb-10 leading-relaxed uppercase text-sm tracking-widest">
            We couldn't find anything matching "{searchQuery}". Maybe our AI can help you decide?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <button 
              onClick={() => { setSearchQuery(''); setActiveTab('Indian'); }}
              className="px-8 py-4 bg-ink-900 dark:bg-white text-white dark:text-black rounded-2xl font-black transition-all hover:scale-105 active:scale-95 text-sm uppercase tracking-widest shadow-xl"
             >
               Reset Explore
             </button>
             <button 
              onClick={() => navigate('/ai-recommendations')}
              className="px-8 py-4 bg-brand text-white rounded-2xl font-black transition-all hover:scale-105 active:scale-95 text-sm uppercase tracking-widest shadow-xl shadow-brand/20 flex items-center gap-2"
             >
               <Sparkles className="w-5 h-5" /> Ask AI Assistant
             </button>
          </div>
        </div>
      )}

      {/* Pagination / Load more feel */}
      {!loading && filteredFoods.length > 40 && (
        <div className="mt-20 text-center">
           <button className="px-12 py-5 rounded-3xl bg-white dark:bg-ink-900 border-2 border-brand text-brand font-black text-lg hover:bg-brand hover:text-white transition-all shadow-xl">
              Load More Dishes
           </button>
        </div>
      )}

      </div>
    </div>
  );
};

export default Explore;
