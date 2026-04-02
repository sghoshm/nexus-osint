export const fetchUsernameIntel = async (username) => {
  let githubData = null;
  
  try {
     const res = await fetch(`https://api.github.com/users/${username}`);
     if (res.ok) {
         githubData = await res.json();
     }
  } catch (e) {
     console.warn('Failed to fetch from GitHub API', e);
  }

  return {
    username,
    github: githubData,
    links: [
       { name: 'Twitter / X', url: `https://twitter.com/${username}` },
       { name: 'Reddit', url: `https://reddit.com/user/${username}` },
       { name: 'Instagram', url: `https://instagram.com/${username}` },
       { name: 'LinkedIn', url: `https://linkedin.com/in/${username}` },
       { name: 'Medium', url: `https://medium.com/@${username}` }
    ]
  };
};
