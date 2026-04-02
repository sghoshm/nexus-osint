export const fetchDomainIntel = async (domain) => {
  let whois = null;
  let dns = { A: [], MX: [], TXT: [] };

  // Fetch WHOIS
  try {
     const res1 = await fetch(`https://networkcalc.com/api/dns/whois/${domain}`);
     if (res1.ok) {
         const data = await res1.json();
         if (data.status === 'OK' && data.whois) {
             whois = data.whois;
         }
     }
  } catch (e) {
     console.warn('WHOIS fetch failed', e);
  }

  // Fetch DNS Records from Google DNS
  try {
     const types = ['A', 'MX', 'TXT'];
     const fetchType = async (type) => {
         const res = await fetch(`https://dns.google/resolve?name=${domain}&type=${type}`);
         if (res.ok) {
             const data = await res.json();
             return (data.Answer || []).map(a => a.data);
         }
         return [];
     };

     const [aRecs, mxRecs, txtRecs] = await Promise.all([
         fetchType('A'),
         fetchType('MX'),
         fetchType('TXT')
     ]);

     dns = { A: aRecs, MX: mxRecs, TXT: txtRecs };
  } catch (e) {
     console.warn('DNS fetch failed', e);
  }

  // If both failed completely
  if (!whois && dns.A.length === 0) {
      throw new Error(`Domain ${domain} unreachable or strictly protected.`);
  }

  return { domain, whois, dns };
};
