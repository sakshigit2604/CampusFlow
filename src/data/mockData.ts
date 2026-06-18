import { Cycle, ShuttleRoute, CarpoolRide, UserProfile, AppNotification, UserRatingReview, CycleBooking } from '../types';

// Predefined routes for dropdowns
export const CAMPUS_ROUTES = [
  'Campus to CP 67',
  'Campus to Elante Mall',
  'Campus to Chandigarh Railway Station',
  'Campus to Chandigarh Airport',
  'CP 67 to Campus',
  'Elante Mall to Campus',
  'Chandigarh Railway Station to Campus',
  'Chandigarh Airport to Campus'
];

export const INITIAL_PROFILES: UserProfile[] = [
  {
    id: 'sakshi_user',
    name: 'Sakshi Sharma',
    email: 'sakshiramjasrkp@gmail.com',
    phone: '+91 76543 21098',
    role: 'both',
    profilePic: '',
    rating: 4.9,
    reviewCount: 15
  }
];

export const INITIAL_CYCLES: Cycle[] = [
  {
    id: 'cycle-1',
    ownerId: 'simulated_student_1',
    ownerName: 'Rohan Sen',
    ownerEmail: 'rohan.sen@plaksha.edu.in',
    brand: 'Firefox Target 21S',
    type: 'Mountain',
    status: 'available',
    location: 'Bharti front',
    gearCount: 21,
    description: 'High-speed mountain bike. Well oiled, excellent shock absorbers, perfect for campus and riding around Mohali.',
    avgRating: 4.7,
    reviews: [
      {
        id: 'rev-1',
        cycleId: 'cycle-1',
        authorName: 'Diya Sharma',
        authorEmail: 'diya.sharma@plaksha.edu.in',
        rating: 5,
        comment: 'Extremely smooth gear switches. Highly recommend!',
        date: '2026-06-15'
      },
      {
        id: 'rev-2',
        cycleId: 'cycle-1',
        authorName: 'Rohan Sen',
        authorEmail: 'rohan.sen@plaksha.edu.in',
        rating: 4.4,
        comment: 'Tires were slightly low on air but overall a solid bike.',
        date: '2026-06-12'
      }
    ],
    photoUrl: '/images/cycle_green_pillar_1781711283859.jpg'
  },
  {
    id: 'cycle-2',
    ownerId: 'sakshi_user',
    ownerName: 'Sakshi Sharma',
    ownerEmail: 'sakshiramjasrkp@gmail.com',
    brand: 'Decathlon Rockrider ST30',
    type: 'Hybrid',
    status: 'available',
    location: 'Havells front',
    gearCount: 7,
    description: 'Lightweight hybrid cycle. Best for fast road travel and comfortable sitting posture.',
    avgRating: 4.9,
    reviews: [
      {
        id: 'rev-3',
        cycleId: 'cycle-2',
        authorName: 'Aarav Mehta',
        authorEmail: 'aarav.mehta@plaksha.edu.in',
        rating: 5,
        comment: 'Perfect condition, practically brand new.',
        date: '2026-06-11'
      }
    ],
    photoUrl: '/images/cycle_yellow_bench_1781711263750.jpg'
  },
  {
    id: 'cycle-3',
    ownerId: 'simulated_student_2',
    ownerName: 'Meera Nair',
    ownerEmail: 'meera.nair@plaksha.edu.in',
    brand: 'Hero Sprint Pro',
    type: 'City',
    status: 'rented',
    location: 'Bharti front',
    gearCount: 1,
    description: 'Simple city single-gear bike with front basket. Easy to ride, very reliable.',
    avgRating: 4.0,
    reviews: [
      {
        id: 'rev-4',
        cycleId: 'cycle-3',
        authorName: 'Meera Nair',
        authorEmail: 'meera.nair@plaksha.edu.in',
        rating: 4,
        comment: 'Good carrier basket for books, but no gears so watch out on slopes.',
        date: '2026-06-08'
      }
    ],
    photoUrl: '/images/cycle_green_brick_1781711243014.jpg'
  },
  {
    id: 'cycle-4',
    ownerId: 'simulated_student_2',
    ownerName: 'Diya Sharma',
    ownerEmail: 'diya.sharma@plaksha.edu.in',
    brand: 'Hero A1 cycle(F)',
    type: 'City',
    status: 'available',
    location: 'Bharti front',
    gearCount: 1,
    description: 'Elegant female comfort cycle designed for smooth campus rides. Easy step-through frame with front basket.',
    avgRating: 4.8,
    reviews: [
      {
        id: 'rev-5',
        cycleId: 'cycle-4',
        authorName: 'Diya Sharma',
        authorEmail: 'diya.sharma@plaksha.edu.in',
        rating: 5,
        comment: 'Very comfortable, lightweight, and perfect to ride around campus blocks.',
        date: '2026-06-16'
      }
    ],
    photoUrl: '/images/cycle_blue_retro_1781711224233.jpg'
  }
];

export const INITIAL_SHUTTLES: ShuttleRoute[] = [
  {
    id: 'shuttle-1',
    destination: 'Campus to CP 67',
    departureTime: '14:30',
    estimatedArrival: '15:00',
    frequency: 'Daily (Mon-Fri)',
    spotsBooked: 8,
    threshold: 10,
    passengerIds: ['diya.sharma@plaksha.edu.in', 'sakshiramjasrkp@gmail.com', 'student1@plaksha.edu.in', 'student2@plaksha.edu.in', 'student3@plaksha.edu.in', 'student4@plaksha.edu.in', 'student5@plaksha.edu.in', 'student6@plaksha.edu.in']
  },
  {
    id: 'shuttle-2',
    destination: 'Campus to Elante Mall',
    departureTime: '16:00',
    estimatedArrival: '16:45',
    frequency: 'Friday & Saturday Only',
    spotsBooked: 12,
    threshold: 10,
    passengerIds: ['student1@plaksha.edu.in', 'student2@plaksha.edu.in', 'student3@plaksha.edu.in', 'student4@plaksha.edu.in', 'student5@plaksha.edu.in', 'student6@plaksha.edu.in', 'student7@plaksha.edu.in', 'student8@plaksha.edu.in', 'student9@plaksha.edu.in', 'student10@plaksha.edu.in', 'student11@plaksha.edu.in', 'student12@plaksha.edu.in']
  },
  {
    id: 'shuttle-3',
    destination: 'Campus to Chandigarh Railway Station',
    departureTime: '18:15',
    estimatedArrival: '19:15',
    frequency: 'Daily',
    spotsBooked: 5,
    threshold: 10,
    passengerIds: ['student1@plaksha.edu.in', 'student2@plaksha.edu.in', 'student3@plaksha.edu.in', 'student4@plaksha.edu.in', 'aarav.mehta@plaksha.edu.in']
  },
  {
    id: 'shuttle-4',
    destination: 'Campus to Chandigarh Airport',
    departureTime: '09:30',
    estimatedArrival: '10:15',
    frequency: 'Daily',
    spotsBooked: 11,
    threshold: 10,
    passengerIds: ['diya.sharma@plaksha.edu.in', 'student1@plaksha.edu.in', 'student2@plaksha.edu.in', 'student3@plaksha.edu.in', 'student4@plaksha.edu.in', 'student5@plaksha.edu.in', 'student6@plaksha.edu.in', 'student7@plaksha.edu.in', 'student8@plaksha.edu.in', 'student9@plaksha.edu.in', 'student10@plaksha.edu.in']
  }
];

export const INITIAL_CARPOOLS: CarpoolRide[] = [
  {
    id: 'pool-1',
    creatorId: 'sakshi_user',
    creatorName: 'Sakshi Sharma',
    creatorEmail: 'sakshiramjasrkp@gmail.com',
    creatorPhone: '+91 76543 21098',
    creatorRating: 4.9,
    origin: 'Plaksha Campus',
    destination: 'Chandigarh Airport',
    departureTime: 'Today, 05:30 PM',
    availableSeats: 3,
    initialSeats: 4,
    passengers: [
      {
        id: 'aarav_owner',
        name: 'Aarav Mehta',
        phone: '+91 98765 43210',
        email: 'aarav.mehta@plaksha.edu.in',
        status: 'accepted'
      }
    ],
    notes: 'Booking an Uber XL. Splitting equally among riders. Got plenty of trunk space for luggage.'
  },
  {
    id: 'pool-2',
    creatorId: 'aarav_owner',
    creatorName: 'Aarav Mehta',
    creatorEmail: 'aarav.mehta@plaksha.edu.in',
    creatorPhone: '+91 98765 43210',
    creatorRating: 4.8,
    origin: 'Plaksha Campus',
    destination: 'CP 67 Mall',
    departureTime: 'Tomorrow, 01:00 PM',
    availableSeats: 2,
    initialSeats: 3,
    passengers: [
      {
        id: 'diya_renter',
        name: 'Diya Sharma',
        phone: '+91 87654 32109',
        email: 'diya.sharma@plaksha.edu.in',
        status: 'pending'
      }
    ],
    notes: 'Driving my own car, leaving right after the midterms. Turquoise-colored sedan!'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    userId: 'diya_renter',
    title: 'Carpool Request Sent!',
    message: 'Your request to join Sakshi Sharma\'s carpool to Chandigarh Airport is pending approval.',
    timestamp: '2026-06-17T09:15:00Z',
    read: false,
    type: 'carpool'
  },
  {
    id: 'notif-2',
    userId: 'aarav_owner',
    title: 'New Cycle Listed!',
    message: 'Your Firefox Target 21S has been listed and is now available for renting.',
    timestamp: '2026-06-16T15:00:00Z',
    read: true,
    type: 'cycle'
  }
];

export const INITIAL_USER_REVIEWS: UserRatingReview[] = [
  {
    id: 'urev-1',
    targetEmail: 'aarav.mehta@plaksha.edu.in',
    authorName: 'Diya Sharma',
    authorEmail: 'diya.sharma@plaksha.edu.in',
    rating: 5,
    role: 'bike_renter',
    comment: 'Super polite owner, cycle was pre-cleaned and gears were locked in perfect set.',
    date: '2026-06-15'
  },
  {
    id: 'urev-2',
    targetEmail: 'diya.sharma@plaksha.edu.in',
    authorName: 'Sakshi Sharma',
    authorEmail: 'sakshiramjasrkp@gmail.com',
    rating: 5,
    role: 'passenger',
    comment: 'Great passenger, showed up exactly on time for the carpool!',
    date: '2026-06-16'
  }
];

// Helper to calculate cycle charges postpaid
export function calculatePostPaidCost(hours: number): number {
  if (hours <= 0) return 0;
  const roundedHours = Math.ceil(hours);
  if (roundedHours <= 1) {
    return 30; // ₹30 for the first hour
  }
  return 30 + (roundedHours - 1) * 10; // ₹10 for subsequent hours
}

// Generate rotating OTP representation of key access
export function generateRotatingOTP(): string {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let code = '';
  // Simple rotation mockup based on current seconds/minutes so it rotates every 30 seconds
  const seed = Math.floor(Date.now() / 30000);
  for (let i = 0; i < 6; i++) {
    const index = (seed + i * 7) % chars.length;
    code += chars[index];
  }
  return code;
}

// Local storage state keys
const STORAGE_KEYS = {
  PROFILE: 'campus_mobility_profiles',
  ACTIVE_PROFILE_ID: 'campus_mobility_active_id',
  CYCLES: 'campus_mobility_cycles',
  SHUTTLES: 'campus_mobility_shuttles',
  CARPOOLS: 'campus_mobility_carpools',
  NOTIFICATIONS: 'campus_mobility_notifications',
  USER_REVIEWS: 'campus_mobility_user_reviews',
  BOOKINGS: 'campus_mobility_bookings',
  LOGGED_IN: 'campus_mobility_logged_in',
};

// Seed initial state into localStorage if not present and returns them
export function getSavedState() {
  if (typeof window === 'undefined') {
    return {
      profiles: INITIAL_PROFILES,
      activeProfileId: INITIAL_PROFILES[0].id,
      cycles: INITIAL_CYCLES,
      shuttles: INITIAL_SHUTTLES,
      carpools: INITIAL_CARPOOLS,
      notifications: INITIAL_NOTIFICATIONS,
      userReviews: INITIAL_USER_REVIEWS,
      bookings: [] as CycleBooking[],
      isLoggedIn: false
    };
  }

  const getOrSet = <T>(key: string, defaultValue: T): T => {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing localStorage key', key, e);
      }
    }
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  };

  let profiles = getOrSet(STORAGE_KEYS.PROFILE, INITIAL_PROFILES);
  const activeProfileId = getOrSet(STORAGE_KEYS.ACTIVE_PROFILE_ID, INITIAL_PROFILES[0].id);
  let cycles = getOrSet(STORAGE_KEYS.CYCLES, INITIAL_CYCLES);

  // Synchronously heal/backport the new Hero A1 cycle and correct details in pre-existing localStorage cache
  let modified = false;
  const hasHeroA1 = cycles.some((c: Cycle) => c.id === 'cycle-4');
  if (!hasHeroA1) {
    cycles.push({
      id: 'cycle-4',
      ownerId: 'simulated_student_2',
      ownerName: 'Diya Sharma',
      ownerEmail: 'diya.sharma@plaksha.edu.in',
      brand: 'Hero A1 cycle(F)',
      type: 'City',
      status: 'available',
      location: 'Bharti front',
      gearCount: 1,
      description: 'Elegant female comfort cycle designed for smooth campus rides. Easy step-through frame with front basket.',
      avgRating: 4.8,
      reviews: [
        {
          id: 'rev-5',
          cycleId: 'cycle-4',
          authorName: 'Diya Sharma',
          authorEmail: 'diya.sharma@plaksha.edu.in',
          rating: 5,
          comment: 'Very comfortable, lightweight, and perfect to ride around campus blocks.',
          date: '2026-06-16'
        }
      ],
      photoUrl: '/images/cycle_blue_retro_1781711224233.jpg'
    });
    modified = true;
  }

  // Ensure Firefox, Decathlon, Hero Sprint and Hero A1 cycle images are correctly loaded of new assets
  cycles = cycles.map((c: Cycle) => {
    if (c.id === 'cycle-1' && (c.photoUrl.includes('1541625602330') || c.photoUrl.includes('unsplash') || !c.photoUrl || c.photoUrl.includes('assets/images'))) {
      c.photoUrl = '/images/cycle_green_pillar_1781711283859.jpg';
      modified = true;
    }
    if (c.id === 'cycle-2' && (c.photoUrl.includes('1485965120184') || c.photoUrl.includes('unsplash') || !c.photoUrl || c.photoUrl.includes('assets/images'))) {
      c.photoUrl = '/images/cycle_yellow_bench_1781711263750.jpg';
      modified = true;
    }
    if (c.id === 'cycle-3' && (c.photoUrl.includes('1507035895480') || c.photoUrl.includes('unsplash') || !c.photoUrl || c.photoUrl.includes('assets/images'))) {
      c.photoUrl = '/images/cycle_green_brick_1781711243014.jpg';
      modified = true;
    }
    if (c.id === 'cycle-4') {
      if (c.brand !== 'Hero A1 cycle(F)') {
        c.brand = 'Hero A1 cycle(F)';
        modified = true;
      }
      if (c.ownerId !== 'simulated_student_2') {
        c.ownerId = 'simulated_student_2';
        c.ownerName = 'Diya Sharma';
        c.ownerEmail = 'diya.sharma@plaksha.edu.in';
        modified = true;
      }
      if (c.photoUrl.includes('1507035895480') || c.photoUrl.includes('unsplash') || !c.photoUrl || c.photoUrl.includes('assets/images')) {
        c.photoUrl = '/images/cycle_blue_retro_1781711224233.jpg';
        modified = true;
      }
    }
    return c;
  });

  // Ensure Sakshi profile pic is corrected (cleared to empty for black-background)
  profiles = profiles.map((p: UserProfile) => {
    if (p.id === 'sakshi_user' && p.profilePic !== '') {
      p.profilePic = '';
      modified = true;
    }
    return p;
  });

  if (modified) {
    localStorage.setItem(STORAGE_KEYS.CYCLES, JSON.stringify(cycles));
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profiles));
  }
  const shuttles = getOrSet(STORAGE_KEYS.SHUTTLES, INITIAL_SHUTTLES);
  const carpools = getOrSet(STORAGE_KEYS.CARPOOLS, INITIAL_CARPOOLS);
  const notifications = getOrSet(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS);
  const userReviews = getOrSet(STORAGE_KEYS.USER_REVIEWS, INITIAL_USER_REVIEWS);
  const bookings = getOrSet(STORAGE_KEYS.BOOKINGS, [] as CycleBooking[]);
  const isLoggedIn = getOrSet(STORAGE_KEYS.LOGGED_IN, false);

  return {
    profiles,
    activeProfileId,
    cycles,
    shuttles,
    carpools,
    notifications,
    userReviews,
    bookings,
    isLoggedIn
  };
}

// Function to save state values to localStorage
export function saveStateToLocalStorage(key: keyof typeof STORAGE_KEYS, value: any) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value));
  }
}
