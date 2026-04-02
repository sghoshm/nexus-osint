export const classifyInput = (input) => {
  const cleanInput = input.trim();

  // IPv4 Address
  const ipv4Regex = /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/;
  if (ipv4Regex.test(cleanInput)) return 'IP_ADDRESS';

  // Email Address
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(cleanInput)) return 'EMAIL';

  // Domain Name (basic)
  const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/;
  if (domainRegex.test(cleanInput) && !emailRegex.test(cleanInput)) return 'DOMAIN';

  // Phone Number (basic international/national)
  const phoneRegex = /^\+?[0-9\s\-()]{7,15}$/;
  if (phoneRegex.test(cleanInput) && cleanInput.length > 6) return 'PHONE';
  
  // Crypto check
  const btcRegex = /^(1[a-km-zA-HJ-NP-Z1-9]{25,34})|(3[a-km-zA-HJ-NP-Z1-9]{25,34})|(bc1[a-zA-HJ-NP-Z0-9]{39,59})$/;
  if (btcRegex.test(cleanInput)) return 'CRYPTO_BTC';

  const ethRegex = /^0x[a-fA-F0-9]{40}$/;
  if (ethRegex.test(cleanInput)) return 'CRYPTO_ETH';

  // Username
  const usernameRegex = /^[a-zA-Z0-9_.-]+$/;
  if (usernameRegex.test(cleanInput) && !domainRegex.test(cleanInput)) return 'USERNAME';

  return 'KEYWORD_SEARCH'; // Default fallback
};
