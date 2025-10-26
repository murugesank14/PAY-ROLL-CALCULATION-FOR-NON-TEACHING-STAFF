
import React, { useState, useCallback } from 'react';
import { fetchGitHubProfile } from './services/githubService';
import type { GitHubUser, GitHubRepo } from './types';
import { GitHubProfileCard } from './components/GitHubProfileCard';
import { RepoList } from './components/RepoList';
import { Spinner } from './components/Spinner';
import { GitHubIcon } from './components/icons/GitHubIcon';

interface ProfileData {
  user: GitHubUser;
  repos: GitHubRepo[];
}

const App: React.FC = () => {
  const [username, setUsername] = useState<string>('');
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!username.trim()) {
      setError('Please enter a GitHub username.');
      return;
    }

    setLoading(true);
    setError(null);
    setProfileData(null);

    try {
      const data = await fetchGitHubProfile(username);
      setProfileData(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      setProfileData(null);
    } finally {
      setLoading(false);
    }
  }, [username]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 md:p-8 transition-all duration-300">
      <div className="w-full max-w-4xl mx-auto">
        <header className="flex flex-col items-center text-center mb-8">
          <GitHubIcon className="w-12 h-12 text-white mb-3" />
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight max-w-2xl">
            PAY-ROLL-CALCULATION-FOR-NON-TEACHING-STAFF
          </h1>
        </header>

        <main>
          <div className="bg-gray-800 p-6 rounded-lg shadow-2xl mb-8">
            <form onSubmit={handleSearch}>
              <label htmlFor="github-username" className="block text-sm font-medium text-gray-300 mb-2">
                GitHub Username
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  id="github-username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g., torvalds"
                  className="flex-grow bg-gray-700 border border-gray-600 text-white placeholder-gray-400 rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-semibold py-2 px-6 rounded-md flex items-center justify-center transition-all duration-300"
                >
                  {loading ? <Spinner /> : 'Link Account'}
                </button>
              </div>
            </form>
          </div>

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative text-center" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {!loading && !error && !profileData && (
              <div className="text-center py-10 px-4">
                  <h2 className="text-2xl font-semibold text-gray-300">Welcome!</h2>
                  <p className="mt-2 text-gray-400">Enter a GitHub username above to get started.</p>
              </div>
          )}

          {profileData && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <GitHubProfileCard user={profileData.user} />
              </div>
              <div className="lg:col-span-2">
                <RepoList repos={profileData.repos} />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
