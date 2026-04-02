export const fetchKeywordIntel = async (keyword) => {
  let wikiExtracts = [];
  let hnMentions = [];

  // Fetch Wikipedia
  try {
     const wikiRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exintro=true&explaintext=true&generator=search&gsrsearch=${encodeURIComponent(keyword)}&gsrlimit=2&format=json&origin=*`);
     if (wikiRes.ok) {
         const data = await wikiRes.json();
         if (data.query && data.query.pages) {
             wikiExtracts = Object.values(data.query.pages).map(p => ({
                 title: p.title,
                 extract: p.extract,
                 pageid: p.pageid
             }));
         }
     }
  } catch (e) {
     console.warn('Failed to fetch Wikipedia context');
  }

  // Fetch Hacker News
  try {
     const hnRes = await fetch(`https://hn.algolia.com/api/v1/search?query="${encodeURIComponent(keyword)}"&hitsPerPage=3`);
     if (hnRes.ok) {
         const hnData = await hnRes.json();
         hnMentions = hnData.hits.map(hit => ({
             title: hit.title || hit.story_title,
             author: hit.author,
             date: new Date(hit.created_at).toLocaleDateString(),
             url: hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
             points: hit.points
         }));
     }
  } catch (e) {
     console.warn('Failed to fetch HackerNews tech/sectuary chatter');
  }

  return {
    keyword,
    wikiExtracts,
    hnMentions,
    socialLinks: [
      { name: 'LinkedIn Search', url: `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(keyword)}` },
      { name: 'GitHub Search', url: `https://github.com/search?q=${encodeURIComponent(keyword)}&type=users` },
      { name: 'Twitter / X Search', url: `https://twitter.com/search?q=${encodeURIComponent(keyword)}&f=user` },
      { name: 'Facebook Search', url: `https://www.facebook.com/search/people/?q=${encodeURIComponent(keyword)}` },
    ],
    searchLinks: [
      { name: 'Google (Standard Search)', url: `https://www.google.com/search?q="${encodeURIComponent(keyword)}"` },
      { name: 'Google OSINT (Documents & PDFs)', url: `https://www.google.com/search?q=ext:pdf+OR+ext:doc+OR+ext:txt+"${encodeURIComponent(keyword)}"` },
      { name: 'DuckDuckGo Exact Match', url: `https://duckduckgo.com/?q="${encodeURIComponent(keyword)}"` },
      { name: 'Shodan Global Search', url: `https://www.shodan.io/search?query=${encodeURIComponent(keyword)}` },
    ]
  };
};
