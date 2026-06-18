import React, { useState, useEffect } from 'react';
import {
  Bike,
  Bus,
  Car,
  User,
  Bell,
  LogOut,
  Sparkles,
  Smartphone,
  Menu,
  X,
  RefreshCw,
  Clock,
  Compass,
  Settings,
  HelpCircle,
} from 'lucide-react';
import {
  UserProfile,
  Cycle,
  CycleBooking,
  ShuttleRoute,
  CarpoolRide,
  AppNotification,
  UserRatingReview,
} from './types';
import {
  getSavedState,
  saveStateToLocalStorage,
  INITIAL_PROFILES,
  calculatePostPaidCost,
} from './data/mockData';
import { ThemeToggle } from './components/ThemeToggle';
import { Login } from './components/Login';
import { NotificationsCenter } from './components/NotificationsCenter';
import { CycleRental } from './components/CycleRental';
import { ShuttleBooking } from './components/ShuttleBooking';
import { Carpooling } from './components/Carpooling';
import { UserProfileView } from './components/UserProfile';

export default function App() {
  // Load saved state or default seed data
  const state = getSavedState();

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme_dark');
      return saved === null ? true : JSON.parse(saved); // Default to dark theme as requested!
    }
    return true;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(state.isLoggedIn);
  const [profiles, setProfiles] = useState<UserProfile[]>(() => {
    // Keep only Sakshi Sharma and cleanse any other types
    return state.profiles
      .filter((p) => p.email === 'sakshiramjasrkp@gmail.com')
      .map((p) => ({
        ...p,
        role: 'both' as const,
        profilePic: '',
      }));
  });
  const [activeProfileId, setActiveProfileId] = useState<string>(() => {
    return 'sakshi_user';
  });
  const [customUserEmail, setCustomUserEmail] = useState<string>('');
  const [customUserName, setCustomUserName] = useState<string>('');

  const [cycles, setCycles] = useState<Cycle[]>(state.cycles);
  const [shuttles, setShuttles] = useState<ShuttleRoute[]>(state.shuttles);
  const [carpools, setCarpools] = useState<CarpoolRide[]>(state.carpools);
  const [notifications, setNotifications] = useState<AppNotification[]>(state.notifications);
  const [userReviews, setUserReviews] = useState<UserRatingReview[]>(state.userReviews);
  const [bookings, setBookings] = useState<CycleBooking[]>(state.bookings);

  // UI state
  const [activeTab, setActiveTab] = useState<'cycle' | 'shuttle' | 'carpool' | 'profile'>('cycle');
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Sync theme changes
  useEffect(() => {
    localStorage.setItem('theme_dark', JSON.stringify(darkMode));
  }, [darkMode]);

  // Find currently authenticated active user profile detail
  const getCurrentUser = (): UserProfile => {
    if (customUserEmail) {
      return {
        id: 'custom_member_id',
        name: customUserName || customUserEmail.split('@')[0],
        email: customUserEmail,
        phone: '+91 99999 88888',
        role: 'both',
        profilePic: '', // No profile pic requested
        rating: 5.0,
        reviewCount: 1,
      };
    }
    const matched = profiles.find((p) => p.id === activeProfileId);
    if (matched) {
      return {
        ...matched,
        role: 'both',
        profilePic: matched.profilePic || '',
      };
    }
    return {
      id: 'sakshi_user',
      name: 'Sakshi Sharma',
      email: 'sakshiramjasrkp@gmail.com',
      phone: '+91 76543 21098',
      role: 'both',
      profilePic: '',
      rating: 4.9,
      reviewCount: 15,
    };
  };

  const currentUser = getCurrentUser();

  // Helper to append a real-time notification
  const addSystemNotification = (
    title: string,
    message: string,
    type: 'carpool' | 'cycle' | 'shuttle' | 'system'
  ) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: currentUser.id,
      title,
      message,
      timestamp: new Date().toISOString(),
      read: false,
      type,
    };
    const updated = [newNotif, ...notifications];
    setNotifications(updated);
    saveStateToLocalStorage('NOTIFICATIONS', updated);
  };

  // Login handler
  const handleLoginSuccess = (email: string, resolvedName?: string) => {
    const matchingProfile = profiles.find((p) => p.email.toLowerCase() === email.toLowerCase());
    if (matchingProfile) {
      setActiveProfileId(matchingProfile.id);
      setCustomUserEmail('');
      setCustomUserName('');
      saveStateToLocalStorage('ACTIVE_PROFILE_ID', matchingProfile.id);
    } else {
      setCustomUserEmail(email);
      if (resolvedName) {
        setCustomUserName(resolvedName);
      }
    }
    setIsLoggedIn(true);
    saveStateToLocalStorage('LOGGED_IN', true);

    addSystemNotification(
      'Welcome to Campus Mobility',
      `Logged in successfully as ${resolvedName || email.split('@')[0]}. Connect with peer transport options!`,
      'system'
    );
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCustomUserEmail('');
    setCustomUserName('');
    saveStateToLocalStorage('LOGGED_IN', false);
  };

  // Swapping active profiles during simulation
  const handleSwitchProfile = (profileId: string) => {
    setActiveProfileId(profileId);
    setCustomUserEmail('');
    setCustomUserName('');
    saveStateToLocalStorage('ACTIVE_PROFILE_ID', profileId);

    const matchedProfile = profiles.find((p) => p.id === profileId);
    if (matchedProfile) {
      const newNotif: AppNotification = {
        id: `notif-${Date.now()}`,
        userId: profileId,
        title: 'Simulation Identity Swapped',
        message: `Now role-playing as ${matchedProfile.name} (${matchedProfile.role}). View customized owners and renters tools.`,
        timestamp: new Date().toISOString(),
        read: false,
        type: 'system',
      };
      const updated = [newNotif, ...notifications];
      setNotifications(updated);
      saveStateToLocalStorage('NOTIFICATIONS', updated);
    }
  };

  const handleResetDatabase = () => {
    if (typeof window !== 'undefined') {
      localStorage.clear();
      window.location.reload();
    }
  };

  // Cycle states modifier
  const handleListCycle = (
    newCycleData: Omit<Cycle, 'id' | 'ownerId' | 'ownerName' | 'ownerEmail' | 'avgRating' | 'reviews'>
  ) => {
    const newCycle: Cycle = {
      ...newCycleData,
      id: `cycle-${Date.now()}`,
      ownerId: currentUser.id,
      ownerName: currentUser.name,
      ownerEmail: currentUser.email,
      avgRating: 5.0,
      reviews: [],
    };
    const updated = [newCycle, ...cycles];
    setCycles(updated);
    saveStateToLocalStorage('CYCLES', updated);

    addSystemNotification(
      'New Bicycle Listed Successfully',
      `Your ${newCycle.brand} is now available in catalog. CampusFlow riders will find it near ${newCycle.location}!`,
      'cycle'
    );
  };

  const handleBookCycle = (cycleId: string) => {
    const cycle = cycles.find((c) => c.id === cycleId);
    if (!cycle) return;

    // Mutate cycle status
    const updatedCycles = cycles.map((c) =>
      c.id === cycleId ? { ...c, status: 'rented' as const } : c
    );
    setCycles(updatedCycles);
    saveStateToLocalStorage('CYCLES', updatedCycles);

    // Create cycle booking entry
    const newBooking: CycleBooking = {
      id: `booking-${Date.now()}`,
      cycleId,
      cycleBrand: cycle.brand,
      ownerId: cycle.ownerId,
      ownerName: cycle.ownerName,
      renterId: currentUser.id,
      renterName: currentUser.name,
      startTime: new Date().toISOString(),
      status: 'active',
      otp: Math.floor(100000 + Math.random() * 900000).toString(), // Secure code
    };
    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    saveStateToLocalStorage('BOOKINGS', updatedBookings);

    addSystemNotification(
      'Cycle rental approved!',
      `Successfully booked brand ${cycle.brand}. Scraped verification code is ready. Collect keys from locker.`,
      'cycle'
    );
  };

  const handleReturnCycle = (bookingId: string, hours: number) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (!booking) return;

    const postpaidFee = calculatePostPaidCost(hours);

    // Update booking status
    const updatedBookings = bookings.map((b) =>
      b.id === bookingId
        ? {
            ...b,
            status: 'completed' as const,
            endTime: new Date().toISOString(),
            hoursUsed: hours,
            totalCost: postpaidFee,
          }
        : b
    );
    setBookings(updatedBookings);
    saveStateToLocalStorage('BOOKINGS', updatedBookings);

    // Update cycle status back to available
    const updatedCycles = cycles.map((c) =>
      c.id === booking.cycleId ? { ...c, status: 'available' as const } : c
    );
    setCycles(updatedCycles);
    saveStateToLocalStorage('CYCLES', updatedCycles);

    addSystemNotification(
      'Cycle Returned & Paid',
      `You returned ${booking.cycleBrand} after ${hours.toFixed(1)} hrs. Postpaid payment of ₹${postpaidFee} completed.`,
      'cycle'
    );
  };

  const handleSubmitCycleReview = (cycleId: string, rating: number, comment: string) => {
    // Append review to cycle reviews list
    const updatedCycles = cycles.map((c) => {
      if (c.id === cycleId) {
        const newReview: any = {
          id: `rev-${Date.now()}`,
          cycleId,
          authorName: currentUser.name,
          authorEmail: currentUser.email,
          rating,
          comment,
          date: new Date().toISOString().split('T')[0],
        };
        const allReviews = [newReview, ...c.reviews];
        const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
        return {
          ...c,
          reviews: allReviews,
          avgRating: sum / allReviews.length,
        };
      }
      return c;
    });

    setCycles(updatedCycles);
    saveStateToLocalStorage('CYCLES', updatedCycles);

    addSystemNotification(
      'Feedback Received!',
      'Thank you for submitting cycle rating feedback. Classmates appreciate your contribution!',
      'system'
    );
  };

  // Shuttle systems modifier
  const handleBookShuttle = (routeId: string) => {
    const routeIndex = shuttles.findIndex((s) => s.id === routeId);
    if (routeIndex === -1) return;

    const route = shuttles[routeIndex];
    if (route.passengerIds.includes(currentUser.email)) return;

    if (route.spotsBooked >= 18) {
      addSystemNotification(
        'Capacity Limit Reached',
        `Sorry, this shuttle has reached its maximum campus safety capacity of 18 students.`,
        'shuttle'
      );
      return;
    }

    const updatedPassengerIds = [...route.passengerIds, currentUser.email];
    const updatedSpots = route.spotsBooked + 1;
    const isNowConfirmed = updatedSpots >= route.threshold;

    const updatedShuttles = shuttles.map((s) =>
      s.id === routeId
        ? {
            ...s,
            passengerIds: updatedPassengerIds,
            spotsBooked: updatedSpots,
          }
        : s
    );

    setShuttles(updatedShuttles);
    saveStateToLocalStorage('SHUTTLES', updatedShuttles);

    addSystemNotification(
      'Shuttle booking registered',
      `You signed up for route: ${route.destination}. Current bookings: ${updatedSpots}/${route.threshold} towards dispatched countdown.`,
      'shuttle'
    );

    if (isNowConfirmed && route.spotsBooked < route.threshold) {
      // Triggered confirmation status
      addSystemNotification(
        'Dispatch Confirmed! 🎉',
        `Transit route to ${route.destination} has reached the 10-person student minimum. Dispatch approved for exit gates.`,
        'shuttle'
      );
    }
  };

  const handleCancelShuttle = (routeId: string) => {
    const route = shuttles.find((s) => s.id === routeId);
    if (!route) return;

    const updatedPassengerIds = route.passengerIds.filter((id) => id !== currentUser.email);
    const updatedSpots = Math.max(0, route.spotsBooked - 1);

    const updatedShuttles = shuttles.map((s) =>
      s.id === routeId
        ? {
            ...s,
            passengerIds: updatedPassengerIds,
            spotsBooked: updatedSpots,
          }
        : s
    );

    setShuttles(updatedShuttles);
    saveStateToLocalStorage('SHUTTLES', updatedShuttles);

    addSystemNotification(
      'Shuttle booking cancelled',
      `Cancelled registration for ${route.destination}. Spots: ${updatedSpots}/10.`,
      'shuttle'
    );
  };

  const handleSimulateGroupBooking = (routeId: string, count: number) => {
    const route = shuttles.find((s) => s.id === routeId);
    if (!route) return;

    const spaceRemaining = Math.max(0, 18 - route.spotsBooked);
    const actualAdd = Math.min(count, spaceRemaining);

    if (actualAdd <= 0) {
      addSystemNotification(
        'Capacity Limit Reached',
        `No more seats left! This shuttle is already full at its 18-passenger maximum limit.`,
        'shuttle'
      );
      return;
    }

    const newSpotsValue = route.spotsBooked + actualAdd;
    const crossesThreshold = newSpotsValue >= route.threshold && route.spotsBooked < route.threshold;

    const updatedShuttles = shuttles.map((s) =>
      s.id === routeId
        ? {
            ...s,
            spotsBooked: newSpotsValue,
            // Pre-seed mock emails
            passengerIds: [
              ...s.passengerIds,
              ...Array.from({ length: actualAdd }).map((_, idx) => `sim-student-${idx}-${Date.now()}@plaksha.edu.in`),
            ],
          }
        : s
    );

    setShuttles(updatedShuttles);
    saveStateToLocalStorage('SHUTTLES', updatedShuttles);

    if (crossesThreshold) {
      addSystemNotification(
        'Dispatch Confirmed! 🎉',
        `Transit route "${route.destination}" has crossed the 10-student threshold! Booking confirmation is verified.`,
        'shuttle'
      );
    } else {
      addSystemNotification(
        'Simulated Bus Booking',
        `Recruited ${actualAdd} classmate signups for ${route.destination}. Status: ${newSpotsValue}/${route.threshold} (Max: 18).`,
        'shuttle'
      );
    }
  };

  const handleAddCustomRoute = (destination: string, departureTime: string) => {
    // Generate arrival time +45 minutes
    const [hours, minutes] = departureTime.split(':').map(Number);
    const depDate = new Date();
    depDate.setHours(hours, minutes, 0);
    depDate.setMinutes(depDate.getMinutes() + 45);
    const etaStr = depDate.toTimeString().slice(0, 5);

    const newRoute: ShuttleRoute = {
      id: `shuttle-${Date.now()}`,
      destination,
      departureTime,
      estimatedArrival: etaStr,
      frequency: 'custom requested student shuttle',
      spotsBooked: 1, // Start with current active user
      threshold: 10,
      passengerIds: [currentUser.email],
    };

    const updated = [...shuttles, newRoute];
    setShuttles(updated);
    saveStateToLocalStorage('SHUTTLES', updated);

    addSystemNotification(
      'New Route Proposed!',
      `Proposed custom transport connection to: ${destination} departs: ${departureTime}. Recruite classmates to sign up!`,
      'shuttle'
    );
  };

  // Carpools systems modifier
  const handleCreateCarpool = (
    newPoolData: Omit<
      CarpoolRide,
      | 'id'
      | 'creatorId'
      | 'creatorName'
      | 'creatorEmail'
      | 'creatorPhone'
      | 'creatorRating'
      | 'passengers'
    >
  ) => {
    const newPool: CarpoolRide = {
      ...newPoolData,
      id: `pool-${Date.now()}`,
      creatorId: currentUser.id,
      creatorName: currentUser.name,
      creatorEmail: currentUser.email,
      creatorPhone: currentUser.phone,
      creatorRating: currentUser.rating,
      passengers: [],
    };

    const updated = [newPool, ...carpools];
    setCarpools(updated);
    saveStateToLocalStorage('CARPOOLS', updated);

    addSystemNotification(
      'Carpool Created Success',
      `Your travel connection circle to: ${newPool.destination} is listed. Classmates will find and request.`,
      'carpool'
    );
  };

  const handleRequestJoinCarpool = (poolId: string) => {
    const pool = carpools.find((p) => p.id === poolId);
    if (!pool) return;

    // Check if seats exist
    if (pool.availableSeats <= 0) return;

    // Append current user as a pending passenger
    const updatedCarpools = carpools.map((p) => {
      if (p.id === poolId) {
        // Avoid duplicate requests
        if (p.passengers.some((pass) => pass.email === currentUser.email)) return p;

        return {
          ...p,
          passengers: [
            ...p.passengers,
            {
              id: currentUser.id,
              name: currentUser.name,
              phone: currentUser.phone,
              email: currentUser.email,
              status: 'pending' as const,
            },
          ],
        };
      }
      return p;
    });

    setCarpools(updatedCarpools);
    saveStateToLocalStorage('CARPOOLS', updatedCarpools);

    addSystemNotification(
      'Carpool Request Sent',
      `Sent a join request to host driver ${pool.creatorName} for route destination: ${pool.destination}.`,
      'carpool'
    );
  };

  const handleAcceptCarpoolRequest = (poolId: string, requesterEmail: string) => {
    const pool = carpools.find((p) => p.id === poolId);
    if (!pool) return;

    if (pool.availableSeats <= 0) return;

    // Set passenger status and decrease seats count
    const updatedCarpools = carpools.map((p) => {
      if (p.id === poolId) {
        const passengersUpdated = p.passengers.map((pass) =>
          pass.email === requesterEmail ? { ...pass, status: 'accepted' as const } : pass
        );
        return {
          ...p,
          passengers: passengersUpdated,
          availableSeats: Math.max(0, p.availableSeats - 1),
        };
      }
      return p;
    });

    setCarpools(updatedCarpools);
    saveStateToLocalStorage('CARPOOLS', updatedCarpools);

    // Trigger notified state to requester (simulated alert scope)
    addSystemNotification(
      'Carpool approved! 🚗',
      `You successfully accepted ${requesterEmail}'s seat request for the ride to ${pool.destination}.`,
      'carpool'
    );
  };

  const handleRejectCarpoolRequest = (poolId: string, requesterEmail: string) => {
    const pool = carpools.find((p) => p.id === poolId);
    if (!pool) return;

    const updatedCarpools = carpools.map((p) => {
      if (p.id === poolId) {
        const passengersUpdated = p.passengers.map((pass) =>
          pass.email === requesterEmail ? { ...pass, status: 'rejected' as const } : pass
        );
        return {
          ...p,
          passengers: passengersUpdated,
        };
      }
      return p;
    });

    setCarpools(updatedCarpools);
    saveStateToLocalStorage('CARPOOLS', updatedCarpools);

    addSystemNotification(
      'Request declined',
      `Declined passenger seat request for ${requesterEmail}.`,
      'carpool'
    );
  };

  // Profile modifications
  const handleUpdateProfile = (updatedData: { name: string; phone: string; profilePic: string }) => {
    const updatedProfiles = profiles.map((p) =>
      p.id === activeProfileId ? { ...p, ...updatedData } : p
    );
    setProfiles(updatedProfiles);
    saveStateToLocalStorage('PROFILE', updatedProfiles);

    if (customUserEmail) {
      setCustomUserName(updatedData.name);
    }

    addSystemNotification(
      'Profile Metadata Updated',
      'Your phone and custom avatar URL were successfully modified.',
      'system'
    );
  };

  // Notification clear helpers
  const handleMarkAllNotificationsAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    saveStateToLocalStorage('NOTIFICATIONS', updated);
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
    saveStateToLocalStorage('NOTIFICATIONS', []);
  };

  const handleRemoveNotification = (id: string) => {
    const updated = notifications.filter((n) => n.id !== id);
    setNotifications(updated);
    saveStateToLocalStorage('NOTIFICATIONS', updated);
  };

  // Accumulate completed booking logs and carpools user joined
  const userBookingHistory = bookings.filter((b) => b.renterId === currentUser.id);
  const userActiveCarpools = carpools.filter(
    (p) => p.creatorEmail === currentUser.email || p.passengers.some((pass) => pass.email === currentUser.email && pass.status === 'accepted')
  );
  // Peer rate reviews about the current logged-in user
  const peerReviewsForActiveUser = userReviews.filter((rev) => rev.targetEmail === currentUser.email);

  const totalUnreadNotifCount = notifications.filter((n) => !n.read).length;

  // Visual layout framing
  return (
    <div
      id="app-root-shell"
      style={{
        '--font-sans': '"Inter", ui-sans-serif, system-ui, sans-serif',
      } as React.CSSProperties}
      className={`min-h-screen font-sans antialiased text-base transition-colors duration-300 ${
        darkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-neutral-50 text-neutral-800'
      }`}
    >
      {!isLoggedIn ? (
        /* Login screen */
        <div className="max-w-7xl mx-auto py-12 px-4 flex flex-col items-center">
          <Login
            darkMode={darkMode}
            onLoginSuccess={handleLoginSuccess}
            availableProfiles={profiles}
          />
        </div>
      ) : (
        /* App workspace layout */
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 pb-28 space-y-6">
          {/* Header Workspace */}
          <header
            id="brand-header"
            className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all duration-300 ${
              darkMode ? 'bg-neutral-900 border-neutral-800' : 'bg-white border-neutral-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-2.5 bg-teal-500 text-neutral-950 rounded-xl font-bold">
                <Bike className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-base font-black tracking-tight flex items-center gap-1">
                  CampusFlow
                </h1>
                <p className="text-[10px] text-neutral-400 uppercase tracking-widest font-mono hidden sm:block">
                  Connecting every route, every rider.
                </p>
              </div>
            </div>

            {/* Header controls bar */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
              {/* Notifications Alert Bell Trigger */}
              <button
                id="bell-notif-trigger"
                onClick={() => setNotificationOpen(true)}
                className="relative p-2 rounded-xl bg-neutral-850 hover:bg-neutral-800 text-teal-400 border border-neutral-800/80 transition-all flex items-center justify-center"
                title={`${totalUnreadNotifCount} unread system notifications`}
              >
                <Bell className="h-4.5 w-4.5 hover:scale-105" />
                {totalUnreadNotifCount > 0 && (
                  <span className="absolute -top-1.5 -right-1 px-1.5 py-0.5 rounded-full bg-teal-400 text-neutral-950 text-[9px] font-black leading-none min-w-[16px] text-center animate-bounce">
                    {totalUnreadNotifCount}
                  </span>
                )}
              </button>

              <ThemeToggle darkMode={darkMode} onToggle={() => setDarkMode(!darkMode)} />

              {/* Settings (My Profile & History) click indicator - satisfies "my profile and history should be in settings" and "remove profile icon" */}
              <button
                type="button"
                id="header-settings-trigger"
                onClick={() => setActiveTab('profile')}
                className={`flex items-center gap-1.5 sm:gap-2 cursor-pointer rounded-xl p-2 px-2.5 sm:px-3 border transition-all ${
                  activeTab === 'profile'
                    ? 'bg-teal-500/15 border-teal-500/30 text-teal-300 font-extrabold shadow-sm'
                    : 'bg-neutral-850 hover:bg-neutral-800 text-neutral-300 border-neutral-800'
                }`}
                title="Settings: My Profile & History"
              >
                <Settings className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <div className="text-left leading-none hidden md:block">
                  <p className="text-xs font-bold text-neutral-200">{currentUser.name}</p>
                  <p className="text-[9px] text-neutral-400 font-mono mt-0.5">Settings (Profile & history)</p>
                </div>
                <span className="text-xs font-bold text-neutral-200 md:hidden">Settings</span>
              </button>

              {/* Logout button */}
              <button
                id="logout-btn"
                onClick={handleLogout}
                className="p-2 rounded-xl text-neutral-400 hover:text-red-400 bg-neutral-855 hover:bg-red-500/10 transition-colors"
                title="Logout from college mobility portal"
              >
                <LogOut className="h-4.5 w-4.5" />
              </button>
            </div>
          </header>



          {/* Active view component panel spacer */}
          <main id="main-feature-workspace" className="transition-all duration-300">
            {activeTab === 'cycle' && (
              <CycleRental
                darkMode={darkMode}
                cycles={cycles}
                activeBookings={bookings.filter((b) => b.renterId === currentUser.id && b.status === 'active')}
                currentUser={currentUser}
                onListCycle={handleListCycle}
                onBookCycle={handleBookCycle}
                onReturnCycle={handleReturnCycle}
                onSubmitReview={handleSubmitCycleReview}
              />
            )}

            {activeTab === 'shuttle' && (
              <ShuttleBooking
                darkMode={darkMode}
                shuttles={shuttles}
                currentUser={currentUser}
                onBookShuttle={handleBookShuttle}
                onCancelShuttle={handleCancelShuttle}
                onSimulateGroupBooking={handleSimulateGroupBooking}
                onAddCustomRoute={handleAddCustomRoute}
              />
            )}

            {activeTab === 'carpool' && (
              <Carpooling
                darkMode={darkMode}
                carpools={carpools}
                currentUser={currentUser}
                onCreateCarpool={handleCreateCarpool}
                onRequestJoin={handleRequestJoinCarpool}
                onAcceptRequest={handleAcceptCarpoolRequest}
                onRejectRequest={handleRejectCarpoolRequest}
              />
            )}

            {activeTab === 'profile' && (
              <UserProfileView
                darkMode={darkMode}
                currentUser={currentUser}
                bookingHistory={userBookingHistory}
                activeCarpools={userActiveCarpools}
                peerReviews={peerReviewsForActiveUser}
                onUpdateProfile={handleUpdateProfile}
              />
            )}
          </main>


          {/* Slide-over Notification Drawer overlay */}
          <NotificationsCenter
            darkMode={darkMode}
            notifications={notifications}
            onMarkAllAsRead={handleMarkAllNotificationsAsRead}
            onClearAll={handleClearAllNotifications}
            onRemove={handleRemoveNotification}
            isOpen={notificationOpen}
            onClose={() => setNotificationOpen(false)}
          />

          {/* Elegant Footer */}
          <footer className="text-center text-[11px] text-neutral-500 pt-8 pb-10 border-t border-neutral-800/40">
            <p>For any issues in the app contact +919717210XXX</p>
          </footer>

          {/* Bottom turquoise bar divided into 3 parts (cycle, shuttle, carpool) spanning the entire bottom */}
          {/* Satisfies: "rename the features as cycle, shuttle, carpool which should be there at the bottom of the page in icons spanning the entire bottom as one big turquoise rectangle divided into 3 parts." */}
          <footer className="fixed bottom-0 left-0 right-0 z-40 bg-teal-500 h-16 flex items-stretch divide-x divide-teal-600 text-neutral-950 shadow-2xl">
            <button
              id="bottom-tab-cycle"
              onClick={() => setActiveTab('cycle')}
              type="button"
              className={`flex-1 flex flex-col items-center justify-center gap-1 transition-all outline-none ${
                activeTab === 'cycle'
                  ? 'bg-teal-600 text-neutral-950 font-black'
                  : 'hover:bg-teal-600/30 text-neutral-900/80 hover:text-neutral-950 font-bold'
              }`}
            >
              <Bike className="w-5.5 h-5.5 stroke-[2.5]" />
              <span className="text-[10px] uppercase tracking-wider font-extrabold">Cycle</span>
            </button>

            <button
              id="bottom-tab-shuttle"
              onClick={() => setActiveTab('shuttle')}
              type="button"
              className={`flex-1 flex flex-col items-center justify-center gap-1 transition-all outline-none ${
                activeTab === 'shuttle'
                  ? 'bg-teal-600 text-neutral-950 font-black'
                  : 'hover:bg-teal-600/30 text-neutral-900/80 hover:text-neutral-950 font-bold'
              }`}
            >
              <Bus className="w-5.5 h-5.5 stroke-[2.5]" />
              <span className="text-[10px] uppercase tracking-wider font-extrabold">Shuttle</span>
            </button>

            <button
              id="bottom-tab-carpool"
              onClick={() => setActiveTab('carpool')}
              type="button"
              className={`flex-1 flex flex-col items-center justify-center gap-1 transition-all outline-none ${
                activeTab === 'carpool'
                  ? 'bg-teal-600 text-neutral-950 font-black'
                  : 'hover:bg-teal-600/30 text-neutral-900/80 hover:text-neutral-950 font-bold'
              }`}
            >
              <Car className="w-5.5 h-5.5 stroke-[2.5]" />
              <span className="text-[10px] uppercase tracking-wider font-extrabold">Carpool</span>
            </button>
          </footer>
        </div>
      )}
    </div>
  );
}
