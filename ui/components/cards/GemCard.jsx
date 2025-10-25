import { motion } from 'framer-motion';
import { FaGem, FaHeart, FaShieldAlt, FaEthereum, FaEye } from 'react-icons/fa';

const GemCard = ({ gem, onViewDetails, onAddToFavorites }) => {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className="group bg-gradient-to-br from-[#0a0000] to-[#1a0000] border border-[#300000]/30 rounded-2xl overflow-hidden backdrop-blur-sm hover:border-[#8B0000]/50 transition-all duration-500"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      layout
    >
      {/* Card Header - Image */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#1a0000] to-[#300000] aspect-square">
        <motion.div
          className="w-full h-full flex items-center justify-center p-8"
          variants={imageVariants}
        >
          {/* Gem Image or Placeholder */}
          {gem.image ? (
            <img
              src={gem.image}
              alt={gem.name}
              className="w-full h-full object-cover rounded-lg"
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center">
              <FaGem className="text-6xl text-[#8B0000] filter drop-shadow-[0_0_20px_rgba(139,0,0,0.3)]" />
              {/* Animated Shine Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#8B0000]/10 to-transparent"
                animate={{ x: [-200, 200] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </div>
          )}
        </motion.div>

        {/* Certification Badge */}
        {gem.certified && (
          <motion.div
            className="absolute top-4 left-4 bg-[#8B0000] text-white px-3 py-1 rounded-full text-xs font-light tracking-widest uppercase flex items-center space-x-1"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <FaShieldAlt className="text-xs" />
            <span>GIA</span>
          </motion.div>
        )}

        {/* Favorite Button */}
        <motion.button
          onClick={() => onAddToFavorites(gem.id ?? gem._id)}
          className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-full text-gray-400 hover:text-[#8B0000] transition-colors duration-300 group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <FaHeart className={`text-lg ${gem.isFavorite ? 'text-[#8B0000] fill-[#8B0000]' : ''}`} />
        </motion.button>

        {/* Quick View Overlay */}
        <motion.div
          className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
          initial={{ opacity: 0 }}
        >
          <motion.button
            onClick={() => onViewDetails(gem.id)}
            className="p-4 bg-[#8B0000] text-white rounded-full backdrop-blur-sm"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaEye className="text-xl" />
          </motion.button>
        </motion.div>
      </div>

      {/* Card Content */}
      <div className="p-6 space-y-4">
        {/* Title and Type */}
        <div className="space-y-2">
          <h3 className="text-xl font-serif text-white font-light tracking-wide">
            {gem.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-gray-400 text-sm font-light uppercase tracking-widest">
              {gem.type}
            </span>
            <span className="text-[#8B0000] text-sm font-light">
              {gem.carat} CT
            </span>
          </div>
        </div>

        {/* Origin and Rarity */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="font-light">{gem.origin}</span>
          <span className={`px-2 py-1 rounded-full ${
            gem.rarity === 'Rare' ? 'bg-[#8B0000]/20 text-[#8B0000]' :
            gem.rarity === 'Very Rare' ? 'bg-[#8B0000]/30 text-[#8B0000]' :
            'bg-gray-500/20 text-gray-400'
          }`}>
            {gem.rarity}
          </span>
        </div>

        {/* Price and Blockchain Info */}
        <div className="flex items-center justify-between pt-4 border-t border-[#300000]/50">
          <div className="space-y-1">
            {/* normalize price: handle keys like "price " or missing values */}
            {(() => {
              const rawPrice = gem?.['price '] ?? gem?.price ?? gem?.['price'] ?? 0;
              const priceNum = Number(rawPrice) || 0;
              return (
                <div className="text-2xl font-light text-white">
                  ${priceNum.toLocaleString()}
                </div>
              );
            })()}
            <div className="flex items-center space-x-1 text-gray-400 text-xs">
              <FaEthereum className="text-[#8B0000]" />
              <span>{gem.blockchainValue ?? gem.blockchain ?? '—'} ETH</span>
            </div>
          </div>

          {/* View Details Button */}
          <motion.button
            onClick={() => onViewDetails(gem.id ?? gem._id)}
            className="px-6 py-2 border border-[#8B0000]/50 text-[#8B0000] rounded-lg font-light tracking-widest uppercase text-sm hover:bg-[#8B0000]/10 transition-all duration-300"
            whileHover={{ borderColor: '#8B0000', y: -2 }}
            whileTap={{ y: 0 }}
          >
            View
          </motion.button>
        </div>
      </div>

      {/* Hover Border Effect */}
      <motion.div
        className="absolute inset-0 border-2 border-[#8B0000] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        initial={false}
      />
    </motion.div>
  );
};

export default GemCard;