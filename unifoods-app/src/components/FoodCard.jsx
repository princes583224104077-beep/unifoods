import React, { useContext, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';

/* ── Per-cuisine fallback images ── */
const FALLBACKS = {
  Indian:    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&h=340&fit=crop&q=80',
  Italian:   'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=340&fit=crop&q=80',
  Chinese:   'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500&h=340&fit=crop&q=80',
  Japanese:  'https://images.unsplash.com/photo-1553621042-f6e147245754?w=500&h=340&fit=crop&q=80',
  Korean:    'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&h=340&fit=crop&q=80',
  American:  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&h=340&fit=crop&q=80',
  Mexican:   'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&h=340&fit=crop&q=80',
  Healthy:   'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=340&fit=crop&q=80',
  Desserts:  'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&h=340&fit=crop&q=80',
  Beverages: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500&h=340&fit=crop&q=80',
};
const DEFAULT = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=340&fit=crop&q=80';

const getAIImage = (food) => {
  const seed = food.id || 1;
  const prompt = encodeURIComponent(
    `${food.name}, michelin star food photography, professional plating, shallow depth of field, warm tones, hyperrealistic, appetizing, 4k`
  );
  return `https://image.pollinations.ai/prompt/${prompt}?width=500&height=340&nologo=true&seed=${seed}&model=flux`;
};

const FoodCard = ({ food, delay = 0 }) => {
  const { addToCart } = useContext(CartContext);
  const [imgSrc, setImgSrc]           = useState(() => getAIImage(food));
  const [fallbackStage, setFallback]  = useState(0);
  const [added, setAdded]             = useState(false);

  const handleImgError = () => {
    if (fallbackStage === 0) {
      setImgSrc(food.image || DEFAULT);
      setFallback(1);
    } else if (fallbackStage === 1) {
      setImgSrc(FALLBACKS[food.cuisine] || FALLBACKS[food.category] || DEFAULT);
      setFallback(2);
    }
  };

  const handleAdd = (e) => {
    e.stopPropagation();
    addToCart(food);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const isVeg = food.isVeg || food.category === 'Healthy' || food.category === 'Vegan';

  return (
    <Motion.div
      onClick={handleAdd}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: Math.min(delay, 0.36) }}
      whileHover={{ y: -4 }}
      className="group bg-[#0D0B09] rounded-2xl overflow-hidden flex flex-col relative cursor-pointer"
      style={{
        height: 340,
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
        transition: 'box-shadow 250ms ease, border-color 250ms ease',
      }}
      onHoverStart={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(15,13,11,0.13)';
        e.currentTarget.style.borderColor = '#FFC2B4';
      }}
      onHoverEnd={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(15,13,11,0.06), 0 4px 16px rgba(15,13,11,0.07)';
        e.currentTarget.style.borderColor = '#E8E6E1';
      }}
    >
      {/* ── Wishlist ── */}
      <button
        className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all"
        style={{ 
          background: 'rgba(0,0,0,0.5)', 
          backdropFilter: 'blur(12px)', 
          border: '1px solid rgba(255,255,255,0.1)',
          color: '#F4F3F0'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = '#FFF1EE'; e.currentTarget.style.color = '#D4380D'; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.88)'; e.currentTarget.style.color = '#9C9790'; }}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      {/* ── AI Badge ── */}
      <div className="absolute top-3 left-3 z-10">
        <span
          className="flex items-center gap-1 px-2 py-0.5 rounded-full text-white text-[10px] font-bold"
          style={{ background: 'rgba(212,56,13,0.85)', backdropFilter: 'blur(4px)' }}
        >
          ✦ AI
        </span>
      </div>

      {/* ── Image ── */}
      <div className="relative h-44 overflow-hidden flex-shrink-0" style={{ background: '#F4F3F0' }}>
        <img
          src={imgSrc}
          alt={food.name}
          loading="lazy"
          onError={handleImgError}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Gradient scrim */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,13,11,0.55) 0%, transparent 55%)' }} />

        {/* Rating + cuisine pills */}
        <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5">
          <span
            className="flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold"
            style={{ background: 'rgba(0,0,0,0.6)', color: '#FFFFFF', backdropFilter: 'blur(8px)' }}
          >
            <span style={{ color: '#F59E0B' }}>★</span>
            {food.rating ? Number(food.rating).toFixed(1) : '4.5'}
          </span>
          <span
            className="px-2 py-0.5 rounded-md text-xs font-semibold"
            style={{ background: 'rgba(255,255,255,0.88)', color: '#4A4540', backdropFilter: 'blur(4px)' }}
          >
            {food.cuisine || food.category || ''}
          </span>
        </div>
      </div>

      {/* ── Body ── */}
      <div className="p-3.5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1 gap-2">
          <h3
            className="text-sm font-bold line-clamp-1 flex-1 transition-colors duration-200"
            style={{ color: '#FFFFFF' }}
            title={food.name}
          >
            {food.name}
          </h3>
          {/* Veg dot */}
          <span
            className="flex-shrink-0 w-4 h-4 rounded-sm border-2 flex items-center justify-center mt-0.5"
            style={{ borderColor: isVeg ? '#00875A' : '#C0392B' }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{
                background: isVeg ? '#00875A' : 'transparent',
                clipPath: isVeg ? 'none' : 'polygon(50% 0%, 0% 100%, 100% 100%)',
                backgroundColor: isVeg ? '#00875A' : '#C0392B',
              }}
            />
          </span>
        </div>

        <p className="text-xs line-clamp-2 mb-3 flex-1 leading-relaxed" style={{ color: '#94A3B8' }}>
          {food.description}
        </p>

        <div className="mt-auto">
          <Motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.02 }}
            className="w-full py-4 rounded-xl text-xs font-black uppercase tracking-[0.2em] text-white transition-all flex items-center justify-center gap-3"
            style={{
              background: added
                ? 'linear-gradient(135deg, #059669, #10B981)'
                : 'linear-gradient(135deg, #FF4500 0%, #D4380D 100%)',
              boxShadow: added
                ? '0 6px 20px rgba(5,150,105,0.3)'
                : '0 8px 24px rgba(212,56,13,0.35)',
            }}
          >
            {added ? '✓ SELECTED' : `ORDER NOW · ₹${Math.round(food.price)}`}
          </Motion.button>
        </div>
      </div>
    </Motion.div>
  );
};

export default FoodCard;