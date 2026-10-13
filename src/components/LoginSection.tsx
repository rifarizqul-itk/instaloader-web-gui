import React from 'react';
import { LoginOptions } from '../types';

interface Props {
  options: LoginOptions;
  onUpdate: (options: LoginOptions) => void;
}

const browsers = ['Chrome', 'Firefox', 'Edge', 'Safari', 'Brave', 'Opera', 'Arc', 'Vivaldi', 'Chromium', 'LibreWolf', 'Opera_GX'];

export default function LoginSection({ options, onUpdate }: Props) {
  const update = (key: keyof LoginOptions, value: string) => {
    onUpdate({ ...options, [key]: value });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span>🔐</span> Login & Authentication
        </h2>
        <p className="text-gray-400 text-sm">
          Configure login credentials to access private profiles and additional features.
        </p>
      </div>

      {/* Warning */}
      <div className="mb-6 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
        <div className="flex items-start gap-3">
          <span className="text-xl">⚠️</span>
          <div>
            <h4 className="text-sm font-medium text-amber-300">Security Notice</h4>
            <p className="text-xs text-amber-300/70 mt-1">
              Your session cookie (not your password) will be saved locally. Using the --password option is discouraged for security reasons. 
              Consider using browser cookies or entering your password interactively.
            </p>
          </div>
        </div>
      </div>

      {/* Login Method Tabs */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-300 mb-3">Login Method</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Username/Password Login */}
          <div className="p-4 rounded-xl bg-gray-800/40 border border-gray-700/40">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">👤</span>
              <h4 className="text-sm font-medium text-white">Username Login</h4>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Username</label>
                <input
                  type="text"
                  value={options.login}
                  onChange={(e) => update('login', e.target.value)}
                  placeholder="your_username"
                  className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">Password (optional)</label>
                <input
                  type="password"
                  value={options.password}
                  onChange={(e) => update('password', e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
                />
              </div>
            </div>
          </div>

          {/* Browser Cookies Login */}
          <div className="p-4 rounded-xl bg-gray-800/40 border border-gray-700/40">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">🍪</span>
              <h4 className="text-sm font-medium text-white">Browser Cookies</h4>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">Browser</label>
                <select
                  value={options.loadCookies}
                  onChange={(e) => update('loadCookies', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
                >
                  <option value="">Select browser...</option>
                  {browsers.map(b => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              {options.loadCookies && (
                <div>
                  <label className="block text-xs text-gray-400 mb-1">Cookie File (optional)</label>
                  <input
                    type="text"
                    value={options.cookiefile}
                    onChange={(e) => update('cookiefile', e.target.value)}
                    placeholder="/path/to/cookie/file"
                    className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Session File */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1.5">
          Session File Path
          <span className="text-gray-500 font-normal ml-2">--sessionfile</span>
        </label>
        <input
          type="text"
          value={options.sessionfile}
          onChange={(e) => update('sessionfile', e.target.value)}
          placeholder="~/.config/instaloader/session-YOUR-USERNAME"
          className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
        />
        <p className="text-xs text-gray-500 mt-1">Path for loading and storing session key file</p>
      </div>

      {/* Info */}
      <div className="mt-6 p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <div className="flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <h4 className="text-sm font-medium text-blue-300">What requires login?</h4>
            <ul className="text-xs text-blue-300/70 mt-1 space-y-0.5 list-disc list-inside">
              <li>Private profiles</li>
              <li>Hashtag downloads</li>
              <li>Location downloads</li>
              <li>Stories of followees</li>
              <li>Feed and saved posts</li>
              <li>Comments and geotags</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
