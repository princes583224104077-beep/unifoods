import React, { useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, CreditCard, ChevronRight, CheckCircle2, ShieldCheck, Home, Briefcase, Map, Plus } from 'lucide-react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isOrdering, setIsOrdering] = useState(false);
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    setIsOrdering(true);
    setTimeout(() => {
      clearCart();
      setIsOrdering(false);
      navigate('/track-order');
    }, 2500);
  };

  const ADDRESSES = [
    { id: 'home', type: 'Home', icon: Home, value: 'Skyline Premium Apartments, Floor 14, Penthouse B, Mumbai, India' },
    { id: 'work', type: 'Work', icon: Briefcase, value: 'One World Center, Tower 2, Level 19, Worli, Mumbai' },
    { id: 'other', type: 'Other', icon: Map, value: 'Phoenix Market City, Kurla, Mumbai' }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0a0a0a] pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* ── Left: Address & Payment ── */}
        <div className="flex-1 space-y-8">
           <div className="bg-white dark:bg-ink-950 rounded-[2.5rem] p-10 shadow-2xl border border-ink-100 dark:border-ink-800">
              <div className="flex items-center justify-between mb-8">
                 <h2 className="text-3xl font-black text-ink-900 dark:text-white tracking-tighter">Delivery Address</h2>
                 <button className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-brand/10 text-brand font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
                    <Plus className="w-4 h-4" />
                    Add New
                 </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {ADDRESSES.map((addr) => {
                    const Icon = addr.icon;
                    const isSelected = selectedAddress === addr.id;
                    return (
                        <button 
                          key={addr.id}
                          onClick={() => setSelectedAddress(addr.id)}
                          className={`p-6 rounded-3xl border-2 text-left transition-all relative ${
                            isSelected 
                              ? 'border-brand bg-brand/5 shadow-xl' 
                              : 'border-ink-100 dark:border-ink-800 bg-transparent opacity-60 hover:opacity-100'
                          }`}
                        >
                           {isSelected && <CheckCircle2 className="absolute top-4 right-4 w-5 h-5 text-brand" />}
                           <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-4 ${isSelected ? 'bg-brand text-white' : 'bg-ink-100 dark:bg-ink-900 text-ink-500'}`}>
                              <Icon className="w-5 h-5" />
                           </div>
                           <h4 className="font-black text-ink-900 dark:text-white mb-2">{addr.type}</h4>
                           <p className="text-xs text-ink-500 line-clamp-2 leading-relaxed">{addr.value}</p>
                        </button>
                    );
                 })}
              </div>
           </div>

           <div className="bg-white dark:bg-ink-950 rounded-[2.5rem] p-10 shadow-xl border border-ink-100 dark:border-ink-800">
              <h2 className="text-3xl font-black text-ink-900 dark:text-white tracking-tighter mb-8">Payment Method</h2>
              <div className="space-y-4">
                 {[
                   { id: 'upi', label: 'UPI (G-Pay, PhonePe, Paytm)', desc: 'Instant & Secure' },
                   { id: 'card', label: 'Credit / Debit Card', desc: 'Secure Checkout with 256-bit SSL' },
                   { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive the food' }
                 ].map((method) => (
                    <button 
                       key={method.id}
                       onClick={() => setPaymentMethod(method.id)}
                       className={`w-full p-6 rounded-3xl border-2 flex items-center justify-between transition-all ${
                          paymentMethod === method.id 
                            ? 'border-brand bg-brand/5 shadow-lg' 
                            : 'border-ink-100 dark:border-ink-800 text-ink-500 opacity-70 hover:opacity-100'
                       }`}
                    >
                       <div className="flex gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${paymentMethod === method.id ? 'bg-brand' : 'bg-ink-100 dark:bg-ink-900'}`}>
                             <CreditCard className={`w-6 h-6 ${paymentMethod === method.id ? 'text-white' : 'text-ink-400'}`} />
                          </div>
                          <div className="text-left">
                             <p className={`font-black ${paymentMethod === method.id ? 'text-ink-900 dark:text-white' : 'text-ink-600'}`}>{method.label}</p>
                             <p className="text-xs text-ink-400 uppercase tracking-widest font-bold">{method.desc}</p>
                          </div>
                       </div>
                       <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === method.id ? 'border-brand bg-brand' : 'border-ink-100'}`}>
                          {paymentMethod === method.id && <div className="w-2 h-2 rounded-full bg-white" />}
                       </div>
                    </button>
                 ))}
              </div>
           </div>
        </div>

        {/* ── Right: Summary ── */}
        <div className="w-full lg:w-96 space-y-8">
           <div className="bg-white dark:bg-ink-950 rounded-[2.5rem] p-8 shadow-2xl border border-ink-100 dark:border-ink-800">
              <h3 className="text-xl font-black text-ink-900 dark:text-white mb-6">Order Summary</h3>
              <div className="space-y-4 mb-8">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-ink-500 font-bold">Items count</span>
                    <span className="font-black text-ink-900 dark:text-white">{totalItems} Dishes</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-ink-500 font-bold">Delivery charges</span>
                    <span className="font-black text-brand uppercase tracking-widest text-[10px]">Free Delivery</span>
                 </div>
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-ink-500 font-bold">Platform fee</span>
                    <span className="font-black text-emerald-500">₹0.00 (Promo Applied)</span>
                 </div>
                 <div className="h-px bg-ink-100 dark:bg-ink-800 my-4" />
                 <div className="flex justify-between items-center">
                    <span className="font-black text-ink-900 dark:text-white">Amount to Pay</span>
                    <span className="text-2xl font-black text-brand tracking-tighter">₹{totalAmount.toLocaleString()}</span>
                 </div>
              </div>

              <div className="bg-emerald-50 dark:bg-emerald-950/30 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 flex gap-4 items-start mb-10">
                 <ShieldCheck className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                 <p className="text-[10px] text-emerald-800 dark:text-emerald-400 leading-relaxed font-bold">
                    UNIFOODS SAFE: We follow 100% contactless delivery and strict sanitization guidelines for every order.
                 </p>
              </div>

              <button 
                onClick={handlePlaceOrder}
                disabled={isOrdering}
                className="w-full py-5 rounded-2xl bg-brand font-black text-white text-lg transition-all relative overflow-hidden shadow-2xl shadow-brand/40 hover:scale-105 active:scale-95 disabled:opacity-70 disabled:hover:scale-100"
                style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #E23744 100%)' }}
              >
                 <AnimatePresence mode="wait">
                    {isOrdering ? (
                       <motion.div 
                          key="loader"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-3"
                       >
                          <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing...</span>
                       </motion.div>
                    ) : (
                       <motion.span 
                          key="text"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-2"
                       >
                          Confirm & Place Order
                          <ChevronRight className="w-5 h-5" />
                       </motion.span>
                    )}
                 </AnimatePresence>
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
