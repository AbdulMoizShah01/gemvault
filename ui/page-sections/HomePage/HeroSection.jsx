"use client";
import { motion } from "framer-motion";
import {
  FaGem,
  FaShieldAlt,
  FaCertificate,
  FaRocket,
  FaPlay,
} from "react-icons/fa";
import { useSelector, shallowEqual } from "react-redux";

const HeroSection = () => {
  // Get featured ruby from Redux store
  const gemstones = useSelector((state) => state.gemstones || [], shallowEqual);
  console.log("Gemstones in Hero:", gemstones);

  const featuredRuby = gemstones[0] || {
    name: "Ruby",
    description:
      "The Finest Quality Ruby mined in the heart of the mountains of Neelum & Hunza.",
    image:
      "https://png.pngtree.com/png-clipart/20210308/original/pngtree-big-red-ruby-shiny-and-sparkling-png-image_5739478.jpg",
    "price ": 0.2,
    _id: "e0EavCoUey15VDRvRdJP",
  };

  // Normalize price and id fields because some documents use the key "price " (trailing space)
  const priceVal = Number(
    featuredRuby?.["price "] ?? featuredRuby?.price ?? featuredRuby?.["price"] ?? 0
  );
  const idShort = (featuredRuby?._id ?? featuredRuby?.id ?? "").toString().slice(0, 8);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
      },
    },
  };

  const floatingVariants = {
    float: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-[#0a0000] to-[#1a0000] relative overflow-hidden pt-24">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Subtle Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(139,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,0,0,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />

        {/* Animated Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8B0000] rounded-full filter blur-[100px] opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#300000] rounded-full filter blur-[80px] opacity-10"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.1, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
          {/* Left Content */}
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-[#1a0000] border border-[#8B0000]/30 px-4 py-2 rounded-full group cursor-pointer"
              whileHover={{ scale: 1.05, borderColor: "#8B0000" }}
            >
              <FaRocket className="text-[#8B0000] text-sm" />
              <span className="text-xs text-gray-300 uppercase tracking-widest font-light">
                Blockchain Powered Luxury
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl lg:text-6xl xl:text-7xl font-serif font-light leading-tight"
            >
              <span className="text-white">Rare Gems,</span>
              <br />
              <span className="bg-gradient-to-r from-[#8B0000] via-[#A52A2A] to-[#8B0000] bg-clip-text text-transparent">
                Eternal Value
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-xl text-gray-300 font-light leading-relaxed max-w-2xl"
            >
              Discover the world's most exquisite gemstones, permanently
              recorded on blockchain for authenticity and provenance. Each piece
              tells a story of rarity, beauty, and enduring value.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <motion.button
                className="px-12 py-4 bg-[#8B0000] text-white font-light tracking-widest uppercase text-sm relative overflow-hidden group"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                <span className="relative z-10">Explore Collection</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#A52A2A] to-[#8B0000]"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.button>

              <motion.button
                className="px-12 py-4 bg-transparent border border-[#8B0000]/50 text-[#8B0000] font-light tracking-widest uppercase text-sm hover:bg-[#8B0000]/10 transition-all duration-500 group relative overflow-hidden"
                whileHover={{ y: -2, borderColor: "#8B0000" }}
                whileTap={{ y: 0 }}
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <FaPlay className="text-xs" />
                  <span>View Story</span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-[#8B0000]"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-8 pt-12 border-t border-[#300000]/50"
            >
              {[
                {
                  icon: FaShieldAlt,
                  label: "Origin Verified",
                  value: "100% Authentic",
                },
                {
                  icon: FaCertificate,
                  label: "Premium Quality",
                  value: "Mountain Mined",
                },
                {
                  icon: FaGem,
                  label: "Market Price",
                  value: `${priceVal} SOL`,
                },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  className="text-center group cursor-pointer"
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <item.icon className="text-[#8B0000] text-2xl mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                  <div className="text-white font-light text-lg">
                    {item.value}
                  </div>
                  <div className="text-gray-400 text-xs uppercase tracking-widest mt-1">
                    {item.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Featured Gem */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Main Gem Card */}
            <motion.div
              className="relative bg-gradient-to-br from-[#1a0000] to-black border border-[#8B0000]/20 rounded-2xl p-8 backdrop-blur-sm"
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Gem Image */}
              <div className="aspect-square rounded-xl bg-gradient-to-br from-[#8B0000]/10 to-[#300000]/50 relative overflow-hidden">
                {/* Animated Gem Shine */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8B0000]/5 to-transparent"
                  animate={{ x: [-200, 200] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Ruby Image */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  variants={floatingVariants}
                  animate="float"
                >
                  <img
                    src={featuredRuby.image}
                    alt={featuredRuby.name}
                    className="w-3/4 h-3/4 object-contain"
                  />
                </motion.div>
              </div>

              {/* Gem Details */}
              <div className="mt-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-serif text-white font-light">
                      {featuredRuby.name}
                    </h3>
                    <p className="text-gray-400 text-sm font-light leading-relaxed mt-2">
                      {featuredRuby.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-[#8B0000] text-xl font-light">
                      {priceVal} SOL
                    </div>
                    <div className="text-gray-400 text-xs">
                      Blockchain Verified
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-4 text-xs text-gray-400">
                  <span className="flex items-center space-x-1">
                    <FaCertificate className="text-[#8B0000]" />
                    <span>Verified Origin</span>
                  </span>
                  <span>•</span>
                  <span>Neelum & Hunza</span>
                  <span>•</span>
                  <span>ID: {idShort}</span>
                </div>{" "}
                <motion.button
                  className="w-full py-3 border border-[#8B0000]/30 text-[#8B0000] rounded-lg font-light tracking-widest uppercase text-sm hover:bg-[#8B0000]/10 transition-all duration-300 group"
                  whileHover={{ borderColor: "#8B0000", y: -2 }}
                  whileTap={{ y: 0 }}
                >
                  View Details
                </motion.button>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#8B0000] rounded-full opacity-60" />
              <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-[#8B0000] rounded-full opacity-40" />
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-6 -left-6 w-24 h-24 border border-[#8B0000]/20 rounded-xl"
              animate={{
                rotate: 360,
                scale: [1, 1.1, 1],
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 4, repeat: Infinity },
              }}
            />
            <motion.div
              className="absolute -bottom-8 -right-8 w-32 h-32 border border-[#8B0000]/10 rounded-full"
              animate={{
                rotate: -360,
                scale: [1.1, 1, 1.1],
              }}
              transition={{
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                scale: { duration: 5, repeat: Infinity },
              }}
            />
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-px h-16 bg-gradient-to-b from-[#8B0000] to-transparent" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
