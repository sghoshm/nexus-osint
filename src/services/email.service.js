export const fetchEmailIntel = async (email) => {
  const domain = email.split('@')[1];
  if (!domain) throw new Error('Invalid email format');

  let isDisposable = false;
  try {
     const debounceRes = await fetch(`https://disposable.debounce.io/?email=${email}`);
     if (debounceRes.ok) {
         const debounceData = await debounceRes.json();
         isDisposable = debounceData.disposable === 'true';
     }
  } catch (e) {
     console.warn('Failed to check disposable API', e);
  }

  let hasMxRecords = false;
  try {
     const dnsRes = await fetch(`https://dns.google/resolve?name=${domain}&type=MX`);
     if (dnsRes.ok) {
         const dnsData = await dnsRes.json();
         hasMxRecords = !!(dnsData.Answer && dnsData.Answer.length > 0);
     }
  } catch (e) {
     console.warn('Failed to check MX records', e);
  }

  return {
    email,
    domain,
    isDisposable,
    deliverable: hasMxRecords,
  };
};
