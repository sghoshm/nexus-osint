import { parsePhoneNumberWithError } from 'libphonenumber-js/max';

export const fetchPhoneIntel = async (phone) => {
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  
  let parsedData = null;
  
  try {
     const phoneNumber = parsePhoneNumberWithError(phone);
     parsedData = {
         isValid: phoneNumber.isValid(),
         country: phoneNumber.country || 'Unknown',
         type: phoneNumber.getType() || 'UNKNOWN',
         nationalFormat: phoneNumber.formatNational(),
         internationalFormat: phoneNumber.formatInternational(),
         uri: phoneNumber.getURI()
     };
  } catch (error) {
     // If it fails to parse completely
     parsedData = {
         isValid: false,
         error: error.message
     };
  }
  
  return {
    phone,
    cleanPhone,
    parsed: parsedData,
    links: [
       { name: 'Truecaller Search', url: `https://www.truecaller.com/search/global/${cleanPhone}` },
       { name: 'NumLookup Database', url: `https://www.numlookup.com/phone_info/${cleanPhone}` },
       { name: 'Sync.me Scammer DB', url: `https://sync.me/search/?number=${cleanPhone}` }
    ]
  };
};
