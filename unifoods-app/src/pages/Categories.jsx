import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CUISINES = [
  { id: 'indian',   name: 'Indian',   emoji: '🇮🇳', dishes: '205+', tag: 'Curry & Biryani', prompt: 'Royal Hyderabadi biryani saffron rice dum pot butter chicken, vibrant spices, 4k', from: '#FF6B00', to: '#E23744' },
  { id: 'american', name: 'American', emoji: '🇺🇸', dishes: '205+', tag: 'Burgers & BBQ',  prompt: 'Gourmet smash burger wagyu patty melted cheddar brioche bun, moody photography, 4k', from: '#1E3A5F', to: '#7F1D1D' },
  { id: 'italian',  name: 'Italian',  emoji: '🇮🇹', dishes: '205+', tag: 'Pasta & Pizza',  prompt: 'Neapolitan pizza bubbling mozzarella fresh basil, truffle pasta, michelin star photo, 4k', from: '#1A4731', to: '#7F1D1D' },
  { id: 'chinese',  name: 'Chinese',  emoji: '🇨🇳', dishes: '205+', tag: 'Noodles & Dimsum',prompt: 'Peking duck dim sum basket steaming wok, traditional chinese dining, 4k', from: '#7F1D1D', to: '#78350F' },
  { id: 'mexican',  name: 'Mexican',  emoji: '🇲🇽', dishes: '205+', tag: 'Tacos & Nachos',  prompt: 'Street tacos carne asada cilantro lime salsa verde, vibrant mexican festive food, 4k', from: '#14532D', to: '#7F1D1D' },
  { id: 'japanese', name: 'Japanese', emoji: '🇯🇵', dishes: '205+', tag: 'Sushi & Ramen',   prompt: 'Omakase sushi platter salmon tuna roe, tonkotsu ramen bowl steaming, zen plating, 4k', from: '#7F1D1D', to: '#1A1714' },
  { id: 'korean',   name: 'Korean',   emoji: '🇰🇷', dishes: '205+', tag: 'BBQ & Kimchi',    prompt: 'Korean BBQ spread bibimbap kimchi tteokbokki, traditional seoul street food, 4k', from: '#1E3A5F', to: '#E23744' },
  { id: 'arabic',   name: 'Arabic',   emoji: '🇸🇦', dishes: '205+', tag: 'Shawarma & Mandi',prompt: 'Lamb mandi huge platter saffron rice raisins, shawarma wrap, middle eastern feast, 4k', from: '#78350F', to: '#92400E' },
  { id: 'thai',     name: 'Thai',     emoji: '🇹🇭', dishes: '205+', tag: 'Pad Thai & Curry', prompt: 'Authentic pad thai shrimp peanuts lime, green curry coconut milk, vibrant thai food, 4k', from: '#D97706', to: '#14532D' },
  { id: 'healthy',  name: 'Healthy',  emoji: '🥗', dishes: '205+', tag: 'Salads & Bowls',  prompt: 'Vibrant acai smoothie bowl granola berries, quinoa salad avocado, bright natural light, 4k', from: '#14532D', to: '#065F46' },
  { id: 'desserts', name: 'Desserts', emoji: '🍰', dishes: '205+', tag: 'Cakes & Bakes',   prompt: 'Chocolate lava cake vanilla ice cream melting caramel, luxury dessert photography, 4k', from: '#831843', to: '#E23744' },
  { id: 'beverages',name: 'Beverages',emoji: '🥤', dishes: '205+', tag: 'Drinks & Coffee',  prompt: 'Tropical cocktails fresh juices smoothies iced coffee, vibrant bar drink photo, 4k', from: '#164E63', to: '#1E1B4B' },
];

const bannerURL = (c) => {
  const p = encodeURIComponent(`${c.prompt}, professional michelin style food photography`);
  return `https://image.pollinations.ai/prompt/${p}?width=800&height=600&nologo=true&seed=${c.id}&model=flux`;
};

const Categories = () => {
  const navigate = useNavigate();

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
             style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-[#ff6b00]/20 dark:from-black/80 dark:via-black/50 dark:to-[#ff6b00]/20" />
          
          <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col items-center">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-black/30 backdrop-blur-md border border-white/20 text-white font-bold text-sm tracking-wide mb-4 shadow-xl uppercase tracking-widest"
              >
                <Sparkles className="w-4 h-4" /> Global Cuisine Explorer
              </motion.span>
              
              <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter text-white drop-shadow-2xl select-none">
                Your Culinary <span className="text-yellow-400">Passport</span>
              </h1>
              <p className="text-lg md:text-xl text-white font-semibold mb-8 max-w-2xl mx-auto tracking-wide drop-shadow-lg">
                 Journey through 12 unique countries and 2,000+ hand-picked dishes. Every visual is rendered in real-time by AI.
              </p>
          </div>
        </div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
          {CUISINES.map((cuisine, idx) => (
            <motion.div
              key={cuisine.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ y: -10 }}
              onClick={() => navigate(`/explore?category=${cuisine.name}`)}
              className="group relative h-72 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-xl"
              style={{
                border: '1px solid rgba(0,0,0,0.05)',
              }}
            >
              {/* AI Image */}
              <img
                src={bannerURL(cuisine)}
                alt={`AI-generated ${cuisine.name} food`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              {/* Gradient overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(160deg, ${cuisine.from}CC 0%, ${cuisine.to}E0 100%)`,
                }}
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 z-10">
                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-white text-[10px] font-black uppercase tracking-widest bg-black/40 backdrop-blur-md">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  AI Gen
                </span>
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between z-10">
                <div className="max-w-[70%]">
                  <p className="text-white/60 text-xs font-black tracking-[0.2em] uppercase mb-1">{cuisine.emoji} {cuisine.tag}</p>
                  <h3 className="text-2xl font-black text-white tracking-tighter shadow-sm">
                    {cuisine.name}
                  </h3>
                  <p className="text-white/80 text-xs font-bold mt-1 uppercase tracking-tighter">{cuisine.dishes} Options</p>
                </div>
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-white transition-all duration-300 bg-white/20 border border-white/30 backdrop-blur-xl group-hover:bg-brand group-hover:border-brand shadow-xl"
                >
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI note */}
        <div className="bg-brand/5 dark:bg-brand/10 border border-brand/10 rounded-3xl p-6 flex items-center justify-center gap-4 mb-20">
           <div className="w-2 h-2 rounded-full bg-brand animate-ping" />
           <p className="text-sm font-black text-brand uppercase tracking-widest">
              Live Neural Rendering Enabled · Powered by Pollinations Flux
           </p>
        </div>

        {/* ── Promo Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden group shadow-2xl"
          style={{ background: 'linear-gradient(135deg, #121212 0%, #1a1a1a 100%)' }}
        >
          {/* Animated Glow Blobs */}
          <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full blur-[100px] opacity-20 bg-brand group-hover:opacity-30 transition-opacity" />
          <div className="absolute -left-20 -bottom-20 w-96 h-96 rounded-full blur-[100px] opacity-10 bg-blue-600" />

          <div className="relative z-10 max-w-2xl">
            <span className="inline-block text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full mb-6 bg-brand/20 text-brand border border-brand/30">
               Intelligence
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-tight italic">
              Still Can't Decide?
            </h2>
            <p className="text-lg text-white/50 leading-relaxed font-medium">
              Don't worry, our AI agent "Unibot" is here to pick for you. Just tell us your mood, and we'll handle the culinary journey.
            </p>
          </div>

          <Link
            to="/ai-recommendations"
            className="relative z-10 whitespace-nowrap flex items-center gap-3 px-10 py-5 rounded-3xl font-black text-xl text-white group shadow-3xl shadow-brand/40"
            style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #E23744 100%)' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            ✦ Ask Assistant
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>

      </div>
    </div>
  );
};

export default Categories;
