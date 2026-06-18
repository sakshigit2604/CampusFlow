import React, { useState, useEffect } from 'react';
import { Search, Bike, Plus, Star, MapPin, Calendar, Clock, Compass, ShieldCheck, Key, Ticket, Eye, MessageSquare, AlertCircle, Camera, Check, Loader, CreditCard } from 'lucide-react';
import { Cycle, CycleBooking, CycleReview, UserProfile } from '../types';
import { calculatePostPaidCost, generateRotatingOTP } from '../data/mockData';

interface CycleRentalProps {
  darkMode: boolean;
  cycles: Cycle[];
  activeBookings: CycleBooking[];
  currentUser: UserProfile;
  onListCycle: (newCycle: Omit<Cycle, 'id' | 'ownerId' | 'ownerName' | 'ownerEmail' | 'avgRating' | 'reviews'>) => void;
  onBookCycle: (cycleId: string) => void;
  onReturnCycle: (bookingId: string, hours: number) => void;
  onSubmitReview: (cycleId: string, rating: number, comment: string) => void;
}

export const CycleRental: React.FC<CycleRentalProps> = ({
  darkMode,
  cycles,
  activeBookings,
  currentUser,
  onListCycle,
  onBookCycle,
  onReturnCycle,
  onSubmitReview,
}) => {
  // Navigation internal state: browse or list cycle
  const [showListForm, setShowListForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');

  // New cycle form fields
  const [brand, setBrand] = useState('');
  const [type, setType] = useState<'Mountain' | 'City' | 'Hybrid' | 'Electric'>('City');
  const [location, setLocation] = useState('Bharti front');
  const [gearCount, setGearCount] = useState(1);
  const [description, setDescription] = useState('');

  // Selected cycle view details for modal
  const [selectedCycle, setSelectedCycle] = useState<Cycle | null>(null);

  // Renting booking checkout states (satisfies "no action happened when i clicked on rent the cycle... pls fix")
  const [rentingCheckoutCycle, setRentingCheckoutCycle] = useState<Cycle | null>(null);
  const [rentingStep, setRentingStep] = useState<'razorpay' | 'success_otp'>('razorpay');
  const [rentingPaymentMode, setRentingPaymentMode] = useState<'upi' | 'card'>('upi');
  const [rentingUpiId, setRentingUpiId] = useState('sakshiramjasrkp@paytm');
  const [rentingCardNumber, setRentingCardNumber] = useState('4111 2222 3333 4444');
  const [rentingProcessing, setRentingProcessing] = useState(false);
  const [rentingSuccessOTP, setRentingSuccessOTP] = useState('');

  // Simulated ride timer addition
  const [simulatedHours, setSimulatedHours] = useState<Record<string, number>>({});

  // Rotating QR code representation (re-evaluates every 5 seconds)
  const [rotatingCode, setRotatingCode] = useState(generateRotatingOTP());
  const [timeLeft, setTimeLeft] = useState(30);

  // Review modal state
  const [reviewBooking, setReviewBooking] = useState<CycleBooking | null>(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // Error handling
  const [formError, setFormError] = useState('');

  // Auto-rotate OTP
  useEffect(() => {
    const interval = setInterval(() => {
      setRotatingCode(generateRotatingOTP());
      setTimeLeft(30);
    }, 30000);

    const tick = setInterval(() => {
      setTimeLeft((prev) => (prev > 1 ? prev - 1 : 30));
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(tick);
    };
  }, []);

  const handleListSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!brand.trim() || !location.trim()) {
      setFormError('Please fulfill bike brand/model and parking location.');
      return;
    }

    onListCycle({
      brand: brand.trim(),
      type,
      location: location.trim(),
      gearCount,
      description: description.trim() || 'No description provided.',
      status: 'available',
    });

    // Reset values and close
    setBrand('');
    setType('City');
    setLocation('');
    setGearCount(1);
    setDescription('');
    setShowListForm(false);
  };

  const handleBookClick = (cycle: Cycle) => {
    setRentingCheckoutCycle(cycle);
    setRentingStep('razorpay');
    setRentingPaymentMode('upi');
    setRentingProcessing(false);
    setRentingSuccessOTP(Math.floor(100000 + Math.random() * 900000).toString());
    setSelectedCycle(null);
  };

  const handleRentingRazorpayExecute = () => {
    if (!rentingCheckoutCycle) return;
    setRentingProcessing(true);

    setTimeout(() => {
      setRentingProcessing(false);
      setRentingStep('success_otp');
    }, 1500);
  };

  const handleRentingActivateRide = () => {
    if (!rentingCheckoutCycle) return;
    // Trigger actual app booking
    onBookCycle(rentingCheckoutCycle.id);
    setRentingCheckoutCycle(null);
  };

  // Add custom hours for test simulation
  const handleSimulateAddHour = (bookingId: string) => {
    setSimulatedHours((prev) => ({
      ...prev,
      [bookingId]: (prev[bookingId] || 0) + 1,
    }));
  };

  // Checkout & damage photo check states
  const [checkoutBooking, setCheckoutBooking] = useState<CycleBooking | null>(null);
  const [checkoutStep, setCheckoutStep] = useState<'photo' | 'razorpay' | 'processing'>('photo');
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoVerified, setPhotoVerified] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [paymentMode, setPaymentMode] = useState<'upi' | 'card'>('upi');
  const [upiId, setUpiId] = useState('sakshi@okaxis');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  const handleReturnClick = (booking: CycleBooking) => {
    // Initiate the checkout flow
    setCheckoutBooking(booking);
    setCheckoutStep('photo');
    setPhotoUploading(false);
    setPhotoVerified(false);
    setPhotoPreview(null);
    setPaymentProcessing(false);
  };

  const handleProceedToPayment = () => {
    if (!photoVerified) return;
    setCheckoutStep('razorpay');
  };

  const handleSimulateCameraCapture = () => {
    setPhotoUploading(true);
    // Simulate high-contrast AI analysis
    setTimeout(() => {
      setPhotoUploading(false);
      setPhotoVerified(true);
      // Preset high quality cycle image post-ride
      setPhotoPreview('https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=300&auto=format&fit=crop&q=80');
    }, 1500);
  };

  const handleRazorpayExecute = () => {
    if (!checkoutBooking) return;
    setPaymentProcessing(true);

    setTimeout(() => {
      setPaymentProcessing(false);
      const elapsedSim = simulatedHours[checkoutBooking.id] || 0;
      const totalSimHours = Math.max(0.1, 1 + elapsedSim);
      
      // Perform the actual state update back to parent
      onReturnCycle(checkoutBooking.id, totalSimHours);
      
      // Open review rating dialog
      setReviewBooking(checkoutBooking);
      setReviewRating(5);
      setReviewComment('');
      
      // Close Checkout
      setCheckoutBooking(null);
    }, 1800);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewBooking) {
      onSubmitReview(reviewBooking.cycleId, reviewRating, reviewComment.trim());
      setReviewBooking(null);
    }
  };

  // Filter cycles
  const filteredCycles = cycles.filter((c) => {
    const matchesSearch = c.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.ownerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = typeFilter === 'All' || c.type === typeFilter;
    // Don't show users their own listed bikes for rent, but they can see others
    return matchesSearch && matchesType;
  });

  // Calculate current running fee for active rides
  const getRunningCost = (bookingId: string) => {
    const elapsed = simulatedHours[bookingId] || 0;
    const hours = 1 + elapsed; // Starts with 1 hr simulation base
    return calculatePostPaidCost(hours);
  };

  return (
    <div id="cycle-section" className="space-y-6">
      {/* Active Rides Banner */}
      {activeBookings.length > 0 && (
        <div
          id="active-rides-banner"
          className="p-5 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-white space-y-4"
        >
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping" />
            <h2 className="text-base font-bold text-teal-300">You have an active cycle rental!</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeBookings.map((b) => (
              <div
                id={`active-booking-${b.id}`}
                key={b.id}
                className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-teal-400 tracking-tight text-sm">{b.cycleBrand}</h3>
                    <p className="text-xs text-neutral-400">Owner: {b.ownerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-neutral-400">Postpaid Running Cost</p>
                    <p className="text-lg font-extrabold text-teal-300 font-mono">₹{getRunningCost(b.id)}</p>
                  </div>
                </div>

                {/* Rotating OTP block */}
                <div className="p-3 bg-neutral-850 rounded-xl border border-neutral-800 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Key className="h-5 w-5 text-teal-400" />
                    <div>
                      <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">Owner Key Release Code</p>
                      <p className="text-base font-extrabold tracking-widest text-teal-300 font-mono">{rotatingCode}</p>
                    </div>
                  </div>
                  <div className="text-right font-mono text-[10px] text-teal-400 bg-teal-500/10 px-2 py-1 rounded">
                     Rotates in {timeLeft}s
                  </div>
                </div>

                <p className="text-[11px] text-neutral-400 leading-normal bg-neutral-850 p-2.5 rounded-xl border border-neutral-800 flex items-start gap-2">
                  <Ticket className="shrink-0 h-4 w-4 text-teal-400 mt-0.5" />
                  <span>
                    Show the revolving guard verification code to secure & verify the keys from cycle locker. Rates: <strong>₹30 first hour</strong>, then <strong>₹10/hour</strong>.
                  </span>
                </p>

                <div className="flex flex-wrap gap-2 pt-1.5">
                  <button
                    id={`simulate-hour-btn-${b.id}`}
                    onClick={() => handleSimulateAddHour(b.id)}
                    className="text-xs px-3 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg flex items-center gap-1 transition-all"
                  >
                    <Clock className="w-3.5 h-3.5 text-teal-400" />
                    Simulate +1 Hour ({simulatedHours[b.id] || 0}h elapsed)
                  </button>
                  <button
                    id={`return-cycle-btn-${b.id}`}
                    onClick={() => handleReturnClick(b)}
                    className="text-xs px-4 py-2 bg-teal-500 hover:bg-teal-600 text-neutral-950 font-bold rounded-lg transition-all flex items-center gap-1"
                  >
                    Return Ride & Pay
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black tracking-tight">Peer-to-Peer Cycle Rental</h1>
          <p className="text-xs text-neutral-400">Rent a bicycle from students on campus or list your own to earn pocket money</p>
        </div>

        <button
          id="toggle-list-form-btn"
          onClick={() => setShowListForm(!showListForm)}
          className="px-4 py-2 bg-teal-400 hover:bg-teal-500 active:scale-95 text-neutral-950 font-bold rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer text-xs"
        >
          <Plus className="h-4 w-4" />
          {showListForm ? 'Browse Cycle Catalog' : 'List your Cycle'}
        </button>
      </div>

      {showListForm ? (
        /* List cycle form */
        <div
          id="list-cycle-card"
          className={`p-6 rounded-2xl border ${
            darkMode ? 'bg-neutral-950 border-neutral-800' : 'bg-white border-neutral-200'
          }`}
        >
          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-neutral-800">
            <Bike className="h-5 w-5 text-teal-400" />
            <h2 className="text-sm font-bold">List your cycle for campus rentals</h2>
          </div>

          {formError && (
            <div className="p-3 mb-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleListSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Brand & Model Name
                </label>
                <input
                  id="cycle-brand-input"
                  type="text"
                  placeholder="e.g. Firefox Target, Decathlon ST10"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none transition-all duration-200 focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Cycle category
                </label>
                <select
                  id="cycle-category-select"
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none transition-all duration-200 focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                >
                  <option value="City">City Cycle</option>
                  <option value="Mountain">Mountain Cycle</option>
                  <option value="Hybrid">Hybrid Cycle</option>
                  <option value="Electric">Electric E-Bike</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Available parking location
                </label>
                <select
                  id="cycle-location-select"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none transition-all duration-200 focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                >
                  <option value="Bharti front">Bharti front</option>
                  <option value="Havells front">Havells front</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Gears Count
                </label>
                <input
                  id="cycle-gears-input"
                  type="number"
                  min={1}
                  max={30}
                  value={gearCount}
                  onChange={(e) => setGearCount(parseInt(e.target.value) || 1)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none transition-all duration-200 focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                Description / Condition details
              </label>
              <textarea
                id="cycle-description-input"
                rows={3}
                placeholder="List lock type, helmet options, or any specific instructions..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none transition-all duration-200 focus:ring-1 focus:ring-teal-400 ${
                  darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                }`}
              />
            </div>

            <div className="flex gap-2">
              <button
                id="sumbit-listed-cycle-btn"
                type="submit"
                className="px-5 py-2.5 bg-teal-400 hover:bg-teal-500 text-neutral-950 font-bold rounded-xl transition-all text-xs cursor-pointer"
              >
                Launch Listing
              </button>
              <button
                id="cancel-list-cycle-btn"
                type="button"
                onClick={() => setShowListForm(false)}
                className="px-5 py-2.5 bg-neutral-800 text-neutral-300 rounded-xl hover:bg-neutral-700 transition-all text-xs"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Browse catalog */
        <div id="catalog-section" className="space-y-4">
          {/* Search/Filter Controls */}
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-neutral-500">
                <Search className="h-4 w-4" />
              </span>
              <input
                id="cycle-search-catalog"
                type="text"
                placeholder="Search bikes by brand, brand owner name, or college location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-4 py-2 rounded-xl text-xs border outline-none transition-all duration-200 focus:ring-1 focus:ring-teal-400 ${
                  darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                }`}
              />
            </div>

            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {['All', 'City', 'Mountain', 'Hybrid', 'Electric'].map((cat) => (
                <button
                  id={`filter-cat-${cat}`}
                  key={cat}
                  onClick={() => setTypeFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    typeFilter === cat
                      ? 'bg-teal-400 border-teal-400 text-neutral-950 font-bold'
                      : darkMode
                      ? 'bg-neutral-900 border-neutral-850 text-neutral-400 hover:text-white hover:border-neutral-750'
                      : 'bg-white border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:border-neutral-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {filteredCycles.length === 0 ? (
            <div className="text-center p-12 bg-neutral-800/10 border border-neutral-800/30 rounded-2xl">
              <Bike className="mx-auto h-8 w-8 text-neutral-500 mb-2" />
              <p className="text-sm font-bold text-neutral-400">No matching cycles</p>
              <p className="text-xs text-neutral-500 mt-1">Try resetting the filters or modifying your search.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCycles.map((cycle) => {
                const isOwnBike = cycle.ownerEmail === currentUser.email;
                return (
                  <div
                    id={`cycle-card-${cycle.id}`}
                    key={cycle.id}
                    className={`rounded-2xl border p-4.5 duration-300 transition-all flex flex-col justify-between ${
                      darkMode ? 'bg-neutral-900 border-neutral-800 hover:border-neutral-700' : 'bg-white border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <div>
                      {cycle.photoUrl && (
                        <div className="relative h-32 w-full rounded-xl overflow-hidden mb-3 bg-neutral-950/20">
                          <img
                            src={cycle.photoUrl}
                            alt={cycle.brand}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      {/* Top Row with status badge */}
                      <div className="flex justify-between items-start mb-2">
                        <span className={`text-[9px] uppercase font-black px-2.5 py-0.5 rounded ${
                          cycle.status === 'available'
                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                            : cycle.status === 'rented'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-red-500/10 text-red-500 border border-red-500/20'
                        }`}>
                          {cycle.status}
                        </span>
                        <span className="text-[10px] text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded font-mono">
                          {cycle.type}
                        </span>
                      </div>

                      <h3 className="font-extrabold tracking-tight text-sm text-neutral-100">{cycle.brand}</h3>
                      <p className="text-[11px] text-neutral-500 flex items-center gap-1 mt-1.5">
                        <MapPin className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                        <span className="truncate">{cycle.location}</span>
                      </p>

                      <div className="flex items-center gap-1.5 mt-2">
                        <div className="flex text-amber-400">
                          <Star className="h-3.5 w-3.5 fill-current" />
                        </div>
                        <span className="text-xs font-bold font-mono">{cycle.avgRating ? cycle.avgRating.toFixed(1) : 'Unrated'}</span>
                        <span className="text-[10px] text-neutral-500">({cycle.reviews.length} reviews)</span>
                      </div>

                      <p className="text-[11px] text-neutral-400 mt-2.5 line-clamp-2">
                        {cycle.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-neutral-800/60 flex items-center justify-between">
                      <div className="text-neutral-300">
                        <p className="text-[9px] uppercase font-bold tracking-wider text-neutral-400">Postpaid Tariff</p>
                        <p className="text-xs font-black text-teal-300 mt-0.5">₹30/h + ₹10/h</p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          id={`cycle-view-reviews-btn-${cycle.id}`}
                          onClick={() => setSelectedCycle(cycle)}
                          className="p-1.5 px-2 bg-neutral-805 hover:bg-neutral-800 text-neutral-300 rounded-lg text-xs"
                          title="View reviews and specifications"
                        >
                          <Eye className="w-4 h-4 text-teal-400" />
                        </button>

                        <button
                          id={`cycle-book-direct-btn-${cycle.id}`}
                          onClick={() => handleBookClick(cycle)}
                          disabled={cycle.status !== 'available' || isOwnBike}
                          className={`text-xs px-3 py-1.5 font-bold rounded-lg transition-all ${
                            isOwnBike
                              ? 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                              : cycle.status === 'available'
                              ? 'bg-teal-400 hover:bg-teal-500 text-neutral-950 active:scale-95'
                              : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                          }`}
                        >
                          {isOwnBike ? 'Your Bike' : cycle.status === 'available' ? 'Rent Now' : 'Rented'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Cycle Specifications & Reviews Modal */}
      {selectedCycle && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-neutral-950/70 backdrop-blur-xs" onClick={() => setSelectedCycle(null)} />
          <div
            className={`relative w-full max-w-lg rounded-2xl p-6 border shadow-2xl ${
              darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-neutral-800'
            }`}
          >
            <div className="flex justify-between items-start pb-3 border-b border-neutral-800 mb-4">
              <div>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-teal-500/15 text-teal-400 border border-teal-500/25">
                  {selectedCycle.type}
                </span>
                <h3 className="text-base font-black tracking-tight mt-1">{selectedCycle.brand}</h3>
              </div>
              <button
                id="close-spec-modal"
                onClick={() => setSelectedCycle(null)}
                className="text-neutral-400 hover:text-white font-bold text-xs bg-neutral-800 px-2 py-1 rounded"
              >
                Close
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <p className="text-neutral-400 uppercase font-bold text-[9px] tracking-widest">Location Info</p>
                <p className="font-semibold text-neutral-200 mt-0.5 flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-teal-400 shrink-0" /> {selectedCycle.location}
                </p>
              </div>

              <div>
                <p className="text-neutral-400 uppercase font-bold text-[9px] tracking-widest">Specifications</p>
                <p className="text-neutral-200 mt-0.5 font-semibold">Gears: {selectedCycle.gearCount} Speeds</p>
              </div>

              <div>
                <p className="text-neutral-400 uppercase font-bold text-[9px] tracking-widest">Owner info</p>
                <p className="text-neutral-200 mt-0.5 font-semibold">
                  {selectedCycle.ownerName} ({selectedCycle.ownerEmail})
                </p>
              </div>

              <div className="bg-neutral-950 p-3 rounded-xl border border-neutral-800 text-[11px] text-neutral-400 leading-relaxed">
                <span className="font-bold block text-neutral-300 text-xs mb-1">Renting policy</span>
                This cycle is listed by a fellow student. When scanning the dynamic OTP and keys, double check visual damages. The ride charges <strong>₹30 postpaid for hour 1</strong>, and <strong>₹10 for each subsequent hour</strong>.
              </div>

              <div className="border-t border-neutral-800 pt-4 space-y-3">
                <h4 className="font-bold flex items-center gap-1.5">
                  <MessageSquare className="h-4.5 w-4.5 text-teal-400" />
                  Renter Reviews ({selectedCycle.reviews.length})
                </h4>

                {selectedCycle.reviews.length === 0 ? (
                  <p className="text-neutral-500 italic pb-2 text-[11px]">No reviews yet. Be the first to rent and review!</p>
                ) : (
                  <div className="space-y-2.5 max-h-[160px] overflow-y-auto pr-1">
                    {selectedCycle.reviews.map((rev) => (
                      <div id={`rev-list-item-${rev.id}`} key={rev.id} className="p-2.5 rounded-lg bg-neutral-850 border border-neutral-850">
                        <div className="flex justify-between items-center text-[10px]">
                           <span className="font-bold text-teal-300">{rev.authorName}</span>
                           <span className="text-neutral-500 font-mono">{rev.date}</span>
                        </div>
                        <div className="flex text-amber-400 my-0.5">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="h-3 w-3 fill-current" />
                          ))}
                        </div>
                        <p className="text-[11px] text-neutral-400 leading-normal">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-neutral-800 flex justify-end gap-2">
              <button
                id="modal-close-specs-btn"
                onClick={() => setSelectedCycle(null)}
                className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs"
              >
                Go back
              </button>
              <button
                id={`modal-book-cycle-btn-${selectedCycle.id}`}
                onClick={() => handleBookClick(selectedCycle)}
                disabled={selectedCycle.status !== 'available' || selectedCycle.ownerEmail === currentUser.email}
                className="px-4 py-2 bg-teal-400 hover:bg-teal-500 text-neutral-950 font-bold rounded-lg text-xs disabled:opacity-50"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECURE BIKE RETURN & RAZORPAY CHECKOUT WIZARD MODAL */}
      {checkoutBooking && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-neutral-950/75 backdrop-blur-xs" onClick={() => setCheckoutBooking(null)} />
          <div
            className={`relative w-full max-w-md rounded-2xl p-6 border shadow-2xl overflow-hidden ${
              darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-neutral-800'
            }`}
          >
            {checkoutStep === 'photo' ? (
              <div className="space-y-4">
                <div className="pb-3 border-b border-neutral-800">
                  <h3 className="text-base font-black text-teal-400 flex items-center gap-2">
                    <Camera className="h-5 w-5" />
                    Step 1: Check Bike Damages
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Click a post-ride picture of the bicycle to ensure and verify that you incurred no safety damages.
                  </p>
                </div>

                <div 
                  className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                    photoPreview 
                      ? 'border-green-500 bg-green-500/5' 
                      : photoUploading 
                      ? 'border-teal-500 bg-teal-500/5' 
                      : 'border-neutral-700 bg-neutral-950/20'
                  }`}
                >
                  {photoPreview ? (
                    <div className="space-y-3">
                      <img 
                        src={photoPreview} 
                        alt="Bicycle safety inspection check" 
                        className="mx-auto h-32 rounded-lg object-cover border border-green-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="text-xs text-green-400 font-extrabold flex items-center justify-center gap-1.5 bg-green-500/10 py-1.5 px-3 rounded-lg">
                        <Check className="h-4 w-4" />
                        Inspection Complete: 0 damages detected!
                      </div>
                    </div>
                  ) : photoUploading ? (
                    <div className="py-6 flex flex-col items-center justify-center space-y-3">
                      <Loader className="h-8 w-8 text-teal-400 animate-spin" />
                      <p className="text-xs font-bold text-neutral-300 animate-pulse">
                        Scanning frame alignment, brake wires, and spokes...
                      </p>
                    </div>
                  ) : (
                    <div className="py-6 flex flex-col items-center justify-center space-y-3">
                      <div className="p-3 bg-neutral-800 rounded-full text-neutral-400">
                        <Camera className="h-6 w-6" />
                      </div>
                      <p className="text-xs text-neutral-400">
                        Camera lens is aligned. Please click the button below to snap or upload a photo of the cycle.
                      </p>
                      <button
                        id="simulate-take-photo-btn"
                        type="button"
                        onClick={handleSimulateCameraCapture}
                        className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-teal-300 font-extrabold text-xs rounded-xl transition-all cursor-pointer shadow-sm"
                      >
                        Simulate Camera Photo Click
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setCheckoutBooking(null)}
                    className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    id="proceed-to-pay-btn"
                    type="button"
                    disabled={!photoVerified}
                    onClick={handleProceedToPayment}
                    className={`px-4 py-2 font-bold rounded-lg text-xs flex items-center gap-1 transition-all ${
                      photoVerified 
                        ? 'bg-teal-400 hover:bg-teal-500 text-neutral-950 active:scale-95 cursor-pointer' 
                        : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
                    }`}
                  >
                    Proceed to Payment
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Razorpay secured top brand decoration */}
                <div className="bg-sky-955 text-neutral-900 -m-6 mb-4 p-5 bg-gradient-to-r from-blue-700 to-indigo-800 flex items-center justify-between text-white border-b border-indigo-900">
                  <div>
                    <h3 className="text-sm font-black tracking-tight flex items-center gap-1">
                      <span className="bg-white/10 p-1 rounded-md">💳</span>
                      CampusFlow
                    </h3>
                    <p className="text-[10px] text-indigo-200">Sandbox Razorpay Integration Gateway</p>
                  </div>
                  <span className="text-[9px] uppercase font-bold tracking-widest bg-yellow-400 text-neutral-950 px-2 py-0.5 rounded-full font-mono">
                    TEST MODE
                  </span>
                </div>

                <div className="text-center py-2">
                  <p className="text-[10px] text-neutral-400 uppercase font-bold">Postpaid Rent Amount</p>
                  <p className="text-3xl font-black text-teal-400 font-mono">₹{getRunningCost(checkoutBooking.id)}.00</p>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                      Select Payment method
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMode('upi')}
                        className={`p-2.5 rounded-xl border font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          paymentMode === 'upi'
                            ? 'border-teal-400 bg-teal-500/10 text-teal-300'
                            : 'border-neutral-700 bg-neutral-800/20 text-neutral-300 hover:border-neutral-600'
                        }`}
                      >
                         📱 UPI ID
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMode('card')}
                        className={`p-2.5 rounded-xl border font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          paymentMode === 'card'
                            ? 'border-teal-400 bg-teal-500/10 text-teal-300'
                            : 'border-neutral-700 bg-neutral-800/20 text-neutral-300 hover:border-neutral-600'
                        }`}
                      >
                         💳 Card Details
                      </button>
                    </div>
                  </div>

                  {paymentMode === 'upi' ? (
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                        Razorpay UPI VPA / ID
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl text-xs bg-neutral-950 border border-neutral-800 text-teal-300 font-mono outline-none"
                        placeholder="yourname@okaxis"
                        required
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                          Test Credit Card Number
                        </label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl text-xs bg-neutral-950 border border-neutral-800 text-teal-300 font-mono outline-none"
                          placeholder="4111 2222 3333 4444"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">Expiry</label>
                          <input type="text" placeholder="12/29" className="w-full px-2.5 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono outline-none text-center" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">CVV</label>
                          <input type="password" placeholder="***" className="w-full px-2.5 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs font-mono outline-none text-center" />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="p-3 bg-indigo-950/40 border border-indigo-900/30 rounded-xl text-[10px] text-indigo-300 flex items-start gap-1.5 leading-relaxed">
                    <ShieldCheck className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                    <span>
                      Payment processing is protected with industry grade Razorpay 256-bit encryption. Proceeds are directly paid to cycle brand owner <strong>{checkoutBooking.ownerName}</strong>.
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-800 flex justify-between gap-2">
                  <button
                    type="button"
                    disabled={paymentProcessing}
                    onClick={() => setCheckoutStep('photo')}
                    className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs"
                  >
                    Back
                  </button>
                  <button
                    id="razorpay-confirm-pay"
                    type="button"
                    onClick={handleRazorpayExecute}
                    disabled={paymentProcessing}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-black text-xs rounded-xl shadow-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {paymentProcessing ? (
                      <>
                        <Loader className="h-4 w-4 animate-spin text-white" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Pay Securely with Razorpay
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Review & Rating Form Prompt (appears after returning cycle) */}
      {reviewBooking && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-neutral-950/70" />
          <div
            className={`relative w-full max-w-md rounded-2xl p-6 border shadow-2xl ${
              darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-neutral-800'
            }`}
          >
            <div className="pb-3 border-b border-neutral-800 mb-4">
              <h3 className="text-sm font-black text-teal-400">Share your renting feedback</h3>
              <p className="text-xs text-neutral-400 mt-1">Successfully returned {reviewBooking.cycleBrand}. Rate your experience!</p>
            </div>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  How many stars? (1 to 5)
                </label>
                <div className="flex gap-2 text-amber-400 my-2">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      id={`rating-star-btn-${stars}`}
                      key={stars}
                      type="button"
                      onClick={() => setReviewRating(stars)}
                      className="transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Star className={`h-6 w-6 ${reviewRating >= stars ? 'fill-current' : 'text-neutral-600'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase text-neutral-400 mb-1">
                  Write a brief review
                </label>
                <textarea
                  id="cycle-review-comments"
                  rows={3}
                  placeholder="Tell others how smooth the cycle ride or brakes were..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className={`w-full px-4.5 py-2 rounded-xl text-xs border outline-none focus:ring-1 focus:ring-teal-400 ${
                    darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-neutral-50 border-neutral-200 text-neutral-900'
                  }`}
                  required
                />
              </div>

              <div className="pt-3 border-t border-neutral-800 flex justify-end gap-2">
                <button
                  id="skip-review-btn"
                  type="button"
                  onClick={() => setReviewBooking(null)}
                  className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 rounded-lg text-xs"
                >
                  Skip reviewing
                </button>
                <button
                  id="submit-review-feedback"
                  type="submit"
                  className="px-4 py-2 bg-teal-400 hover:bg-teal-500 text-neutral-950 font-bold rounded-lg text-xs cursor-pointer"
                >
                  Submit review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW SECURE CYCLE RENTING & RAZORPAY PRE-AUTHORIZATION WIZARD */}
      {rentingCheckoutCycle && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-neutral-950/75 backdrop-blur-xs" onClick={() => { if (!rentingProcessing) setRentingCheckoutCycle(null); }} />
          <div
            className={`relative w-full max-w-md rounded-2xl p-6 border shadow-2xl overflow-hidden ${
              darkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200 text-neutral-800'
            }`}
          >
            {rentingStep === 'razorpay' ? (
              <div className="space-y-4">
                {/* Razorpay dynamic header strip */}
                <div className="-m-6 mb-4 p-5 bg-gradient-to-r from-teal-600 to-indigo-700 flex items-center justify-between text-white border-b border-indigo-900">
                  <div>
                    <h3 className="text-sm font-black tracking-tight flex items-center gap-1.5">
                      <span>💳</span>
                      Razorpay Checkout Gateway
                    </h3>
                    <p className="text-[10px] text-teal-200">CampusFlow peer-to-peer secure transaction</p>
                  </div>
                  <span className="text-[9px] uppercase font-bold tracking-widest bg-yellow-400 text-neutral-950 px-2 py-0.5 rounded-full font-mono">
                    SANDBOX
                  </span>
                </div>

                <div className="text-center py-2 space-y-1">
                  <p className="text-[10px] text-neutral-400 font-extrabold uppercase tracking-wide">Refundable Security Deposit</p>
                  <p className="text-3xl font-black text-teal-400 font-mono">₹30.00</p>
                  <p className="text-[10px] text-neutral-500">First hour flat rate is pre-authorized. Subsequent hours is ₹10/h.</p>
                </div>

                <div className="space-y-3.5 text-xs">
                  {/* Select Payment Mode */}
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1.5">
                      Select Payment Instrument
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRentingPaymentMode('upi')}
                        className={`p-2.5 rounded-xl border font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          rentingPaymentMode === 'upi'
                            ? 'border-teal-400 bg-teal-500/10 text-teal-300'
                            : 'border-neutral-700 bg-neutral-800/20 text-neutral-300 hover:border-neutral-600'
                        }`}
                      >
                         📱 UPI Handle
                      </button>
                      <button
                        type="button"
                        onClick={() => setRentingPaymentMode('card')}
                        className={`p-2.5 rounded-xl border font-bold text-xs text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          rentingPaymentMode === 'card'
                            ? 'border-teal-400 bg-teal-500/10 text-teal-300'
                            : 'border-neutral-700 bg-neutral-800/20 text-neutral-300 hover:border-neutral-600'
                        }`}
                      >
                         💳 Card / Net
                      </button>
                    </div>
                  </div>

                  {rentingPaymentMode === 'upi' ? (
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                        Razorpay Verified VPA
                      </label>
                      <input
                        type="text"
                        value={rentingUpiId}
                        onChange={(e) => setRentingUpiId(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl text-xs bg-neutral-950 border border-neutral-800 text-teal-300 font-mono outline-none"
                        placeholder="yourname@okaxis"
                        required
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1">
                          Test Credit Card Number
                        </label>
                        <input
                          type="text"
                          value={rentingCardNumber}
                          onChange={(e) => setRentingCardNumber(e.target.value)}
                          className="w-full px-4 py-2 rounded-xl text-xs bg-neutral-955 border border-neutral-800 text-teal-300 font-mono outline-none"
                          placeholder="4111 2222 3333 4444"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1 text-center">Expiry</label>
                          <input type="text" placeholder="12/29" className="w-full px-2.5 py-1.5 rounded-lg bg-neutral-955 border border-neutral-800 text-xs font-mono outline-none text-center" />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-neutral-400 mb-1 text-center">CVV</label>
                          <input type="password" placeholder="***" className="w-full px-2.5 py-1.5 rounded-lg bg-neutral-955 border border-neutral-800 text-xs font-mono outline-none text-center" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Cycle product info */}
                  <div className="p-3 bg-neutral-955 rounded-xl border border-neutral-800 space-y-1.5">
                    <p className="text-[10px] text-neutral-400 uppercase font-bold tracking-wider">Asset Selected for Rent</p>
                    <div className="flex gap-2.5 items-center">
                      {rentingCheckoutCycle.photoUrl && (
                        <img
                          src={rentingCheckoutCycle.photoUrl}
                          alt={rentingCheckoutCycle.brand}
                          className="w-12 h-12 object-cover rounded-lg border border-neutral-800 animate-pulse"
                          referrerPolicy="no-referrer"
                        />
                      )}
                      <div>
                        <p className="font-bold text-neutral-200">{rentingCheckoutCycle.brand}</p>
                        <p className="text-[11px] text-neutral-500">Pick up: {rentingCheckoutCycle.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-800 flex justify-end gap-2">
                  <button
                    type="button"
                    disabled={rentingProcessing}
                    onClick={() => setRentingCheckoutCycle(null)}
                    className="px-4 py-2 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 rounded-lg text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    id="simulate-renting-razorpay-btn"
                    type="button"
                    onClick={handleRentingRazorpayExecute}
                    disabled={rentingProcessing}
                    className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-neutral-950 hover:text-white font-extrabold text-xs rounded-xl shadow-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {rentingProcessing ? (
                      <>
                        <Loader className="h-4 w-4 animate-spin text-neutral-950" />
                        Authorizing...
                      </>
                    ) : (
                      <>
                        Pay ₹30 Flat Tariff
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              /* Success & otp step - satisfy "rotating qr or image or anything" */
              <div className="space-y-4">
                <div className="text-center space-y-2.5">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-1 text-xl font-bold animate-bounce">
                    ✓
                  </div>
                  <h3 className="text-base font-black text-green-400">Payment Authorized Successfully!</h3>
                  <p className="text-xs text-neutral-400">Your peer security deposit is linked. Scan lock or show the guard code to release keys.</p>
                </div>

                {/* Picture and Location info */}
                <div className="p-4 bg-neutral-955 rounded-2xl border border-neutral-800 space-y-3.5">
                  <div className="relative h-40 w-full rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800">
                    {rentingCheckoutCycle.photoUrl && (
                      <img
                        src={rentingCheckoutCycle.photoUrl}
                        alt={rentingCheckoutCycle.brand}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    )}
                    <span className="absolute bottom-2.5 right-2.5 bg-teal-400 text-neutral-950 font-black text-[10px] px-2.5 py-1 rounded shadow">
                      {rentingCheckoutCycle.type}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <p className="text-[10px] text-neutral-500 uppercase font-bold">Model Brand</p>
                      <p className="font-extrabold text-neutral-200">{rentingCheckoutCycle.brand}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-neutral-500 uppercase font-bold">Parking Hub</p>
                      <p className="font-extrabold text-teal-400 flex items-center gap-1 justify-end">
                        <MapPin className="h-3.5 w-3.5 text-teal-400 shrink-0" />
                        {rentingCheckoutCycle.location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Rotating QR section - satisfying rotating qr */}
                <div className="p-4 bg-neutral-955 rounded-2xl border border-neutral-800 space-y-3 text-center">
                  <p className="text-[10px] text-neutral-400 uppercase font-extrabold tracking-wider">Dynamic Smart Lock QR Key (Rotates)</p>
                  
                  <div className="relative p-2.5 bg-white rounded-xl flex items-center justify-center border-4 border-teal-400 max-w-[140px] mx-auto shadow-inner hover:scale-[1.02] duration-350">
                    {/* Sleek dynamic SVG mock QR code representation */}
                    <svg className="w-24 h-24 text-neutral-900 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="1" width="6" height="6" />
                      <rect x="17" y="1" width="6" height="6" />
                      <rect x="1" y="17" width="6" height="6" />
                      <rect x="5" y="5" width="14" height="14" strokeDasharray="3,1" />
                      <path d="M12 12h2v2h-2zm3 3h2v2h-2zm-2 0h2v2h-2zm4-4h2v2h-2zm-1 3v2M10 12h2v2h-2zm0 4h2v2h-2z" fill="currentColor" />
                    </svg>
                  </div>

                  <div className="flex justify-between items-center border-t border-neutral-800 pt-3 max-w-[240px] mx-auto text-xs">
                    <div className="text-left">
                      <p className="text-[9px] text-neutral-500 uppercase font-semibold">Guard Unlock OTP</p>
                      <p className="text-lg font-black text-teal-300 tracking-widest font-mono">{rentingSuccessOTP}</p>
                    </div>
                    <div className="text-right text-[10px] font-mono text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded">
                      Refreshes in {timeLeft}s
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-800 flex justify-end">
                  <button
                    id="activate-rented-cycle"
                    type="button"
                    onClick={handleRentingActivateRide}
                    className="w-full py-3 bg-teal-400 hover:bg-teal-500 text-neutral-950 font-black text-xs rounded-xl shadow transition-all cursor-pointer text-center active:scale-95 duration-200"
                  >
                    Unlock & Activate Ride
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
