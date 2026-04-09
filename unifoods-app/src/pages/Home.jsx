import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, Clock, ArrowRight, Sparkles, Filter, TrendingUp, Utensils } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import Food3DCard from '../components/Food3DCard';
import OfferCarousel from '../components/OfferCarousel';
import dishesData from '../data/dishes.json';

const MIND_CATEGORIES = [
  { name: 'Biryani', query: 'biryani', emoji: '🍛', img: 'https://image.pollinations.ai/prompt/Hyderabadi%20biryani%20saffron%20rice%20dum%20pot%20golden%20spices%2C%20michelin%20star%20food%20photography%2C%20warm%20tones%2C%204k?width=400&height=400&nologo=true&seed=501&model=flux' },
  { name: 'Pizza', query: 'pizza', emoji: '🍕', img: 'https://image.pollinations.ai/prompt/Neapolitan%20margherita%20pizza%20wood%20fired%20bubbling%20mozzarella%20fresh%20basil%2C%20michelin%20food%20photo%2C%204k%20hyperrealistic?width=400&height=400&nologo=true&seed=502&model=flux' },
  { name: 'Burger', query: 'burger', emoji: '🍔', img: 'https://image.pollinations.ai/prompt/Gourmet%20wagyu%20smash%20burger%20double%20patty%20melted%20cheddar%20brioche%20bun%20juicy%2C%20dark%20moody%20commercial%20food%20photography%2C%204k?width=400&height=400&nologo=true&seed=503&model=flux' },
  { name: 'Sushi', query: 'sushi', emoji: '🍣', img: 'https://image.pollinations.ai/prompt/Omakase%20sushi%20platter%20salmon%20tuna%20uni%20roe%20dark%20slate%20plate%2C%20zen%20japanese%20fine%20dining%2C%20professional%20food%20photography%2C%204k?width=400&height=400&nologo=true&seed=504&model=flux' },
  { name: 'Noodles', query: 'noodles', emoji: '🍜', img: 'https://image.pollinations.ai/prompt/Tonkotsu%20ramen%20rich%20pork%20broth%20noodles%20soft%20boiled%20egg%20chashu%20naruto%2C%20steaming%20bowl%2C%20japanese%20food%20photography%2C%204k?width=400&height=400&nologo=true&seed=505&model=flux' },
  { name: 'Desserts', query: 'desserts', emoji: '🍰', img: 'https://image.pollinations.ai/prompt/Chocolate%20lava%20cake%20vanilla%20ice%20cream%20melting%20caramel%20drizzle%20elegant%20plating%2C%20luxury%20dessert%20photography%2C%204k?width=400&height=400&nologo=true&seed=508&model=flux' },
  { name: 'Coffee', query: 'beverages', emoji: '☕', img: 'https://image.pollinations.ai/prompt/Latte%20art%20rosette%20cappuccino%20ceramic%20cup%20coffee%20bar%20cozy%20steam%2C%20professional%20beverage%20photography%2C%204k?width=400&height=400&nologo=true&seed=509&model=flux' },
];

const CUISINES = [
  { label: 'Indian', emoji: '🇮🇳', from: '#FF6B00', to: '#E23744' },
  { label: 'American', emoji: '🇺🇸', from: '#1E3A5F', to: '#7F1D1D' },
  { label: 'Italian', emoji: '🇮🇹', from: '#1A4731', to: '#7F1D1D' },
  { label: 'Chinese', emoji: '🇨🇳', from: '#7F1D1D', to: '#78350F' },
  { label: 'Japanese', emoji: '🇯🇵', from: '#7F1D1D', to: '#1A1714' },
  { label: 'Korean', emoji: '🇰🇷', from: '#1E3A5F', to: '#E23744' },
  { label: 'Mexican', emoji: '🇲🇽', from: '#14532D', to: '#7F1D1D' },
  { label: 'Healthy', emoji: '🥗', from: '#14532D', to: '#065F46' },
  { label: 'Desserts', emoji: '🍰', from: '#831843', to: '#E23744' },
  { label: 'Beverages', emoji: '🥤', from: '#164E63', to: '#1E1B4B' },
];

const RESTAURANTS = [
  { id: 1, name: 'The Burger King', rating: 4.5, time: '25 min', type: 'American • Fast Food', img: 'https://image.pollinations.ai/prompt/Gourmet%20stacked%20burger%20melted%20cheese%20crispy%20bacon%20fries%20wood%20table%2C%20dark%20moody%20food%20photography%2C%204k?width=600&height=400&nologo=true&seed=901&model=flux' },
  { id: 2, name: 'Pizza Hut Deluxe', rating: 4.2, time: '30 min', type: 'Italian • Pizza', img: 'https://image.pollinations.ai/prompt/Stretched%20cheese%20on%20pepperoni%20pizza%20slice%20wood%20oven%2C%20professional%20food%20photography%2C%20warm%20lighting%2C%204k?width=600&height=400&nologo=true&seed=902&model=flux' },
  { id: 3, name: 'Biryani Blues', rating: 4.7, time: '40 min', type: 'Indian • Biryani', img: 'https://image.pollinations.ai/prompt/Luxury%20indian%20biryani%20in%20copper%20pot%20steam%20rising%20pomegranate%20seeds%2C%20michelin%20star%20styling%2C%204k?width=600&height=400&nologo=true&seed=903&model=flux' },
  { id: 4, name: 'Zen Sushi Hub', rating: 4.8, time: '35 min', type: 'Japanese • Omakase', img: 'https://image.pollinations.ai/prompt/Premium%20sushi%20rolls%20black%20slate%20wasabi%20ginger%20minimalist%20japanese%20lighting%2C%20professional%20photography%2C%204k?width=600&height=400&nologo=true&seed=904&model=flux' },
];

const Home = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Indian');
  const [loading, setLoading] = useState(true);
  const [foods, setFoods] = useState([]);
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    setLoading(true);
    try {
      const all = dishesData || [];
      setFoods(all);
      setTrending([...all].sort((a, b) => b.rating - a.rating).slice(0, 10));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  const getCuisineFoods = (label) => foods.filter(f => f.cuisine === label).slice(0, 8);

  return (
    <div className="min-h-screen pb-20 transition-all duration-500">

      {/* ════════ HERO SECTION ════════ */}
      <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Animated Hero Background */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-[#ff6b00]/20 dark:from-black/80 dark:via-black/50 dark:to-[#ff6b00]/20" />

        <div className="relative z-10 w-full max-w-5xl px-4 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-7xl md:text-9xl font-black mb-4 tracking-tighter text-white drop-shadow-2xl select-none">
              UNI<span className="text-brand">FOODS</span>
            </h1>
            <p className="text-xl md:text-3xl text-white font-semibold mb-10 max-w-2xl mx-auto tracking-wide drop-shadow-lg">
              Discover the best food & drinks from around the world
            </p>

            {/* ── Enhanced Search Bar ── */}
            <div className="w-full max-w-3xl mx-auto glass dark:bg-black/40 rounded-3xl p-2 flex flex-col md:flex-row shadow-2xl border border-white/30 backdrop-blur-2xl">
              <div className="flex-1 flex items-center px-4 gap-3 py-3 md:py-0 border-b md:border-b-0 md:border-r border-white/10">
                <Search className="w-6 h-6 text-brand" />
                <div className="relative w-full">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search dishes, restaurants, cuisines..."
                    className="w-full bg-transparent text-white placeholder-white/50 outline-none font-bold text-lg"
                  />
                  <AnimatePresence>
                    {query.length > 2 && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 right-0 top-full mt-4 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2rem] p-4 shadow-3xl z-[100] max-h-60 overflow-y-auto"
                      >
                        <div className="text-[10px] uppercase font-black text-white/50 tracking-widest mb-3 px-2">Top Suggestions</div>
                        {dishesData.filter(d => d.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5).map(item => (
                          <div
                            key={item.id}
                            onClick={() => { setQuery(item.name); navigate('/explore'); }}
                            className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/10 cursor-pointer transition-all border border-transparent hover:border-white/10"
                          >
                            <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center text-brand">
                              <Utensils className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-white font-bold text-sm tracking-tight">{item.name}</p>
                              <p className="text-xs text-white/50 font-medium">{item.cuisine} • ₹{item.price}</p>
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="px-4 py-3 flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors hidden md:flex">
                <MapPin className="w-5 h-5 text-brand" />
                <span className="text-white font-bold whitespace-nowrap">Your Location</span>
              </div>

              <button
                onClick={() => navigate('/explore')}
                className="bg-brand py-4 px-8 rounded-2xl text-white font-black text-base transition-all hover:scale-102 active:scale-98 shadow-lg shadow-brand/40"
                style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #E23744 100%)' }}
              >
                Discover Now
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8 relative z-20">

        {/* ════════ OFFERS SLIDER ════════ */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <OfferCarousel />
        </motion.div>

        {/* ════════ WHAT'S ON YOUR MIND? ════════ */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-8 rounded-full bg-brand" />
              <h2 className="text-3xl font-black text-ink-800 dark:text-white tracking-tight">What's on your mind?</h2>
            </div>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
            {MIND_CATEGORIES.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => navigate(`/explore?category=${cat.name}`)}
                className="flex flex-col items-center flex-shrink-0 cursor-pointer group"
              >
                <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-ink-800 group-hover:border-brand group-hover:scale-110 transition-all duration-500">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-white font-black text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-tighter">
                    {cat.name}
                  </span>
                </div>
                <span className="mt-3 text-sm font-black text-ink-600 dark:text-ink-300 group-hover:text-brand transition-colors uppercase tracking-widest">{cat.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ════════ TOP RATED DISHES ════════ */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-brand" />
              <h2 className="text-3xl font-black text-ink-800 dark:text-white tracking-tight italic">Trending Now</h2>
            </div>
            <button
              onClick={() => navigate('/explore')}
              className="flex items-center gap-1 text-brand font-black hover:gap-2 transition-all"
            >
              See All <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.slice(0, 3).map((food) => (
              <Food3DCard key={food.id} food={food} />
            ))}
          </div>
        </div>

        {/* ════════ TOP RESTAURANTS ════════ */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1.5 h-8 rounded-full bg-rose-600" />
            <h2 className="text-3xl font-black text-ink-800 dark:text-white tracking-tight">Top Restaurants near you</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RESTAURANTS.map((res) => (
              <motion.div
                key={res.id}
                whileHover={{ y: -8 }}
                className="bg-white dark:bg-ink-900 rounded-3xl overflow-hidden border border-ink-100 dark:border-ink-800 shadow-lg group cursor-pointer"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={res.img} alt={res.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/90 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1 shadow-md">
                    <Star className="w-4 h-4 text-brand fill-brand" />
                    <span className="text-xs font-black text-ink-800 dark:text-white">{res.rating}</span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-brand px-3 py-1 rounded-xl text-white font-black text-[10px] uppercase tracking-tighter">
                    Flat 30% OFF
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-black text-ink-800 dark:text-white mb-1 line-clamp-1">{res.name}</h3>
                  <p className="text-sm text-ink-500 dark:text-ink-400 mb-3">{res.type}</p>
                  <div className="flex items-center justify-between border-t border-ink-100 dark:border-ink-800 pt-4">
                    <div className="flex items-center gap-1.5 text-ink-500 dark:text-ink-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-xs font-bold tracking-tight">{res.time}</span>
                    </div>
                    <span className="text-xs font-black text-brand uppercase tracking-widest">Order Now</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ════════ CUISINES SHOWCASE ════════ */}
        {CUISINES.map((cuisine) => {
          const items = getCuisineFoods(cuisine.label);
          if (!items.length) return null;
          return (
            <div key={cuisine.label} className="mb-20">
              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                  <h2 className="text-4xl font-black text-ink-800 dark:text-white tracking-tighter">
                    The <span className="text-brand">{cuisine.label}</span> Experience
                  </h2>
                  <p className="text-ink-500 dark:text-ink-400 font-medium ml-1">Authentic {cuisine.label} delicacies crafted with passion</p>
                </div>
                <button
                  onClick={() => navigate(`/explore?category=${cuisine.label}`)}
                  className="px-6 py-2.5 rounded-2xl border-2 border-brand text-brand font-black text-sm hover:bg-brand hover:text-white transition-all flex items-center gap-2"
                >
                  View All <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide px-1">
                {items.map((food, idx) => (
                  <div key={food.id} className="flex-shrink-0 w-72">
                    <FoodCard food={food} delay={idx * 0.05} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {/* ════════ AI ASSISTANT PROMO ════════ */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          className="relative rounded-5xl overflow-hidden p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 group transition-all duration-500"
          style={{ background: 'linear-gradient(135deg, #121212 0%, #1a1a1a 100%)' }}
        >
          {/* Animated glow blobs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand/20 blur-[120px] rounded-full pointer-events-none group-hover:bg-brand/30 transition-all duration-700" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <span className="px-4 py-1.5 rounded-full bg-brand/20 text-brand text-xs font-black uppercase tracking-[0.2em] mb-6 inline-block">
              AI Smart Recommendations
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter leading-tight">
              Personalized Food Pairing by <span className="text-brand">AI Assistant</span>
            </h2>
            <p className="text-xl text-white/60 mb-10 leading-relaxed font-medium">
              Our advanced AI analyzes 2,000+ dishes to suggest the perfect meal based on your mood, location, and health preferences.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/ai-recommendations')}
                className="px-10 py-5 rounded-2xl bg-brand text-white font-black text-lg transition-all hover:scale-105 shadow-2xl shadow-brand/40 flex items-center gap-3"
                style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #E23744 100%)' }}
              >
                <Sparkles className="w-6 h-6" />
                Start AI Experience
              </button>
              <button
                className="px-10 py-5 rounded-2xl border-2 border-white/20 text-white font-black text-lg hover:bg-white/10 transition-all"
              >
                Learn More
              </button>
            </div>
          </div>

          <div className="relative z-10 w-full md:w-1/3 flex justify-center">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-64 h-64 md:w-80 md:h-80 rounded-5xl bg-gradient-to-br from-brand to-rose-600 flex items-center justify-center p-8 shadow-3xl shadow-brand/20 relative"
            >
              <Sparkles className="w-32 h-32 text-white/20 absolute top-4 right-4" />
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <span className="text-white font-black text-2xl tracking-tighter">AI AGENT</span>
                <span className="text-white/60 font-black text-xs uppercase tracking-widest mt-1">Smart Pairing</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Home;