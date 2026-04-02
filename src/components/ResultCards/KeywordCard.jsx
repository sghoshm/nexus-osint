import { useQuery } from '@tanstack/react-query';
import { fetchKeywordIntel } from '../../services/keyword.service';
import { Search, Flame, BookOpen, ExternalLink, Terminal, BrainCircuit, Activity, Users } from 'lucide-react';
import { motion } from 'framer-motion';

export const KeywordCard = ({ keyword }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['keyword', keyword],
    queryFn: () => fetchKeywordIntel(keyword),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <div className="p-8 text-center text-accent animate-pulse font-medium tracking-widest uppercase text-sm">Deep Scanning Intelligence Networks...</div>;
  if (error) return <div className="p-6 m-4 text-danger bg-danger/10 rounded-xl border border-danger/20 flex items-center gap-3"><Flame className="w-5 h-5"/>{error.message}</div>;
  if (!data) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-darker border border-slate-800/80 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
    >
      <div className="border-b border-slate-800 bg-dark/50 p-4 px-6 flex items-center justify-between">
         <h3 className="text-xl font-bold flex items-center gap-3 text-slate-100">
           <Search className="text-accent" /> "{data.keyword}"
         </h3>
         <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-accent/10 text-accent border border-accent/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]`}>
           Deep Target Context
         </span>
      </div>
      
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {/* Encyclopedic Context */}
         <div className="space-y-5 lg:col-span-2">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2 flex items-center gap-2">
                <BrainCircuit className="w-4 h-4 text-accent" /> Historical / Mainstream Context
            </h4>
            
            {data.wikiExtracts.length > 0 ? (
               <div className="grid grid-cols-1 gap-4">
                   {data.wikiExtracts.map((result, idx) => (
                       <div key={idx} className="p-5 bg-dark rounded-xl border border-slate-800/60 shadow-inner">
                           <h5 className="font-bold text-slate-200 text-lg mb-2 flex items-center gap-2">
                               <BookOpen className="w-4 h-4 text-accent" /> {result.title}
                           </h5>
                           <p className="text-sm text-slate-300 leading-relaxed max-h-[150px] overflow-y-auto custom-scrollbar pr-2">{result.extract}</p>
                           <a href={`https://en.wikipedia.org/?curid=${result.pageid}`} target="_blank" rel="noopener noreferrer" className="text-xs text-accent font-medium hover:underline mt-3 inline-flex items-center gap-1">
                               Read Full Global Dossier <ExternalLink className="w-3 h-3"/>
                           </a>
                       </div>
                   ))}
               </div>
            ) : (
                <div className="p-5 bg-dark/50 border border-slate-800/50 rounded-xl text-slate-400 text-sm italic">
                    No open-source encyclopedic baseline found for exactly "{data.keyword}". Entity may be obscure, a private individual, or not historically indexed.
                </div>
            )}

            {/* Social Network Pivots (For Individuals/Entities) */}
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2 pt-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-accent" /> Identity & Social Discovery
            </h4>
            <div className="grid grid-cols-2 gap-3">
               {data.socialLinks.map((link, i) => (
                   <a 
                     key={i}
                     href={link.url}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex items-center justify-between p-3 bg-dark hover:bg-slate-800 transition-colors rounded-lg border border-slate-800/50 shadow-inner group"
                   >
                     <span className="text-slate-300 text-xs font-medium">{link.name}</span>
                     <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-accent transition-colors" />
                   </a>
               ))}
            </div>
         </div>

         <div className="space-y-8">
             {/* Open Web & Darknet Chatter (HackerNews proxy) */}
             <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2 flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-accent" /> InfoSec / Tech Chatter
                </h4>
                
                {data.hnMentions.length > 0 ? (
                    <div className="flex flex-col gap-3">
                        {data.hnMentions.map((mention, i) => (
                            <a 
                                key={i}
                                href={mention.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block p-3 bg-dark hover:bg-slate-800 transition-colors rounded-xl border border-slate-800/60 shadow-inner group"
                            >
                                <p className="text-sm font-semibold text-slate-200 mb-1 group-hover:text-accent transition-colors line-clamp-2">{mention.title}</p>
                                <div className="flex justify-between items-center text-xs text-slate-500">
                                    <span>by {mention.author}</span>
                                    <span className="flex items-center gap-1"><Activity className="w-3 h-3 text-success"/> {mention.date}</span>
                                </div>
                            </a>
                        ))}
                    </div>
                ) : (
                    <div className="p-3 bg-dark/50 border border-slate-800/50 rounded-xl text-slate-400 text-xs italic">
                        No recent activity in major tech/security sectors.
                    </div>
                )}
             </div>

             {/* External Advanced Search Tools */}
             <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Web / Document Pivots</h4>
                
                <div className="flex flex-col gap-2">
                   {data.searchLinks.map((link, i) => (
                       <a 
                         key={i}
                         href={link.url}
                         target="_blank"
                         rel="noopener noreferrer"
                         className="flex items-center justify-between p-3 bg-dark hover:bg-slate-800 transition-colors rounded-lg border border-slate-800/50 shadow-inner group"
                       >
                         <span className="text-slate-300 text-sm font-medium">{link.name}</span>
                         <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-accent transition-colors" />
                       </a>
                   ))}
                </div>
             </div>
         </div>
      </div>
    </motion.div>
  );
};
