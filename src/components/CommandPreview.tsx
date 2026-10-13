import React, { useState } from 'react';

interface CommandPreviewProps {
  command: string;
  onClose: () => void;
}

export default function CommandPreview({ command, onClose }: CommandPreviewProps) {
  const [copied, setCopied] = useState(false);

  const copyCommand = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Format command with line breaks for readability
  const formatCommand = (cmd: string) => {
    const parts = cmd.split(' ');
    if (parts.length <= 3) return cmd;
    
    let formatted = parts[0]; // instaloader
    let currentLine = '';
    
    for (let i = 1; i < parts.length; i++) {
      const part = parts[i];
      if (part.startsWith('--') || part.startsWith('#') || part.startsWith('%') || part.startsWith('@') || part === '--') {
        if (currentLine) {
          formatted += ' \\\n  ' + currentLine;
          currentLine = part;
        } else {
          currentLine = part;
        }
      } else {
        if (currentLine) {
          currentLine += ' ' + part;
        } else {
          currentLine = part;
        }
      }
    }
    if (currentLine) {
      formatted += ' \\\n  ' + currentLine;
    }
    
    return formatted;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <h3 className="text-sm font-medium text-gray-300">Generated Command</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={copyCommand}
              className="px-3 py-1.5 rounded-lg bg-gray-800 border border-gray-600/50 text-xs text-gray-300 hover:bg-gray-700 hover:text-white transition-all flex items-center gap-1.5"
            >
              {copied ? (
                <>
                  <svg className="w-3.5 h-3.5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Copied!
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Command Body */}
        <div className="p-6 overflow-auto max-h-[60vh]">
          <div className="bg-gray-950 rounded-xl p-4 border border-gray-800">
            <div className="flex items-center gap-2 mb-3 text-xs text-gray-500">
              <span className="text-green-400">$</span>
              <span>Terminal</span>
            </div>
            <pre className="text-sm font-mono text-gray-200 whitespace-pre-wrap break-all leading-relaxed">
              <span className="text-green-400">$ </span>
              <span>{formatCommand(command)}</span>
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700/50 flex items-center justify-between">
          <p className="text-xs text-gray-500">
            Copy this command and run it in your terminal where Instaloader is installed.
          </p>
          <button
            onClick={copyCommand}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-xs font-medium hover:from-purple-500 hover:to-pink-500 transition-all shadow-lg shadow-purple-500/25"
          >
            {copied ? '✓ Copied to clipboard' : 'Copy Command'}
          </button>
        </div>
      </div>
    </div>
  );
}
