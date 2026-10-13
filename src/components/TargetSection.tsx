import React, { useState } from 'react';
import { Target } from '../types';

interface TargetSectionProps {
  targets: Target[];
  onUpdate: (targets: Target[]) => void;
}

const targetTypes = [
  { value: 'profile', label: 'Profile', description: 'Download all posts from a public profile', placeholder: 'username' },
  { value: 'hashtag', label: 'Hashtag', description: 'Download posts with a specific hashtag', placeholder: 'travel' },
  { value: 'location', label: 'Location', description: 'Download posts tagged at a location', placeholder: '362629379' },
  { value: 'stories', label: 'Stories', description: 'Download stories of your followees', placeholder: '' },
  { value: 'feed', label: 'Feed', description: 'Download your feed', placeholder: '' },
  { value: 'saved', label: 'Saved', description: 'Download your saved posts', placeholder: '' },
  { value: 'followees', label: 'Followees', description: 'Download all profiles followed by a user', placeholder: 'username' },
  { value: 'post', label: 'Single Post', description: 'Download a specific post by shortcode', placeholder: 'B_K4CykAOtf' },
];

export default function TargetSection({ targets, onUpdate }: TargetSectionProps) {
  const [selectedType, setSelectedType] = useState('profile');
  const [inputValue, setInputValue] = useState('');

  const addTarget = () => {
    if (!inputValue.trim() && !['stories', 'feed', 'saved'].includes(selectedType)) return;
    
    const newTarget: Target = {
      id: Date.now().toString(),
      type: selectedType as Target['type'],
      value: inputValue.trim() || selectedType,
    };
    onUpdate([...targets, newTarget]);
    setInputValue('');
  };

  const removeTarget = (id: string) => {
    onUpdate(targets.filter(t => t.id !== id));
  };

  const getTargetDisplay = (target: Target) => {
    switch (target.type) {
      case 'hashtag': return `#${target.value}`;
      case 'location': return `%${target.value}`;
      case 'stories': return ':stories';
      case 'feed': return ':feed';
      case 'saved': return ':saved';
      case 'followees': return `@${target.value}`;
      case 'post': return `-${target.value}`;
      default: return target.value;
    }
  };

  const getTargetIcon = (type: string) => {
    switch (type) {
      case 'profile': return '👤';
      case 'hashtag': return '#️⃣';
      case 'location': return '📍';
      case 'stories': return '📖';
      case 'feed': return '📰';
      case 'saved': return '🔖';
      case 'followees': return '👥';
      case 'post': return '📸';
      default: return '📌';
    }
  };

  const currentTypeInfo = targetTypes.find(t => t.value === selectedType);
  const needsInput = !['stories', 'feed', 'saved'].includes(selectedType);

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <span>🎯</span> Download Targets
        </h2>
        <p className="text-gray-400 text-sm">
          Specify what to download. You can add multiple targets of different types.
        </p>
      </div>

      {/* Target Type Selector */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-3">Target Type</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {targetTypes.map(type => (
            <button
              key={type.value}
              onClick={() => { setSelectedType(type.value); setInputValue(''); }}
              className={`p-3 rounded-xl text-xs font-medium transition-all duration-200 border text-left
                ${selectedType === type.value
                  ? 'bg-purple-600/20 border-purple-500/50 text-purple-300'
                  : 'bg-gray-800/40 border-gray-700/30 text-gray-400 hover:border-gray-600/50 hover:text-gray-300'
                }`}
            >
              <span className="text-base mb-1 block">{getTargetIcon(type.value)}</span>
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      {currentTypeInfo && (
        <div className="mb-4 p-3 rounded-lg bg-gray-700/30 border border-gray-600/30">
          <p className="text-sm text-gray-400">{currentTypeInfo.description}</p>
        </div>
      )}

      {/* Input */}
      <div className="flex gap-3 mb-6">
        {needsInput && (
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTarget()}
            placeholder={currentTypeInfo?.placeholder || 'Enter value...'}
            className="flex-1 px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
          />
        )}
        <button
          onClick={addTarget}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium hover:from-purple-500 hover:to-pink-500 transition-all duration-200 shadow-lg shadow-purple-500/25 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add
        </button>
      </div>

      {/* Target List */}
      {targets.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-300 mb-3">Active Targets ({targets.length})</h3>
          <div className="space-y-2">
            {targets.map(target => (
              <div
                key={target.id}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-900/40 border border-gray-700/30 group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{getTargetIcon(target.type)}</span>
                  <div>
                    <code className="text-sm text-purple-300 font-mono">{getTargetDisplay(target)}</code>
                    <p className="text-xs text-gray-500 mt-0.5">{target.type}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeTarget(target.id)}
                  className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition-all opacity-0 group-hover:opacity-100"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {targets.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <span className="text-4xl mb-3 block">📭</span>
          <p className="text-sm">No targets added yet. Add a profile, hashtag, or other target to get started.</p>
        </div>
      )}
    </div>
  );
}
