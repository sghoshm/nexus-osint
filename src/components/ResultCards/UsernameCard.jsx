import { useQuery } from '@tanstack/react-query';
import { fetchUsernameIntel } from '../../services/username.service';
import { User, Activity, ExternalLink, ShieldCheck, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export const UsernameCard = ({ username }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['username', username],
    queryFn: () => fetchUsernameIntel(username),
    staleTime: 1000 * 60 * 5,
  });

  if (isLoading) return <div className="p-8 text-center text-accent animate-pulse font-medium tracking-widest uppercase text-sm">Querying OSINT APIs...</div>;
  if (error) return <div className="p-6 m-4 text-danger bg-danger/10 rounded-xl border border-danger/20 flex items-center gap-3"><ShieldCheck className="w-5 h-5"/>{error.message}</div>;
  if (!data) return null;

  const github = data.github;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-darker border border-slate-800/80 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] backdrop-blur-xl"
    >
      <div className="border-b border-slate-800 bg-dark/50 p-4 px-6 flex items-center justify-between">
         <h3 className="text-xl font-bold flex items-center gap-3 text-slate-100"><User className="text-accent" /> @{data.username}</h3>
         <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${github ? 'bg-success/10 text-success border border-success/20' : 'bg-slate-800 text-slate-400'}`}>
           {github ? 'GitHub Profile Found' : 'Profile Search'}
         </span>
      </div>
      
      <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
         {/* Found Developer Profile (GitHub) */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">GitHub Intelligence</h4>
            
            {github ? (
               <div className="bg-dark p-4 rounded-xl border border-slate-800/60 shadow-inner">
                  <div className="flex items-center gap-4 mb-4">
                     {github.avatar_url && <img src={github.avatar_url} alt="Avatar" className="w-12 h-12 rounded-full border border-slate-700" />}
                     <div>
                        <p className="font-bold text-slate-200 text-lg">{github.name || github.login}</p>
                        {github.location && <p className="text-xs text-slate-400">{github.location}</p>}
                     </div>
                  </div>
                  
                  {github.bio && <p className="text-sm text-slate-300 italic mb-4">"{github.bio}"</p>}
                  
                  <div className="grid grid-cols-2 gap-2 text-sm text-slate-300 mb-4">
                      <div className="bg-darker p-2 rounded border border-slate-800 flex justify-between">
                          <span className="text-slate-500">Repos:</span> <span className="font-bold text-accent">{github.public_repos}</span>
                      </div>
                      <div className="bg-darker p-2 rounded border border-slate-800 flex justify-between">
                          <span className="text-slate-500">Followers:</span> <span className="font-bold text-accent">{github.followers}</span>
                      </div>
                  </div>
                  
                  <a 
                     href={github.html_url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="w-full flex items-center justify-center gap-2 p-2 bg-slate-800 hover:bg-slate-700 transition-colors rounded-lg text-sm text-slate-200"
                  >
                      View Full GitHub Profile <ExternalLink className="w-4 h-4" />
                  </a>
               </div>
            ) : (
                <div className="p-4 bg-dark/50 border border-slate-800/50 rounded-xl text-slate-400 text-sm italic">
                    No matching public GitHub developer profile found for exactly "{data.username}".
                </div>
            )}
         </div>

         {/* Social Media Links (Manual Check) */}
         <div className="space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-slate-500 font-bold border-b border-slate-800 pb-2">Search Across Networks</h4>
            <p className="text-xs text-slate-500 mb-3">Client-side CORS restricts direct API access to most social platforms. Click the links below to manually query them in a new tab:</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
               {data.links.map((link, i) => (
                  <a 
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-dark hover:bg-slate-800 transition-colors border border-slate-800/60 rounded-xl flex items-center justify-between group"
                  >
                     <div className="flex items-center gap-3">
                        <Globe className="w-4 h-4 text-slate-500 group-hover:text-accent transition-colors" />
                        <span className="font-medium text-slate-300 group-hover:text-white transition-colors text-sm">{link.name}</span>
                     </div>
                     <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-accent transition-colors" />
                  </a>
               ))}
            </div>
         </div>
      </div>
    </motion.div>
  );
};
