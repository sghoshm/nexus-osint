import { useState } from 'react';
import { Search, Radar } from 'lucide-react';
import { useOsintStore } from '../../store/useOsintStore';
import { classifyInput } from '../../utils/inputClassifier';
import { motion, AnimatePresence } from 'framer-motion';

export const SearchBar = () => {
  const [localQuery, setLocalQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { query, setQuery, setQueryType, setIsLoading } = useOsintStore();

  const handleSearch = (e) => {
    e.preventDefault();
    if (!localQuery.trim()) return;

    const type = classifyInput(localQuery);
    setQuery(localQuery);
    setQueryType(type);
    setIsLoading(true);

    // Placeholder for actual module aggregation
    setTimeout(() => {
        setIsLoading(false);
    }, 2000);
  };

  return (
    <motion.div 
       layout 
       className="w-full max-w-4xl mx-auto z-20"
    >
      <form onSubmit={handleSearch} className="relative group perspective-1000">
        <motion.div 
           animate={{ 
             opacity: isFocused ? 0.8 : 0.3,
             scale: isFocused ? 1.02 : 1
           }}
           className="absolute -inset-1 bg-gradient-to-r from-accent via-accentDark to-accent rounded-2xl blur-xl transition-all duration-500 z-0"
        />
        
        <div className={`relative flex items-center bg-darker/90 backdrop-blur-2xl rounded-2xl p-2.5 z-10 border transition-all duration-300 ${isFocused ? 'border-accent/50 shadow-[0_0_30px_rgba(59,130,246,0.3)]' : 'border-slate-800'}`}>
          <div className="pl-4 pr-2 flex items-center justify-center">
             <Search className={`w-7 h-7 transition-colors duration-300 ${isFocused ? 'text-accent' : 'text-slate-500'}`} />
          </div>
          
          <input
            type="text"
            className="w-full bg-transparent border-none outline-none text-slate-100 px-4 py-4 placeholder:text-slate-600 font-medium text-xl placeholder:font-light"
            placeholder="Search IPv4, Domain, Email, Crypto Wallet, Username..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            disabled={!localQuery.trim()}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center gap-3 uppercase tracking-wider ${
              localQuery.trim() 
                ? 'bg-accent hover:bg-accentDark text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed hidden md:flex'
            }`}
          >
            <span>Scan Target</span>
            <Radar className={`w-5 h-5 ${localQuery.trim() ? 'animate-[spin_4s_linear_infinite]' : ''}`} />
          </motion.button>
        </div>
      </form>

      {!query && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6 p-5 bg-darker/60 border border-slate-800/80 rounded-2xl backdrop-blur-md shadow-lg"
        >
          <div className="text-slate-300 text-sm md:text-base mb-4 leading-relaxed font-light">
            <span className="text-accent font-semibold tracking-wide">NEXUS</span> is a high-performance Open Source Intelligence (OSINT) platform. It instantly correlates data from multiple public APIs and databases to build comprehensive profiles on digital targets.
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-400">
             <div className="bg-dark/30 p-4 rounded-xl border border-slate-800/50">
                <strong className="text-slate-200 block mb-2 flex items-center gap-2">
                   <Radar className="w-4 h-4 text-accent" /> Supported Targets
                </strong>
                <ul className="space-y-1.5 ml-1">
                   <li><span className="text-success mr-2">•</span>IPv4 Addresses (e.g., 8.8.8.8)</li>
                   <li><span className="text-success mr-2">•</span>Domains (e.g., example.com)</li>
                   <li><span className="text-success mr-2">•</span>Email Addresses</li>
                   <li><span className="text-success mr-2">•</span>Social Media Usernames</li>
                   <li><span className="text-success mr-2">•</span>Crypto Wallets (BTC, ETH)</li>
                </ul>
             </div>
             <div className="bg-dark/30 p-4 rounded-xl border border-slate-800/50">
                <strong className="text-slate-200 block mb-2 flex items-center gap-2">
                   <Search className="w-4 h-4 text-accent" /> How to Use
                </strong>
                <ol className="space-y-1.5 ml-1">
                   <li><span className="text-accent font-mono mr-2">1.</span>Enter target in the search bar</li>
                   <li><span className="text-accent font-mono mr-2">2.</span>Click "Scan Target" or press Enter</li>
                   <li><span className="text-accent font-mono mr-2">3.</span>Wait for the engine to aggregate data</li>
                   <li><span className="text-accent font-mono mr-2">4.</span>Explore the interactive intel modules</li>
                </ol>
             </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
