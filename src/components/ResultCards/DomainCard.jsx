import { useQuery } from '@tanstack/react-query';
import { fetchDomainIntel } from '../../services/domain.service';
import { Globe, Calendar, Building, Server, BookOpen, ExternalLink, ShieldCheck, AlignLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const DomainCard = ({ domain }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['domain', domain],
    queryFn: () => fetchDomainIntel(domain),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <div className="p-8 text-center text-accent animate-pulse font-medium tracking-widest uppercase text-sm">Querying DNS & Registries...</div>;
  if (error) return <div className="p-6 m-4 text-danger bg-danger/10 rounded-xl border border-danger/20 flex items-center gap-3"><Server className="w-5 h-5"/>{error.message}</div>;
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
             <Globe className="text-accent" /> 
             <a href={`http://${data.domain}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors underline decoration-slate-600 underline-offset-4 cursor-pointer" title="Visit Site">
                 {data.domain}
             </a>
         </h3>
         <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest bg-accent/10 text-accent border border-accent/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
           Domain Intel
         </span>
      </div>
      
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {/* Live DNS Data (Actionable) */}
         <div className="space-y-5 lg:col-span-2">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">DNS Records (Live Google DNS)</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-dark rounded-xl border border-slate-800/60 shadow-inner">
                    <h5 className="font-bold text-slate-200 mb-2 flex items-center gap-2"><Server className="w-4 h-4 text-accent" /> A Records (IPs)</h5>
                    {data.dns.A.length > 0 ? (
                        <div className="flex flex-col gap-1">
                            {data.dns.A.map((ip, i) => (
                                <span key={i} className="font-mono text-sm text-slate-300">{ip}</span>
                            ))}
                        </div>
                    ) : <span className="text-sm text-slate-500 italic">No A records</span>}
                </div>
                
                <div className="p-4 bg-dark rounded-xl border border-slate-800/60 shadow-inner">
                    <h5 className="font-bold text-slate-200 mb-2 flex items-center gap-2"><AlignLeft className="w-4 h-4 text-accent" /> MX Records (Mail)</h5>
                    {data.dns.MX.length > 0 ? (
                        <div className="flex flex-col gap-1">
                            {data.dns.MX.map((mx, i) => (
                                <span key={i} className="font-mono text-sm text-slate-300 truncate max-w-full">{mx}</span>
                            ))}
                        </div>
                    ) : <span className="text-sm text-slate-500 italic">No MX records</span>}
                </div>

                <div className="p-4 bg-dark rounded-xl border border-slate-800/60 shadow-inner sm:col-span-2">
                    <h5 className="font-bold text-slate-200 mb-2 flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-accent" /> TXT Records (Security Policies)</h5>
                    {data.dns.TXT.length > 0 ? (
                        <div className="flex flex-col gap-1 max-h-32 overflow-y-auto pr-2 custom-scrollbar">
                            {data.dns.TXT.map((txt, i) => (
                                <span key={i} className="font-mono text-xs text-slate-300 break-all">{txt}</span>
                            ))}
                        </div>
                    ) : <span className="text-sm text-slate-500 italic">No TXT records</span>}
                </div>
            </div>
         </div>

         {/* WHOIS Information */}
         <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold">WHOIS Registry</h4>
                <a href={`https://whois.domaintools.com/${data.domain}`} target="_blank" rel="noopener noreferrer" className="text-xs text-accent hover:underline flex items-center gap-1">
                    Advanced Tool <ExternalLink className="w-3 h-3" />
                </a>
            </div>
            
            {data.whois ? (
                <div className="flex flex-col gap-4">
                    <div className="bg-dark/50 p-3 rounded border border-slate-800/50">
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-2"><Calendar className="w-3 h-3" /> Creation Date</p>
                        <p className="font-medium text-slate-200">{data.whois.created_date ? new Date(data.whois.created_date).toLocaleString() : 'Redacted'}</p>
                    </div>
                    
                    <div className="bg-dark/50 p-3 rounded border border-slate-800/50">
                        <p className="text-xs text-slate-500 mb-1 flex items-center gap-2"><Building className="w-3 h-3" /> Registrar</p>
                        <p className="font-medium text-slate-200 truncate" title={data.whois.registrar_name}>{data.whois.registrar_name || 'Redacted'}</p>
                    </div>
                    
                    {data.whois.name_servers && data.whois.name_servers.length > 0 && (
                        <div className="bg-dark/50 p-3 rounded border border-slate-800/50">
                            <p className="text-xs text-slate-500 mb-1 flex items-center gap-2"><Globe className="w-3 h-3" /> Name Servers</p>
                            <div className="flex flex-col gap-1">
                                {data.whois.name_servers.slice(0, 3).map((ns, i) => (
                                    <span key={i} className="text-xs text-slate-300 font-mono translate">{ns}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            ) : (
                <div className="p-4 bg-dark/50 border border-slate-800/50 rounded-xl text-slate-400 text-sm italic">
                    WHOIS data unavailable or heavily redacted.
                </div>
            )}
         </div>
      </div>
    </motion.div>
  );
};
