import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, Utensils, Zap, Heart, Info, Camera, Search, ArrowRight, TrendingUp } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import dishesData from '../data/dishes.json';

const MOODS = [
  { id: 'happy',    label: 'Happy',     emoji: '😊', color: 'from-yellow-400 to-orange-500' },
  { id: 'stressed', label: 'Stressed',  emoji: '😫', color: 'from-blue-400 to-indigo-600' },
  { id: 'energetic',label: 'Energetic', emoji: '⚡', color: 'from-red-400 to-rose-600' },
  { id: 'tired',    label: 'Tired',     emoji: '😴', color: 'from-purple-400 to-violet-600' },
  { id: 'healthy',  label: 'Healthy',   emoji: '🥗', color: 'from-emerald-400 to-teal-600' }
];

const AIPicks = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [recommendations, setRecs]       = useState([]);
  const [loading, setLoading]           = useState(false);
  const [activeTab, setActiveTab]       = useState('mood'); // 'mood', 'camera', 'calorie'

  const handleMoodSelect = (mood) => {
    setLoading(true);
    setSelectedMood(mood);
    
    // Mock AI logic based on mood
    setTimeout(() => {
      let filtered = [];
      const all = dishesData || [];
      
      if (mood === 'happy')      filtered = all.filter(f => f.category === 'Desserts' || f.cuisine === 'Italian');
      else if (mood === 'stressed') filtered = all.filter(f => f.name.toLowerCase().includes('chowder') || f.cuisine === 'American');
      else if (mood === 'energetic')filtered = all.filter(f => f.cuisine === 'Japanese' || f.cuisine === 'Korean');
      else if (mood === 'tired')    filtered = all.filter(f => f.cuisine === 'Indian' || f.name.toLowerCase().includes('soup'));
      else if (mood === 'healthy')  filtered = all.filter(f => f.category === 'Healthy');
      
      setRecs(filtered.sort(() => 0.5 - Math.random()).slice(0, 8));
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen pt-32 pb-24 transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* ── Zomato-Style Premium Header ── */}
      <div className="relative w-full h-[400px] rounded-[3rem] overflow-hidden mb-16 flex flex-col items-center justify-center text-center mt-4">
        <motion.div 
           initial={{ scale: 1.1 }}
           animate={{ scale: 1 }}
           transition={{ duration: 15, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
           className="absolute inset-0 bg-cover bg-center"
           style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-[#ff6b00]/20 dark:from-black/80 dark:via-black/50 dark:to-[#ff6b00]/20" />
        
        <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
            <motion.span
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white font-bold text-sm tracking-wide mb-4 shadow-xl uppercase tracking-widest"
            >
              <Brain className="w-4 h-4" /> Unifoods Intelligence
            </motion.span>
            
            <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter text-white drop-shadow-2xl select-none">
              Smart <span className="text-yellow-400">AI Assistant</span>
            </h1>
            <p className="text-lg md:text-xl text-white font-semibold mb-8 max-w-2xl mx-auto tracking-wide drop-shadow-lg">
               Elevating your food experience with advanced recommendations, nutritional insights, and mood-based pairings.
            </p>
        </div>
      </div>

      {/* ── Navigation Tabs ── */}
      <div className="flex justify-center gap-4 mb-12">
         {[
           { id: 'mood',    label: 'Mood Matcher', icon: Heart },
           { id: 'calorie', label: 'Healthy Swaps', icon: Zap },
           { id: 'camera',  label: 'Dish ID (Beta)', icon: Camera }
         ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm transition-all ${
                activeTab === tab.id 
                  ? 'bg-brand text-white shadow-xl shadow-brand/30' 
                  : 'bg-white dark:bg-ink-900 text-ink-600 dark:text-ink-300 border border-ink-100 dark:border-ink-800'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
         ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'mood' && (
          <motion.div
            key="mood"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Mood Selection Card */}
            <div className="bg-white dark:bg-ink-950 rounded-5xl p-8 md:p-12 shadow-2xl border border-ink-100 dark:border-ink-800 mb-12">
               <h2 className="text-2xl font-black text-ink-900 dark:text-white mb-8 text-center">How are you feeling right now?</h2>
               <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                 {MOODS.map((mood) => (
                    <button
                      key={mood.id}
                      onClick={() => handleMoodSelect(mood.id)}
                      className={`flex flex-col items-center gap-4 p-6 rounded-[2.5rem] border-2 transition-all group ${
                        selectedMood === mood.id 
                          ? 'border-brand bg-brand/5 shadow-xl' 
                          : 'border-transparent bg-ink-50 dark:bg-ink-900 hover:bg-brand/5 hover:border-brand/30'
                      }`}
                    >
                      <span className="text-5xl group-hover:scale-125 transition-transform duration-500">{mood.emoji}</span>
                      <span className={`font-black text-sm uppercase tracking-widest ${selectedMood === mood.id ? 'text-brand' : 'text-ink-500 dark:text-ink-400'}`}>
                        {mood.label}
                      </span>
                    </button>
                 ))}
               </div>
            </div>

            {/* Recommendations Grid */}
            {selectedMood ? (
              <div>
                 <div className="flex items-center gap-3 mb-8">
                    <Sparkles className="w-8 h-8 text-brand" />
                    <h2 className="text-3xl font-black text-ink-900 dark:text-white tracking-tighter">
                       AI Recommendations for your <span className="text-brand uppercase">{selectedMood}</span> mood
                    </h2>
                 </div>
                 
                 {loading ? (
                    <div className="py-24 flex flex-col items-center gap-6">
                       <div className="w-16 h-16 rounded-full border-4 border-brand border-t-transparent animate-spin" />
                       <p className="font-black text-brand uppercase tracking-widest animate-pulse">Assistant is thinking...</p>
                    </div>
                 ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recommendations.map((food, i) => (
                           <div key={food.id} className="relative group">
                              <FoodCard 
                                food={food}
                                delay={i * 0.05}
                              />
                              <motion.div 
                                initial={{ opacity: 0, x: 10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                className="absolute -top-2 -right-2 z-20 px-3 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-black shadow-xl"
                              >
                                {Math.floor(200 + Math.random() * 600)} Kcal
                              </motion.div>
                           </div>
                        ))}
                    </div>
                 )}
              </div>
            ) : (
              <div className="py-24 text-center bg-[#0D0B09] rounded-5xl border border-white/5 shadow-inner flex flex-col items-center justify-center">
                 <div className="w-24 h-24 mb-6 rounded-3xl bg-brand/10 flex items-center justify-center border border-brand/20">
                    <Brain className="w-10 h-10 text-brand animate-pulse" />
                 </div>
                 <h3 className="text-3xl font-black text-white mb-4 tracking-tighter italic">Waiting for your mood</h3>
                 <p className="text-zinc-500 max-w-md font-medium text-lg mx-auto">Select how you're feeling above, and our neural engine will instantly curate the perfect dishes specially for you.</p>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'calorie' && (
          <motion.div
            key="calorie"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl mx-auto"
          >
             <div className="bg-white dark:bg-ink-950 rounded-5xl p-8 md:p-12 shadow-2xl border border-ink-100 dark:border-ink-800 text-center mb-8">
                <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-3xl flex items-center justify-center mx-auto mb-6">
                   <Zap className="w-10 h-10 text-emerald-600" />
                </div>
                <h2 className="text-3xl font-black text-ink-900 dark:text-white mb-4 italic tracking-tight">Smart Healthy Swaps</h2>
                <p className="text-lg text-ink-500 dark:text-ink-400 mb-8 max-w-xl mx-auto">
                   Compare calories and get AI-powered healthy alternatives for your favorite cravings.
                </p>
                
                <div className="flex flex-col md:flex-row gap-8 items-center bg-ink-50 dark:bg-ink-900 rounded-[2.5rem] p-8 md:p-12 border-2 border-dashed border-ink-200 dark:border-ink-800">
                   <div className="flex-1 w-full text-center">
                      <div className="text-xs font-black text-rose-500 uppercase tracking-[0.2em] mb-4">You're Craving</div>
                      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-xl border border-rose-100 dark:border-rose-900/30">
                        <h4 className="text-2xl font-black text-ink-900 dark:text-white mb-2 tracking-tighter">Double Cheese Pizza</h4>
                        <div className="inline-block px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 text-xs font-black">~850 Kcal</div>
                      </div>
                   </div>
                   
                   <div className="px-6 py-3 bg-brand text-white rounded-full font-black text-xl shadow-xl shadow-brand/30">VS</div>
                   
                   <div className="flex-1 w-full text-center">
                      <div className="text-xs font-black text-emerald-500 uppercase tracking-[0.2em] mb-4">AI Alternative</div>
                      <div className="bg-white dark:bg-black rounded-2xl p-6 shadow-xl border border-emerald-100 dark:border-emerald-900/30">
                        <h4 className="text-2xl font-black text-ink-900 dark:text-white mb-2 tracking-tighter">Zucchini Crust Pizza</h4>
                        <div className="inline-block px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 text-xs font-black">~320 Kcal</div>
                      </div>
                   </div>
                </div>
                
                <button className="mt-10 px-8 py-4 rounded-2xl bg-emerald-600 text-white font-black text-lg hover:scale-105 transition-all shadow-xl shadow-emerald-500/20">
                   Find More Healthy Alternatives
                </button>
             </div>
          </motion.div>
        )}

        {activeTab === 'camera' && (
          <motion.div
            key="camera"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-4xl mx-auto"
          >
             <div className="bg-white dark:bg-ink-950 rounded-5xl p-8 md:p-12 shadow-2xl border border-ink-100 dark:border-ink-800 text-center">
                <div className="w-24 h-24 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-dashed border-brand relative group">
                   <Camera className="w-10 h-10 text-brand" />
                   <div className="absolute inset-0 bg-brand/20 animate-pulse rounded-full" />
                </div>
                <h2 className="text-3xl font-black text-ink-900 dark:text-white mb-4 tracking-tighter">Visual Food Recognition</h2>
                <p className="text-lg text-ink-500 dark:text-ink-400 mb-10 max-w-xl mx-auto">
                   Upload a photo of any dish and the AI will identify it, give you the recipe match, and show similar items on our menu.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                   <div className="p-8 rounded-[3rem] bg-ink-50 dark:bg-ink-900 flex flex-col items-center justify-center border-4 border-dashed border-ink-200 dark:border-ink-800 hover:bg-brand/5 hover:border-brand/40 transition-all cursor-pointer">
                      <div className="w-12 h-12 bg-white dark:bg-black rounded-2xl flex items-center justify-center shadow-lg mb-4">
                         <div className="w-6 h-6 bg-brand rounded-full" />
                      </div>
                      <span className="font-black text-ink-800 dark:text-white">Upload from Gallery</span>
                   </div>
                   <div className="p-8 rounded-[3rem] bg-brand text-white flex flex-col items-center justify-center shadow-2xl shadow-brand/40 hover:scale-[1.02] transition-all cursor-pointer">
                      <Camera className="w-12 h-12 mb-4" />
                      <span className="font-black">Open Life Camera</span>
                   </div>
                </div>

                <div className="bg-amber-50 dark:bg-amber-900/20 p-6 rounded-3xl border border-amber-100 dark:border-amber-900/30 flex items-start gap-4 text-left">
                   <Info className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                   <div className="text-sm">
                      <p className="font-black text-amber-800 dark:text-amber-400 uppercase tracking-widest mb-1 text-[10px]">How it works</p>
                      <p className="text-amber-700 dark:text-amber-500 font-medium">Our AI model is trained on 1M+ food images to detect cuisine, ingredients, and estimated nutritional value within seconds.</p>
                   </div>
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Combo Suggestion Section ── */}
      <div className="mt-24">
         <div className="flex items-center gap-3 mb-10">
            <TrendingUp className="w-8 h-8 text-brand" />
            <h2 className="text-4xl font-black text-ink-900 dark:text-white tracking-tighter italic">AI Suggested Combos</h2>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'The Italian Feast', type: 'Dinner Special', items: ['Truffle Pasta', 'Margherita Pizza', 'Tiramisu'], price: 1499, img: 'https://image.pollinations.ai/prompt/Table%20full%20of%20italian%20dishes%20truffle%20pasta%20neapolitan%20pizza%20tiramisu%2C%20michelin%20star%20styling%2C%20warm%20lighting%2C%204k?width=600&height=400&nologo=true&seed=811&model=flux' },
              { name: 'Spicy Asian Night', type: 'Weekend Vibe', items: ['Ramen', 'Japanese Dumplings', 'Iced Green Tea'], price: 999, img: 'https://image.pollinations.ai/prompt/Bowl%20of%20ramen%20pork%20belly%20gyoza%20dim%20sum%20basket%20green%20tea%20steaming%2C%20professional%20food%20photography%2C%204k?width=600&height=400&nologo=true&seed=812&model=flux' },
              { name: 'Healthy Duo', type: 'Fitness Buddy', items: ['Quinoa Salad', 'Green Smoothie'], price: 599, img: 'https://image.pollinations.ai/prompt/Vibrant%20quinoa%20salad%20avocado%20green%20smoothie%20on%20bright%20table%2C%20fresh%20organic%20food%20photography%2C%204k?width=600&height=400&nologo=true&seed=813&model=flux' }
            ].map((combo, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-ink-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-ink-100 dark:border-ink-800 group"
              >
                <div className="relative h-56 overflow-hidden">
                   <img src={combo.img} alt={combo.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                   <div className="absolute bottom-6 left-6">
                      <span className="px-3 py-1 rounded-full bg-brand/90 text-white text-[10px] font-black uppercase tracking-widest mb-2 inline-block">Best Value Combo</span>
                      <h3 className="text-2xl font-black text-white tracking-tighter">{combo.name}</h3>
                   </div>
                </div>
                <div className="p-8">
                   <div className="mb-6 space-y-2">
                      {combo.items.map((item, i) => (
                         <div key={i} className="flex items-center gap-3 text-ink-600 dark:text-ink-400 font-bold">
                            <div className="w-2 h-2 rounded-full bg-brand" />
                            {item}
                         </div>
                      ))}
                   </div>
                   <div className="flex items-center justify-between border-t border-ink-100 dark:border-ink-800 pt-6">
                      <div>
                         <p className="text-[10px] font-black text-ink-400 uppercase tracking-widest mb-1">Total Combo Price</p>
                         <p className="text-2xl font-black text-ink-900 dark:text-white tracking-tight">₹{combo.price}</p>
                      </div>
                      <button className="bg-ink-900 dark:bg-white text-white dark:text-black w-14 h-14 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl">
                         <ArrowRight className="w-6 h-6" />
                      </button>
                   </div>
                </div>
              </motion.div>
            ))}
         </div>
      </div>
      </div>
    </div>
  );
};

export default AIPicks;
