import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ChevronRight, MapPin, Tag, ShoppingBag, Plus, Minus, CreditCard, Lock, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const CartImage = ({ item }) => {
  const seed = item?.id || Math.floor(Math.random() * 1000);
  const name = item?.name || 'Delicious Food';
  const [src, setSrc] = useState(`https://image.pollinations.ai/prompt/${encodeURIComponent(name + ' food photography professional 4k')}?width=200&height=200&nologo=true&seed=${seed}&model=flux`);
  return (
    <img
      src={src}
      alt={name}
      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200&h=200&fit=crop'; }}
      className="w-full h-full object-cover"
    />
  );
};

const Cart = () => {
  const { cart: cartItems, updateQuantity: updateQ, removeFromCart } = useContext(CartContext);
  const [promoCode, setPromoCode] = useState('');
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 500 ? 0 : 49;
  const platformFee = 9;
  const taxes       = Math.round(subtotal * 0.05);
  const discount    = promoCode.toUpperCase() === 'GOLD' ? Math.round(subtotal * 0.25) : 0;
  const total       = Math.max(0, subtotal + deliveryFee + platformFee + taxes - discount);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-40 px-4 text-center flex flex-col items-center transition-all duration-500">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-40 h-40 bg-zinc-100 dark:bg-ink-900 rounded-full mb-10 flex items-center justify-center mx-auto">
            <ShoppingBag className="w-16 h-16 text-ink-300 dark:text-ink-700" />
          </div>
          <h2 className="text-4xl font-black text-ink-900 dark:text-white tracking-tighter mb-4">Your cart is empty</h2>
          <p className="text-ink-500 dark:text-ink-400 mb-10 font-bold max-w-sm mx-auto">Time to explore our 2,000+ world-class dishes and fill this up!</p>
          <Link
            to="/explore"
            className="px-10 py-5 bg-brand text-white rounded-3xl font-black text-lg shadow-2xl shadow-brand/30 hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-3"
            style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #E23744 100%)' }}
          >
            Start Exploring <ArrowRight className="w-6 h-6" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-500">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Left Side: Items */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-10">
             <div className="w-1.5 h-10 rounded-full bg-brand" />
             <h1 className="text-5xl font-black text-ink-900 dark:text-white tracking-tighter italic">Review Your Cart</h1>
          </div>

          <div className="bg-white dark:bg-ink-900 rounded-[3rem] p-8 shadow-2xl border border-ink-100 dark:border-ink-800 mb-10">
             <div className="space-y-8">
               <AnimatePresence>
                 {cartItems.map((item) => (
                   <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    className="flex items-center gap-6 group"
                   >
                     <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-xl flex-shrink-0">
                        <CartImage item={item} />
                     </div>
                     <div className="flex-1">
                        <h3 className="text-xl font-black text-ink-900 dark:text-white tracking-tight">{item.name}</h3>
                        <p className="text-ink-500 dark:text-ink-400 font-bold text-sm mb-4 uppercase tracking-widest">{item.cuisine || item.category}</p>
                        <div className="flex items-center justify-between">
                           <div className="flex items-center gap-1 bg-ink-50 dark:bg-ink-800 rounded-2xl p-1.5 border border-ink-100 dark:border-ink-700 shadow-inner">
                              <button 
                                onClick={() => updateQ(item.id, Math.max(1, item.quantity - 1))}
                                className="w-8 h-8 rounded-xl flex items-center justify-center bg-white dark:bg-ink-900 text-ink-900 dark:text-white shadow-md active:scale-95 transition-all"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-8 text-center font-black text-ink-900 dark:text-white">{item.quantity}</span>
                              <button 
                                onClick={() => updateQ(item.id, item.quantity + 1)}
                                className="w-8 h-8 rounded-xl flex items-center justify-center bg-brand text-white shadow-lg shadow-brand/20 active:scale-95 transition-all"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                           </div>
                           <div className="text-2xl font-black text-ink-900 dark:text-white tracking-tighter">₹{Math.round(item.price * item.quantity).toLocaleString()}</div>
                        </div>
                     </div>
                     <button 
                      onClick={() => removeFromCart(item.id)}
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-ink-300 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/20 transition-all opacity-0 group-hover:opacity-100"
                     >
                       <Trash2 className="w-6 h-6" />
                     </button>
                   </motion.div>
                 ))}
               </AnimatePresence>
             </div>
          </div>

          {/* Additional Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white dark:bg-ink-900 rounded-[3rem] p-8 shadow-xl border border-ink-100 dark:border-ink-800">
                <div className="flex items-center gap-2 mb-6">
                   <MapPin className="w-6 h-6 text-brand" />
                   <h2 className="text-xl font-black text-ink-900 dark:text-white tracking-tight">Delivery to Home</h2>
                </div>
                <p className="text-sm text-ink-500 dark:text-ink-400 font-bold leading-relaxed">Skyline Premium Apartments, Floor 14, Penthouse B, Mumbai, India</p>
             </div>
             <div className="bg-white dark:bg-ink-900 rounded-[3rem] p-8 shadow-xl border border-ink-100 dark:border-ink-800">
                <div className="flex items-center gap-2 mb-6">
                   <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand" />
                   <h2 className="text-xl font-black text-ink-900 dark:text-white tracking-tight">Offers & Benefits</h2>
                </div>
                <div className="flex items-center gap-3">
                   <div className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-600 text-[10px] font-black uppercase tracking-widest">Free Delivery</div>
                   <div className="px-3 py-1.5 rounded-xl bg-brand/10 text-brand text-[10px] font-black uppercase tracking-widest">Use GOLD for 25% OFF</div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Side: Bill Summary */}
        <div className="w-full lg:w-[420px]">
           <div className="bg-white dark:bg-ink-900 rounded-[3rem] p-10 border border-ink-100 dark:border-ink-800 shadow-3xl sticky top-32">
              <h2 className="text-3xl font-black text-ink-900 dark:text-white tracking-tighter italic mb-8">Bill Details</h2>
              
              <div className="relative mb-8">
                 <Tag className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand" />
                 <input 
                  type="text" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="COUPON CODE (GOLD)" 
                  className="w-full py-4 pl-12 pr-4 bg-ink-50 dark:bg-ink-800 rounded-2xl border-2 border-transparent focus:border-brand focus:bg-white dark:focus:bg-ink-900 outline-none transition-all font-black text-xs uppercase tracking-widest"
                 />
              </div>

              <div className="space-y-4 mb-8">
                 <div className="flex justify-between text-ink-600 dark:text-ink-400 font-bold">
                    <span>Item Total</span>
                    <span className="text-ink-900 dark:text-white">₹{subtotal.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between text-ink-600 dark:text-ink-400 font-bold">
                    <span>Delivery Fee</span>
                    <span className={deliveryFee === 0 ? 'text-emerald-500' : 'text-ink-900 dark:text-white'}>
                       {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                 </div>
                 <div className="flex justify-between text-ink-600 dark:text-ink-400 font-bold">
                    <span>GST & Taxes</span>
                    <span className="text-ink-900 dark:text-white">₹{taxes.toLocaleString()}</span>
                 </div>
                 <div className="flex justify-between text-ink-600 dark:text-ink-400 font-bold">
                    <span>Platform Fee</span>
                    <span className="text-ink-900 dark:text-white">₹{platformFee}</span>
                 </div>
                 {discount > 0 && (
                   <div className="flex justify-between text-emerald-500 font-black italic">
                      <span>Promo Discount</span>
                      <span>-₹{discount.toLocaleString()}</span>
                   </div>
                 )}
              </div>

              <div className="border-t-2 border-ink-100 dark:border-ink-800 pt-8 mb-10">
                 <div className="flex justify-between items-center px-2">
                    <span className="text-xl font-black text-ink-900 dark:text-white tracking-tight uppercase">To Pay</span>
                    <span className="text-4xl font-black text-brand tracking-tighter">₹{total.toLocaleString()}</span>
                 </div>
                 <div className="flex items-center gap-2 justify-end mt-2 opacity-50 px-2">
                    <Lock className="w-3 h-3 text-emerald-500" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-ink-500 dark:text-ink-400">100% Secure Transaction</span>
                 </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full py-6 rounded-3xl bg-brand text-white font-black text-xl tracking-widest shadow-2xl shadow-brand/40 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
                style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #E23744 100%)' }}
              >
                Proceed to Checkout
                <ChevronRight className="w-7 h-7 group-hover:translate-x-2 transition-transform" />
              </button>

              <div className="mt-8 p-4 bg-ink-50 dark:bg-ink-950 rounded-2xl flex items-center gap-3 border border-ink-100 dark:border-ink-800">
                 <CreditCard className="w-8 h-8 text-ink-300" />
                 <p className="text-[9px] text-ink-500 dark:text-ink-600 font-black uppercase leading-tight">
                    By proceeding, you agree to our <span className="text-brand">Terms of Delivery</span> and payment conditions.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;