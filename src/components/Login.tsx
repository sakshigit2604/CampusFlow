import React, { useState } from 'react';
import { Mail, Lock, ShieldAlert, Bike, ShieldCheck, HelpCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface LoginProps {
  darkMode: boolean;
  onLoginSuccess: (email: string, customName?: string) => void;
  availableProfiles: UserProfile[];
}

export const Login: React.FC<LoginProps> = ({ darkMode, onLoginSuccess, availableProfiles }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [showDemoLogins, setShowDemoLogins] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    const emailLower = email.toLowerCase().trim();
    if (!emailLower.endsWith('@plaksha.edu.in') && emailLower !== 'sakshiramjasrkp@gmail.com') {
      setError('Access restricted! Only @plaksha.edu.in email domains are allowed.');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    // Try to find if user profile already has a name, otherwise use customName or email local part
    const matchedProfile = availableProfiles.find(p => p.email.toLowerCase() === emailLower);
    const resolvedName = matchedProfile ? matchedProfile.name : (name.trim() || emailLower.split('@')[0]);
    onLoginSuccess(emailLower, resolvedName);
  };

  const handleDemoSelect = (p: UserProfile) => {
    setEmail(p.email);
    setPassword('demopass123');
    setName(p.name);
    setError('');
  };

  return (
    <div id="login-container" className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-8">
      <div
        id="login-card"
        className={`w-full max-w-md rounded-2xl shadow-xl border p-6 transition-all duration-300 ${
          darkMode
            ? 'bg-neutral-900 border-neutral-800 text-white'
            : 'bg-white border-neutral-200 text-neutral-800'
        }`}
      >
        <div className="flex flex-col items-center text-center mb-6">
          <div className="p-3 bg-teal-500/10 rounded-full text-teal-400 mb-3 animate-pulse">
            <Bike className="h-10 w-10 text-teal-400" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">CampusFlow</h1>
          <p className="text-sm text-neutral-400 mt-1">
            Connecting every route, every rider.
          </p>
        </div>

        {error && (
          <div
            id="login-error-alert"
            className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-center gap-2"
          >
            <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form id="login-form" onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-neutral-400 mb-1">
              Plaksha Email ID
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                <Mail className="h-4.5 w-4.5" />
              </span>
              <input
                id="login-email-input"
                type="email"
                placeholder="yourname@plaksha.edu.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-200 ${
                  darkMode
                    ? 'bg-neutral-800 border-neutral-700 text-white focus:border-teal-400 focus:ring-1 focus:ring-teal-400'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-900 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                }`}
                required
              />
            </div>
            <p className="text-[10px] text-neutral-400 mt-1">Must end with @plaksha.edu.in</p>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-neutral-400 mb-1">
              Full Name (Optional for new users)
            </label>
            <input
              id="login-name-input"
              type="text"
              placeholder="e.g. Diya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-200 ${
                darkMode
                  ? 'bg-neutral-800 border-neutral-700 text-white focus:border-teal-400 focus:ring-1 focus:ring-teal-400'
                  : 'bg-neutral-50 border-neutral-200 text-neutral-900 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
              }`}
            />
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-neutral-400 mb-1">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                <Lock className="h-4.5 w-4.5" />
              </span>
              <input
                id="login-password-input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none transition-all duration-200 ${
                  darkMode
                    ? 'bg-neutral-800 border-neutral-700 text-white focus:border-teal-400 focus:ring-1 focus:ring-teal-400'
                    : 'bg-neutral-50 border-neutral-200 text-neutral-900 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                }`}
                required
              />
            </div>
          </div>

          <button
            id="login-submit-btn"
            type="submit"
            className="w-full mt-2 bg-teal-500 hover:bg-teal-600 active:scale-[0.98] text-neutral-950 font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="h-5 w-5" />
            Enter Campus Portal
          </button>
        </form>

        {showDemoLogins && (
          <div id="demo-logins-section" className="mt-6 border-t border-dashed border-neutral-700/50 pt-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-teal-400">⚡ Fast Simulation Login</span>
              <button 
                id="toggle-demo-help" 
                onClick={() => setShowDemoLogins(!showDemoLogins)}
                className="text-xs text-neutral-400 hover:text-teal-400"
              >
                Hide
              </button>
            </div>
            <p className="text-[11px] text-neutral-400 mb-3">
              Switch roles to test the peer-to-peer bike owners, renter flows, or other students easily!
            </p>
            <div className="grid grid-cols-1 gap-2">
              {availableProfiles.map((p) => (
                <button
                  id={`demo-user-${p.id}`}
                  key={p.id}
                  onClick={() => handleDemoSelect(p)}
                  className={`text-left p-2 rounded-xl text-xs flex items-center justify-between border transition-all ${
                    email === p.email 
                      ? 'border-teal-400 bg-teal-500/10 text-teal-300' 
                      : 'border-neutral-700 bg-neutral-800/40 text-neutral-300 hover:border-neutral-600'
                  }`}
                  type="button"
                >
                  <div className="flex items-center gap-2">
                    {p.profilePic ? (
                      <img src={p.profilePic} alt={p.name} className="w-6 h-6 rounded-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="w-6 h-6 rounded-full bg-teal-500/20 border border-teal-500/30 text-teal-300 font-extrabold flex items-center justify-center text-[10px] shrink-0 font-mono">
                        {p.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-[10px] text-neutral-500">{p.email}</p>
                    </div>
                  </div>
                  <span className="capitalize px-2 py-0.5 rounded bg-neutral-800 font-mono text-[9px] border border-neutral-700">
                    {p.role}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
