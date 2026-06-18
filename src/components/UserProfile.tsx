import React, { useState } from 'react';
import { User, Shield, Phone, Mail, Edit3, Save, Star, History, Bike, Car, UserCheck, MessageSquare, Heart, HelpCircle } from 'lucide-react';
import { UserProfile, CycleBooking, CarpoolRide, UserRatingReview } from '../types';

interface UserProfileProps {
  darkMode: boolean;
  currentUser: UserProfile;
  bookingHistory: CycleBooking[];
  activeCarpools: CarpoolRide[];
  peerReviews: UserRatingReview[];
  onUpdateProfile: (updatedData: { name: string; phone: string; profilePic: string }) => void;
}

export const UserProfileView: React.FC<UserProfileProps> = ({
  darkMode,
  currentUser,
  bookingHistory,
  activeCarpools,
  peerReviews,
  onUpdateProfile,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(currentUser.name);
  const [editPhone, setEditPhone] = useState(currentUser.phone);
  const [editProfilePic, setEditProfilePic] = useState(currentUser.profilePic);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: editName.trim(),
      phone: editPhone.trim(),
      profilePic: editProfilePic.trim(),
    });
    setIsEditing(false);
  };

  const handlePresetPic = (url: string) => {
    setEditProfilePic(url);
  };

  // Avatar choices
  const presetAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150&auto=format&fit=crop&q=80'
  ];

  return (
    <div id="profile-container" className="space-y-6">
      {/* Profile Header card info */}
      <div
        id="profile-summary-header"
        className={`p-6 rounded-2xl border transition-all duration-300 ${
          darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'
        }`}
      >
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left justify-between">
          <div className="flex flex-col md:flex-row gap-5 items-center md:items-start">
            <div className="relative">
              {currentUser.profilePic && !currentUser.profilePic.includes('sakshi_profile') ? (
                <img
                  src={currentUser.profilePic}
                  alt={currentUser.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-teal-400"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-black border-2 border-teal-400/40 text-neutral-150 font-bold flex items-center justify-center text-xl tracking-wider select-none shadow-sm">
                  {currentUser.name.split(' ').map(n => n[0]).join('')}
                </div>
              )}
              <span className="absolute bottom-0 right-0 p-1 bg-teal-400 text-neutral-950 font-black rounded-full text-[10px] w-5 h-5 flex items-center justify-center border border-neutral-950 shadow-sm" title="Verified Campus Member">
                ✓
              </span>
            </div>

            <div className="space-y-1">
              <h1 className="text-xl font-extrabold text-neutral-100 flex items-center gap-1.5 justify-center md:justify-start">
                {currentUser.name}
              </h1>
              <p className="text-xs text-neutral-400 font-medium flex items-center gap-1.5 justify-center md:justify-start">
                <Mail className="h-3.5 w-3.5 text-teal-400" />
                {currentUser.email}
              </p>
              <p className="text-xs text-neutral-400 font-medium flex items-center gap-1.5 justify-center md:justify-start">
                <Phone className="h-3.5 w-3.5 text-teal-400" />
                {currentUser.phone || 'No phone set'}
              </p>
              <div className="flex items-center gap-2 mt-1.5 justify-center md:justify-start flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full bg-neutral-800 text-teal-300 border border-neutral-700 text-[10px] font-mono capitalize">
                  Role: {currentUser.role === 'both' ? 'Owner & Renter' : currentUser.role}
                </span>
                <span className="flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                  ★ {currentUser.rating.toFixed(1)} / 5 ({currentUser.reviewCount} Ratings)
                </span>
              </div>
            </div>
          </div>

          <button
            id="toggle-edit-profile-btn"
            onClick={() => setIsEditing(!isEditing)}
            className="text-xs px-3.5 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 hover:text-white text-neutral-300 font-bold transition-all flex items-center gap-1.5"
          >
            <Edit3 className="h-4 w-4 text-teal-400" />
            {isEditing ? 'Cancel Edit' : 'Edit Contact Profile'}
          </button>
        </div>

        {isEditing && (
          <form id="edit-profile-form" onSubmit={handleUpdate} className="mt-6 pt-6 border-t border-neutral-800 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-teal-400">Update Profile Particulars</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                  Full Name
                </label>
                <input
                  id="profile-edit-name"
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                  Contact Number (Phone)
                </label>
                <input
                  id="profile-edit-phone"
                  type="text"
                  placeholder="+91 XXXXX XXXXX"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                Customize profile picture (Custom URL)
              </label>
              <input
                id="profile-edit-pic-url"
                type="text"
                value={editProfilePic}
                onChange={(e) => setEditProfilePic(e.target.value)}
                className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                  darkMode ? 'bg-neutral-950 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                }`}
              />

              {/* Presets Grid */}
              <div className="mt-3">
                <span className="text-[10px] text-neutral-400 font-bold block mb-1.5">Or choose a preset avatar:</span>
                <div className="flex gap-2">
                  {presetAvatars.map((url, i) => (
                    <button
                      id={`preset-avatar-btn-${i}`}
                      key={url}
                      type="button"
                      onClick={() => handlePresetPic(url)}
                      className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${
                        editProfilePic === url ? 'border-teal-400 scale-105 shadow' : 'border-transparent hover:scale-105'
                      }`}
                    >
                      <img src={url} alt={`preset avatar ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              id="save-profile-btn"
              type="submit"
              className="px-5 py-2.5 bg-teal-400 hover:bg-teal-500 text-neutral-950 font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="h-4 w-4" /> Save Attributes
            </button>
          </form>
        )}
      </div>

      {/* History and Activity details split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cycle renting history */}
        <div
          id="cycle-history-card"
          className={`lg:col-span-2 p-5 rounded-2xl border ${
            darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'
          }`}
        >
          <h2 className="text-sm font-bold flex items-center gap-1.5 mb-4 border-b border-neutral-800 pb-2">
            <History className="h-4.5 w-4.5 text-teal-400" />
            My Cycle Renting Logs ({bookingHistory.length})
          </h2>

          {bookingHistory.length === 0 ? (
            <div className="text-center py-10 text-neutral-500 text-xs">
              <p>You have not rented or listed any cycle trips yet.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {bookingHistory.map((b) => (
                <div id={`booking-log-item-${b.id}`} key={b.id} className="p-3 bg-neutral-950 rounded-xl border border-neutral-850 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <h3 className="font-extrabold text-neutral-200">{b.cycleBrand}</h3>
                    <p className="text-[10px] text-neutral-400">Owner: {b.ownerName}</p>
                    <p className="text-[10px] text-neutral-500 mt-1 font-mono">
                      Ride Status: {b.status === 'completed' ? 'Returned' : 'Active'}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[10px] text-neutral-400">Total Charged</p>
                    <p className="font-extrabold text-teal-300 font-mono mt-0.5">
                      {b.totalCost ? `₹${b.totalCost}` : 'Calculating...'}
                    </p>
                    {b.hoursUsed && (
                      <p className="text-[9px] text-neutral-500 mt-0.5">{b.hoursUsed.toFixed(1)} Hours Trip</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Managed Carpools listed / Joined */}
        <div
          id="carpools-history-card"
          className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'
          }`}
        >
          <h2 className="text-sm font-bold flex items-center gap-1.5 mb-4 border-b border-neutral-800 pb-2">
            <Car className="h-4.5 w-4.5 text-teal-400" />
            Joined Carpools ({activeCarpools.length})
          </h2>

          {activeCarpools.length === 0 ? (
            <div className="text-center py-10 text-neutral-500 text-xs">
              <p>No active carpools you\&apos;ve joined or offered.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeCarpools.map((p) => {
                const isCreator = p.creatorEmail === currentUser.email;
                return (
                  <div id={`profile-carpool-item-${p.id}`} key={p.id} className="p-3 bg-neutral-950 rounded-xl border border-neutral-850 space-y-1.5 text-xs">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-neutral-200 truncate pr-2">To: {p.destination}</span>
                      <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 bg-neutral-800 rounded">
                        {isCreator ? 'Owner' : 'Passenger'}
                      </span>
                    </div>
                    <p className="text-[10px] text-neutral-400">Departs: {p.departureTime}</p>
                    <p className="text-[10px] text-neutral-500">
                      Seats open: {p.availableSeats} / {p.initialSeats}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Renter Reviews from classmates */}
      <div
        id="classmate-reviews-card"
        className={`p-5 rounded-2xl border ${
          darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'
        }`}
      >
        <h2 className="text-sm font-bold flex items-center gap-1.5 mb-4 border-b border-neutral-800 pb-2">
          <MessageSquare className="h-4.5 w-4.5 text-teal-400" />
          Ratings & Reviews from Plaksha Peers ({peerReviews.length})
        </h2>

        {peerReviews.length === 0 ? (
          <p className="text-xs text-neutral-500 italic py-6">No classmate reviews logged yet. Complete trips to get rated!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {peerReviews.map((rev) => (
              <div id={`peer-rating-item-${rev.id}`} key={rev.id} className="p-3 bg-neutral-950 rounded-xl border border-neutral-850 flex flex-col justify-between text-xs">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-teal-400">{rev.authorName}</span>
                    <span className="text-[9px] uppercase font-mono bg-neutral-800 text-neutral-400 px-1.5 py-0.5 rounded">
                      Played: {rev.role}
                    </span>
                  </div>
                  <div className="flex text-amber-500 my-1">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-neutral-400 italic mt-1 leading-normal">&quot;{rev.comment}&quot;</p>
                </div>
                <p className="text-[10px] text-neutral-600 text-right mt-2 font-mono">{rev.date}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sleek, fully un-boxed borderless FAQ Section - satisfying "do not box the faqs" and "make them visible yet as least distinct as possible" */}
      <div id="settings-faq" className="mt-8 pt-6 border-t border-neutral-800/30">
        <h3 className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-3.5 flex items-center gap-1.5 font-mono">
          <HelpCircle className="h-3.5 w-3.5 text-neutral-600" /> Frequently Asked Questions
        </h3>
        <div className="space-y-2 max-w-3xl">
          {[
            {
              q: "How does the postpaid cycle rental tariff work?",
              a: "Rentals are registered peer-to-peer at a zero upfront cost. Renters settle billing on return at a rate of ₹10 per hour of usage directly with the owner list."
            },
            {
              q: "What dictates shuttle automatic dispatch schedules?",
              a: "Shuttle routes dispatch automatically once they hit a minimum group reservation of 10 student signups. Safe student transport capacity is capped at a strict maximum limit of 18 passengers per dispatch."
            },
            {
              q: "How are payments managed inside CampusFlow?",
              a: "We have pre-wired a simulated sandbox Razorpay checkout widget for instant peer-to-peer mobile payments. Rates can be settled instantly via credit card, net banking, or simulated UPI handles."
            },
            {
              q: "Who is eligible to participate in CampusFlow carpooling?",
              a: "Any campus verified commuter list is preloaded and eligible. Make sure you use a valid verified email profile like gmail or campus address to log in."
            }
          ].map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                id={`faq-item-${idx}`}
                className="border-b border-neutral-800/15 dark:border-neutral-800/30 pb-2.5 last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between py-1 text-left outline-none cursor-pointer text-neutral-400 dark:text-neutral-500 hover:text-neutral-300 transition-colors"
                >
                  <span className="text-[11px] font-mono tracking-tight font-medium leading-normal">
                    {item.q}
                  </span>
                  <span className="text-neutral-600 text-[11px] ml-2 select-none">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p className="pt-1 text-[11px] leading-relaxed text-neutral-500 dark:text-neutral-600">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
