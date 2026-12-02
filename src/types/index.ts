export enum TourType {
  Hiking = 0,
  Camping = 1,
  Trekking = 2,
  Climbing = 3,
  Other = 4,
  CityTour = 5,
  Food = 6,
  Cinema = 7,
  Wellness = 8,
  Custom = 9,
}

export enum DifficultyLevel {
  Easy = 0,
  Moderate = 1,
  Hard = 2,
  Extreme = 3,
  NotApplicable = 4,
}

export enum BookingStatus {
  PendingPayment = 0,
  Confirmed = 1,
  Cancelled = 2,
}

export enum DepartureStatus {
  Forming = 0,
  Confirmed = 1,
  Cancelled = 2,
}

export enum PartnerType {
  Restaurant = 0,
  Cinema = 1,
  Transport = 2,
  Accommodation = 3,
  Other = 4,
}

export enum ComponentType {
  Ticket = 0,
  Meal = 1,
  Transport = 2,
  Stay = 3,
  Other = 4,
}

export enum ComponentStatus {
  Planned = 0,
  Ordered = 1,
  Confirmed = 2,
  Cancelled = 3,
}

export enum LedgerType {
  Hold = 0,
  Refund = 1,
  Payout = 2,
  CommissionFee = 3,
}

export interface RoutePoint {
  latitude: number;
  longitude: number;
  sequenceOrder: number;
  label?: string;
}

export interface Tour {
  id: string;
  operatorId: string;
  operatorName?: string;
  title: string;
  description: string;
  type: TourType;
  country: string;
  region?: string;
  difficultyLevel: DifficultyLevel;
  durationDays: number;
  pricePerPerson: number;
  currency: string;
  maxParticipants: number;
  isPublished: boolean;
  routePoints: RoutePoint[];
  imageUrl?: string;
  averageRating?: number;
  reviewCount?: number;
  createdAt?: string;
}

export interface TourDeparture {
  id: string;
  tourId: string;
  departureDate: string; // ISO string
  minParticipants: number;
  maxParticipants: number;
  bookingDeadline: string; // ISO string
  status: DepartureStatus;
  bookedParticipants?: number;
  spotsRemaining?: number;
}

export interface Booking {
  id: string;
  tourDepartureId: string;
  tourId: string;
  tourTitle: string;
  country: string;
  departureDate: string;
  numberOfParticipants: number;
  totalPrice: number;
  currency: string;
  status: BookingStatus;
  isCompleted: boolean;
  clientSecret?: string;
  userId?: string;
  userFullName?: string;
  userEmail?: string;
  reviewed?: boolean;
  createdAt: string;
}

export interface BookingCreateResponse {
  id: string;
  tourDepartureId: string;
  numberOfParticipants: number;
  totalPrice: number;
  status: BookingStatus;
  clientSecret: string;
}

export interface Review {
  id?: string;
  tourId?: string;
  bookingId?: string;
  rating: number; // 1-5
  comment?: string;
  userFullName: string;
  createdAt?: string;
}

export interface OperatorProfile {
  operatorId: string;
  companyName: string;
  averageRating: number;
  reviewCount: number;
  completedToursCount: number;
  bio?: string;
}

export interface Partner {
  id: string;
  operatorId: string;
  name: string;
  type: PartnerType;
  commissionPercent: number; // 0-100, default 5
  location?: string;
  phone?: string;
  email?: string;
  description?: string;
  website?: string;
  verified?: boolean;
  createdAt?: string;
}

export interface TourComponent {
  id: string;
  tourId: string;
  partnerId?: string;
  partnerName?: string;
  title: string;
  componentType: ComponentType;
  status: ComponentStatus;
  plannedCost?: number; // Only returned on /operator endpoint
}

export interface LedgerEntry {
  id: string;
  bookingId?: string;
  tourTitle?: string;
  type: LedgerType;
  amount: number;
  currency: string;
  note: string;
  createdAt: string;
}

export interface LeaderboardEntry {
  userId: string;
  fullName: string;
  completedTourCount: number;
  rank: number;
}

export type AuthRole = 'User' | 'Operator' | 'Business';

export interface UserSession {
  token: string;
  userId: string;
  displayName: string;
  email: string;
  role: AuthRole;
  isVerified?: boolean;
}

export interface UserProfile {
  userId: string;
  email: string;
  displayName: string;
  role: AuthRole;
  companyName?: string;
  averageRating?: number;
  reviewCount?: number;
  completedToursCount?: number;
  bio?: string;
  createdAt?: string;
}
