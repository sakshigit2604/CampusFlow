export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'owner' | 'renter' | 'both';
  profilePic: string;
  rating: number;
  reviewCount: number;
}

export interface CycleReview {
  id: string;
  cycleId: string;
  authorName: string;
  authorEmail: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Cycle {
  id: string;
  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  brand: string;
  type: 'Mountain' | 'City' | 'Hybrid' | 'Electric';
  status: 'available' | 'rented' | 'maintenance';
  location: string;
  gearCount: number;
  description: string;
  avgRating: number;
  reviews: CycleReview[];
  photoUrl?: string;
}

export interface CycleBooking {
  id: string;
  cycleId: string;
  cycleBrand: string;
  ownerId: string;
  ownerName: string;
  renterId: string;
  renterName: string;
  startTime: string;
  endTime?: string; // Set when returned
  hoursUsed?: number;
  status: 'active' | 'completed';
  totalCost?: number; // Postpaid: ₹30 first hr, ₹10/hr subsequent
  otp: string; // Dynamic QR or Pin representing key collection
  rated?: boolean;
}

export interface ShuttleRoute {
  id: string;
  destination: string;
  departureTime: string;
  estimatedArrival: string;
  frequency: string;
  spotsBooked: number;
  threshold: number; // minimum 10
  passengerIds: string[]; // List of user emails/IDs who booked
}

export interface CarpoolRide {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorEmail: string;
  creatorPhone: string;
  creatorRating: number;
  origin: string;
  destination: string;
  departureTime: string;
  availableSeats: number;
  initialSeats: number;
  passengers: {
    id: string;
    name: string;
    phone: string;
    email: string;
    status: 'pending' | 'accepted' | 'rejected';
  }[];
  notes?: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'carpool' | 'cycle' | 'shuttle' | 'system';
}

export interface UserRatingReview {
  id: string;
  targetEmail: string; // recipient of rating (rider or owner)
  authorName: string;
  authorEmail: string;
  rating: number;
  role: 'passenger' | 'driver' | 'bike_owner' | 'bike_renter';
  comment: string;
  date: string;
}
