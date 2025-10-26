
import React from 'react';
import type { GitHubUser } from '../types';

interface GitHubProfileCardProps {
  user: GitHubUser;
}

const StatItem: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="text-center">
        <span className="text-xl font-bold text-white block">{value.toLocaleString()}</span>
        <span className="text-xs text-gray-400">{label}</span>
    </div>
);

export const GitHubProfileCard: React.FC<GitHubProfileCardProps> = ({ user }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-6 h-full flex flex-col animate-fade-in">
      <div className="flex flex-col items-center">
        <img
          src={user.avatar_url}
          alt={`${user.login}'s avatar`}
          className="w-28 h-28 rounded-full border-4 border-gray-700 mb-4"
        />
        <h2 className="text-2xl font-bold text-white">{user.name || user.login}</h2>
        <a href={user.html_url} target="_blank" rel="noopener noreferrer" className="text-lg text-blue-400 hover:underline">
          @{user.login}
        </a>
      </div>

      <p className="text-gray-300 mt-4 text-center text-sm">{user.bio || 'No bio available.'}</p>

      <div className="mt-6 pt-6 border-t border-gray-700 grid grid-cols-3 gap-4">
        <StatItem value={user.public_repos} label="Repositories" />
        <StatItem value={user.followers} label="Followers" />
        <StatItem value={user.following} label="Following" />
      </div>

      <div className="mt-auto pt-6 flex justify-center">
        <a 
          href={user.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-md text-center transition-colors duration-300"
        >
          View Profile on GitHub
        </a>
      </div>
    </div>
  );
};
