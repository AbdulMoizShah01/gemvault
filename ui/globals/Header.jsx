"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGem, 
  FaSearch, 
  FaShoppingCart, 
  FaUser, 
  FaBars, 
  FaTimes,
  FaEthereum,
  FaShieldAlt,
  FaCrown
} from 'react-icons/fa';
import { shallowEqual, useSelector } from 'react-redux';

const Header = () => {
  const gemstones = useSelector((state) => {
    console.log('Full Redux State in Header:', state);
    return state.gemstones || [];
  }, shallowEqual);
  
  useEffect(() => {
    console.log("Gemstones in Header:", gemstones);
  }, [gemstones]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Marketplace', icon: FaGem },
    { name: 'Collections', icon: FaCrown },
    { name: 'Auctions', icon: FaEthereum },
    { name: 'Authentication', icon: FaShieldAlt },
    { name: 'Client Portal', icon: FaUser }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 24
      }
    }
  };

  const mobileMenuVariants = {
    closed: {
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40
      }
    },
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40
      }
    }
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-black/98 backdrop-blur-xl shadow-xl shadow-[#500000]/10 border-b border-[#300000]/30' 
            : 'bg-gradient-to-b from-black/95 to-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo - More Elegant */}
            <motion.div
              className="flex items-center space-x-3 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div
                className="relative"
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                  scale: { duration: 4, repeat: Infinity }
                }}
              >
                <FaGem className="text-3xl text-[#720a0a] filter drop-shadow-[0_0_8px_rgba(139,0,0,0.3)]" />
              </motion.div>
              <div className="flex flex-col">
                <motion.h1 
                  className="text-2xl font-serif font-bold bg-gradient-to-r from-[#880b0bfd] to-[#A52A2A] bg-clip-text text-transparent tracking-wide"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  GemVault
                </motion.h1>
                <motion.span 
                  className="text-xs text-gray-400 font-light tracking-wider"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  PRECIOUS GEMSTONES
                </motion.span>
              </div>
            </motion.div>

            {/* Desktop Navigation - More Sophisticated */}
            <motion.nav 
              className="hidden lg:flex items-center space-x-1"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    className="relative"
                    variants={itemVariants}
                    onHoverStart={() => setHoveredItem(item.name)}
                    onHoverEnd={() => setHoveredItem(null)}
                  >
                    <motion.button
                      className={`flex items-center space-x-2 px-5 py-3 rounded-none transition-all duration-300 font-light tracking-wider ${
                        hoveredItem === item.name
                          ? 'text-[#8B0000] bg-[#1a0000]'
                          : 'text-gray-400 hover:text-gray-300'
                      }`}
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 0 }}
                    >
                      <Icon className="text-sm" />
                      <span className="text-sm uppercase tracking-widest">{item.name}</span>
                    </motion.button>
                    
                    {/* Elegant underline */}
                    <AnimatePresence>
                      {hoveredItem === item.name && (
                        <motion.div
                          className="absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-[#8B0000] to-transparent"
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{ scaleX: 1, opacity: 1 }}
                          exit={{ scaleX: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                        />
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.nav>

            {/* Right Side Actions - More Refined */}
            <motion.div 
              className="flex items-center space-x-3"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Search - Minimal */}
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button className="p-3 text-gray-400 hover:text-[#8B0000] transition-colors duration-300 group">
                  <FaSearch className="text-lg group-hover:scale-110 transition-transform duration-300" />
                </button>
              </motion.div>

              {/* Cart - Discreet */}
              <motion.div
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button className="p-3 text-gray-400 hover:text-[#8B0000] transition-colors duration-300 group relative">
                  <FaShoppingCart className="text-lg group-hover:scale-110 transition-transform duration-300" />
                  <motion.span
                    className="absolute -top-1 -right-1 bg-[#8B0000] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center border border-[#300000]"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                  >
                    2
                  </motion.span>
                </button>
              </motion.div>

              {/* Connect Wallet - Elegant Button */}
              <motion.div variants={itemVariants}>
                <motion.button
                  className="px-8 py-3 bg-transparent border border-[#8B0000]/50 text-[#8B0000] rounded-none font-light tracking-widest uppercase text-sm hover:bg-[#8B0000]/10 transition-all duration-500 group relative overflow-hidden"
                  whileHover={{ 
                    y: -2,
                    borderColor: '#8B0000'
                  }}
                  whileTap={{ y: 0 }}
                >
                  <span className="relative z-10 group-hover:text-[#8B0000] transition-colors duration-300">
                    Connect
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-[#8B0000]"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.button>
              </motion.div>

              {/* Mobile Menu Button - Minimal */}
              <motion.div
                className="lg:hidden"
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="p-3 text-gray-400 hover:text-[#8B0000] transition-colors duration-300"
                >
                  <FaBars className="text-lg" />
                </button>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Subtle Border Bottom */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-[#8B0000]/20 to-transparent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
        />
      </motion.header>

      {/* Mobile Menu - Luxurious */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            {/* Menu Panel */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-96 bg-gradient-to-b from-black to-[#0a0000] border-l border-[#300000]/50 z-50 lg:hidden"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <div className="p-8 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between mb-16">
                  <div className="flex items-center space-x-3">
                    <FaGem className="text-2xl text-[#8B0000]" />
                    <div className="flex flex-col">
                      <span className="text-xl font-serif font-bold text-white">GemVault</span>
                      <span className="text-xs text-gray-500 font-light">PRECIOUS GEMSTONES</span>
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setIsMobileMenuOpen(false)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 text-gray-500 hover:text-[#8B0000] transition-colors duration-300"
                  >
                    <FaTimes className="text-xl" />
                  </motion.button>
                </div>

                {/* Mobile Navigation */}
                <motion.nav className="space-y-2 flex-1">
                  {navItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.name}
                        className="flex items-center space-x-4 w-full p-4 text-gray-400 hover:text-[#8B0000] hover:bg-[#1a0000] border-l-2 border-transparent hover:border-[#8B0000] transition-all duration-300 group"
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Icon className="text-lg group-hover:scale-110 transition-transform duration-300" />
                        <span className="font-light tracking-widest text-sm uppercase">{item.name}</span>
                      </motion.button>
                    );
                  })}
                </motion.nav>

                {/* Mobile Footer */}
                <motion.div 
                  className="pt-8 border-t border-[#300000]/30"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.button
                    className="w-full py-4 bg-transparent border border-[#8B0000]/50 text-[#8B0000] rounded-none font-light tracking-widest uppercase text-sm hover:bg-[#8B0000]/10 transition-all duration-500 group relative overflow-hidden"
                    whileHover={{ y: -1 }}
                    whileTap={{ y: 0 }}
                  >
                    <span className="relative z-10">Connect Wallet</span>
                    <motion.div
                      className="absolute inset-0 bg-[#8B0000]"
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;