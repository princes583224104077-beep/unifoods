import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { ShoppingBag, Search, User, Menu, X, Sparkles, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartContext } from '../context/CartContext';
import LoginModal from './LoginModal';
import SearchModal from './SearchModal';
import CartDrawer from './CartDrawer';

const Navbar = () => {
  const { 
    cart, isCartOpen, setIsCartOpen, 
    isLoginOpen, setIsLoginOpen, 
    isSearchOpen, setIsSearchOpen 
  } = useContext(CartContext);
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Permanent Dark Mode (Elite aesthetic forced)
  const [isDarkMode] = useState(true);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Always enforce dark mode for elite branding
    document.documentElement.classList.add('dark');
  }, []);

  const navLinks = [
    { name: 'Home',         path: '/' },
    { name: 'Explore',      path: '/explore' },
    { name: 'Categories',   path: '/categories' },
    { name: 'AI Assistant', path: '/ai-recommendations', icon: <Sparkles className="w-3.5 h-3.5" /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-[#0D0B09]/95 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border-b border-ink-100 dark:border-white/5' 
          : 'bg-transparent border-transparent'
      }`}
      style={{
        padding: isScrolled ? '12px 0' : '22px 0',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center relative">

          {/* ───── Logo ───── */}
          <Link to="/" className="flex items-center gap-3.5 group relative z-10">
            <motion.img 
              whileHover={{ scale: 1.15, rotate: 5 }}
              src={logo} 
              alt="Unifoods Logo" 
              className="w-11 h-11 object-contain drop-shadow-[0_0_15px_rgba(212,56,13,0.5)]"
            />
            <span
              className={`text-2xl font-black tracking-tight ${isScrolled ? 'text-ink-900 dark:text-white' : 'text-white'}`}
              style={{ letterSpacing: '-0.04em' }}
            >
              UNI<span className="text-brand">FOODS</span>
            </span>
          </Link>

          {/* ───── Desktop Nav ───── */}
          <nav className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 items-center gap-1.5 px-6 py-2 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5 z-0">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative flex items-center gap-2 px-5 py-2 rounded-xl font-bold text-[13px] transition-all duration-300 uppercase tracking-widest ${
                  isActive(link.path) 
                    ? 'text-brand' 
                    : isScrolled ? 'text-ink-600 dark:text-ink-400 hover:text-brand' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.icon && <span className={isActive(link.path) ? 'text-brand' : 'text-ink-400 group-hover:text-brand'}>{link.icon}</span>}
                {link.name}
                {isActive(link.path) && (
                   <motion.div layoutId="nav-pill" className="absolute inset-0 bg-brand/10 rounded-xl -z-10" />
                )}
              </Link>
            ))}
          </nav>

          {/* ───── The "Two Core Symbols" ───── */}
          <div className="hidden md:flex items-center gap-4 relative z-10">
            
            <div className="flex items-center gap-1.5">
               {/* Search Symbol */}
               <button
                  onClick={() => setIsSearchOpen(true)}
                  className={`p-3 rounded-2xl transition-all ${isScrolled ? 'text-ink-800 dark:text-white hover:bg-ink-100 dark:hover:bg-white/10 active:scale-95' : 'text-white hover:bg-white/10 active:scale-95'}`}
                  title="Search dishes"
               >
                  <Search className="w-5.5 h-5.5" />
               </button>

               {/* Basket Symbol */}
               <button
                  onClick={() => setIsCartOpen(!isCartOpen)}
                  className={`relative p-3 rounded-2xl transition-all ${isScrolled ? 'text-ink-800 dark:text-white hover:bg-ink-100 dark:hover:bg-white/10 active:scale-95' : 'text-white hover:bg-white/10 active:scale-95'}`}
                  title="Open Basket"
               >
                  <ShoppingBag className="w-5.5 h-5.5" />
                  {cartCount > 0 && (
                    <span
                      className="absolute top-1.5 right-1.5 w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-black text-white border-2 border-white dark:border-[#0D0B09] shadow-xl"
                      style={{ background: 'linear-gradient(135deg, #FF6B00 0%, #E23744 100%)' }}
                    >
                      {cartCount > 9 ? '9+' : cartCount}
                    </span>
                  )}
               </button>
            </div>

            <div className={`w-px h-6 opacity-20 ${isScrolled ? 'bg-black dark:bg-white' : 'bg-white'}`} />

            {/* Elite Sign In Button */}
            <button
              onClick={() => setIsLoginOpen(true)}
              className="px-9 py-3 rounded-2xl font-black text-[13px] uppercase tracking-[0.25em] text-white shadow-[0_15px_30px_rgba(212,56,13,0.4)] hover:-translate-y-1 active:scale-95 transition-all border border-white/10"
              style={{ background: 'linear-gradient(135deg, #FF4500 0%, #D4380D 100%)' }}
            >
              SIGN IN
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3">
             <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className={`relative p-2.5 rounded-xl ${isScrolled ? 'text-ink-900 dark:text-white hover:bg-ink-50' : 'text-white hover:bg-white/10'}`}
             >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand rounded-full text-[10px] font-black text-white flex items-center justify-center border-2 border-white dark:border-[#0D0B09]">{cartCount}</span>}
             </button>
             <button
               className={`p-2.5 rounded-xl active:scale-90 transition-all ${isScrolled ? 'text-ink-900 dark:text-white hover:bg-ink-50 dark:hover:bg-white/5' : 'text-white hover:bg-white/10'}`}
               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
             >
               {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
             </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="md:hidden absolute top-[100%] left-4 right-4 mt-2 bg-white dark:bg-[#0D0B09] rounded-[2.5rem] shadow-3xl border border-ink-100 dark:border-white/5 overflow-hidden z-50"
          >
            <div className="p-8 space-y-2">
              <div className="grid grid-cols-1 gap-3 mb-6">
                 <div className="flex items-center justify-center gap-3 py-4 rounded-2xl font-black text-xs uppercase tracking-widest bg-brand text-white shadow-xl">
                    <Moon className="w-4 h-4" /> Dark Mode
                 </div>
              </div>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-6 py-4.5 rounded-2xl font-black text-sm uppercase tracking-widest ${
                    isActive(link.path) ? 'bg-brand/10 text-brand' : 'text-ink-600 dark:text-ink-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {link.icon || <Sparkles className="w-4 h-4 opacity-0" />}
                    {link.name}
                  </div>
                  <CustomArrowRight className="w-4 h-4 opacity-50" />
                </Link>
              ))}

              <button
                onClick={() => { setMobileMenuOpen(false); setIsSearchOpen(true); }}
                className="w-full flex items-center gap-4 px-6 py-4.5 rounded-2xl text-ink-600 dark:text-ink-300 font-black text-sm uppercase tracking-widest hover:bg-ink-50"
              >
                <Search className="w-5 h-5 text-brand" /> Search Menu
              </button>

              <button
                onClick={() => { setMobileMenuOpen(false); setIsLoginOpen(true); }}
                className="w-full py-5 bg-brand text-white rounded-2xl font-black text-sm uppercase tracking-[0.25em] shadow-xl shadow-brand/30 mt-6 active:scale-95 transition-all"
                style={{ background: 'linear-gradient(135deg, #FF4500 0%, #D4380D 100%)' }}
              >
                SIGN IN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

const CustomArrowRight = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m-7-7 7 7-7 7"/>
  </svg>
);

export default Navbar;
