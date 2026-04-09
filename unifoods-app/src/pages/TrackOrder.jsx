import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, MapPin, Receipt, Phone, Star } from 'lucide-react';

const STEPS = [
  { id: 'preparing', label: 'Preparing', icon: Clock, color: 'text-amber-500', bg: 'bg-amber-100' },
  { id: 'out-for-delivery', label: 'Out for Delivery', icon: Truck, color: 'text-brand', bg: 'bg-brand/10' },
  { id: 'delivered', label: 'Delivered', icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-100' }
];

const TrackOrder = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [orderId] = useState(() => Math.floor(100000 + Math.random() * 900000));

  useEffect(() => {
    // Simulate live progress
    const timer = setInterval(() => {
      setCurrentStep(prev => (prev < 2 ? prev + 1 : prev));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0a0a0a] pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      
      {/* ── Order Header ── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-ink-900 dark:text-white tracking-tighter italic mb-2">Track Your Order</h1>
          <div className="flex items-center gap-2 text-ink-500 dark:text-ink-400 font-bold">
             <Receipt className="w-4 h-4" />
             Order ID: <span className="text-brand">#UNF-{orderId}</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-white dark:bg-ink-900 border border-ink-100 dark:border-ink-800 font-black text-sm text-ink-600 dark:text-ink-300 shadow-sm hover:scale-105 transition-all">
              <Phone className="w-4 h-4" />
              Call Support
           </button>
           <button className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-brand text-white font-black text-sm shadow-xl shadow-brand/30 hover:scale-105 active:scale-95 transition-all">
              Help Center
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ── Progress Card ── */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white dark:bg-ink-950 rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-ink-100 dark:border-ink-800">
             
             {/* Progress Bar Container */}
             <div className="relative mb-16">
                <div className="absolute top-1/2 left-0 w-full h-1.5 bg-ink-100 dark:bg-ink-800 -translate-y-1/2 rounded-full overflow-hidden">
                   <motion.div 
                     initial={{ width: '0%' }}
                     animate={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
                     className="h-full bg-brand"
                   />
                </div>
                
                <div className="relative flex justify-between">
                   {STEPS.map((step, idx) => {
                     const Icon = step.icon;
                     const isCompleted = idx <= currentStep;
                     const isActive = idx === currentStep;
                     return (
                       <div key={step.id} className="flex flex-col items-center gap-4 relative">
                          <motion.div 
                            animate={{ 
                              scale: isActive ? 1.2 : 1,
                              backgroundColor: isCompleted ? '#FF6B00' : 'white'
                            }}
                            className={`w-12 h-12 rounded-full border-4 ${isCompleted ? 'border-brand' : 'border-ink-100 dark:border-ink-800'} flex items-center justify-center z-10 transition-colors bg-white dark:bg-ink-900`}
                          >
                             <Icon className={`w-5 h-5 ${isCompleted ? 'text-white' : 'text-ink-400'}`} />
                          </motion.div>
                          <span className={`text-[10px] uppercase font-black tracking-[0.2em] absolute -bottom-8 whitespace-nowrap ${isCompleted ? 'text-brand' : 'text-ink-400'}`}>
                             {step.label}
                          </span>
                       </div>
                     );
                   })}
                </div>
             </div>

             {/* Live Update Message */}
             <div className="bg-brand/5 dark:bg-brand/10 p-6 rounded-3xl border border-brand/20 flex gap-4 items-center">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1] }} 
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-3 h-3 rounded-full bg-brand" 
                />
                <p className="font-bold text-ink-800 dark:text-ink-200">
                  {currentStep === 0 && "Your food is being prepared by our expert chefs."}
                  {currentStep === 1 && "The delivery partner has picked up your order!"}
                  {currentStep === 2 && "Enjoy your meal! The order has been delivered."}
                </p>
             </div>
          </div>

          {/* Delivery Details Card */}
          <div className="bg-white dark:bg-ink-950 rounded-[2.5rem] p-8 md:p-10 shadow-xl border border-ink-100 dark:border-ink-800">
             <h3 className="text-xl font-black text-ink-900 dark:text-white mb-6 tracking-tight">Delivery Details</h3>
             <div className="space-y-6">
                <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-ink-50 dark:bg-ink-900 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-brand" />
                   </div>
                   <div>
                      <p className="text-xs font-black text-ink-400 uppercase tracking-widest mb-1">Delivery Address</p>
                      <p className="font-bold text-ink-800 dark:text-ink-200">Skyline Premium Apartments, Floor 14, Penthouse B, Mumbai, India</p>
                   </div>
                </div>
                <div className="flex gap-4">
                   <div className="w-12 h-12 rounded-2xl bg-ink-50 dark:bg-ink-900 flex items-center justify-center flex-shrink-0">
                      <Package className="w-6 h-6 text-brand" />
                   </div>
                   <div>
                      <p className="text-xs font-black text-ink-400 uppercase tracking-widest mb-1">Instruction</p>
                      <p className="font-bold text-ink-800 dark:text-ink-200">Please leave the package at the front door and ring the bell twice.</p>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* ── Order Summary Card ── */}
        <div className="space-y-8">
           <div className="bg-ink-900 text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand/30 blur-[80px] rounded-full" />
              <h3 className="text-xl font-black mb-6 italic tracking-tight">Delivery Partner</h3>
              <div className="flex items-center gap-4 mb-8">
                 <div className="w-16 h-16 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                    <img src="https://image.pollinations.ai/prompt/Professional%20delivery%20agent%20headshot%20uniform%20friendly%20smile%2C%204k?width=200&height=200&nologo=true&seed=901" alt="Rider" className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <h4 className="font-black text-lg">Vikram Singh</h4>
                    <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-brand/20 text-brand text-[10px] font-black uppercase tracking-widest">
                       <Star className="w-3 h-3 fill-current" />
                       4.9 Rating
                    </div>
                 </div>
              </div>
              <p className="text-sm text-ink-400 font-bold mb-8">Vikram is one of our top-rated partners. He's currently 2km away from your location.</p>
              <button className="w-full py-4 rounded-2xl bg-brand font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand/40">
                 Send Tip to Rider
              </button>
           </div>

           <div className="bg-white dark:bg-ink-950 rounded-[2.5rem] p-8 shadow-xl border border-ink-100 dark:border-ink-800">
              <h3 className="text-lg font-black text-ink-900 dark:text-white mb-6">Bill Details</h3>
              <div className="space-y-4">
                 {[
                   { label: 'Item Total', value: '₹1449.00' },
                   { label: 'Delivery Fee', value: '₹49.00', color: 'text-brand' },
                   { label: 'Platform Fee', value: '₹5.00' },
                   { label: 'Taxes', value: '₹72.45' }
                 ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                       <span className="text-ink-500 font-bold">{row.label}</span>
                       <span className={`font-black ${row.color || 'text-ink-900 dark:text-white'}`}>{row.value}</span>
                    </div>
                 ))}
                 <div className="h-px bg-ink-100 dark:bg-ink-800 my-4" />
                 <div className="flex justify-between items-center">
                    <span className="font-black text-ink-900 dark:text-white">To Pay</span>
                    <span className="text-2xl font-black text-brand tracking-tighter">₹1575.45</span>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default TrackOrder;
