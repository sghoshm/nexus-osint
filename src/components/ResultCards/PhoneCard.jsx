import { useQuery } from '@tanstack/react-query';
import { fetchPhoneIntel } from '../../services/phone.service';
import { Phone, ExternalLink, ShieldAlert, CheckCircle, Smartphone, Globe, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

export const PhoneCard = ({ phone }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['phone', phone],
    queryFn: () => fetchPhoneIntel(phone),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <div className="p-8 text-center text-accent animate-pulse font-medium tracking-widest uppercase text-sm">Parsing Telecom Standards...</div>;
  if (error) return <div className="p-6 m-4 text-danger bg-danger/10 rounded-xl border border-danger/20 flex items-center gap-3"><ShieldAlert className="w-5 h-5"/>{error.message}</div>;
  if (!data) return null;

  const parsed = data.parsed;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-darker border border-slate-800/80 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
    >
      <div className="border-b border-slate-800 bg-dark/50 p-4 px-6 flex items-center justify-between">
         <h3 className="text-xl font-bold flex items-center gap-3 text-slate-100">
           <Phone className="text-accent" /> 
           <a href={`tel:${data.cleanPhone}`} className="hover:text-accent transition-colors underline decoration-slate-600 underline-offset-4 cursor-pointer" title="Dial Number">
             {data.phone}
           </a>
         </h3>
         
         <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${parsed?.isValid ? 'bg-success/10 text-success border border-success/20' : 'bg-danger/10 text-danger border border-danger/20'}`}>
           {parsed?.isValid ? 'Valid Telephony Vector' : 'Invalid / Parse Error'}
         </span>
      </div>
      
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
         {/* Parsed Telephony Intel */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2 flex items-center gap-2">
                <Radio className="w-4 h-4 text-accent" /> Deep Metadata Parsing
            </h4>
            
            {parsed?.isValid ? (
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4 p-4 bg-dark rounded-xl border border-slate-800/60 shadow-inner">
                        <Globe className="w-6 h-6 text-accent" />
                        <div>
                            <p className="text-xs text-slate-500">Origin Region (ISO-3166)</p>
                            <p className="font-bold text-slate-200 text-lg">{parsed.country}</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4 p-4 bg-dark rounded-xl border border-slate-800/60 shadow-inner">
                        <Smartphone className="w-6 h-6 text-accent" />
                        <div>
                            <p className="text-xs text-slate-500">Line Type Registration</p>
                            <p className="font-bold text-slate-200 text-lg">{parsed.type}</p>
                        </div>
                    </div>

                    <div className="p-4 bg-dark/50 rounded-xl border border-slate-800/50">
                        <p className="text-xs text-slate-500 mb-2">Standardized Formats</p>
                        <div className="grid grid-cols-2 gap-2 text-sm text-slate-300">
                           <span className="font-mono bg-dark px-2 py-1 rounded truncate">NAT: {parsed.nationalFormat}</span>
                           <span className="font-mono bg-dark px-2 py-1 rounded truncate">INT: {parsed.internationalFormat}</span>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="p-5 bg-danger/10 border border-danger/20 rounded-xl flex items-start gap-3">
                    <ShieldAlert className="w-5 h-5 text-danger flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-bold text-danger mb-1">Parsing Failed</p>
                        <p className="text-sm text-danger/80">{parsed?.error || 'Number format does not match recognized global telecom standards.'}</p>
                    </div>
                </div>
            )}
         </div>

         {/* External Repos */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Carrier & Threat Lookup</h4>
            <p className="text-sm text-slate-400 mb-4">Deep carrier routing and fraud/scam databases are restricted behind authenticated gateways. Pivot your search using these dedicated intel databases:</p>
            
            <div className="flex flex-col gap-3">
               {data.links.map((link, i) => (
                   <a 
                     key={i}
                     href={link.url}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex items-center justify-between p-3 bg-dark hover:bg-slate-800 transition-colors rounded-xl border border-slate-800/60 shadow-inner group"
                   >
                     <span className="text-slate-300 font-medium font-sm">{link.name}</span>
                     <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-accent transition-colors" />
                   </a>
               ))}
            </div>
         </div>
      </div>
    </motion.div>
  );
};
