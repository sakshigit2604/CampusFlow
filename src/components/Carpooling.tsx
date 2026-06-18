import React, { useState } from 'react';
import { Search, Car, Plus, Compass, Calendar, Clock, MapPin, Users, Phone, Mail, Check, X, ShieldAlert, AlertCircle, Sparkles } from 'lucide-react';
import { CarpoolRide, UserProfile } from '../types';

interface CarpoolingProps {
  darkMode: boolean;
  carpools: CarpoolRide[];
  currentUser: UserProfile;
  onCreateCarpool: (newPool: Omit<CarpoolRide, 'id' | 'creatorId' | 'creatorName' | 'creatorEmail' | 'creatorPhone' | 'creatorRating' | 'passengers'>) => void;
  onRequestJoin: (poolId: string) => void;
  onAcceptRequest: (poolId: string, requesterEmail: string) => void;
  onRejectRequest: (poolId: string, requesterEmail: string) => void;
}

export const Carpooling: React.FC<CarpoolingProps> = ({
  darkMode,
  carpools,
  currentUser,
  onCreateCarpool,
  onRequestJoin,
  onAcceptRequest,
  onRejectRequest,
}) => {
  const [showOfferForm, setShowOfferForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Offer ride form states
  const [origin, setOrigin] = useState('Plaksha Campus');
  const [destination, setDestination] = useState('');
  const [customDestination, setCustomDestination] = useState('');
  const [time, setTime] = useState('');
  const [seats, setSeats] = useState(3);
  const [notes, setNotes] = useState('');
  const [offerError, setOfferError] = useState('');

  // Selected carpool for showing active contact details
  const [contactPoolId, setContactPoolId] = useState<string | null>(null);

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOfferError('');

    const resolvedDestination = destination === 'Other...' ? customDestination.trim() : destination;

    if (!resolvedDestination || !time) {
      setOfferError('Please fill in both destination and departure time.');
      return;
    }

    onCreateCarpool({
      origin: origin.trim(),
      destination: resolvedDestination,
      departureTime: time,
      availableSeats: seats,
      initialSeats: seats,
      notes: notes.trim(),
    });

    // Reset fields
    setOrigin('Plaksha Campus');
    setDestination('');
    setCustomDestination('');
    setTime('');
    setSeats(3);
    setNotes('');
    setShowOfferForm(false);
  };

  // Filter listings
  const filteredPools = carpools.filter((pool) => {
    const query = searchQuery.toLowerCase();
    return (
      pool.destination.toLowerCase().includes(query) ||
      pool.origin.toLowerCase().includes(query) ||
      pool.creatorName.toLowerCase().includes(query) ||
      pool.departureTime.toLowerCase().includes(query)
    );
  });

  return (
    <div id="carpool-section" className="space-y-6">
      {/* Header card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black tracking-tight">Active Carpooling Circles</h1>
          <p className="text-xs text-neutral-400">
            Share taxi cabs & travel costs to CP 67, Elante, airport or railway stations with Plaksha peers.
          </p>
        </div>

        <button
          id="toggle-offer-form-btn"
          onClick={() => setShowOfferForm(!showOfferForm)}
          className="px-4 py-2 bg-teal-400 hover:bg-teal-500 active:scale-95 text-neutral-950 font-bold rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer text-xs"
        >
          <Plus className="h-4 w-4" />
          {showOfferForm ? 'Browse Carpools' : 'Offer a Ride'}
        </button>
      </div>

      {showOfferForm ? (
        /* Create carpool slot */
        <div
          id="carpool-offer-form-card"
          className={`p-6 rounded-2xl border ${
            darkMode ? 'bg-neutral-950 border-neutral-800' : 'bg-white border-neutral-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-neutral-800">
            <Car className="h-5 w-5 text-teal-400" />
            <h2 className="text-sm font-bold">Register a carpool pool route</h2>
          </div>

          {offerError && (
            <div className="mb-3 p-3 bg-red-500/10 border border-red-500/20 text-red-100 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
              <span>{offerError}</span>
            </div>
          )}

          <form onSubmit={handleOfferSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Starting point (Origin)
                </label>
                <input
                  id="carpool-origin-input"
                  type="text"
                  placeholder="e.g. Plaksha campus Block-B gate"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Travel Destination
                </label>
                <select
                  id="carpool-destination-preset"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                >
                  <option value="">-- Choose destination --</option>
                  <option value="CP 67 Mall">CP 67 Mall</option>
                  <option value="Elante Mall">Elante Mall</option>
                  <option value="Chandigarh Railway Station">Chandigarh Railway Station</option>
                  <option value="Chandigarh Airport">Chandigarh Airport</option>
                  <option value="Other...">Other / Custom Location</option>
                </select>
              </div>
            </div>

            {destination === 'Other...' && (
              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Type custom destination route
                </label>
                <input
                  id="carpool-custom-destination-input"
                  type="text"
                  placeholder="e.g. Sukhna Lake Chandigarh, Sector 17 Shopping complex"
                  value={customDestination}
                  onChange={(e) => setCustomDestination(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                />
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Date & Time details
                </label>
                <input
                  id="carpool-time-input"
                  type="text"
                  placeholder="e.g. Today at 5:00 PM, Tomorrow at 11 AM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Available seats
                </label>
                <input
                  id="carpool-seats-input"
                  type="number"
                  min={1}
                  max={6}
                  value={seats}
                  onChange={(e) => setSeats(parseInt(e.target.value) || 3)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                Share Instructions / Split details
              </label>
              <textarea
                id="carpool-instructions-input"
                rows={3}
                placeholder="Write specific info: Booking an Uber Go, splittting the charges evenly inside GPay, etc."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                  darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                }`}
              />
            </div>

            <div className="flex gap-2">
              <button
                id="sumbit-carpool-offer-btn"
                type="submit"
                className="px-5 py-2.5 bg-teal-400 hover:bg-teal-500 text-neutral-950 font-bold rounded-xl text-xs transition-all cursor-pointer"
              >
                Publish Co-travel circles
              </button>
              <button
                id="cancel-carpool-offer-btn"
                type="button"
                onClick={() => setShowOfferForm(false)}
                className="px-5 py-2.5 bg-neutral-800 text-neutral-300 rounded-xl hover:bg-neutral-700 text-xs transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Browse Listings */
        <div id="browse-carpools-list" className="space-y-4">
          {/* Filters styling */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-500">
              <Search className="h-4 w-4" />
            </span>
            <input
              id="carpool-search-input"
              type="text"
              placeholder="Search carpools by destination (e.g. Airport, CP 67), timings, or driver name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredPools.map((pool) => {
              const isOwner = pool.creatorEmail === currentUser.email;
              const pendingRequests = pool.passengers.filter((p) => p.status === 'pending');
              const acceptedRiders = pool.passengers.filter((p) => p.status === 'accepted');

              // Check if currently authenticated student has requested or is accepted
              const userPassengerData = pool.passengers.find((p) => p.email === currentUser.email);
              const hasRequested = !!userPassengerData;
              const requestStatus = userPassengerData?.status;

              return (
                <div
                  id={`carpool-card-${pool.id}`}
                  key={pool.id}
                  className={`rounded-2xl border p-5 transition-all duration-300 flex flex-col justify-between ${
                    darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'
                  }`}
                >
                  <div className="space-y-3.5">
                    {/* Header info */}
                    <div className="flex justify-between items-start gap-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={`https://images.unsplash.com/photo-${1500000000000 + (isOwner ? 10 : 20)}?w=100&auto=format&fit=crop&q=80`}
                          alt="owner avatar"
                          className="w-9 h-9 rounded-full object-cover border border-teal-500/20"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h3 className="font-extrabold text-neutral-100 text-sm tracking-tight">
                            {pool.creatorName}
                          </h3>
                          <p className="text-[10px] text-neutral-400 flex items-center gap-1">
                            <span>★ {pool.creatorRating.toFixed(1)}</span>
                            <span>•</span>
                            <span>Host</span>
                          </p>
                        </div>
                      </div>

                      {isOwner ? (
                        <span className="text-[10px] bg-teal-500/10 border border-teal-500/25 text-teal-400 font-bold px-2 py-0.5 rounded uppercase">
                          My Offered Ride
                        </span>
                      ) : requestStatus ? (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${
                            requestStatus === 'accepted'
                              ? 'bg-green-500/10 text-green-400 border-green-500/25'
                              : requestStatus === 'pending'
                              ? 'bg-amber-500/10 text-amber-500 border-amber-500/25 animate-pulse'
                              : 'bg-red-500/10 text-red-400 border-red-500/25'
                          }`}
                        >
                          {requestStatus}
                        </span>
                      ) : null}
                    </div>

                    {/* Routing info */}
                    <div className="bg-neutral-950/40 p-3 rounded-xl border border-neutral-850 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-neutral-300">
                        <MapPin className="h-4 w-4 text-teal-400 shrink-0" />
                        <span className="font-medium truncate">
                          From: <strong>{pool.origin}</strong>
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-neutral-300">
                        <Compass className="h-4 w-4 text-teal-400 shrink-0" />
                        <span className="font-bold truncate text-teal-300">
                          To: {pool.destination}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-neutral-400 font-mono mt-1 pt-1.5 border-t border-neutral-850">
                        <Clock className="w-4 h-4 text-teal-500 shrink-0" />
                        <span>Departure: {pool.departureTime}</span>
                      </div>
                    </div>

                    {/* Description remarks */}
                    {pool.notes && (
                      <p className="text-xs text-neutral-400 bg-neutral-850 p-2.5 rounded-xl italic">
                        &quot;{pool.notes}&quot;
                      </p>
                    )}

                    {/* Rider seats info */}
                    <div className="flex items-center justify-between text-xs font-bold text-neutral-400 pt-1">
                      <span className="flex items-center gap-1 text-teal-300">
                        <Users className="w-4 h-4" />
                        {pool.availableSeats} of {pool.initialSeats} seats open
                      </span>
                      {acceptedRiders.length > 0 && (
                        <span className="text-[10px] text-neutral-500">
                          Joined: {acceptedRiders.map((r) => r.name).join(', ')}
                        </span>
                      )}
                    </div>

                    {/* Active Match Owner Administration Workspace */}
                    {isOwner && pendingRequests.length > 0 && (
                      <div className="border-t border-dashed border-neutral-800 mt-2.5 pt-2.5 space-y-2">
                        <p className="text-[11px] font-bold text-teal-400 uppercase tracking-wide">
                          🔔 Join requests ({pendingRequests.length})
                        </p>
                        {pendingRequests.map((req) => (
                          <div
                            id={`join-request-${req.id}`}
                            key={req.email}
                            className="bg-neutral-950 p-2.5 rounded-xl border border-neutral-850 flex items-center justify-between gap-2"
                          >
                            <div className="text-left">
                              <p className="text-xs font-bold text-neutral-250">{req.name}</p>
                              <p className="text-[10px] text-neutral-500 font-mono">{req.phone || req.email}</p>
                            </div>
                            <div className="flex gap-1.5 shrink-0">
                              <button
                                id={`accept-req-btn-${req.id}`}
                                onClick={() => onAcceptRequest(pool.id, req.email)}
                                className="p-1 px-2 bg-green-500/10 hover:bg-green-500/20 text-green-400 rounded-lg text-[10px] font-bold flex items-center gap-0.5"
                                title="Approve passenger request"
                              >
                                <Check className="w-3 h-3" /> Approve
                              </button>
                              <button
                                id={`reject-req-btn-[${req.id}]`}
                                onClick={() => onRejectRequest(pool.id, req.email)}
                                className="p-1 px-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-[10px] font-bold flex items-center gap-0.5"
                                title="Decline request"
                              >
                                <X className="w-3 h-3" /> Decline
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actions footer */}
                  <div className="mt-4 pt-3.5 border-t border-neutral-800/60 flex items-center justify-between gap-3">
                    <div>
                      {isOwner || requestStatus === 'accepted' ? (
                        <button
                          id={`view-carpool-contact-${pool.id}`}
                          onClick={() => setContactPoolId(contactPoolId === pool.id ? null : pool.id)}
                          className="text-xs text-teal-400 hover:text-teal-300 font-bold flex items-center gap-1 bg-teal-500/5 px-2.5 py-1.5 rounded-lg border border-teal-500/15"
                        >
                          <Phone className="w-3.5 h-3.5" /> Direct Contact
                        </button>
                      ) : (
                        <p className="text-[10px] text-neutral-400">Request cab approval to unlock host contact details</p>
                      )}
                    </div>

                    {!isOwner && (
                      <button
                        id={`join-pool-btn-${pool.id}`}
                        onClick={() => onRequestJoin(pool.id)}
                        disabled={hasRequested || pool.availableSeats <= 0}
                        className={`text-xs px-4 py-2 font-black rounded-lg transition-all ${
                          requestStatus === 'accepted'
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : requestStatus === 'pending'
                            ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20 cursor-not-allowed'
                            : pool.availableSeats <= 0
                            ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                            : 'bg-teal-400 hover:bg-teal-500 text-neutral-950 active:scale-95'
                        }`}
                      >
                        {requestStatus === 'accepted'
                          ? 'Joined successfully'
                          : requestStatus === 'pending'
                          ? 'Approval Pending'
                          : pool.availableSeats <= 0
                          ? 'Full Cabin'
                          : 'Send Join Request'}
                      </button>
                    )}
                  </div>

                  {/* Direct contact quick look */}
                  {contactPoolId === pool.id && (
                    <div className="mt-3 p-3 bg-neutral-950 rounded-xl border border-neutral-850 space-y-2 text-xs">
                      <p className="font-black text-teal-300 uppercase text-[9px] tracking-wider">
                        Host secure contact:
                      </p>
                      <div className="flex flex-col gap-1.5 font-mono text-neutral-200">
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-teal-400" />
                          <span>{pool.creatorPhone}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-teal-400" />
                          <span>{pool.creatorEmail}</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-neutral-500 leading-tight">
                        You can send a Whatsapp or call directly using the phone details to negotiate split values or meetup spots.
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
