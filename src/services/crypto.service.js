export const fetchCryptoIntel = async (address, type) => {
  if (type === 'CRYPTO_BTC') {
      try {
         const res = await fetch(`https://blockchain.info/rawaddr/${address}?cors=true`);
         if (res.ok) {
             const data = await res.json();
             return {
                 address,
                 type,
                 balance: (data.final_balance / 100000000).toFixed(6),
                 totalReceived: (data.total_received / 100000000).toFixed(6),
                 totalTransactions: data.n_tx,
                 liveData: true,
                 link: `https://www.blockchain.com/explorer/addresses/btc/${address}`
             };
         }
      } catch (e) {
         console.warn('Failed to fetch from Blockchain.info', e);
      }
  }

  // Fallback for ETH or failed BTC
  return {
    address,
    type,
    balance: 'Requires API Key',
    totalTransactions: 'Requires API Key',
    liveData: false,
    link: type === 'CRYPTO_ETH' ? `https://etherscan.io/address/${address}` : `https://www.blockchain.com/explorer/addresses/btc/${address}`
  };
};
