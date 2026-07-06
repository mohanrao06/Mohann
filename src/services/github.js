/**
 * GitHub service. Fetches live data when VITE_USE_LIVE_API=true and a username is set,
 * otherwise returns mock data — so the site always renders.
 */

const GITHUB_API = 'https://api.github.com';

const USE_LIVE =
  String(import.meta.env.VITE_USE_LIVE_API).toLowerCase() === 'true' &&
  Boolean(import.meta.env.VITE_GITHUB_USERNAME);

const USERNAME = import.meta.env.VITE_GITHUB_USERNAME || 'gedalamohanrao';

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`GitHub request failed: ${res.status}`);
  return res.json();
}

export async function getGitHubStats() {
  if (!USE_LIVE) {
    return {
      username: USERNAME,
      publicRepos: 42,
      followers: 120,
      following: 38,
      stars: 256,
      // mock avatar / bio
      avatarUrl: '',
      bio: 'Placeholder GitHub profile. Set VITE_USE_LIVE_API=true and VITE_GITHUB_USERNAME to load real data.',
      profileUrl: `https://github.com/${USERNAME}`,
    };
  }

  const [user, repos] = await Promise.all([
    fetchJson(`${GITHUB_API}/users/${USERNAME}`),
    fetchJson(`${GITHUB_API}/users/${USERNAME}/repos?per_page=100&sort=updated`),
  ]);

  const stars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
  return {
    username: user.login,
    publicRepos: user.public_repos,
    followers: user.followers,
    following: user.following,
    stars,
    avatarUrl: user.avatar_url,
    bio: user.bio,
    profileUrl: user.html_url,
  };
}
