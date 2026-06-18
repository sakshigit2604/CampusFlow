import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  darkMode: boolean;
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ darkMode, onToggle }) => {
  return (
    <button
      id="theme-toggle-btn"
      onClick={onToggle}
      className={`p-2 rounded-xl transition-all duration-300 border focus:outline-none flex items-center justify-center ${
        darkMode
          ? 'bg-neutral-800 text-teal-400 border-neutral-700 hover:bg-neutral-700 hover:text-teal-300'
          : 'bg-white text-teal-600 border-neutral-200 hover:bg-neutral-50 hover:text-teal-700'
      }`}
      aria-label="Toggle visual theme"
    >
      {darkMode ? (
        <Sun className="h-5 w-5 transition-transform duration-500 hover:rotate-45" />
      ) : (
        <Moon className="h-5 w-5 transition-transform duration-500 hover:-rotate-12" />
      )}
    </button>
  );
};
