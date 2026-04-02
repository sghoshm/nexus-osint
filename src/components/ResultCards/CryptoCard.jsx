import { useQuery } from '@tanstack/react-query';
import { fetchCryptoIntel } from '../../services/crypto.service';
import { Bitcoin, AlertTriangle, Activity, Calendar, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export const CryptoCard = ({ address, type }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['crypto', address, type],
    queryFn: () => fetchCryptoIntel(address, type),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <div className="p-8 text-center text-accent animate-pulse font-medium tracking-widest uppercase text-sm">Querying Open Ledger...</div>;
  if (error) return <div className="p-6 m-4 text-danger bg-danger/10 rounded-xl border border-danger/20 flex items-center gap-3"><AlertTriangle className="w-5 h-5"/>{error.message}</div>;
  if (!data) return null;

  const isEth = type === 'CRYPTO_ETH';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-darker border border-slate-800/80 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
    >
      <div className="border-b border-slate-800 bg-dark/50 p-4 px-6 flex items-center justify-between">
         <h3 className="text-xl font-bold flex items-center gap-3 text-slate-100 truncate max-w-[70%]">
             <Bitcoin className={isEth ? 'text-purple-400' : 'text-orange-400'} /> 
             <a href={data.link} target="_blank" rel="noopener noreferrer" className="truncate hover:text-accent underline decoration-slate-600 underline-offset-4 transition-colors" title="View on Block Explorer">
                 {data.address}
             </a>
         </h3>
         <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${data.liveData ? 'bg-success/10 text-success border border-success/20' : 'bg-slate-800 text-slate-400 border border-slate-700'}`}>
           {data.liveData ? 'Live Data Fetched' : 'External Link Only'}
         </span>
      </div>
      
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
         {/* Financial Data */}
         {data.liveData ? (
             <div className="space-y-5">
                <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Blockchain Summary</h4>
                
                <div className="flex items-center gap-4">
                   <div className="p-3 bg-dark rounded-xl border border-slate-800/60 shadow-inner"><Activity className="text-accent w-5 h-5" /></div>
                   <div>
                      <p className="text-xs text-slate-500 mb-0.5">Final Balance</p>
                      <p className="font-bold text-slate-200 text-lg">{data.balance} <span className="text-sm font-medium text-slate-500">BTC</span></p>
                   </div>
                </div>

                <div className="flex items-center gap-4">
                   <div className="p-3 bg-dark rounded-xl border border-slate-800/60 shadow-inner"><Calendar className="text-accent w-5 h-5" /></div>
                   <div>
                      <p className="text-xs text-slate-500 mb-0.5">Transactions & History</p>
                      <p className="font-medium text-slate-200 text-sm">Total Txs: {data.totalTransactions}</p>
                      <p className="font-medium text-slate-200 text-sm">Total Rec: {data.totalReceived} BTC</p>
                   </div>
                </div>
             </div>
         ) : (
             <div className="space-y-5">
                <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Data Pending</h4>
                <p className="text-sm text-slate-400 italic">Live querying for this specific blockchain data either rate-limited or requires a dedicated API Key. Please use the explorer link.</p>
             </div>
         )}

         {/* Explorer Tools */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Advanced Forensic Investigation</h4>
            
            <a 
               href={data.link} 
               target="_blank" 
               rel="noopener noreferrer"
               className="flex items-center justify-between p-4 bg-dark hover:bg-slate-800 transition-colors rounded-xl border border-slate-800/60 shadow-inner group"
            >
               <span className="text-slate-200 font-medium">{isEth ? 'View on Etherscan' : 'View on Blockchain Explorer'}</span>
               <ExternalLink className="w-5 h-5 text-slate-500 group-hover:text-accent" />
            </a>
         </div>
      </div>
    </motion.div>
  );
};
