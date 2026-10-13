import React from 'react';
import { FilterOptions } from '../types';

interface Props {
  options: FilterOptions;
  onUpdate: (options: FilterOptions) => void;
}

export default function FilterSection({ options, onUpdate }: Props) {
  const update = (key: keyof FilterOptions, value: string | boolean) => {
    onUpdate({ ...options, [key]: value });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span>🔍</span> Filters & Update Options
        </h2>
        <p className="text-gray-400 text-sm">
          Filter which posts to download and configure update behavior.
        </p>
      </div>

      {/* Update Options */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Update Behavior
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            onClick={() => update('fastUpdate', !options.fastUpdate)}
            className={`p-4 rounded-xl border cursor-pointer transition-all duration-200
              ${options.fastUpdate
                ? 'bg-purple-600/10 border-purple-500/40'
                : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600/50'
              }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-white">Fast Update</span>
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
                ${options.fastUpdate ? 'bg-purple-600 border-purple-500' : 'border-gray-600'}`}>
                {options.fastUpdate && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
            <p className="text-xs text-gray-500">Stop at first already-downloaded picture</p>
            <code className="text-[10px] text-purple-400/70 font-mono mt-1 block">--fast-update</code>
          </div>

          <div
            onClick={() => update('latestStamps', !options.latestStamps)}
            className={`p-4 rounded-xl border cursor-pointer transition-all duration-200
              ${options.latestStamps
                ? 'bg-purple-600/10 border-purple-500/40'
                : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600/50'
              }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-white">Latest Stamps</span>
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
                ${options.latestStamps ? 'bg-purple-600 border-purple-500' : 'border-gray-600'}`}>
                {options.latestStamps && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
            <p className="text-xs text-gray-500">Store last download time, fetch only newer media</p>
            <code className="text-[10px] text-purple-400/70 font-mono mt-1 block">--latest-stamps</code>
          </div>
        </div>

        {options.latestStamps && (
          <div className="mt-3">
            <input
              type="text"
              value={options.latestStampsFile}
              onChange={(e) => update('latestStampsFile', e.target.value)}
              placeholder="Optional: custom stamps file path"
              className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
            />
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Post Filters
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Post Filter
              <span className="text-gray-500 font-normal ml-2">--post-filter</span>
            </label>
            <input
              type="text"
              value={options.postFilter}
              onChange={(e) => update('postFilter', e.target.value)}
              placeholder='e.g., "date_utc <= datetime(2023, 1, 1)" or "likes > 100"'
              className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm font-mono"
            />
            <p className="text-xs text-gray-500 mt-1">Python boolean expression. Variables: owner_username, date_utc, is_video, likes, comments, viewer_has_liked, caption_hashtags, caption_mentions</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Story Item Filter
              <span className="text-gray-500 font-normal ml-2">--storyitem-filter</span>
            </label>
            <input
              type="text"
              value={options.storyitemFilter}
              onChange={(e) => update('storyitemFilter', e.target.value)}
              placeholder='e.g., "not is_video" or "date_utc >= datetime(2023, 6, 1)"'
              className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm font-mono"
            />
            <p className="text-xs text-gray-500 mt-1">Python boolean expression for story items</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">
              Count Limit
              <span className="text-gray-500 font-normal ml-2">--count</span>
            </label>
            <input
              type="text"
              value={options.count}
              onChange={(e) => update('count', e.target.value)}
              placeholder="e.g., 50"
              className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
            />
            <p className="text-xs text-gray-500 mt-1">Maximum number of posts to download (applies to hashtags, locations, feed, saved)</p>
          </div>
        </div>
      </div>

      {/* Filter Examples */}
      <div className="p-4 rounded-xl bg-gray-700/30 border border-gray-600/30">
        <h4 className="text-sm font-medium text-gray-300 mb-2">📝 Filter Examples</h4>
        <div className="space-y-1.5">
          {[
            { label: 'Only images (no videos)', code: 'not is_video' },
            { label: 'Posts with more than 100 likes', code: 'likes > 100' },
            { label: 'Posts before a date', code: 'date_utc <= datetime(2023, 5, 31)' },
            { label: 'Posts with specific hashtag', code: "'cute' in caption_hashtags" },
            { label: 'Posts you liked', code: 'viewer_has_liked' },
          ].map((example, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <span className="text-gray-500 min-w-[180px]">{example.label}:</span>
              <code className="text-purple-300 font-mono">{example.code}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
