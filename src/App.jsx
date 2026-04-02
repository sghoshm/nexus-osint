import React, { useEffect } from 'react';
import { Target, Shield, Zap, Search as SearchIcon } from 'lucide-react';
import { SearchBar } from './components/SearchBar/SearchBar';
import { Dashboard } from './components/Dashboard/Dashboard';
import { useOsintStore } from './store/useOsintStore';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';

const queryClient = new QueryClient();

function MainContent() {
  const { query, queryType, isLoading } = useOsintStore();

  return (
    <div className="min-h-screen bg-darker text-slate-200 relative overflow-hidden flex flex-col items-center">
        {/* Animated Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
           <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 0.15, scale: 1 }}
             transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
             className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-accent blur-[120px]" 
           />
           <motion.div 
             initial={{ opacity: 0, scale: 1 }}
             animate={{ opacity: 0.1, scale: 1.2 }}
             transition={{ duration: 3, delay: 1, repeat: Infinity, repeatType: "mirror" }}
             className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-danger blur-[150px]" 
           />
        </div>

        <div className="max-w-6xl w-full mx-auto p-4 md:p-8 relative z-10 flex-1 flex flex-col h-full justify-start mt-[10vh]">
          
          {/* Header Module */}
          <motion.header 
            layout 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1, scale: query ? 0.9 : 1 }}
            transition={{ type: "spring", bounce: 0.4, duration: 1 }}
            className={`text-center flex flex-col items-center transition-all ${query ? 'mb-8' : 'mb-16'}`}
          >
            <motion.div 
               whileHover={{ scale: 1.1, rotate: 180 }}
               transition={{ duration: 0.6 }}
               className="inline-flex items-center justify-center p-5 bg-darker/80 backdrop-blur-xl rounded-3xl border border-slate-800/80 mb-6 shadow-[0_0_50px_rgba(59,130,246,0.2)]"
            >
                <Target className="w-14 h-14 text-accent" />
            </motion.div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-500 tracking-tighter mb-6 drop-shadow-lg">
              NEXUS
            </h1>
            <p className="text-slate-400 text-lg md:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
              Advanced <span className="text-accent font-medium">OSINT</span> Engine. Instantly classify and query targets globally.
            </p>
          </motion.header>

          <SearchBar />

          {/* Results Area */}
          <AnimatePresence mode="wait">
            {query && (
              <motion.div 
                 key="results-panel"
                 initial={{ opacity: 0, y: 50 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
                 transition={{ duration: 0.5, type: 'spring' }}
                 className="mt-12 w-full max-w-5xl mx-auto"
              >
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-dark/40 border border-slate-800/60 rounded-2xl p-6 backdrop-blur-md shadow-2xl">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-accent/10 rounded-xl">
                         <SearchIcon className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-slate-100 placeholder tracking-wide">Target Profile</h2>
                        <p className="text-slate-400 mt-1 flex items-center gap-2 text-sm">
                           Query: <span className="px-2.5 py-1 bg-darker rounded text-accent font-medium font-mono border border-slate-800">{query}</span>
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <motion.div 
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="flex items-center gap-2 bg-success/10 border border-success/30 px-4 py-2 rounded-full"
                      >
                         <Shield className="w-4 h-4 text-success" />
                         <span className="text-xs font-bold text-success uppercase tracking-widest">{queryType}</span>
                      </motion.div>
                    </div>
                 </div>

                 {isLoading ? (
                    <motion.div 
                      key="loading-state"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-40 rounded-3xl bg-dark/20 border border-slate-800/50 backdrop-blur-md shadow-inner relative overflow-hidden"
                    >
                       <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent animate-pulse rounded-3xl"></div>
                       <motion.div 
                         animate={{ rotate: 360 }}
                         transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                         className="relative z-10 w-16 h-16 rounded-full border-4 border-slate-800 border-t-accent shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                       />
                       <motion.p 
                         animate={{ opacity: [0.5, 1, 0.5] }}
                         transition={{ repeat: Infinity, duration: 1.5 }}
                         className="mt-8 text-accent font-medium tracking-widest uppercase text-sm"
                       >
                         Aggregating Intelligence...
                       </motion.p>
                    </motion.div>
                 ) : (
                    <motion.div 
                      key="data-state"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 }}
                      className="w-full"
                    >
                       <Dashboard />
                    </motion.div>
                 )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MainContent />
    </QueryClientProvider>
  );
}
