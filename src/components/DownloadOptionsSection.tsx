import React from 'react';
import { DownloadOptions } from '../types';

interface Props {
  options: DownloadOptions;
  onUpdate: (options: DownloadOptions) => void;
}

export default function DownloadOptionsSection({ options, onUpdate }: Props) {
  const update = (key: keyof DownloadOptions, value: string | boolean) => {
    onUpdate({ ...options, [key]: value });
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span>📥</span> Download Options
        </h2>
        <p className="text-gray-400 text-sm">
          Configure what to download for each post.
        </p>
      </div>

      {/* Toggle Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <ToggleOption
          label="No Pictures"
          description="Do not download post pictures"
          flag="--no-pictures"
          checked={options.noPictures}
          onChange={(v) => update('noPictures', v)}
        />
        <ToggleOption
          label="No Videos"
          description="Do not download videos"
          flag="--no-videos"
          checked={options.noVideos}
          onChange={(v) => update('noVideos', v)}
        />
        <ToggleOption
          label="No Video Thumbnails"
          description="Do not download video thumbnails"
          flag="--no-video-thumbnails"
          checked={options.noVideoThumbnails}
          onChange={(v) => update('noVideoThumbnails', v)}
        />
        <ToggleOption
          label="Geotags"
          description="Download geotags as Google Maps links"
          flag="--geotags"
          checked={options.geotags}
          onChange={(v) => update('geotags', v)}
          requiresLogin
        />
        <ToggleOption
          label="Comments"
          description="Download comments for each post"
          flag="--comments"
          checked={options.comments}
          onChange={(v) => update('comments', v)}
          requiresLogin
        />
        <ToggleOption
          label="No Captions"
          description="Do not create caption txt files"
          flag="--no-captions"
          checked={options.noCaptions}
          onChange={(v) => update('noCaptions', v)}
        />
        <ToggleOption
          label="No Metadata JSON"
          description="Do not create JSON metadata files"
          flag="--no-metadata-json"
          checked={options.noMetadataJson}
          onChange={(v) => update('noMetadataJson', v)}
        />
        <ToggleOption
          label="No Compress JSON"
          description="Create pretty-formatted JSON instead of xz compressed"
          flag="--no-compress-json"
          checked={options.noCompressJson}
          onChange={(v) => update('noCompressJson', v)}
        />
      </div>

      {/* Text Inputs */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Slide Selection
            <span className="text-gray-500 font-normal ml-2">--slide</span>
          </label>
          <input
            type="text"
            value={options.slide}
            onChange={(e) => update('slide', e.target.value)}
            placeholder="e.g., 1, last, 1-3"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">Download only selected images of a sidecar post</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Post Metadata Text Template
            <span className="text-gray-500 font-normal ml-2">--post-metadata-txt</span>
          </label>
          <input
            type="text"
            value={options.postMetadataTxt}
            onChange={(e) => update('postMetadataTxt', e.target.value)}
            placeholder="e.g., {caption} or {likes} likes, {comments} comments."
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">Template for the txt file written for each post</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Story Item Metadata Text Template
            <span className="text-gray-500 font-normal ml-2">--storyitem-metadata-txt</span>
          </label>
          <input
            type="text"
            value={options.storyitemMetadataTxt}
            onChange={(e) => update('storyitemMetadataTxt', e.target.value)}
            placeholder="e.g., {caption}"
            className="w-full px-4 py-2.5 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all text-sm"
          />
          <p className="text-xs text-gray-500 mt-1">Template for the txt file written for each story item</p>
        </div>
      </div>
    </div>
  );
}

function ToggleOption({ label, description, flag, checked, onChange, requiresLogin }: {
  label: string;
  description: string;
  flag: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  requiresLogin?: boolean;
}) {
  return (
    <label className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200
      ${checked
        ? 'bg-purple-600/10 border-purple-500/40'
        : 'bg-gray-800/30 border-gray-700/30 hover:border-gray-600/50'
      }`}>
      <div className="pt-0.5">
        <div
          onClick={(e) => { e.preventDefault(); onChange(!checked); }}
          className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200
            ${checked
              ? 'bg-purple-600 border-purple-500'
              : 'border-gray-600 hover:border-gray-500'
            }`}
        >
          {checked && (
            <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-white">{label}</span>
          {requiresLogin && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400 border border-orange-500/30">
              🔐 login
            </span>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-0.5">{description}</p>
        <code className="text-[10px] text-purple-400/70 font-mono">{flag}</code>
      </div>
    </label>
  );
}
