
import React from 'react';
import type { GitHubRepo } from '../types';
import { StarIcon, RepoForkedIcon, LawIcon } from './icons/RepoIcons';

interface RepoListProps {
  repos: GitHubRepo[];
}

const RepoCard: React.FC<{ repo: GitHubRepo }> = ({ repo }) => (
  <div className="bg-gray-800 rounded-lg p-5 flex flex-col h-full hover:bg-gray-700/50 transition-colors duration-300 border border-gray-700">
    <div className="flex-grow">
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-lg font-semibold text-blue-400 hover:underline break-words"
      >
        {repo.name}
      </a>
      <p className="text-sm text-gray-400 mt-2 flex-grow min-h-[40px]">
        {repo.description || 'No description provided.'}
      </p>
    </div>
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-400">
      {repo.language && (
        <span className="flex items-center">
          <span className="w-3 h-3 rounded-full mr-1.5 bg-blue-400"></span>
          {repo.language}
        </span>
      )}
      <span className="flex items-center gap-1">
        <StarIcon className="w-4 h-4" />
        {repo.stargazers_count.toLocaleString()}
      </span>
      <span className="flex items-center gap-1">
        <RepoForkedIcon className="w-4 h-4" />
        {repo.forks_count.toLocaleString()}
      </span>
      {repo.license && (
        <span className="flex items-center gap-1" title={repo.license.name}>
          <LawIcon className="w-4 h-4" />
          {repo.license.spdx_id}
        </span>
      )}
    </div>
  </div>
);

export const RepoList: React.FC<RepoListProps> = ({ repos }) => {
  return (
    <div className="animate-fade-in">
      <h3 className="text-xl font-bold mb-4 text-gray-200">Recent Repositories</h3>
      {repos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {repos.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg p-6 text-center text-gray-400">
          <p>This user has no public repositories.</p>
        </div>
      )}
    </div>
  );
};
