import React, { useContext, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Trash2, ArrowRight, Minus, Plus, CreditCard, Sparkles, MapPin, Tag, ShieldCheck, Coffee, Wine, Gift, Zap, Info, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, addToCart, setIsLoginOpen } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const deliveryFee = subtotal > 500 || subtotal === 0 ? 0 : 49;
  const taxes = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + taxes + 9; // 9 platform fee

  // Combo Offers
  const COMBO_OFFERS = [
    { id: 'combo1', name: 'Meal Upgrade (Coke + Fries)', price: 149, icon: Coffee, tag: 'BEST COMBO' },
    { id: 'combo2', name: 'Dessert Duo (Brownie + Ice Cream)', price: 199, icon: Gift, tag: 'SWEET COMBO' },
    { id: 'combo3', name: 'Premium Refreshment (Mojito)', price: 129, icon: Wine, tag: 'REFRESHING' },
    { id: 'combo4', name: 'Appetizer Add-on (Garlic Bread)', price: 179, icon: Zap, tag: 'SAVORY COMBO' },
  ];

  // Snacks
  const SNACKS = [
    { id: 'snack1', name: 'Crispy French Fries', price: 99, tag: 'CRUNCHY', image: 'https://image.pollinations.ai/prompt/crispy%20french%20fries%20food%20photography%20studio%20lighting?width=400&height=400&nologo=true&seed=101' },
    { id: 'snack2', name: 'Golden Potato Chips', price: 49, tag: 'SALTY', image: 'https://image.pollinations.ai/prompt/golden%20potato%20chips%20bowl%20food%20photography%20studio%20lighting?width=400&height=400&nologo=true&seed=102' },
    { id: 'snack3', name: 'Fresh Veg Puffs', price: 69, tag: 'BAKED', image: 'https://image.pollinations.ai/prompt/crispy%20veg%20puffs%20pastry%20food%20photography%20studio%20lighting?width=400&height=400&nologo=true&seed=103' },
  ];

  // Juices/Beverages
  const JUICES = [
    { id: 'juice1', name: 'Chilled Pepsi', price: 60, tag: 'FIZZY', image: 'https://image.pollinations.ai/prompt/glass%20of%20chilled%20pepsi%20cola%20with%20ice%20photography?width=400&height=400&nologo=true&seed=201' },
    { id: 'juice2', name: 'Classic Coke', price: 60, tag: 'REFRESHING', image: 'https://image.pollinations.ai/prompt/glass%20of%20classic%20coca%20cola%20with%20ice%20photography?width=400&height=400&nologo=true&seed=202' },
    { id: 'juice3', name: '7Up Refresh', price: 55, tag: 'LEMONY', image: 'https://image.pollinations.ai/prompt/glass%20of%207up%20lemon%20lime%20soda%20with%20ice%20photography?width=400&height=400&nologo=true&seed=203' },
    { id: 'juice4', name: 'Mirinda Orange', price: 55, tag: 'TANGY', image: 'https://image.pollinations.ai/prompt/glass%20of%20mirinda%20orange%20soda%20with%20ice%20photography?width=400&height=400&nologo=true&seed=204' },
  ];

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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          key="elite-cart-drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.1 }}
          className="fixed inset-0 z-[150] overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="elite-basket-title"
        >
          {/* Backdrop (Blurry Background) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#000000]/95 backdrop-blur-3xl cursor-pointer"
            aria-hidden="true"
          />

          {/* Full Screen Container */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 0.8 }}
            className="fixed inset-0 flex flex-col md:flex-row bg-transparent overflow-hidden"
          >
            {/* Left Side: Visual Experience + Sign In Option */}
            <div className="hidden lg:flex w-1/3 flex-col justify-between p-16 relative overflow-hidden bg-gradient-to-br from-brand/20 via-black to-black border-r border-white/5 shadow-2xl">
                <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
                    <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand/30 rounded-full blur-[150px]" />
                    <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-rose-600/20 rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-4 mb-8"
                    >
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand to-[#FF6347] flex items-center justify-center text-white shadow-xl">
                            <ShoppingBag className="w-6 h-6" />
                        </div>
                        <h2 id="elite-basket-title" className="text-3xl font-extrabold text-white tracking-[0.15em] uppercase">Elite Basket</h2>
                    </motion.div>

                    {/* Sign In Option for better accessibility as requested */}
                    <motion.button 
                        initial={{ opacity: 0, y: 10 }} 
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full text-left bg-white/[0.03] backdrop-blur-3xl p-6 rounded-2xl border border-white/10 mb-16 group cursor-pointer hover:bg-white/[0.07] transition-all focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent"
                        onClick={() => { onClose(); setIsLoginOpen(true); }}
                        aria-label="Access Account, Sign in for saved addresses and GOLD benefits"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-brand/20 flex items-center justify-center text-brand">
                                <User className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-white font-black text-sm uppercase tracking-widest">Access Account</h3>
                                <p className="text-zinc-500 text-[10px] font-bold">Sign in for saved addresses & GOLD benefits</p>
                            </div>
                            <ArrowRight className="w-4 h-4 text-brand ml-auto group-hover:translate-x-1 transition-transform" />
                        </div>
                    </motion.button>

                    <div className="space-y-12 transition-all">
                        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                            <p className="text-zinc-500 font-bold uppercase tracking-[0.25em] text-[10px] mb-3">Order Summary</p>
                            <div className="text-5xl font-extrabold text-white tracking-tight mb-4">
                                {cartCount} <span className="text-zinc-500 font-light text-3xl">Items Selected</span>
                            </div>
                            <p className="text-zinc-500 font-medium text-sm max-w-sm leading-relaxed">A curated collection of your favorite culinary masterpieces, prepared with precision.</p>
                        </motion.div>

                        <div className="space-y-4">
                            {[
                                { icon: ShieldCheck, text: 'SECURE ENCRYPTED CHECKOUT', color: 'text-emerald-500' },
                                { icon: MapPin, text: 'PRIORITY AIR DELIVERY INCLUDED', color: 'text-brand' },
                                { icon: Sparkles, text: 'AI-OPTIMIZED QUALITY CHECK', color: 'text-brand' }
                            ].map((item, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + (i * 0.1) }}
                                    className="flex items-center gap-3"
                                >
                                    <item.icon className={`w-5 h-5 ${item.color}`} />
                                    <span className="text-[10px] font-black tracking-[0.2em] text-zinc-500 uppercase">{item.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="relative z-10 pt-10 border-t border-white/10">
                    <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">UNIFOODS | PREMIUM CULINARY LOGISTICS</p>
                </div>
            </div>

            {/* Right Side: Scrollable Basket + Upsells */}
            <div className="flex-1 flex flex-col h-full bg-[#030303] relative shadow-2xl z-20 shadow-black/50 overflow-hidden">
                {/* Mobile Header */}
                <div className="lg:hidden p-8 flex items-center justify-between border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-30">
                    <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase">Your Basket</h2>
                    <button 
                        onClick={onClose} 
                        className="p-3 bg-white/5 rounded-2xl text-white hover:bg-brand transition-all focus:outline-none focus:ring-2 focus:ring-brand"
                        aria-label="Close basket"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Close Button Desktop */}
                <button 
                    onClick={onClose}
                    aria-label="Close basket"
                    className="hidden lg:flex absolute top-10 right-10 w-14 h-14 rounded-full bg-white/5 hover:bg-brand hover:text-white items-center justify-center text-zinc-400 transition-all z-30 border border-white/10 shadow-xl focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 focus:ring-offset-black"
                >
                    <X className="w-6 h-6" />
                </button>

                <div className="flex-1 overflow-y-auto px-8 md:px-20 py-12 md:py-24 scrollbar-hide relative z-10">
                    {cart.length > 0 ? (
                        <div className="max-w-4xl mx-auto pb-32">
                            <h2 className="hidden lg:block text-4xl font-extrabold text-white tracking-tight uppercase mb-12 px-1 border-b border-white/10 pb-6">Order Overview</h2>
                            
                            {/* Order Items */}
                            <div className="space-y-10 md:space-y-16 mb-24">
                                <AnimatePresence>
                                    {cart.map((item, idx) => {
                                        const seed = item.id || 1;
                                        return (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -50 }}
                                            transition={{ delay: idx * 0.05 }}
                                            className="flex flex-col md:flex-row items-center gap-8 md:gap-12 group"
                                        >
                                            <div className="w-40 h-40 md:w-56 md:h-56 rounded-[3rem] overflow-hidden shadow-3xl bg-zinc-900 border border-white/5 shrink-0 relative">
                                                <img 
                                                    src={`https://image.pollinations.ai/prompt/${encodeURIComponent(item.name + ' food photo')}?width=400&height=400&nologo=true&seed=${seed}`}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                                />
                                            </div>
                                            <div className="flex-1 text-center md:text-left">
                                                <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand">{item.category}</span>
                                                    <div className="w-1 h-1 rounded-full bg-zinc-700" />
                                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-500">{item.cuisine}</span>
                                                </div>
                                                <h3 className="text-3xl md:text-5xl font-black text-white tracking-widest mb-6 uppercase">{item.name}</h3>
                                                
                                                <div className="flex items-center justify-center md:justify-start gap-8">
                                                     <div className="flex items-center gap-3 bg-white/5 p-1 rounded-xl border border-white/5">
                                                         <button 
                                                             onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                                             aria-label={`Decrease quantity of ${item.name}`}
                                                             className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-brand hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-brand"
                                                         >
                                                             <Minus className="w-3 h-3" />
                                                         </button>
                                                         <span className="w-6 text-center font-bold text-white text-sm" aria-live="polite">{item.quantity}</span>
                                                         <button 
                                                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                             aria-label={`Increase quantity of ${item.name}`}
                                                             className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-400 hover:bg-brand hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-brand"
                                                         >
                                                             <Plus className="w-3 h-3" />
                                                         </button>
                                                     </div>
                                                     <div className="text-2xl font-extrabold text-white tracking-tight">₹{(item.price * item.quantity).toLocaleString()}</div>
                                                     <button 
                                                         onClick={() => removeFromCart(item.id)}
                                                         aria-label={`Remove ${item.name} from cart`}
                                                         className="text-[10px] font-bold text-zinc-600 hover:text-rose-500 uppercase tracking-widest transition-all focus:outline-none focus:text-rose-500 py-2 px-1"
                                                     >
                                                         Remove
                                                     </button>
                                                 </div>
                                            </div>
                                        </motion.div>
                                    );})}
                                </AnimatePresence>
                            </div>

                            {/* Combo Offers Section */}
                            <div className="pt-16 border-t border-white/5 mt-16">
                                <div className="flex items-center gap-3 mb-8">
                                    <Sparkles className="w-8 h-8 text-brand" />
                                    <h3 className="text-3xl font-black text-white tracking-widest italic uppercase">Combo Offers</h3>
                                </div>
                                <p className="text-sm text-zinc-400 font-medium mb-10 tracking-wide">Complete your meal with our professionally curated combo pairings.</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                    {COMBO_OFFERS.map((up) => {
                                        const Icon = up.icon;
                                        return (
                                        <motion.button 
                                            key={up.id}
                                            whileHover={{ y: -5 }}
                                            className="bg-zinc-900/40 rounded-2xl p-6 border border-white/5 flex flex-col items-center text-center group cursor-pointer hover:border-brand/30 transition-all focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-left w-full h-full"
                                            onClick={() => addToCart({ ...up, price: up.price, quantity: 1, image: '' })}
                                            aria-label={`Add ${up.name} for ₹${up.price}`}
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-zinc-800 flex items-center justify-center text-brand mb-5 shadow-inner group-hover:bg-brand group-hover:text-white transition-all">
                                                <Icon className="w-6 h-6" />
                                            </div>
                                            <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-2">{up.tag}</span>
                                            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4 line-clamp-2 leading-relaxed">{up.name}</h4>
                                            <div className="mt-auto px-4 py-2 bg-brand/10 text-brand rounded-lg text-xs font-black uppercase tracking-widest group-hover:bg-brand group-hover:text-white transition-colors w-full border border-brand/20 group-hover:border-transparent">
                                                Add +₹{up.price}
                                            </div>
                                        </motion.button>
                                        );
                                    })}
                                </div>
                            </div>
                            {/* Snack Offers Section */}
                            <div className="pt-16 border-t border-white/5 mt-16 w-full">
                                <div className="flex items-center gap-3 mb-8">
                                    <h3 className="text-3xl font-black text-white tracking-widest italic uppercase">Sides & Snacks</h3>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    {SNACKS.map((up) => (
                                        <motion.button 
                                            key={up.id}
                                            whileHover={{ y: -5 }}
                                            className="bg-zinc-900/40 rounded-2xl p-6 border border-white/5 flex flex-col items-center text-center group cursor-pointer hover:border-brand/30 transition-all focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-left w-full h-full relative"
                                            onClick={() => addToCart({ ...up, quantity: 1, category: 'Snacks', cuisine: 'American' })}
                                            aria-label={`Add ${up.name} for ₹${up.price}`}
                                        >
                                            <div className="w-16 h-16 rounded-2xl overflow-hidden mb-5 border border-white/5 shadow-2xl bg-zinc-800">
                                                <img src={up.image} alt={up.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            </div>
                                            <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-2">{up.tag}</span>
                                            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4 line-clamp-2 leading-relaxed">{up.name}</h4>
                                            <div className="mt-auto px-4 py-2 bg-brand/10 text-brand rounded-lg text-xs font-black uppercase tracking-widest group-hover:bg-brand group-hover:text-white transition-colors w-full border border-brand/20 group-hover:border-transparent cursor-pointer relative z-10 flex items-center justify-center gap-2">
                                                <Plus className="w-3 h-3" /> Add ₹{up.price}
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>

                            {/* Juice Offers Section */}
                            <div className="pt-16 border-t border-white/5 mt-16 w-full pb-10">
                                <div className="flex items-center gap-3 mb-8">
                                    <h3 className="text-3xl font-black text-white tracking-widest italic uppercase">Beverages</h3>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                                    {JUICES.map((up) => (
                                        <motion.button 
                                            key={up.id}
                                            whileHover={{ y: -5 }}
                                            className="bg-zinc-900/40 rounded-2xl p-6 border border-white/5 flex flex-col items-center text-center group cursor-pointer hover:border-brand/30 transition-all focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-left w-full h-full relative"
                                            onClick={() => addToCart({ ...up, quantity: 1, category: 'Beverages', cuisine: 'Global' })}
                                            aria-label={`Add ${up.name} for ₹${up.price}`}
                                        >
                                            <div className="w-16 h-16 rounded-2xl overflow-hidden mb-5 border border-white/5 shadow-2xl bg-zinc-800">
                                                <img src={up.image} alt={up.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            </div>
                                            <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-2">{up.tag}</span>
                                            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4 line-clamp-2 leading-relaxed">{up.name}</h4>
                                            <div className="mt-auto px-4 py-2 bg-brand/10 text-brand rounded-lg text-xs font-black uppercase tracking-widest group-hover:bg-brand group-hover:text-white transition-colors w-full border border-brand/20 group-hover:border-transparent cursor-pointer relative z-10 flex items-center justify-center gap-2">
                                                <Plus className="w-3 h-3" /> Add ₹{up.price}
                                            </div>
                                        </motion.button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center px-6 relative z-10">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand/10 blur-[120px] pointer-events-none rounded-full" />
                            
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                                className="relative mb-12"
                            >
                                <div className="absolute inset-0 bg-brand/20 blur-3xl rounded-full" />
                                <div className="w-56 h-56 bg-gradient-to-br from-[#111] to-[#050505] rounded-[3rem] flex items-center justify-center border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-10 box-border overflow-hidden group">
                                    <div className="absolute inset-0 bg-brand/5 group-hover:bg-brand/20 transition-all duration-500" />
                                    <ShoppingBag className="w-24 h-24 text-brand drop-shadow-[0_0_25px_rgba(255,107,0,0.5)] group-hover:scale-110 transition-transform duration-500" />
                                </div>
                            </motion.div>
                            
                            <h3 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-zinc-500 tracking-tighter mb-4 uppercase drop-shadow-xl z-10">Your Basket is Empty</h3>
                            <p className="text-zinc-400 font-medium max-w-sm uppercase tracking-[0.2em] text-xs mb-10 leading-loose z-10">Embark on a culinary journey through our global archive to discover your next masterpiece.</p>
                            
                            <button 
                                onClick={() => { onClose(); navigate('/explore'); }}
                                className="relative group overflow-hidden px-12 py-5 rounded-2xl font-black text-sm uppercase tracking-[0.2em] text-white bg-gradient-to-r from-brand to-[#FF4500] shadow-[0_15px_30px_rgba(255,107,0,0.3)] hover:shadow-[0_25px_50px_rgba(255,107,0,0.5)] hover:-translate-y-1 transition-all duration-300 border border-white/20 focus:outline-none focus:ring-4 focus:ring-brand/50 z-10"
                                aria-label="Browse the Archive"
                            >
                                <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                                <span className="relative z-10">Browse the Archive</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Bottom Bar Summary */}
                {cart.length > 0 && (
                    <div className="p-8 md:px-20 md:py-16 bg-[#050505] border-t border-white/5 shadow-[0_-20px_60px_rgba(0,0,0,0.8)] z-20">
                        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-end justify-between">
                            <div className="w-full md:w-1/2 space-y-6">
                                <div className="space-y-4">
                                    <div className="flex justify-between text-zinc-500 font-bold uppercase tracking-widest text-xs">
                                        <span>Order Merchant Subtotal</span>
                                        <span className="text-white">₹{subtotal.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-zinc-500 font-bold uppercase tracking-widest text-xs">
                                        <span>Logistics & Handling</span>
                                        <span className={deliveryFee === 0 ? 'text-emerald-500' : 'text-white'}>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
                                    </div>
                                    <button 
                                        className="flex justify-between items-center bg-brand/10 p-5 rounded-3xl border border-brand/20 group cursor-pointer hover:bg-brand/20 transition-all focus:outline-none focus:ring-2 focus:ring-brand w-full text-left"
                                        aria-label="Apply Elite Secret Code"
                                    >
                                        <div className="flex items-center gap-4">
                                            <Tag className="w-5 h-5 text-brand" />
                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand">Apply Elite Secret Code</span>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-brand group-hover:translate-x-2 transition-transform" />
                                    </button>
                                </div>
                            </div>

                            <div className="w-full md:w-[380px]">
                                <div className="flex justify-between items-end mb-6">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-[0.25em] mb-2">Grand Total Payable</span>
                                        <span className="text-5xl font-extrabold text-white tracking-widest leading-none">₹{total.toLocaleString()}</span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => { onClose(); navigate('/checkout'); }}
                                    className="w-full py-6 rounded-2xl bg-gradient-to-r from-brand to-[#FF4500] text-white font-extrabold text-lg uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(255,107,0,0.3)] hover:shadow-[0_15px_40px_rgba(255,107,0,0.5)] hover:-translate-y-1 active:translate-y-0 transition-all flex items-center justify-center gap-3 group focus:outline-none focus:ring-4 focus:ring-brand/50"
                                    aria-label="Pay Order"
                                >
                                    Pay Order
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
