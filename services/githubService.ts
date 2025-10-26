
import type { GitHubUser, GitHubRepo } from '../types';

const API_BASE_URL = 'https://api.github.com';

export const fetchGitHubProfile = async (username: string): Promise<{ user: GitHubUser; repos: GitHubRepo[] }> => {
  if (!username) {
    throw new Error('Username is required.');
  }

  const userPromise = fetch(`${API_BASE_URL}/users/${username}`);
  const reposPromise = fetch(`${API_BASE_URL}/users/${username}/repos?sort=updated&direction=desc&per_page=6`);

  const [userResponse, reposResponse] = await Promise.all([userPromise, reposPromise]);

  if (userResponse.status === 404) {
    throw new Error(`User '${username}' not found.`);
  }

  if (!userResponse.ok) {
    const errorData = await userResponse.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch user data. Status: ${userResponse.status}`);
  }

  if (!reposResponse.ok) {
    const errorData = await reposResponse.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch repositories. Status: ${reposResponse.status}`);
  }

  const user: GitHubUser = await userResponse.json();
  const repos: GitHubRepo[] = await reposResponse.json();

  return { user, repos };
};
