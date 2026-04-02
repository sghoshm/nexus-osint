import { useQuery } from '@tanstack/react-query';
import { fetchEmailIntel } from '../../services/email.service';
import { Mail, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

export const EmailCard = ({ email }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['email', email],
    queryFn: () => fetchEmailIntel(email),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <div className="p-8 text-center text-accent animate-pulse font-medium tracking-widest uppercase text-sm">Querying DNS & Domain Records...</div>;
  if (error) return <div className="p-6 m-4 text-danger bg-danger/10 rounded-xl border border-danger/20 flex items-center gap-3"><AlertTriangle className="w-5 h-5"/>{error.message}</div>;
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
           <Mail className="text-accent" /> 
           <a href={`mailto:${data.email}`} className="hover:text-accent transition-colors underline decoration-slate-600 underline-offset-4 cursor-pointer" title="Send Email">
             {data.email}
           </a>
         </h3>
         <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${data.deliverable ? 'bg-success/10 text-success border border-success/20' : 'bg-warning/10 text-warning border border-warning/20'}`}>
           {data.deliverable ? 'Mail Server Active' : 'No Mail Server'}
         </span>
      </div>
      
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
         {/* Status */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Status & Validity</h4>
            
            <div className="flex items-center gap-3 bg-dark/50 p-3 rounded-xl border border-slate-800/50">
               {data.deliverable ? <CheckCircle className="w-6 h-6 text-success" /> : <AlertTriangle className="w-6 h-6 text-warning" />}
               <div>
                 <p className="text-xs text-slate-500">Deliverability (MX Records)</p>
                 <p className="font-medium text-slate-200">{data.deliverable ? 'Active Mail Exchanger' : 'No MX Records / Invalid'}</p>
               </div>
            </div>

            <div className="flex items-center gap-3 bg-dark/50 p-3 rounded-xl border border-slate-800/50">
               {data.isDisposable ? <AlertTriangle className="w-6 h-6 text-danger" /> : <CheckCircle className="w-6 h-6 text-success" />}
               <div>
                 <p className="text-xs text-slate-500">Disposable/Temp Check</p>
                 <p className="font-medium text-slate-200">{data.isDisposable ? 'Temporary Email Detected' : 'Permanent Provider'}</p>
               </div>
            </div>
         </div>

         {/* Advanced Links */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">External Investigation Tools</h4>
            
            <div className="flex flex-col gap-3">
               <a 
                 href={`https://mxtoolbox.com/SuperTool.aspx?action=mx%3a${data.domain}`} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center justify-between p-3 bg-dark hover:bg-slate-800 transition-colors rounded-xl border border-slate-800/60 shadow-inner group"
               >
                 <span className="text-slate-300 font-medium">Verify MX Records (MXToolbox)</span>
                 <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-accent" />
               </a>
               
               <a 
                 href={`https://haveibeenpwned.com/account/${data.email}`} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="flex items-center justify-between p-3 bg-dark hover:bg-slate-800 transition-colors rounded-xl border border-slate-800/60 shadow-inner group"
               >
                 <span className="text-slate-300 font-medium">Check Breaches (HaveIBeenPwned)</span>
                 <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-accent" />
               </a>
            </div>
         </div>
      </div>
    </motion.div>
  );
};
