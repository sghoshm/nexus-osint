import { useOsintStore } from '../../store/useOsintStore';
import { IPCard } from '../ResultCards/IPCard';
import { DomainCard } from '../ResultCards/DomainCard';
import { UsernameCard } from '../ResultCards/UsernameCard';
import { EmailCard } from '../ResultCards/EmailCard';
import { PhoneCard } from '../ResultCards/PhoneCard';
import { CryptoCard } from '../ResultCards/CryptoCard';
import { KeywordCard } from '../ResultCards/KeywordCard';
import { Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export const Dashboard = () => {
  const { query, queryType } = useOsintStore();

  if (!query) return null;

  const renderCard = () => {
    switch (queryType) {
      case 'IP_ADDRESS': return <IPCard ip={query} />;
      case 'DOMAIN': return <DomainCard domain={query} />;
      case 'USERNAME': return <UsernameCard username={query} />;
      case 'EMAIL': return <EmailCard email={query} />;
      case 'PHONE': return <PhoneCard phone={query} />;
      case 'CRYPTO_BTC': 
      case 'CRYPTO_ETH': return <CryptoCard address={query} type={queryType} />;
      case 'KEYWORD_SEARCH': return <KeywordCard keyword={query} />;
      default: return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 lg:py-32 bg-dark/40 border border-slate-800 border-dashed rounded-3xl backdrop-blur-sm shadow-xl"
          >
             <Zap className="w-12 h-12 text-slate-600 mb-6 drop-shadow-md" />
             <h3 className="text-2xl font-semibold text-slate-300 mb-2">Unrecognized Pattern</h3>
             <p className="text-slate-500 font-light max-w-md text-center">
               The intelligence module for <span className="font-bold text-slate-400">"{queryType}"</span> could not be automatically determined.
             </p>
        </motion.div>
      );
    }
  };

  return (
    <div className="w-full flex-1 mt-6">
      {renderCard()}
    </div>
  );
};
