import React from 'react';
import { AdvancedOptions } from '../types';

interface Props {
  options: AdvancedOptions;
  onUpdate: (options: AdvancedOptions) => void;
}

export default function AdvancedSection({ options, onUpdate }: Props) {
  const update = (key: keyof AdvancedOptions, value: string | boolean) => {
    onUpdate({ ...options, [key]: value });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span>⚙️</span> Advanced Options
        </h2>
        <p className="text-gray-400 text-sm">
          Fine-tune connection behavior, resume settings, and other advanced parameters.
        </p>
      </div>

      {/* Connection Settings */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0" />
          </svg>
          Connection Settings
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Max Connection Attempts</label>
            <input
              type="text"
              value={options.maxConnectionAttempts}
              onChange={(e) => update('maxConnectionAttempts', e.target.value)}
              placeholder="3 (default)"
              className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
            />
            <p className="text-[10px] text-gray-500 mt-1">Set to 0 for infinite retries</p>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Request Timeout (seconds)</label>
            <input
              type="text"
              value={options.requestTimeout}
              onChange={(e) => update('requestTimeout', e.target.value)}
              placeholder="300 (default)"
              className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
            />
            <p className="text-[10px] text-gray-500 mt-1">Seconds before timing out a request</p>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-gray-400 mb-1">User Agent</label>
            <input
              type="text"
              value={options.userAgent}
              onChange={(e) => update('userAgent', e.target.value)}
              placeholder="Default: Chrome/142 on Linux"
              className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-gray-400 mb-1">Abort on Status Codes</label>
            <input
              type="text"
              value={options.abortOn}
              onChange={(e) => update('abortOn', e.target.value)}
              placeholder="e.g., 302,400,429"
              className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm font-mono"
            />
            <p className="text-[10px] text-gray-500 mt-1">Comma-separated HTTP status codes that cause immediate abort</p>
          </div>
        </div>
      </div>

      {/* Resume Settings */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Resume Settings
        </h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">Resume Prefix</label>
            <input
              type="text"
              value={options.resumePrefix}
              onChange={(e) => update('resumePrefix', e.target.value)}
              placeholder="iterator (default)"
              className="w-full px-3 py-2 rounded-lg bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
            />
            <p className="text-[10px] text-gray-500 mt-1">Prefix for resume iterator files</p>
          </div>
          <div
            onClick={() => update('noResume', !options.noResume)}
            className={`p-3 rounded-xl border cursor-pointer transition-all duration-200
              ${options.noResume
                ? 'bg-purple-600/10 border-purple-500/40'
                : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600/50'
              }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-white">No Resume</span>
                <p className="text-xs text-gray-500">Disable resume of interrupted downloads</p>
              </div>
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
                ${options.noResume ? 'bg-purple-600 border-purple-500' : 'border-gray-600'}`}>
                {options.noResume && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Other Options */}
      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          Other Options
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div
            onClick={() => update('noIphone', !options.noIphone)}
            className={`p-3 rounded-xl border cursor-pointer transition-all duration-200
              ${options.noIphone
                ? 'bg-purple-600/10 border-purple-500/40'
                : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600/50'
              }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-white">No iPhone</span>
                <p className="text-xs text-gray-500">Don't download iPhone version of media</p>
              </div>
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
                ${options.noIphone ? 'bg-purple-600 border-purple-500' : 'border-gray-600'}`}>
                {options.noIphone && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          </div>

          <div
            onClick={() => update('quiet', !options.quiet)}
            className={`p-3 rounded-xl border cursor-pointer transition-all duration-200
              ${options.quiet
                ? 'bg-purple-600/10 border-purple-500/40'
                : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600/50'
              }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-white">Quiet Mode</span>
                <p className="text-xs text-gray-500">Disable all non-error output</p>
              </div>
              <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all
                ${options.quiet ? 'bg-purple-600 border-purple-500' : 'border-gray-600'}`}>
                {options.quiet && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
