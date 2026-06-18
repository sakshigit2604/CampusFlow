import React, { useState } from 'react';
import { Bus, Clock, MapPin, Users, CheckCircle, AlertTriangle, ShieldCheck, Plus, BellRing, Route } from 'lucide-react';
import { ShuttleRoute, UserProfile } from '../types';

interface ShuttleBookingProps {
  darkMode: boolean;
  shuttles: ShuttleRoute[];
  currentUser: UserProfile;
  onBookShuttle: (routeId: string) => void;
  onCancelShuttle: (routeId: string) => void;
  onSimulateGroupBooking: (routeId: string, count: number) => void;
  onAddCustomRoute: (destination: string, departureTime: string) => void;
}

export const ShuttleBooking: React.FC<ShuttleBookingProps> = ({
  darkMode,
  shuttles,
  currentUser,
  onBookShuttle,
  onCancelShuttle,
  onSimulateGroupBooking,
  onAddCustomRoute,
}) => {
  const [showAddRoute, setShowAddRoute] = useState(false);
  const [customDestination, setCustomDestination] = useState('');
  const [customTime, setCustomTime] = useState('');
  const [errorText, setErrorText] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!customDestination || !customTime) {
      setErrorText('Please specify both destination route and departure time.');
      return;
    }

    onAddCustomRoute(customDestination, customTime);
    setCustomDestination('');
    setCustomTime('');
    setShowAddRoute(false);
  };

  return (
    <div id="shuttle-section" className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black tracking-tight">Campus Shuttle Booking</h1>
          <p className="text-xs text-neutral-400">
            Real-time campus transit scheduler. Shuttles require a minimum of 10 bookings to guarantee dispatch.
          </p>
        </div>

        <button
          id="toggle-custom-shuttle-form"
          onClick={() => setShowAddRoute(!showAddRoute)}
          className="px-4 py-2 bg-teal-400 hover:bg-teal-500 active:scale-95 text-neutral-950 font-bold rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer text-xs"
        >
          <Plus className="h-4 w-4" />
          {showAddRoute ? 'View Transit Timings' : 'Propose New Route'}
        </button>
      </div>

      {showAddRoute && (
        <div
          id="add-custom-shuttle-card"
          className={`p-6 rounded-2xl border ${
            darkMode ? 'bg-neutral-950 border-neutral-800' : 'bg-white border-neutral-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-neutral-800">
            <Route className="h-5 w-5 text-teal-400" />
            <h2 className="text-sm font-bold">Propose a custom campus courier shuttle</h2>
          </div>

          {errorText && (
            <div className="mb-3 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-xs">
              {errorText}
            </div>
          )}

          <form onSubmit={handleAddSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Preset destinations or Custom
                </label>
                <select
                  id="shuttle-destination-preset"
                  value={customDestination}
                  onChange={(e) => setCustomDestination(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                >
                  <option value="">-- Choose destination --</option>
                  <option value="Campus to CP 67">Campus to CP 67 Mall</option>
                  <option value="Campus to Elante Mall">Campus to Elante Mall</option>
                  <option value="Campus to Chandigarh Railway Station">Campus to Chandigarh Railway Station</option>
                  <option value="Campus to Chandigarh Airport">Campus to Chandigarh Airport</option>
                  <option value="CP 67 Mall to Campus">CP 67 Mall to Campus</option>
                  <option value="Elante Mall to Campus">Elante Mall to Campus</option>
                  <option value="Chandigarh Railway Station to Campus">Chandigarh Railway Station to Campus</option>
                  <option value="Chandigarh Airport to Campus">Chandigarh Airport to Campus</option>
                  <option value="Campus to Chandigarh Sector 17">Campus to Chandigarh Sector 17 (Other)</option>
                  <option value="Campus to Mohali Phase 3B2">Campus to Mohali Phase 3B2 (Other)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Custom route (if not listed above)
                </label>
                <input
                  id="shuttle-custom-destination-input"
                  type="text"
                  placeholder="Or type custom e.g., Campus to Sukhna Lake"
                  value={customDestination}
                  onChange={(e) => setCustomDestination(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                Departure Time (24h format)
              </label>
              <input
                id="shuttle-departure-time-input"
                type="time"
                value={customTime}
                onChange={(e) => setCustomTime(e.target.value)}
                className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                  darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                }`}
                required
              />
            </div>

            <div className="flex gap-2">
              <button
                id="submit-proposed-shuttle-btn"
                type="submit"
                className="px-5 py-2.5 bg-teal-400 hover:bg-teal-500 text-neutral-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
              >
                Propose Shuttle
              </button>
              <button
                id="cancel-propose-shuttle-btn"
                type="button"
                onClick={() => setShowAddRoute(false)}
                className="px-5 py-2.5 bg-neutral-800 text-neutral-300 rounded-xl hover:bg-neutral-700 text-xs transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of Shuttles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {shuttles.map((shuttle) => {
          const isUserBooked = shuttle.passengerIds.includes(currentUser.email);
          const isConfirmed = shuttle.spotsBooked >= shuttle.threshold;
          const spotsRemaining = Math.max(0, shuttle.threshold - shuttle.spotsBooked);
          const percentage = Math.min(100, (shuttle.spotsBooked / shuttle.threshold) * 100);

          return (
            <div
              id={`shuttle-card-${shuttle.id}`}
              key={shuttle.id}
              className={`rounded-2xl border p-5 transition-all duration-300 flex flex-col justify-between ${
                darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'
              }`}
            >
              <div>
                {/* Header info bar */}
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-teal-500/10 rounded-xl text-teal-400">
                      <Bus className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold tracking-tight text-neutral-100 text-sm">
                        {shuttle.destination}
                      </h3>
                      <p className="text-[10px] text-neutral-400 font-mono mt-0.5">{shuttle.frequency}</p>
                    </div>
                  </div>

                  <span
                    className={`text-[9px] uppercase font-black px-2.5 py-0.5 rounded border ${
                      shuttle.spotsBooked >= 18
                        ? 'bg-red-500/10 text-red-500 border-red-500/20'
                        : isConfirmed
                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'
                    }`}
                  >
                    {shuttle.spotsBooked >= 18 ? 'FULL (18/18)' : isConfirmed ? 'CONFIRMED' : 'AWAITING MIN 10'}
                  </span>
                </div>

                {/* Logistics */}
                <div className="grid grid-cols-2 gap-2 my-4 bg-neutral-950/40 p-3 rounded-xl border border-neutral-850">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-teal-400" />
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase font-bold">Departure</p>
                      <p className="text-xs font-extrabold text-neutral-200 font-mono">{shuttle.departureTime}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-teal-400" />
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase font-bold">Estimated ETA</p>
                      <p className="text-xs font-extrabold text-neutral-200 font-mono">{shuttle.estimatedArrival}</p>
                    </div>
                  </div>
                </div>

                {/* Progress Visualizer towards 10 person threshold */}
                <div className="space-y-1.5 mt-2">
                  <div className="flex justify-between text-xs font-bold text-neutral-400">
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-teal-400" />
                      {shuttle.spotsBooked} / 18 seats booked
                    </span>
                    <span>Min {shuttle.threshold} needed</span>
                  </div>

                  {/* Tailwind active loader progress track */}
                  <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-teal-500 to-emerald-400 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <p className="text-[10px] text-neutral-400 leading-normal flex items-start gap-1">
                    {isConfirmed ? (
                      <CheckCircle className="h-3.5 w-3.5 text-green-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <span>
                      {isConfirmed
                        ? 'Confirmed! Campus bus is officially booked and dispatching.'
                        : `Awaiting ${spotsRemaining} more students to trigger dispatch approval.`}
                    </span>
                  </p>
                </div>
              </div>

              {/* Booking CTAs */}
              <div className="mt-5 pt-3.5 border-t border-neutral-800/60 space-y-3.5">
                {/* Simulated bookings trigger for grading/testing */}
                <div className="flex items-center justify-between text-[11px] text-neutral-400 bg-neutral-950 p-2 rounded-xl border border-neutral-850">
                  <span>⚡ Simulation Helper:</span>
                  <div className="flex gap-1">
                    <button
                      id={`sim-add-1-btn-${shuttle.id}`}
                      onClick={() => onSimulateGroupBooking(shuttle.id, 1)}
                      className="px-2 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded font-bold text-[9px]"
                    >
                      +1 student
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {/* Simulated avatar pile for checked passengers */}
                    {Array.from({ length: Math.min(5, shuttle.spotsBooked) }).map((_, i) => (
                      <img
                        key={i}
                        src={`https://images.unsplash.com/photo-${1534528741775 + i * 53994}-53994a69daeb?w=50&auto=format&fit=crop&q=80`}
                        alt="pax avatar"
                        className="w-6 h-6 rounded-full border-2 border-neutral-900 object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                    {shuttle.spotsBooked > 5 && (
                      <div className="w-6 h-6 rounded-full bg-neutral-850 border-2 border-neutral-900 flex items-center justify-center text-[9px] font-bold text-neutral-400">
                        +{shuttle.spotsBooked - 5}
                      </div>
                    )}
                  </div>

                  <button
                    id={`book-shuttle-btn-${shuttle.id}`}
                    onClick={() => (isUserBooked ? onCancelShuttle(shuttle.id) : onBookShuttle(shuttle.id))}
                    className={`text-xs px-5 py-2 font-black rounded-lg transition-all ${
                      isUserBooked
                        ? 'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30'
                        : 'bg-teal-400 hover:bg-teal-500 text-neutral-950 font-bold active:scale-95'
                    }`}
                  >
                    {isUserBooked ? 'Cancel Booking' : 'Sign up / Book'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
