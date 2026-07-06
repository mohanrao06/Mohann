/**
 * LeetCode stats service. LeetCode does not provide an official public API,
 * so we use a community endpoint (alpha-leetcode) when live mode is enabled.
 * Falls back to mock data if the request fails or live mode is off.
 *
 * If you have a preferred stats API, swap the URL below.
 */

const USE_LIVE =
  String(import.meta.env.VITE_USE_LIVE_API).toLowerCase() === 'true' &&
  Boolean(import.meta.env.VITE_LEETCODE_USERNAME);

const USERNAME = import.meta.env.VITE_LEETCODE_USERNAME || 'gedalamohanrao';

export async function getLeetCodeStats() {
  if (!USE_LIVE) {
    return {
      username: USERNAME,
      totalSolved: 600,
      easySolved: 200,
      mediumSolved: 320,
      hardSolved: 80,
      acceptanceRate: 68.5,
      ranking: 12000,
      profileUrl: `https://leetcode.com/${USERNAME}`,
    };
  }

  try {
    const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${USERNAME}`);
    if (!res.ok) throw new Error(`LeetCode request failed: ${res.status}`);
    const data = await res.json();
    return {
      username: USERNAME,
      totalSolved: data.totalSolved ?? 0,
      easySolved: data.easySolved ?? 0,
      mediumSolved: data.mediumSolved ?? 0,
      hardSolved: data.hardSolved ?? 0,
      acceptanceRate: data.acceptanceRate ?? 0,
      ranking: data.ranking ?? 0,
      profileUrl: `https://leetcode.com/${USERNAME}`,
    };
  } catch (err) {
    // Graceful fallback so the UI never breaks
    return {
      username: USERNAME,
      totalSolved: 0,
      easySolved: 0,
      mediumSolved: 0,
      hardSolved: 0,
      acceptanceRate: 0,
      ranking: 0,
      profileUrl: `https://leetcode.com/${USERNAME}`,
      error: err.message,
    };
  }
}
