import { useQuery } from '@tanstack/react-query';
import { fetchIpIntel } from '../../services/ip.service';
import { MapPin, Globe, Network, ServerCrash, CheckCircle, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export const IPCard = ({ ip }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['ip', ip],
    queryFn: () => fetchIpIntel(ip),
    staleTime: 1000 * 60 * 5, // 5 min cache
  });

  if (isLoading) return <div className="p-8 text-center text-accent animate-pulse font-medium tracking-widest uppercase text-sm">Tracing IP routing...</div>;
  if (error) return <div className="p-6 m-4 text-danger bg-danger/10 rounded-xl border border-danger/20 flex items-center gap-3"><ServerCrash className="w-5 h-5"/>{error.message}</div>;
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
           <Network className="text-accent" /> 
           <a href={`https://www.shodan.io/host/${data.ip}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors underline decoration-slate-600 underline-offset-4 cursor-pointer" title="View on Shodan">
             {data.ip}
           </a>
         </h3>
         <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${data.success ? 'bg-success/10 text-success border border-success/20 shadow-[0_0_15px_rgba(34,197,94,0.2)]' : 'bg-danger/10 text-danger border border-danger/20'}`}>
           {data.type || 'IPv4'}
         </span>
      </div>
      
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         {/* Location Data */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Geolocation</h4>
            
            <div className="flex items-center gap-4">
               <div className="p-3 bg-dark rounded-xl border border-slate-800/60 shadow-inner"><MapPin className="text-accent w-5 h-5" /></div>
               <div>
                  <p className="text-xs text-slate-500 mb-0.5">City / Region</p>
                  <p className="font-medium text-slate-200">{data.city || 'Unknown'}, {data.region || 'Unknown'}</p>
               </div>
            </div>

            <div className="flex items-center gap-4">
               <div className="p-3 bg-dark rounded-xl border border-slate-800/60 shadow-inner"><Globe className="text-accent w-5 h-5" /></div>
               <div>
                  <p className="text-xs text-slate-500 mb-0.5">Country</p>
                  <p className="font-medium text-slate-200">{data.country || 'Unknown'} {data.flag ? data.flag.emoji : ''}</p>
               </div>
            </div>
         </div>

         {/* Network & ISP */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Network Layer</h4>
            
            <div>
               <p className="text-xs text-slate-500 mb-1">ISP Provider</p>
               <p className="font-medium text-slate-200 bg-dark p-2 rounded-lg border border-slate-800/50">{data.connection?.isp || 'Unknown ISP'}</p>
            </div>
            <div>
               <p className="text-xs text-slate-500 mb-1">ASN / Organization</p>
               <p className="font-medium text-slate-200 bg-dark p-2 rounded-lg border border-slate-800/50">{data.connection?.asn ? `AS${data.connection.asn}` : ''} - {data.connection?.org || 'Unknown Org'}</p>
            </div>
         </div>

         {/* Security Threat Checks */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Security Flags</h4>
            
            <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3 bg-dark/50 p-3 rounded-xl border border-slate-800/50">
               {data.security?.is_vpn ? <ShieldAlert className="w-6 h-6 text-danger" /> : <CheckCircle className="w-6 h-6 text-success" />}
               <div>
                 <p className="text-xs text-slate-500">VPN / Proxy Detection</p>
                 <p className="font-medium text-slate-200">{data.security?.is_vpn || data.security?.is_proxy ? 'Anonymizer Detected' : 'Clean IP'}</p>
               </div>
            </motion.div>
         </div>
      </div>
    </motion.div>
  );
};
