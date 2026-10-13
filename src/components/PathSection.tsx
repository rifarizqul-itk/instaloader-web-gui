import React from 'react';
import { PathOptions } from '../types';

interface Props {
  options: PathOptions;
  onUpdate: (options: PathOptions) => void;
}

export default function PathSection({ options, onUpdate }: Props) {
  const update = (key: keyof PathOptions, value: string | boolean) => {
    onUpdate({ ...options, [key]: value });
  };

  const tokens = [
    { token: '{target}', description: 'Target name (profile, #hashtag, etc.)' },
    { token: '{profile}', description: 'Owner profile username' },
    { token: '{owner_id}', description: 'Unique integer ID of owner' },
    { token: '{shortcode}', description: 'Post shortcode/identifier' },
    { token: '{mediaid}', description: 'Integer representation of shortcode' },
    { token: '{filename}', description: "Instagram's internal filename" },
    { token: '{date_utc}', description: 'Creation time in UTC (supports strftime formatting)' },
    { token: '{typename}', description: 'Type of media (GraphImage, GraphStoryVideo, etc.)' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span>📁</span> Path & Filename Configuration
        </h2>
        <p className="text-gray-400 text-sm">
          Customize where and how downloaded files are stored.
        </p>
      </div>

      <div className="space-y-5 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Directory Name Pattern
            <span className="text-gray-500 font-normal ml-2">--dirname-pattern</span>
          </label>
          <input
            type="text"
            value={options.dirnamePattern}
            onChange={(e) => update('dirnamePattern', e.target.value)}
            placeholder="{target} (default)"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm font-mono"
          />
          <p className="text-xs text-gray-500 mt-1">Name of directory where posts are stored. Default: <code className="text-purple-400">{'{target}'}</code></p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Filename Pattern
            <span className="text-gray-500 font-normal ml-2">--filename-pattern</span>
          </label>
          <input
            type="text"
            value={options.filenamePattern}
            onChange={(e) => update('filenamePattern', e.target.value)}
            placeholder="{date_utc}_UTC (default)"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm font-mono"
          />
          <p className="text-xs text-gray-500 mt-1">Prefix for post and story filenames. Default: <code className="text-purple-400">{'{date_utc}_UTC'}</code></p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Title Pattern
            <span className="text-gray-500 font-normal ml-2">--title-pattern</span>
          </label>
          <input
            type="text"
            value={options.titlePattern}
            onChange={(e) => update('titlePattern', e.target.value)}
            placeholder="{date_utc}_UTC_{typename} (default)"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm font-mono"
          />
          <p className="text-xs text-gray-500 mt-1">Prefix for profile pics, hashtag pics, and highlight covers</p>
        </div>

        <div
          onClick={() => update('sanitizePaths', !options.sanitizePaths)}
          className={`p-4 rounded-xl border cursor-pointer transition-all duration-200
            ${options.sanitizePaths
              ? 'bg-purple-600/10 border-purple-500/40'
              : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600/50'
            }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm font-medium text-white">Sanitize Paths</span>
              <p className="text-xs text-gray-500 mt-0.5">Force valid file/directory names on both Windows and Unix</p>
              <code className="text-[10px] text-purple-400/70 font-mono mt-1 block">--sanitize-paths</code>
            </div>
            <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
              ${options.sanitizePaths ? 'bg-purple-600 border-purple-500' : 'border-gray-600'}`}>
              {options.sanitizePaths && (
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Available Tokens */}
      <div className="p-4 rounded-xl bg-gray-700/30 border border-gray-600/30">
        <h4 className="text-sm font-medium text-gray-300 mb-3">📋 Available Tokens</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {tokens.map(({ token, description }) => (
            <div key={token} className="flex items-start gap-2 text-xs">
              <code className="text-purple-300 font-mono bg-gray-800/50 px-1.5 py-0.5 rounded whitespace-nowrap">{token}</code>
              <span className="text-gray-500">{description}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Examples */}
      <div className="mt-4 p-4 rounded-xl bg-gray-700/30 border border-gray-600/30">
        <h4 className="text-sm font-medium text-gray-300 mb-3">💡 Pattern Examples</h4>
        <div className="space-y-2">
          <div className="text-xs">
            <span className="text-gray-500">Profile-based structure: </span>
            <code className="text-purple-300 font-mono">--dirname-pattern={'{'}profile{'}'} --filename-pattern={'{'}date_utc:%Y{'}'}/{'{'}shortcode{'}'}</code>
          </div>
          <div className="text-xs">
            <span className="text-gray-500">Include owner in filename: </span>
            <code className="text-purple-300 font-mono">--filename-pattern={'{'}date_utc{'}'}_UTC_{'{'}profile{'}'}</code>
          </div>
        </div>
      </div>
    </div>
  );
}
