import React from 'react';
import { User, RefreshCw, Smartphone, HelpCircle, UserCheck } from 'lucide-react';
import { UserProfile } from '../types';

interface SimulationPanelProps {
  darkMode: boolean;
  profiles: UserProfile[];
  activeProfileId: string;
  onSwitchProfile: (id: string) => void;
  onResetDatabase: () => void;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({
  darkMode,
  profiles,
  activeProfileId,
  onSwitchProfile,
  onResetDatabase,
}) => {
  const currentProfile = profiles.find((p) => p.id === activeProfileId);

  return (
    <div
      id="simulation-control-panel"
      className={`border rounded-2xl p-4 transition-all duration-300 shadow-sm ${
        darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-neutral-800'
      }`}
    >
      <div className="flex items-center justify-between gap-4 mb-3 pb-3 border-b border-neutral-700/50">
        <div className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-teal-400" />
          <h2 className="text-sm font-bold tracking-tight">Local Multi-member Simulator</h2>
        </div>
        <button
          id="reset-db-btn"
          onClick={onResetDatabase}
          className="p-1 px-2.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-xs font-semibold flex items-center gap-1 transition-all"
          title="Reset back to default seed data"
        >
          <RefreshCw className="h-3 w-3" />
          Reset Demo Data
        </button>
      </div>

      <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
        Test person-to-person workflows by switching between <strong>Bike Owner</strong> (Aarav) and <strong>Renter</strong> (Diya). Changes are instantly saved locally!
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {profiles.map((p) => {
          const isActive = p.id === activeProfileId;
          return (
            <button
              id={`sim-profile-btn-${p.id}`}
              key={p.id}
              onClick={() => onSwitchProfile(p.id)}
              className={`p-2.5 rounded-xl text-left border flex items-center justify-between gap-3 transition-all cursor-pointer ${
                isActive
                  ? 'border-teal-400 bg-teal-500/10 text-teal-300'
                  : 'border-neutral-700 bg-neutral-800/20 text-neutral-300 hover:border-neutral-600'
              }`}
            >
              <div className="flex items-center gap-2 max-w-[80%]">
                <div className="relative">
                  <img
                    src={p.profilePic}
                    alt={p.name}
                    className="w-8 h-8 rounded-full object-cover border border-neutral-600"
                    referrerPolicy="no-referrer"
                  />
                  {isActive && (
                    <span className="absolute -top-1 -right-1 bg-green-500 w-2.5 h-2.5 rounded-full border-2 border-neutral-900" />
                  )}
                </div>
                <div className="truncate">
                  <p className="font-bold text-xs truncate">{p.name}</p>
                  <p className="text-[10px] text-neutral-400 capitalize bg-neutral-800 px-1 py-0.5 inline-block rounded font-mono mt-0.5">
                    {p.role === 'both' ? 'Owner & Renter' : p.role}
                  </p>
                </div>
              </div>
              {isActive && <UserCheck className="h-4 w-4 text-teal-400 shrink-0" />}
            </button>
          );
        })}
      </div>

      <div className="mt-3 text-[11px] text-neutral-400 bg-neutral-800/40 p-2 rounded-xl flex items-center gap-2">
        <HelpCircle className="h-3.5 w-3.5 text-teal-400" />
        <span>
          Currently role-playing as: <strong>{currentProfile?.name}</strong> ({currentProfile?.role === 'owner' ? 'Bike Owner' : currentProfile?.role === 'renter' ? 'Cycle Renter' : 'Both'}).
        </span>
      </div>
    </div>
  );
};
