import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, Globe, MessageSquare, ArrowRight, User, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import logo from '../assets/logo.png';
import loginBg from '../assets/login_bg.png';

const LoginModal = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div 
           key="elite-login"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 0.1 }}
           className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-6 overflow-y-auto"
        >
          {/* Backdrop with sophisticated blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F0D0B]/80 backdrop-blur-2xl"
          />

          {/* Modal Container — Professional Split Pane Design */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 20 }}
            className="relative w-full max-w-[960px] flex bg-[#0D0B09] rounded-none sm:rounded-[2.5rem] overflow-hidden shadow-[0_32px_120px_rgba(0,0,0,0.6)] border border-white/5 ring-1 ring-white/10"
          >
            {/* ───── Left Sidebar: Premium Visual Context ───── */}
            <div className="hidden lg:flex relative w-[45%] overflow-hidden bg-[#1A1714]">
               <motion.img 
                initial={{ scale: 1.2, opacity: 0 }}
                animate={{ scale: 1.05, opacity: 0.7 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                src={loginBg} 
                alt="Login Background" 
                className="absolute inset-0 w-full h-full object-cover" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0F0D0B] via-[#0F0D0B]/40 to-transparent opacity-90" />
               
               <div className="relative z-10 p-12 flex flex-col justify-between h-full">
                  <div className="flex items-center gap-3">
                    <img src={logo} alt="Logo" className="w-10 h-10 object-contain drop-shadow-2xl" />
                    <span className="text-xl font-black text-white tracking-tight">UNI<span className="text-brand">FOODS</span></span>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  >
                     <div className="mb-6 flex gap-2">
                        {[1,2,3].map(i => (
                          <div key={i} className={`h-1.5 rounded-full transition-all duration-700 ${i===1 ? 'w-10 bg-brand' : 'w-2 bg-white/20'}`} />
                        ))}
                     </div>
                     <h3 className="text-5xl font-black text-white tracking-tighter leading-[0.9] mb-6">
                        Elite Dining.<br />
                        <span className="text-brand">Seamless.</span>
                     </h3>
                     <p className="text-white/60 font-medium text-lg max-w-xs leading-relaxed">
                        Join an exclusive community of food connoisseurs and enjoy curated AI culinary experiences.
                     </p>
                  </motion.div>
               </div>
            </div>

            {/* ───── Right Pane: Precise Action Center ───── */}
            <div className="w-full lg:w-[55%] p-8 sm:p-16 flex flex-col justify-center relative bg-[#0D0B09]">
               <button 
                onClick={onClose}
                className="absolute top-8 right-8 p-2.5 rounded-full bg-ink-50 dark:bg-[#1A1714] text-ink-400 hover:text-brand hover:bg-brand/10 transition-all active:scale-90"
               >
                 <X className="w-5 h-5" />
               </button>

               <div className="max-w-[380px] mx-auto w-full">
                  <div className="mb-10">
                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 border border-brand/20 text-brand text-[10px] font-black uppercase tracking-widest mb-5">
                        <CheckCircle2 className="w-3 h-3" />
                        Professional Authentication
                     </div>
                     <h2 className="text-4xl font-black text-ink-900 dark:text-white tracking-tighter mb-3 leading-none">
                        {isLogin ? 'Authenticating' : 'Join the Elite'}
                     </h2>
                     <p className="text-ink-500 dark:text-ink-400 font-medium text-base">
                        {isLogin ? 'Welcome back. Please provide your secure credentials.' : 'Create your account to start receiving AI recommendations.'}
                     </p>
                  </div>

                  {/* Social Integration Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-10">
                     <button className="flex items-center justify-center gap-2.5 py-4 rounded-2xl border border-ink-100 dark:border-[#221F1C] hover:bg-ink-50 dark:hover:bg-[#1A1714] transition-all font-bold text-sm text-ink-700 dark:text-ink-300 group">
                        <Globe className="w-4.5 h-4.5 text-brand group-hover:scale-110 transition-transform" />
                        Google
                     </button>
                     <button className="flex items-center justify-center gap-2.5 py-4 rounded-2xl border border-ink-100 dark:border-[#221F1C] hover:bg-ink-50 dark:hover:bg-[#1A1714] transition-all font-bold text-sm text-ink-700 dark:text-ink-300 group">
                        <MessageSquare className="w-4.5 h-4.5 text-[#1877F2] group-hover:scale-110 transition-transform" />
                        Facebook
                     </button>
                  </div>

                  <div className="relative mb-10 flex items-center gap-4">
                     <div className="h-px bg-ink-100 dark:bg-[#221F1C] flex-grow" />
                     <span className="text-[10px] font-black text-ink-600 dark:text-ink-600 uppercase tracking-[0.2em] bg-[#0D0B09] px-3 whitespace-nowrap">Secure Email Portal</span>
                     <div className="h-px bg-ink-100 dark:bg-[#221F1C] flex-grow" />
                  </div>

                  <form className="space-y-5" onSubmit={e => e.preventDefault()}>
                     {!isLogin && (
                        <div className="space-y-2">
                           <label className="text-[10px] font-black text-ink-400 dark:text-ink-600 uppercase tracking-widest ml-1">Full Legal Name</label>
                           <div className="relative group">
                              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-ink-400 group-focus-within:text-brand transition-colors" />
                              <input 
                                 type="text" 
                                 placeholder="e.g. Julian Alexander"
                                 className="w-full pl-12 pr-4 py-4 rounded-2xl bg-ink-50 dark:bg-[#13110F] border-2 border-transparent focus:border-brand/40 focus:bg-white dark:focus:bg-[#0D0B09] outline-none transition-all font-bold text-ink-800 dark:text-white placeholder:text-ink-300 dark:placeholder:text-ink-700 text-sm shadow-sm"
                              />
                           </div>
                        </div>
                     )}

                     <div className="space-y-2">
                        <label className="text-[10px] font-black text-ink-400 dark:text-ink-600 uppercase tracking-widest ml-1">Email Address</label>
                        <div className="relative group">
                           <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-ink-400 group-focus-within:text-brand transition-colors" />
                           <input 
                              type="email" 
                              value={email}
                              onChange={e => setEmail(e.target.value)}
                              placeholder="luxury@unifoods.com"
                              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-ink-50 dark:bg-[#13110F] border-2 border-transparent focus:border-brand/40 focus:bg-white dark:focus:bg-[#0D0B09] outline-none transition-all font-bold text-ink-800 dark:text-white placeholder:text-ink-300 dark:placeholder:text-ink-700 text-sm shadow-sm"
                           />
                           {email.includes('@') && email.includes('.') && (
                              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-4 top-1/2 -translate-y-1/2">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                              </motion.div>
                           )}
                        </div>
                     </div>

                     <div className="space-y-2">
                        <div className="flex justify-between items-center px-1">
                           <label className="text-[10px] font-black text-ink-400 dark:text-ink-600 uppercase tracking-widest">Access Key</label>
                           {isLogin && (
                            <button className="text-[10px] font-black text-brand hover:text-brand-dark transition-colors uppercase tracking-widest">
                                Recover Secret
                            </button>
                           )}
                        </div>
                        <div className="relative group">
                           <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-ink-400 group-focus-within:text-brand transition-colors" />
                           <input 
                              type={showPass ? 'text' : 'password'} 
                              placeholder="••••••••••••"
                              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-ink-50 dark:bg-[#13110F] border-2 border-transparent focus:border-brand/40 focus:bg-white dark:focus:bg-[#0D0B09] outline-none transition-all font-bold text-ink-800 dark:text-white placeholder:text-ink-300 dark:placeholder:text-ink-700 text-sm shadow-sm"
                           />
                           <button 
                              type="button" 
                              onClick={() => setShowPass(!showPass)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-ink-400 hover:text-brand transition-colors"
                           >
                              {showPass ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                           </button>
                        </div>
                     </div>

                     <button
                        className="group relative w-full py-4.5 rounded-2xl bg-brand text-white font-black text-sm uppercase tracking-[0.2em] shadow-[0_20px_40px_rgba(212,56,13,0.3)] hover:shadow-[0_25px_50px_rgba(212,56,13,0.4)] hover:-translate-y-1 active:translate-y-0 transition-all overflow-hidden"
                        style={{ background: 'linear-gradient(135deg, #D4380D 0%, #FF6347 100%)' }}
                     >
                        <span className="relative z-10 flex items-center justify-center gap-3">
                           {isLogin ? 'Grant Access' : 'Create Credentials'}
                           <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                     </button>
                  </form>

                  <div className="mt-12 text-center">
                     <p className="text-sm font-bold text-ink-500 dark:text-ink-500">
                        {isLogin ? "Not yet registered?" : "Already possess credentials?"}{' '}
                        <button 
                           onClick={() => setIsLogin(!isLogin)}
                           className="text-brand font-black hover:text-brand-dark transition-colors border-b-2 border-brand/20 hover:border-brand pb-0.5 ml-1"
                        >
                           {isLogin ? 'Establish Account' : 'Sign In Now'}
                        </button>
                     </p>
                  </div>
               </div>
               
               {/* Aesthetic corner detail */}
               <div className="absolute bottom-10 right-10 opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none">
                  <span className="text-8xl font-black italic tracking-tighter">UNIFOODS</span>
               </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
