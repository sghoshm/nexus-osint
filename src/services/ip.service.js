export const fetchIpIntel = async (ip) => {
  // Handle Private/Local IP ranges gracefully
  const privateIPRegex = /^(?:10\.|172\.(?:1[6-9]|2[0-9]|3[0-1])\.|192\.168\.|127\.)/;
  if (privateIPRegex.test(ip)) {
     return {
        ip,
        success: true,
        type: 'IPv4 (Private)',
        city: 'Local Network',
        region: 'Local Network',
        country: 'Local Network',
        flag: { emoji: '🔒' },
        connection: {
           isp: 'Local Area Network',
           org: 'Private Infrastructure',
           asn: null
        },
        security: {
           is_vpn: false,
           is_proxy: false
        }
     };
  }

  const response = await fetch(`https://ipwho.is/${ip}`);
  if (!response.ok) throw new Error('API Rate Limit or Connection Error');
  
  const data = await response.json();
  if (!data.success) {
    throw new Error(data.message || 'Invalid IP format or Private IP');
  }
  return data;
};
