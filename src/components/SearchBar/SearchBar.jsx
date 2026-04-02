import { useState } from 'react';
import { Search, Radar } from 'lucide-react';
import { useOsintStore } from '../../store/useOsintStore';
import { classifyInput } from '../../utils/inputClassifier';
import { motion, AnimatePresence } from 'framer-motion';

export const SearchBar = () => {
  const [localQuery, setLocalQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const { setQuery, setQueryType, setIsLoading } = useOsintStore();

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
    </motion.div>
  );
};
