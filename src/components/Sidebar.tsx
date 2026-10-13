import React from 'react';

interface SidebarProps {
  sections: { id: string; label: string; icon: string }[];
  activeSection: string;
  onSectionChange: (id: string) => void;
}

export default function Sidebar({ sections, activeSection, onSectionChange }: SidebarProps) {
  return (
    <aside className="lg:w-56 flex-shrink-0">
      <nav className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
        {sections.map(section => (
          <button
            key={section.id}
            onClick={() => onSectionChange(section.id)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap
              ${activeSection === section.id
                ? 'bg-gradient-to-r from-purple-600/30 to-pink-600/30 border border-purple-500/50 text-white shadow-lg shadow-purple-500/10'
                : 'bg-gray-800/30 border border-gray-700/30 text-gray-400 hover:text-white hover:bg-gray-800/50 hover:border-gray-600/50'
              }`}
          >
            <span className="text-lg">{section.icon}</span>
            <span>{section.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
