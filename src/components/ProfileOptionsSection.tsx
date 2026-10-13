import React from 'react';
import { ProfileOptions } from '../types';

interface Props {
  options: ProfileOptions;
  onUpdate: (options: ProfileOptions) => void;
}

export default function ProfileOptionsSection({ options, onUpdate }: Props) {
  const update = (key: keyof ProfileOptions, value: boolean) => {
    onUpdate({ ...options, [key]: value });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span>👤</span> Profile Options
        </h2>
        <p className="text-gray-400 text-sm">
          Configure what to download for each profile target.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <ToggleCard
          icon="🚫"
          label="No Posts"
          description="Do not download regular posts"
          flag="--no-posts"
          checked={options.noPosts}
          onChange={(v) => update('noPosts', v)}
        />
        <ToggleCard
          icon="🖼️"
          label="No Profile Pic"
          description="Do not download profile picture"
          flag="--no-profile-pic"
          checked={options.noProfilePic}
          onChange={(v) => update('noProfilePic', v)}
        />
        <ToggleCard
          icon="📖"
          label="Stories"
          description="Also download stories of each profile"
          flag="--stories"
          checked={options.stories}
          onChange={(v) => update('stories', v)}
          requiresLogin
        />
        <ToggleCard
          icon="⭐"
          label="Highlights"
          description="Also download highlights of each profile"
          flag="--highlights"
          checked={options.highlights}
          onChange={(v) => update('highlights', v)}
          requiresLogin
        />
        <ToggleCard
          icon="🏷️"
          label="Tagged"
          description="Download posts where the user is tagged"
          flag="--tagged"
          checked={options.tagged}
          onChange={(v) => update('tagged', v)}
        />
        <ToggleCard
          icon="🎬"
          label="Reels"
          description="Download Reels videos"
          flag="--reels"
          checked={options.reels}
          onChange={(v) => update('reels', v)}
        />
        <ToggleCard
          icon="📺"
          label="IGTV"
          description="Download IGTV videos"
          flag="--igtv"
          checked={options.igtv}
          onChange={(v) => update('igtv', v)}
        />
      </div>

      <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
        <div className="flex items-start gap-3">
          <span className="text-xl">💡</span>
          <div>
            <h4 className="text-sm font-medium text-blue-300">Tip</h4>
            <p className="text-xs text-blue-300/70 mt-1">
              When downloading a profile, Instaloader automatically downloads the profile picture and all posts. 
              Use these options to include additional content types like stories, highlights, and reels.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ToggleCard({ icon, label, description, flag, checked, onChange, requiresLogin }: {
  icon: string;
  label: string;
  description: string;
  flag: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  requiresLogin?: boolean;
}) {
  return (
    <div
      onClick={() => onChange(!checked)}
      className={`p-4 rounded-xl border cursor-pointer transition-all duration-200
        ${checked
          ? 'bg-purple-600/10 border-purple-500/40 shadow-lg shadow-purple-500/5'
          : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600/50'
        }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{icon}</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-white">{label}</span>
              {requiresLogin && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">
                  🔐
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-0.5">{description}</p>
          </div>
        </div>
        <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 flex-shrink-0
          ${checked
            ? 'bg-purple-600 border-purple-500'
            : 'border-gray-600'
          }`}>
          {checked && (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      <code className="text-[10px] text-purple-400/70 font-mono mt-2 block">{flag}</code>
    </div>
  );
}
