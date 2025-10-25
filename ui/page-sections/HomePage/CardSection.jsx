"use client";
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSelector, shallowEqual } from 'react-redux';
import { FaFilter, FaSort, FaSearch, FaGem } from 'react-icons/fa';
import GemCard from '@/ui/components/cards/GemCard';

const GemCardSection = ({ gemstones = [], loading = false, error = null }) => {
  // Prefer prop `gemstones` if provided, otherwise use Redux store
  const storeGemstones = useSelector((state) => state.gemstones || [], shallowEqual);
  const gemsSource = (gemstones && gemstones.length) ? gemstones : storeGemstones;
  const [filteredGems, setFilteredGems] = useState(gemsSource);
  const [sortBy, setSortBy] = useState('newest');
  const [filterRarity, setFilterRarity] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter and sort gems based on user selections
  useEffect(() => {
    let result = [...gemsSource];

    // Apply search filter
    if (searchQuery) {
      result = result.filter(gem =>
        gem.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        gem.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        gem.origin.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply rarity filter
    if (filterRarity !== 'all') {
      result = result.filter(gem => gem.rarity === filterRarity);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'carat':
        result.sort((a, b) => b.carat - a.carat);
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    setFilteredGems(result);
  }, [gemsSource, sortBy, filterRarity, searchQuery]);

  const handleViewDetails = (gemId) => {
    // Dispatch Redux action or handle navigation
    console.log('View details for gem:', gemId);
  };

  const handleAddToFavorites = (gemId) => {
    // Dispatch Redux action to add to favorites
    console.log('Add to favorites:', gemId);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#0a0000] to-[#1a0000] border border-[#300000]/30 rounded-2xl h-96 animate-pulse"
              >
                <div className="h-48 bg-[#300000]/50 rounded-t-2xl" />
                <div className="p-6 space-y-4">
                  <div className="h-4 bg-[#300000]/50 rounded" />
                  <div className="h-4 bg-[#300000]/50 rounded w-3/4" />
                  <div className="h-8 bg-[#300000]/50 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black py-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-[#8B0000] text-6xl mb-4">⚠️</div>
          <h3 className="text-2xl font-serif text-white mb-2">Error Loading Gems</h3>
          <p className="text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-black py-20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-serif text-white font-light mb-6">
            Curated <span className="text-[#8B0000]">Collection</span>
          </h2>
          <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            Discover our exclusive selection of blockchain-verified gemstones, 
            each with certified provenance and eternal digital ownership.
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          className="flex flex-col lg:flex-row gap-6 mb-12 p-6 bg-gradient-to-r from-[#0a0000] to-[#1a0000] border border-[#300000]/30 rounded-2xl backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Search */}
          <div className="flex-1 relative">
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search gems by name, type, or origin..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#1a0000] border border-[#300000]/50 rounded-lg text-white placeholder-gray-500 focus:border-[#8B0000] focus:outline-none transition-colors duration-300"
            />
          </div>

          {/* Sort and Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Rarity Filter */}
            <select
              value={filterRarity}
              onChange={(e) => setFilterRarity(e.target.value)}
              className="px-4 py-3 bg-[#1a0000] border border-[#300000]/50 rounded-lg text-white focus:border-[#8B0000] focus:outline-none transition-colors duration-300"
            >
              <option value="all">All Rarity</option>
              <option value="Common">Common</option>
              <option value="Rare">Rare</option>
              <option value="Very Rare">Very Rare</option>
            </select>

            {/* Sort By */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 bg-[#1a0000] border border-[#300000]/50 rounded-lg text-white focus:border-[#8B0000] focus:outline-none transition-colors duration-300"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="carat">Largest Carat</option>
            </select>
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          className="flex justify-between items-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-gray-400 font-light">
            Showing <span className="text-[#8B0000]">{filteredGems.length}</span> of{' '}
            <span className="text-white">{gemsSource.length}</span> gemstones
          </p>
        </motion.div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${sortBy}-${filterRarity}-${searchQuery}`}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredGems.map((gem) => (
              <GemCard
                key={gem.id ?? gem._id ?? gem.id}
                gem={gem}
                onViewDetails={handleViewDetails}
                onAddToFavorites={handleAddToFavorites}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        {filteredGems.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <FaGem className="text-6xl text-[#8B0000] mx-auto mb-6 opacity-50" />
            <h3 className="text-2xl font-serif text-white mb-4">No Gems Found</h3>
            <p className="text-gray-400 max-w-md mx-auto">
              We couldn't find any gemstones matching your criteria. Try adjusting your filters or search terms.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default GemCardSection;