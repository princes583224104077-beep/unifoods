import React from 'react';
import { motion } from 'framer-motion';

const OFFERS = [
  {
    id: 1,
    title: '50% OFF',
    subtitle: 'On your first 3 orders',
    code: 'NEW50',
    color: 'from-orange-500 to-red-600',
    image: 'https://image.pollinations.ai/prompt/Gourmet%20pasta%20dish%20with%20truffles%20and%20parmesan%2C%20michelin%20star%20lighting%2C%204k?width=400&height=300&nologo=true&seed=801&model=flux'
  },
  {
    id: 2,
    title: 'FREE DELIVERY',
    subtitle: 'On orders above ₹199',
    code: 'FREESHIP',
    color: 'from-orange-500 to-red-600',
    image: 'https://image.pollinations.ai/prompt/Steaming%20bowl%20of%20ramen%20with%20chashu%20and%20egg%2C%20professional%20food%20photography%2C%204k?width=400&height=300&nologo=true&seed=802&model=flux'
  },
  {
    id: 3,
    title: 'EXTRA ₹100 OFF',
    subtitle: 'Using HDFC Bank Cards',
    code: 'HDFC100',
    color: 'from-orange-500 to-red-600',
    image: 'https://image.pollinations.ai/prompt/Crispy%20fried%20chicken%20wings%20with%20spicy%20glaze%2C%20commercial%20food%20photo%2C%204k?width=400&height=300&nologo=true&seed=803&model=flux'
  },
  {
    id: 4,
    title: 'BUY 1 GET 1',
    subtitle: 'Applicable on select items',
    code: 'BOGO',
    color: 'from-orange-500 to-red-600',
    image: 'https://image.pollinations.ai/prompt/Double%20chocolate%20layer%20cake%20with%20berries%2C%20luxury%20dessert%20photography%2C%204k?width=400&height=300&nologo=true&seed=804&model=flux'
  }
];

const OfferCarousel = () => {
  return (
    <div className="w-full overflow-x-auto scrollbar-hide py-4 px-4 sm:px-6 lg:px-8">
      <div className="flex gap-6 min-w-max pb-4">
        {OFFERS.map((offer) => (
          <motion.div
            key={offer.id}
            whileHover={{ scale: 1.02, y: -4 }}
            className={`relative w-[340px] h-[160px] rounded-3xl overflow-hidden shadow-lg cursor-pointer bg-gradient-to-br ${offer.color} group`}
            style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)' }}
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)]" />
            
            <div className="absolute inset-0 flex items-center p-6">
              <div className="flex-1 text-white z-10">
                <span className="text-xs font-black uppercase tracking-widest opacity-80 mb-1 block">Offer</span>
                <h3 className="text-2xl font-black mb-1 leading-tight">{offer.title}</h3>
                <p className="text-sm font-medium opacity-90 mb-3">{offer.subtitle}</p>
                <div className="inline-block px-3 py-1 rounded-lg bg-white/20 backdrop-blur-md text-xs font-mono font-bold border border-white/30">
                  Code: {offer.code}
                </div>
              </div>
              
              <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-xl transform rotate-12 -mr-8 group-hover:rotate-0 transition-transform duration-500">
                 <img src={offer.image} alt="offer" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OfferCarousel;
