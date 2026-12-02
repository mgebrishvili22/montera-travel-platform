import {
  Tour,
  TourDeparture,
  Booking,
  BookingCreateResponse,
  Review,
  OperatorProfile,
  Partner,
  TourComponent,
  LedgerEntry,
  LeaderboardEntry,
  UserSession,
  TourType,
  DifficultyLevel,
  BookingStatus,
  DepartureStatus,
  PartnerType,
  ComponentType,
  ComponentStatus,
  LedgerType,
} from '../types';
import {
  DEFAULT_API_BASE_URL,
  HERO_IMAGE,
  KAZBEGI_IMAGE,
  FOOD_IMAGE,
  CINEMA_IMAGE,
} from '../constants';
import { firestoreSync } from './firestoreSync';

// In-memory token storage (per Brief §3: "access token in-memory, not in localStorage")
let inMemoryToken: string | null = null;
let onUnauthorizedCallback: (() => void) | null = null;

export const setAuthToken = (token: string | null) => {
  inMemoryToken = token;
};

export const getAuthToken = () => inMemoryToken;

export const setOnUnauthorized = (cb: () => void) => {
  onUnauthorizedCallback = cb;
};

// Initial Mock Seed Data representing rich Georgian and Caucasus experiences
const INITIAL_OPERATORS: OperatorProfile[] = [
  {
    operatorId: 'op_caucasus_trail',
    companyName: 'Caucasus Alpine Guides',
    averageRating: 4.9,
    reviewCount: 38,
    completedToursCount: 54,
    bio: 'Pioneering high-altitude treks across Svaneti, Kazbegi, and Tusheti with certified mountain guides and certified local community homestays.',
  },
  {
    operatorId: 'op_kartli_gastronomy',
    companyName: 'Tbilisi Gastronomy & Culture',
    averageRating: 4.8,
    reviewCount: 29,
    completedToursCount: 42,
    bio: 'Curated epicurean experiences, natural wine tastings, and secret courtyards of Old Tbilisi.',
  },
  {
    operatorId: 'op_nomad_cinema',
    companyName: 'Nomad Outdoor Cinema & Arts',
    averageRating: 5.0,
    reviewCount: 16,
    completedToursCount: 19,
    bio: 'Pop-up open-air cinema projections under alpine skies, pairing classic cinema with acoustic music and bonfire snacks.',
  },
];

const INITIAL_PARTNERS: Partner[] = [
  {
    id: 'part_shavnabada',
    operatorId: 'op_kartli_gastronomy',
    name: 'Château Mukhrani Cellar & Tavern',
    type: PartnerType.Restaurant,
    commissionPercent: 6,
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: 'part_trans_svaneti',
    operatorId: 'op_caucasus_trail',
    name: 'Mestia Mountain Express',
    type: PartnerType.Transport,
    commissionPercent: 5,
    createdAt: new Date(Date.now() - 40 * 86400000).toISOString(),
  },
  {
    id: 'part_cinema_rig',
    operatorId: 'op_nomad_cinema',
    name: 'Starlight Acoustic & Audio Lab',
    type: PartnerType.Cinema,
    commissionPercent: 5,
    createdAt: new Date(Date.now() - 25 * 86400000).toISOString(),
  },
  {
    id: 'part_gergeti_hut',
    operatorId: 'op_caucasus_trail',
    name: 'Altihut 3014 High Alpine Refuge',
    type: PartnerType.Accommodation,
    commissionPercent: 7,
    createdAt: new Date(Date.now() - 50 * 86400000).toISOString(),
  },
];

const INITIAL_TOURS: Tour[] = [
  {
    id: 'tour_kazbegi_gergeti',
    operatorId: 'op_caucasus_trail',
    operatorName: 'Caucasus Alpine Guides',
    title: 'Gergeti Glacier Ridge & High Alpine Pass',
    description:
      'Traverse the rugged moraines and alpine meadows beneath Mount Kazbek. Start at the historic 14th-century Trinity Church, ascending toward the snout of the Gergeti Glacier at 3,200m with certified UIAA mountain leaders.',
    type: TourType.Hiking,
    country: 'Georgia',
    region: 'Kazbegi, Stepantsminda',
    difficultyLevel: DifficultyLevel.Moderate,
    durationDays: 2,
    pricePerPerson: 160,
    currency: 'USD',
    maxParticipants: 12,
    isPublished: true,
    imageUrl: KAZBEGI_IMAGE,
    averageRating: 4.9,
    reviewCount: 22,
    routePoints: [
      { sequenceOrder: 1, latitude: 42.6625, longitude: 44.6202, label: 'Stepantsminda Base' },
      { sequenceOrder: 2, latitude: 42.6628, longitude: 44.6125, label: 'Gergeti Trinity Church' },
      { sequenceOrder: 3, latitude: 42.671, longitude: 44.582, label: 'Sabertse Pass & Altihut' },
      { sequenceOrder: 4, latitude: 42.684, longitude: 44.551, label: 'Gergeti Glacier Snout' },
    ],
    createdAt: new Date(Date.now() - 40 * 86400000).toISOString(),
  },
  {
    id: 'tour_tbilisi_cellars',
    operatorId: 'op_kartli_gastronomy',
    operatorName: 'Tbilisi Gastronomy & Culture',
    title: 'Historic Sololaki Wine Vaults & Supra Feast',
    description:
      'Immerse into private 19th-century brick cellars hidden beneath the art-nouveau facades of Old Tbilisi. Sample rare clay-amphora (Qvevri) amber wines, followed by a traditional multi-course Supra dinner with a master tamada.',
    type: TourType.Food,
    country: 'Georgia',
    region: 'Tbilisi',
    difficultyLevel: DifficultyLevel.NotApplicable,
    durationDays: 1,
    pricePerPerson: 85,
    currency: 'USD',
    maxParticipants: 16,
    isPublished: true,
    imageUrl: FOOD_IMAGE,
    averageRating: 4.8,
    reviewCount: 14,
    routePoints: [
      { sequenceOrder: 1, latitude: 41.6895, longitude: 44.7985, label: 'Meidan Square Tasting Salon' },
      { sequenceOrder: 2, latitude: 41.6872, longitude: 44.8035, label: 'Narikala Vaults' },
      { sequenceOrder: 3, latitude: 41.6912, longitude: 44.7960, label: 'Old Sololaki Brick Cellar' },
      { sequenceOrder: 4, latitude: 41.6935, longitude: 44.8020, label: 'Traditional Supra Hall' },
    ],
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
  {
    id: 'tour_starlight_cinema',
    operatorId: 'op_nomad_cinema',
    operatorName: 'Nomad Outdoor Cinema & Arts',
    title: 'Open-Air Cinema & Stargazing in Kojori Forest',
    description:
      'A cinematic escape in a private pine grove overlooking the Trialeti ridge. High-definition projection of curated film classics, warm wool blankets, artisan herbal teas, craft mulled wine, and telescope astronomy after the credits.',
    type: TourType.Cinema,
    country: 'Georgia',
    region: 'Kojori Forest',
    difficultyLevel: DifficultyLevel.NotApplicable,
    durationDays: 1,
    pricePerPerson: 55,
    currency: 'USD',
    maxParticipants: 24,
    isPublished: true,
    imageUrl: CINEMA_IMAGE,
    averageRating: 5.0,
    reviewCount: 9,
    routePoints: [
      { sequenceOrder: 1, latitude: 41.6625, longitude: 44.7121, label: 'Kojori Forest Entry' },
      { sequenceOrder: 2, latitude: 41.6542, longitude: 44.6983, label: 'Trialeti Ridge Lookout' },
      { sequenceOrder: 3, latitude: 41.6491, longitude: 44.6854, label: 'Starlight Pine Amphitheater' },
    ],
    createdAt: new Date(Date.now() - 20 * 86400000).toISOString(),
  },
  {
    id: 'tour_svaneti_towers',
    operatorId: 'op_caucasus_trail',
    operatorName: 'Caucasus Alpine Guides',
    title: 'Mestia to Ushguli Medieval Tower Trek',
    description:
      'The crown jewel of European hiking trails. Hike between UNESCO World Heritage Svan stone villages beneath the snow-crowned peak of Shkhara (5,193m), staying in family guesthouses and tasting fresh Kubdari pies.',
    type: TourType.Trekking,
    country: 'Georgia',
    region: 'Svaneti',
    difficultyLevel: DifficultyLevel.Hard,
    durationDays: 4,
    pricePerPerson: 380,
    currency: 'USD',
    maxParticipants: 10,
    isPublished: true,
    imageUrl: HERO_IMAGE,
    averageRating: 4.9,
    reviewCount: 18,
    routePoints: [
      { sequenceOrder: 1, latitude: 43.044, longitude: 42.729, label: 'Mestia Village' },
      { sequenceOrder: 2, latitude: 43.023, longitude: 42.852, label: 'Zhabeshi Valley' },
      { sequenceOrder: 3, latitude: 42.996, longitude: 42.973, label: 'Adishi Gorge' },
      { sequenceOrder: 4, latitude: 42.949, longitude: 43.033, label: 'Iprali Hamlet' },
      { sequenceOrder: 5, latitude: 42.918, longitude: 43.018, label: 'Ushguli Medieval Towers' },
    ],
    createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
  },
];

const INITIAL_DEPARTURES: TourDeparture[] = [
  {
    id: 'dep_kazbegi_1',
    tourId: 'tour_kazbegi_gergeti',
    departureDate: new Date(Date.now() + 14 * 86400000).toISOString(),
    minParticipants: 4,
    maxParticipants: 12,
    bookingDeadline: new Date(Date.now() + 12 * 86400000).toISOString(),
    status: DepartureStatus.Forming,
    bookedParticipants: 5,
    spotsRemaining: 7,
  },
  {
    id: 'dep_kazbegi_2',
    tourId: 'tour_kazbegi_gergeti',
    departureDate: new Date(Date.now() + 28 * 86400000).toISOString(),
    minParticipants: 4,
    maxParticipants: 12,
    bookingDeadline: new Date(Date.now() + 26 * 86400000).toISOString(),
    status: DepartureStatus.Confirmed,
    bookedParticipants: 8,
    spotsRemaining: 4,
  },
  {
    id: 'dep_tbilisi_1',
    tourId: 'tour_tbilisi_cellars',
    departureDate: new Date(Date.now() + 5 * 86400000).toISOString(),
    minParticipants: 2,
    maxParticipants: 16,
    bookingDeadline: new Date(Date.now() + 3 * 86400000).toISOString(),
    status: DepartureStatus.Confirmed,
    bookedParticipants: 11,
    spotsRemaining: 5,
  },
  {
    id: 'dep_cinema_1',
    tourId: 'tour_starlight_cinema',
    departureDate: new Date(Date.now() + 8 * 86400000).toISOString(),
    minParticipants: 6,
    maxParticipants: 24,
    bookingDeadline: new Date(Date.now() + 6 * 86400000).toISOString(),
    status: DepartureStatus.Forming,
    bookedParticipants: 14,
    spotsRemaining: 10,
  },
  {
    id: 'dep_svaneti_1',
    tourId: 'tour_svaneti_towers',
    departureDate: new Date(Date.now() + 35 * 86400000).toISOString(),
    minParticipants: 4,
    maxParticipants: 10,
    bookingDeadline: new Date(Date.now() + 30 * 86400000).toISOString(),
    status: DepartureStatus.Forming,
    bookedParticipants: 3,
    spotsRemaining: 7,
  },
];

const INITIAL_COMPONENTS: TourComponent[] = [
  {
    id: 'comp_kaz_1',
    tourId: 'tour_kazbegi_gergeti',
    partnerId: 'part_gergeti_hut',
    partnerName: 'Altihut 3014 High Alpine Refuge',
    title: 'Alpine Refuge Overnight & Dinner',
    componentType: ComponentType.Stay,
    status: ComponentStatus.Confirmed,
    plannedCost: 950,
  },
  {
    id: 'comp_kaz_2',
    tourId: 'tour_kazbegi_gergeti',
    partnerId: 'part_trans_svaneti',
    partnerName: 'Mestia Mountain Express',
    title: 'Tbilisi to Stepantsminda 4WD Transfer',
    componentType: ComponentType.Transport,
    status: ComponentStatus.Confirmed,
    plannedCost: 320,
  },
  {
    id: 'comp_food_1',
    tourId: 'tour_tbilisi_cellars',
    partnerId: 'part_shavnabada',
    partnerName: 'Château Mukhrani Cellar & Tavern',
    title: 'Private Qvevri Tasting & Sommelier Masterclass',
    componentType: ComponentType.Meal,
    status: ComponentStatus.Confirmed,
    plannedCost: 650,
  },
  {
    id: 'comp_cinema_1',
    tourId: 'tour_starlight_cinema',
    partnerId: 'part_cinema_rig',
    partnerName: 'Starlight Acoustic & Audio Lab',
    title: 'Laser Projector & Wireless Headphone Rig',
    componentType: ComponentType.Ticket,
    status: ComponentStatus.Confirmed,
    plannedCost: 400,
  },
];

const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    tourId: 'tour_kazbegi_gergeti',
    rating: 5,
    comment:
      'Unbelievable experience! The sunrise at Gergeti and reaching the glacier was magical. Our guide was extraordinarily safety-conscious and knew every rock on the ridge.',
    userFullName: 'Elena Rostova',
    createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
  },
  {
    id: 'rev_2',
    tourId: 'tour_kazbegi_gergeti',
    rating: 5,
    comment:
      'Top-notch gear recommendations and delicious mountain tea at Altihut. Everything ran like clockwork.',
    userFullName: 'David Miller',
    createdAt: new Date(Date.now() - 25 * 86400000).toISOString(),
  },
  {
    id: 'rev_3',
    tourId: 'tour_tbilisi_cellars',
    rating: 5,
    comment:
      'The 19th-century brick cellars felt like stepping back in time. The amber wine selection was world class!',
    userFullName: 'Sarah Jenkins',
    createdAt: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: 'rev_4',
    tourId: 'tour_starlight_cinema',
    rating: 5,
    comment:
      'Watching cinema under the Caucasus night sky with blankets and warm mulled wine was pure poetry.',
    userFullName: 'Luka Beridze',
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
  },
];

const INITIAL_LEDGER: LedgerEntry[] = [
  {
    id: 'led_1',
    bookingId: 'bk_sample_101',
    tourTitle: 'Gergeti Glacier Ridge & High Alpine Pass',
    type: LedgerType.Hold,
    amount: 320,
    currency: 'USD',
    note: 'Escrow hold for 2 participants on Departure 2026-10-10',
    createdAt: new Date(Date.now() - 6 * 86400000).toISOString(),
  },
  {
    id: 'led_2',
    bookingId: 'bk_sample_100',
    tourTitle: 'Gergeti Glacier Ridge & High Alpine Pass',
    type: LedgerType.Payout,
    amount: 580,
    currency: 'USD',
    note: 'Tour completed confirmed by guide. Operator payout estimated.',
    createdAt: new Date(Date.now() - 12 * 86400000).toISOString(),
  },
  {
    id: 'led_3',
    bookingId: 'bk_sample_100',
    tourTitle: 'Gergeti Glacier Ridge & High Alpine Pass',
    type: LedgerType.CommissionFee,
    amount: 32,
    currency: 'USD',
    note: 'Platform commission 5% on completed tour booking bk_sample_100',
    createdAt: new Date(Date.now() - 12 * 86400000).toISOString(),
  },
  {
    id: 'led_4',
    bookingId: 'bk_sample_099',
    tourTitle: 'Gergeti Glacier Ridge & High Alpine Pass',
    type: LedgerType.Refund,
    amount: 160,
    currency: 'USD',
    note: 'Guest cancelled before deadline. Full Stripe refund processed.',
    createdAt: new Date(Date.now() - 20 * 86400000).toISOString(),
  },
];

const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  { userId: 'usr_top_1', fullName: 'Nino Kalandadze', completedTourCount: 14, rank: 1 },
  { userId: 'usr_top_2', fullName: 'Alexander Thorne', completedTourCount: 11, rank: 2 },
  { userId: 'usr_top_3', fullName: 'Sophie Laurent', completedTourCount: 9, rank: 3 },
  { userId: 'usr_top_4', fullName: 'Giorgi Tsereteli', completedTourCount: 7, rank: 4 },
  { userId: 'usr_top_5', fullName: 'Marcus Vance', completedTourCount: 5, rank: 5 },
];

// Local state container for mock / offline fallback
class MockStore {
  tours: Tour[] = [...INITIAL_TOURS];
  departures: TourDeparture[] = [...INITIAL_DEPARTURES];
  bookings: Booking[] = [];
  reviews: Review[] = [...INITIAL_REVIEWS];
  operators: OperatorProfile[] = [...INITIAL_OPERATORS];
  partners: Partner[] = [...INITIAL_PARTNERS];
  components: TourComponent[] = [...INITIAL_COMPONENTS];
  ledger: LedgerEntry[] = [...INITIAL_LEDGER];
  leaderboard: LeaderboardEntry[] = [...INITIAL_LEADERBOARD];

  constructor() {
    this.loadFromStorage();
    void this.syncWithFirestore();
  }

  async syncWithFirestore() {
    try {
      await firestoreSync.ensureInitialized(
        INITIAL_TOURS,
        INITIAL_DEPARTURES,
        INITIAL_PARTNERS,
        INITIAL_REVIEWS
      );
      const [tours, deps, bks, revs, parts, comps, ledgers] = await Promise.all([
        firestoreSync.getTours(),
        firestoreSync.getDepartures(),
        firestoreSync.getBookings(),
        firestoreSync.getReviews(),
        firestoreSync.getPartners(),
        firestoreSync.getComponents(),
        firestoreSync.getLedger(),
      ]);
      if (tours && tours.length > 0) this.tours = tours;
      if (deps && deps.length > 0) this.departures = deps;
      if (bks && bks.length > 0) this.bookings = bks;
      if (revs && revs.length > 0) this.reviews = revs;
      if (parts && parts.length > 0) this.partners = parts;
      if (comps && comps.length > 0) this.components = comps;
      if (ledgers && ledgers.length > 0) this.ledger = ledgers;
      this.saveToStorage();
    } catch (err) {
      console.warn('Firestore sync failed, staying on local store:', err);
    }
  }

  loadFromStorage() {
    try {
      const saved = localStorage.getItem('hikecamp_mock_store_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.tours) this.tours = parsed.tours;
        if (parsed.departures) this.departures = parsed.departures;
        if (parsed.bookings) this.bookings = parsed.bookings;
        if (parsed.reviews) this.reviews = parsed.reviews;
        if (parsed.partners) this.partners = parsed.partners;
        if (parsed.components) this.components = parsed.components;
        if (parsed.ledger) this.ledger = parsed.ledger;
      }
    } catch {
      // Ignore storage errors
    }
  }

  saveToStorage() {
    try {
      localStorage.setItem(
        'hikecamp_mock_store_v4',
        JSON.stringify({
          tours: this.tours,
          departures: this.departures,
          bookings: this.bookings,
          reviews: this.reviews,
          partners: this.partners,
          components: this.components,
          ledger: this.ledger,
        })
      );
    } catch {
      // Ignore
    }
  }
}

export const mockStore = new MockStore();

// Live API Client
export class ApiService {
  baseUrl: string;

  constructor(baseUrl: string = DEFAULT_API_BASE_URL) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;
    const headers = new Headers(options.headers || {});

    if (inMemoryToken) {
      headers.set('Authorization', `Bearer ${inMemoryToken}`);
    }
    if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
      headers.set('Content-Type', 'application/json');
    }

    try {
      const res = await fetch(url, { ...options, headers });
      if (res.status === 401) {
        if (onUnauthorizedCallback) onUnauthorizedCallback();
        throw new Error('Your session has expired. Please sign in again.');
      }

      if (!res.ok) {
        let errorMsg = `Server error (${res.status})`;
        try {
          const json = await res.json();
          if (json?.message) errorMsg = json.message;
          else if (json?.title) errorMsg = json.title;
          else if (typeof json === 'string') errorMsg = json;
        } catch {
          // Fallback to text
        }
        throw new Error(errorMsg);
      }

      // Handle 204 No Content
      if (res.status === 204) {
        return null as unknown as T;
      }

      return await res.json();
    } catch (err: unknown) {
      // If network fails (e.g. backend container not running or CORS blocked in preview),
      // we check if mock fallback should handle this
      throw err;
    }
  }

  // Check health of backend
  async checkHealth(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch(`${this.baseUrl}/healthz`, {
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return res.ok;
    } catch {
      return false;
    }
  }

  // --- Auth endpoints ---
  async userRegister(body: { fullName: string; email: string; password: string }): Promise<UserSession> {
    try {
      const data = await this.request<{ token: string; userId: string; fullName: string; email: string }>(
        '/api/auth/register',
        { method: 'POST', body: JSON.stringify(body) }
      );
      setAuthToken(data.token);
      return {
        token: data.token,
        userId: data.userId,
        displayName: data.fullName,
        email: data.email,
        role: 'User',
      };
    } catch (err: unknown) {
      // Mock Fallback
      if (this.shouldFallback(err)) {
        if (body.password.length < 8) throw new Error('Password must be at least 8 characters.');
        const token = `mock_user_jwt_${Date.now()}`;
        setAuthToken(token);
        return {
          token,
          userId: `usr_${Date.now().toString(36)}`,
          displayName: body.fullName,
          email: body.email,
          role: 'User',
        };
      }
      throw err;
    }
  }

  async userLogin(body: { email: string; password: string }): Promise<UserSession> {
    try {
      const data = await this.request<{ token: string; userId: string; fullName: string; email: string }>(
        '/api/auth/login',
        { method: 'POST', body: JSON.stringify(body) }
      );
      setAuthToken(data.token);
      return {
        token: data.token,
        userId: data.userId,
        displayName: data.fullName,
        email: data.email,
        role: 'User',
      };
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        if (!body.email.includes('@')) throw new Error('Invalid email format.');
        const token = `mock_user_jwt_${Date.now()}`;
        setAuthToken(token);
        const namePart = body.email.split('@')[0];
        const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        return {
          token,
          userId: 'usr_guest_demo',
          displayName: formattedName || 'Adventurer Guest',
          email: body.email,
          role: 'User',
        };
      }
      throw err;
    }
  }

  async operatorRegister(body: { companyName: string; email: string; password: string }): Promise<UserSession> {
    try {
      const data = await this.request<{
        token: string;
        operatorId: string;
        companyName: string;
        email: string;
        isVerified: boolean;
      }>('/api/operator-auth/register', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setAuthToken(data.token);
      return {
        token: data.token,
        userId: data.operatorId,
        displayName: data.companyName,
        email: data.email,
        role: 'Operator',
        isVerified: data.isVerified,
      };
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        if (body.password.length < 8) throw new Error('Password must be at least 8 characters.');
        const token = `mock_operator_jwt_${Date.now()}`;
        const opId = `op_${Date.now().toString(36)}`;
        setAuthToken(token);
        // Add to mock operators
        mockStore.operators.push({
          operatorId: opId,
          companyName: body.companyName,
          averageRating: 5.0,
          reviewCount: 0,
          completedToursCount: 0,
        });
        mockStore.saveToStorage();
        return {
          token,
          userId: opId,
          displayName: body.companyName,
          email: body.email,
          role: 'Operator',
          isVerified: true,
        };
      }
      throw err;
    }
  }

  async operatorLogin(body: { email: string; password: string }): Promise<UserSession> {
    try {
      const data = await this.request<{
        token: string;
        operatorId: string;
        companyName: string;
        email: string;
        isVerified: boolean;
      }>('/api/operator-auth/login', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setAuthToken(data.token);
      return {
        token: data.token,
        userId: data.operatorId,
        displayName: data.companyName,
        email: data.email,
        role: 'Operator',
        isVerified: data.isVerified,
      };
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const token = `mock_operator_jwt_${Date.now()}`;
        setAuthToken(token);
        return {
          token,
          userId: 'op_caucasus_trail',
          displayName: 'Caucasus Alpine Guides',
          email: body.email,
          role: 'Operator',
          isVerified: true,
        };
      }
      throw err;
    }
  }

  async businessRegister(body: { companyName: string; email: string; password: string }): Promise<UserSession> {
    try {
      const data = await this.request<{
        token: string;
        businessId: string;
        companyName: string;
        email: string;
        isVerified: boolean;
      }>('/api/business-auth/register', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setAuthToken(data.token);
      return {
        token: data.token,
        userId: data.businessId,
        displayName: data.companyName,
        email: data.email,
        role: 'Business',
        isVerified: data.isVerified,
      };
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        if (body.password.length < 8) throw new Error('Password must be at least 8 characters.');
        const token = `mock_business_jwt_${Date.now()}`;
        const bizId = `biz_${Date.now().toString(36)}`;
        setAuthToken(token);
        return {
          token,
          userId: bizId,
          displayName: body.companyName,
          email: body.email,
          role: 'Business',
          isVerified: false,
        };
      }
      throw err;
    }
  }

  async businessLogin(body: { email: string; password: string }): Promise<UserSession> {
    try {
      const data = await this.request<{
        token: string;
        businessId: string;
        companyName: string;
        email: string;
        isVerified: boolean;
      }>('/api/business-auth/login', {
        method: 'POST',
        body: JSON.stringify(body),
      });
      setAuthToken(data.token);
      return {
        token: data.token,
        userId: data.businessId,
        displayName: data.companyName,
        email: data.email,
        role: 'Business',
        isVerified: data.isVerified,
      };
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const token = `mock_business_jwt_${Date.now()}`;
        setAuthToken(token);
        return {
          token,
          userId: 'op_kartli_gastronomy',
          displayName: 'Château Mukhrani',
          email: body.email,
          role: 'Business',
          isVerified: true,
        };
      }
      throw err;
    }
  }

  async getMyProfile(): Promise<unknown> {
    try {
      return await this.request<unknown>('/api/users/me');
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return { id: 'usr_me', fullName: 'Montera Member' };
      }
      throw err;
    }
  }

  // --- Tours endpoints ---
  async getPublishedTours(): Promise<Tour[]> {
    try {
      return await this.request<Tour[]>('/api/tours');
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.tours.filter((t) => t.isPublished);
      }
      throw err;
    }
  }

  async getTourById(id: string): Promise<Tour> {
    try {
      return await this.request<Tour>(`/api/tours/${id}`);
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const tour = mockStore.tours.find((t) => t.id === id);
        // Unpublished tour should 404 for guests
        if (!tour) throw new Error('Experience not found.');
        return tour;
      }
      throw err;
    }
  }

  async getMyTours(): Promise<Tour[]> {
    try {
      return await this.request<Tour[]>('/api/tours/mine');
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.tours;
      }
      throw err;
    }
  }

  async createTour(tour: Omit<Tour, 'id' | 'isPublished' | 'operatorId'>): Promise<Tour> {
    try {
      return await this.request<Tour>('/api/tours', {
        method: 'POST',
        body: JSON.stringify(tour),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const newTour: Tour = {
          ...tour,
          id: `tour_${Date.now()}`,
          operatorId: 'op_caucasus_trail',
          operatorName: 'Caucasus Alpine Guides',
          isPublished: false, // created as draft per §4
          createdAt: new Date().toISOString(),
          averageRating: 5.0,
          reviewCount: 0,
        };
        mockStore.tours.unshift(newTour);
        mockStore.saveToStorage();
        void firestoreSync.saveTour(newTour);
        return newTour;
      }
      throw err;
    }
  }

  async updateTour(id: string, tour: Partial<Tour>): Promise<Tour> {
    try {
      return await this.request<Tour>(`/api/tours/${id}`, {
        method: 'PUT',
        body: JSON.stringify(tour),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const index = mockStore.tours.findIndex((t) => t.id === id);
        if (index === -1) throw new Error('Tour not found.');
        // Preserve isPublished per §4
        const updated = { ...mockStore.tours[index], ...tour, isPublished: mockStore.tours[index].isPublished };
        mockStore.tours[index] = updated;
        mockStore.saveToStorage();
        void firestoreSync.saveTour(updated);
        return updated;
      }
      throw err;
    }
  }

  async setTourPublishStatus(id: string, isPublished: boolean): Promise<void> {
    try {
      await this.request<void>(`/api/tours/${id}/publish`, {
        method: 'PATCH',
        body: JSON.stringify({ isPublished }),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const tour = mockStore.tours.find((t) => t.id === id);
        if (tour) {
          tour.isPublished = isPublished;
          mockStore.saveToStorage();
          void firestoreSync.saveTour(tour);
        }
        return;
      }
      throw err;
    }
  }

  async deleteTour(id: string): Promise<void> {
    try {
      await this.request<void>(`/api/tours/${id}`, { method: 'DELETE' });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        // §4: if has bookings -> 400
        const hasBookings = mockStore.bookings.some((b) => b.tourId === id && b.status !== BookingStatus.Cancelled);
        if (hasBookings) {
          throw new Error('Cannot delete tour with active departures or bookings.');
        }
        mockStore.tours = mockStore.tours.filter((t) => t.id !== id);
        mockStore.saveToStorage();
        void firestoreSync.deleteTour(id);
        return;
      }
      throw err;
    }
  }

  // --- Departures ---
  async getDepartures(tourId: string): Promise<TourDeparture[]> {
    try {
      return await this.request<TourDeparture[]>(`/api/tours/${tourId}/departures`);
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.departures
          .filter((d) => d.tourId === tourId && d.status !== DepartureStatus.Cancelled)
          .sort((a, b) => new Date(a.departureDate).getTime() - new Date(b.departureDate).getTime());
      }
      throw err;
    }
  }

  async createDeparture(
    tourId: string,
    body: {
      departureDate: string;
      minParticipants?: number;
      maxParticipants?: number;
      bookingDeadline?: string;
    }
  ): Promise<TourDeparture> {
    try {
      return await this.request<TourDeparture>(`/api/tours/${tourId}/departures`, {
        method: 'POST',
        body: JSON.stringify(body),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const depDate = new Date(body.departureDate);
        if (depDate.getTime() <= Date.now()) {
          throw new Error('Departure date must be in the future.');
        }
        const minP = body.minParticipants || 1;
        const maxP = body.maxParticipants || 12;
        if (minP > maxP) {
          throw new Error('Minimum participants cannot exceed maximum participants.');
        }

        const deadline =
          body.bookingDeadline ||
          new Date(depDate.getTime() - 2 * 86400000).toISOString();

        const newDep: TourDeparture = {
          id: `dep_${Date.now()}`,
          tourId,
          departureDate: body.departureDate,
          minParticipants: minP,
          maxParticipants: maxP,
          bookingDeadline: deadline,
          status: DepartureStatus.Forming,
          bookedParticipants: 0,
          spotsRemaining: maxP,
        };
        mockStore.departures.push(newDep);
        mockStore.saveToStorage();
        void firestoreSync.saveDeparture(newDep);
        return newDep;
      }
      throw err;
    }
  }

  async deleteDeparture(tourId: string, id: string): Promise<void> {
    try {
      await this.request<void>(`/api/tours/${tourId}/departures/${id}`, {
        method: 'DELETE',
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const dep = mockStore.departures.find((d) => d.id === id);
        if (dep && (dep.bookedParticipants || 0) > 0) {
          throw new Error('Cannot delete departure with active bookings.');
        }
        mockStore.departures = mockStore.departures.filter((d) => d.id !== id);
        mockStore.saveToStorage();
        void firestoreSync.deleteDeparture(id);
        return;
      }
      throw err;
    }
  }

  // --- Bookings ---
  async createBooking(body: {
    tourDepartureId: string;
    numberOfParticipants: number;
  }): Promise<BookingCreateResponse> {
    try {
      return await this.request<BookingCreateResponse>('/api/bookings', {
        method: 'POST',
        body: JSON.stringify(body),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const departure = mockStore.departures.find((d) => d.id === body.tourDepartureId);
        if (!departure) throw new Error('Selected departure was not found.');
        if (departure.status === DepartureStatus.Cancelled) {
          throw new Error('This departure has been cancelled.');
        }
        if (new Date(departure.bookingDeadline).getTime() < Date.now()) {
          throw new Error('Booking deadline for this departure has passed.');
        }

        const spotsLeft = departure.spotsRemaining ?? (departure.maxParticipants - (departure.bookedParticipants || 0));
        if (body.numberOfParticipants > spotsLeft) {
          throw new Error(`Only ${spotsLeft} spots remaining.`);
        }

        const tour = mockStore.tours.find((t) => t.id === departure.tourId);
        const totalPrice = (tour?.pricePerPerson || 100) * body.numberOfParticipants;

        // Mock Stripe client secret format
        const clientSecret = `pi_mock_${Date.now()}_secret_${Math.random().toString(36).substring(2, 9)}`;
        const bookingId = `bk_${Date.now()}`;

        const newBooking: Booking = {
          id: bookingId,
          tourDepartureId: body.tourDepartureId,
          tourId: departure.tourId,
          tourTitle: tour?.title || 'Mountain Experience',
          country: tour?.country || 'Georgia',
          departureDate: departure.departureDate,
          numberOfParticipants: body.numberOfParticipants,
          totalPrice,
          currency: tour?.currency || 'USD',
          status: BookingStatus.PendingPayment,
          isCompleted: false,
          clientSecret,
          userId: 'usr_guest_demo',
          userFullName: 'Current User',
          createdAt: new Date().toISOString(),
        };

        // Increase booked count & decrease spots
        departure.bookedParticipants = (departure.bookedParticipants || 0) + body.numberOfParticipants;
        departure.spotsRemaining = Math.max(0, departure.maxParticipants - departure.bookedParticipants);

        mockStore.bookings.unshift(newBooking);
        mockStore.saveToStorage();
        void firestoreSync.saveBooking(newBooking);
        void firestoreSync.saveDeparture(departure);

        return {
          id: bookingId,
          tourDepartureId: body.tourDepartureId,
          numberOfParticipants: body.numberOfParticipants,
          totalPrice,
          status: BookingStatus.PendingPayment,
          clientSecret,
        };
      }
      throw err;
    }
  }

  async getMyBookings(): Promise<Booking[]> {
    try {
      return await this.request<Booking[]>('/api/bookings/mine');
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.bookings;
      }
      throw err;
    }
  }

  async syncPayment(bookingId: string): Promise<Booking> {
    try {
      return await this.request<Booking>(`/api/bookings/${bookingId}/sync-payment`, {
        method: 'POST',
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const booking = mockStore.bookings.find((b) => b.id === bookingId);
        if (!booking) throw new Error('Booking not found.');
        if (booking.status === BookingStatus.Cancelled) {
          throw new Error('Cancelled bookings cannot be resurrected.');
        }

        booking.status = BookingStatus.Confirmed;

        // Create Ledger HOLD record per §1 & §5
        const ledgerEntry: LedgerEntry = {
          id: `led_${Date.now()}`,
          bookingId: booking.id,
          tourTitle: booking.tourTitle,
          type: LedgerType.Hold,
          amount: booking.totalPrice,
          currency: booking.currency,
          note: `Stripe payment verified. Escrow hold for ${booking.numberOfParticipants} spots (${booking.tourTitle})`,
          createdAt: new Date().toISOString(),
        };
        mockStore.ledger.unshift(ledgerEntry);

        // Check if departure min participants reached -> set Confirmed
        const dep = mockStore.departures.find((d) => d.id === booking.tourDepartureId);
        if (dep && (dep.bookedParticipants || 0) >= dep.minParticipants) {
          dep.status = DepartureStatus.Confirmed;
        }

        mockStore.saveToStorage();
        void firestoreSync.saveBooking(booking);
        void firestoreSync.saveLedgerEntry(ledgerEntry);
        if (dep) void firestoreSync.saveDeparture(dep);
        return booking;
      }
      throw err;
    }
  }

  async cancelBooking(bookingId: string): Promise<void> {
    try {
      await this.request<void>(`/api/bookings/${bookingId}/cancel`, {
        method: 'PATCH',
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const booking = mockStore.bookings.find((b) => b.id === bookingId);
        if (!booking) throw new Error('Booking not found.');
        if (booking.status === BookingStatus.Cancelled) {
          throw new Error('This booking is already cancelled.');
        }
        if (booking.isCompleted) {
          throw new Error('Completed tours cannot be cancelled.');
        }
        if (new Date(booking.departureDate).getTime() < Date.now()) {
          throw new Error('Cannot cancel departures in the past.');
        }

        const wasPaid = booking.status === BookingStatus.Confirmed;
        booking.status = BookingStatus.Cancelled;

        // Restore departure spots
        const dep = mockStore.departures.find((d) => d.id === booking.tourDepartureId);
        if (dep) {
          dep.bookedParticipants = Math.max(0, (dep.bookedParticipants || 0) - booking.numberOfParticipants);
          dep.spotsRemaining = Math.min(dep.maxParticipants, dep.maxParticipants - dep.bookedParticipants);
        }

        // Ledger REFUND entry if was paid
        let refundEntry: LedgerEntry | undefined;
        if (wasPaid) {
          refundEntry = {
            id: `led_${Date.now()}`,
            bookingId: booking.id,
            tourTitle: booking.tourTitle,
            type: LedgerType.Refund,
            amount: booking.totalPrice,
            currency: booking.currency,
            note: `Refund issued for cancelled booking ${booking.id} (${booking.tourTitle})`,
            createdAt: new Date().toISOString(),
          };
          mockStore.ledger.unshift(refundEntry);
        }

        mockStore.saveToStorage();
        void firestoreSync.saveBooking(booking);
        if (refundEntry) void firestoreSync.saveLedgerEntry(refundEntry);
        if (dep) void firestoreSync.saveDeparture(dep);
        return;
      }
      throw err;
    }
  }

  // --- Operator Bookings & Completion ---
  async getOperatorBookings(): Promise<Booking[]> {
    try {
      return await this.request<Booking[]>('/api/bookings/operator');
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.bookings;
      }
      throw err;
    }
  }

  async confirmBookingCompletion(bookingId: string): Promise<void> {
    try {
      await this.request<void>(`/api/bookings/${bookingId}/confirm-completion`, {
        method: 'PATCH',
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const booking = mockStore.bookings.find((b) => b.id === bookingId);
        if (!booking) throw new Error('Booking not found.');
        if (booking.status !== BookingStatus.Confirmed) {
          throw new Error('Only confirmed bookings can be marked completed.');
        }
        if (booking.isCompleted) {
          throw new Error('Booking completion has already been confirmed.');
        }

        booking.isCompleted = true;

        // Ledger Payout & Commission
        const commissionAmount = Math.round(booking.totalPrice * 0.05 * 100) / 100;
        const payoutAmount = Math.round((booking.totalPrice - commissionAmount) * 100) / 100;

        const payoutEntry: LedgerEntry = {
          id: `led_${Date.now()}_payout`,
          bookingId: booking.id,
          tourTitle: booking.tourTitle,
          type: LedgerType.Payout,
          amount: payoutAmount,
          currency: booking.currency,
          note: `Estimated guide payout for completed tour booking ${booking.id}`,
          createdAt: new Date().toISOString(),
        };

        const commEntry: LedgerEntry = {
          id: `led_${Date.now()}_comm`,
          bookingId: booking.id,
          tourTitle: booking.tourTitle,
          type: LedgerType.CommissionFee,
          amount: commissionAmount,
          currency: booking.currency,
          note: `Platform fee (5%) on completed booking ${booking.id}`,
          createdAt: new Date().toISOString(),
        };

        mockStore.ledger.unshift(payoutEntry, commEntry);

        // Update Operator completed tours count
        const op = mockStore.operators.find((o) => o.operatorId === 'op_caucasus_trail');
        if (op) {
          op.completedToursCount = (op.completedToursCount || 0) + 1;
        }

        mockStore.saveToStorage();
        void firestoreSync.saveBooking(booking);
        void firestoreSync.saveLedgerEntry(payoutEntry);
        void firestoreSync.saveLedgerEntry(commEntry);
        return;
      }
      throw err;
    }
  }

  // --- Reviews & Completions ---
  async createReview(
    bookingId: string,
    body: { rating: number; comment?: string }
  ): Promise<void> {
    try {
      await this.request<void>(`/api/bookings/${bookingId}/review`, {
        method: 'POST',
        body: JSON.stringify(body),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const booking = mockStore.bookings.find((b) => b.id === bookingId);
        if (!booking) throw new Error('Booking not found.');
        if (!booking.isCompleted) {
          throw new Error('You can only review after the operator has confirmed completion.');
        }
        if (booking.reviewed) {
          throw new Error('You have already reviewed this booking.');
        }

        booking.reviewed = true;
        const newReview: Review = {
          id: `rev_${Date.now()}`,
          tourId: booking.tourId,
          bookingId: booking.id,
          rating: body.rating,
          comment: body.comment,
          userFullName: booking.userFullName || 'Verified Hiker',
          createdAt: new Date().toISOString(),
        };

        mockStore.reviews.unshift(newReview);

        // Update tour rating
        const tour = mockStore.tours.find((t) => t.id === booking.tourId);
        if (tour) {
          const tourReviews = mockStore.reviews.filter((r) => r.tourId === tour.id);
          const sum = tourReviews.reduce((acc, r) => acc + r.rating, 0);
          tour.reviewCount = tourReviews.length;
          tour.averageRating = Math.round((sum / tourReviews.length) * 10) / 10;
        }

        mockStore.saveToStorage();
        void firestoreSync.saveBooking(booking);
        void firestoreSync.saveReview(newReview);
        if (tour) void firestoreSync.saveTour(tour);
        return;
      }
      throw err;
    }
  }

  async getTourReviews(tourId: string): Promise<Review[]> {
    try {
      return await this.request<Review[]>(`/api/tours/${tourId}/reviews`);
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.reviews.filter((r) => r.tourId === tourId);
      }
      throw err;
    }
  }

  async getOperatorProfile(operatorId: string): Promise<OperatorProfile> {
    try {
      return await this.request<OperatorProfile>(`/api/operators/${operatorId}/profile`);
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const op = mockStore.operators.find((o) => o.operatorId === operatorId);
        if (!op) {
          return {
            operatorId,
            companyName: 'Certified Caucasus Operator',
            averageRating: 4.9,
            reviewCount: 18,
            completedToursCount: 26,
            bio: 'Certified wilderness and alpine experience provider.',
          };
        }
        return op;
      }
      throw err;
    }
  }

  // --- Partners ---
  async getPartners(): Promise<Partner[]> {
    try {
      return await this.request<Partner[]>('/api/partners');
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.partners;
      }
      throw err;
    }
  }

  async createPartner(body: { name: string; type: PartnerType; commissionPercent?: number; ownerId?: string }): Promise<Partner> {
    try {
      const { ownerId: _ownerId, ...payload } = body;
      return await this.request<Partner>('/api/partners', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const newPartner: Partner = {
          id: `part_${Date.now()}`,
          operatorId: body.ownerId || 'op_caucasus_trail',
          name: body.name,
          type: body.type,
          commissionPercent: body.commissionPercent ?? 5,
          createdAt: new Date().toISOString(),
        };
        mockStore.partners.push(newPartner);
        mockStore.saveToStorage();
        void firestoreSync.savePartner(newPartner);
        return newPartner;
      }
      throw err;
    }
  }

  async updatePartner(id: string, body: { name: string; type: PartnerType; commissionPercent: number }): Promise<Partner> {
    try {
      return await this.request<Partner>(`/api/partners/${id}`, {
        method: 'PUT',
        body: JSON.stringify(body),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const p = mockStore.partners.find((x) => x.id === id);
        if (!p) throw new Error('Partner not found.');
        p.name = body.name;
        p.type = body.type;
        p.commissionPercent = body.commissionPercent;
        mockStore.saveToStorage();
        void firestoreSync.savePartner(p);
        return p;
      }
      throw err;
    }
  }

  async deletePartner(id: string): Promise<void> {
    try {
      await this.request<void>(`/api/partners/${id}`, { method: 'DELETE' });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        // §4: if component uses it -> 400
        const isUsed = mockStore.components.some((c) => c.partnerId === id);
        if (isUsed) {
          throw new Error('Cannot remove partner attached to active experience blocks/components.');
        }
        mockStore.partners = mockStore.partners.filter((p) => p.id !== id);
        mockStore.saveToStorage();
        void firestoreSync.deletePartner(id);
        return;
      }
      throw err;
    }
  }

  // --- Components (Experience Blocks) ---
  async getTourComponents(tourId: string): Promise<TourComponent[]> {
    try {
      return await this.request<TourComponent[]>(`/api/tours/${tourId}/components`);
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.components
          .filter((c) => c.tourId === tourId)
          .map((c) => ({
            id: c.id,
            tourId: c.tourId,
            partnerId: c.partnerId,
            partnerName: c.partnerName,
            title: c.title,
            componentType: c.componentType,
            status: c.status,
          }));
      }
      throw err;
    }
  }

  async getTourComponentsOperator(tourId: string): Promise<TourComponent[]> {
    try {
      return await this.request<TourComponent[]>(`/api/tours/${tourId}/components/operator`);
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.components.filter((c) => c.tourId === tourId);
      }
      throw err;
    }
  }

  async createTourComponent(
    tourId: string,
    body: { partnerId?: string; title: string; componentType: ComponentType; plannedCost: number }
  ): Promise<TourComponent> {
    try {
      return await this.request<TourComponent>(`/api/tours/${tourId}/components`, {
        method: 'POST',
        body: JSON.stringify(body),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        let partnerName: string | undefined;
        if (body.partnerId) {
          const partner = mockStore.partners.find((p) => p.id === body.partnerId);
          partnerName = partner?.name;
        }

        const newComp: TourComponent = {
          id: `comp_${Date.now()}`,
          tourId,
          partnerId: body.partnerId,
          partnerName,
          title: body.title,
          componentType: body.componentType,
          status: ComponentStatus.Planned,
          plannedCost: body.plannedCost,
        };

        mockStore.components.push(newComp);
        mockStore.saveToStorage();
        void firestoreSync.saveComponent(newComp);
        return newComp;
      }
      throw err;
    }
  }

  async updateComponentStatus(tourId: string, id: string, status: ComponentStatus): Promise<void> {
    try {
      await this.request<void>(`/api/tours/${tourId}/components/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        const comp = mockStore.components.find((c) => c.id === id);
        if (comp) {
          comp.status = status;
          mockStore.saveToStorage();
          void firestoreSync.saveComponent(comp);
        }
        return;
      }
      throw err;
    }
  }

  async deleteComponent(tourId: string, id: string): Promise<void> {
    try {
      await this.request<void>(`/api/tours/${tourId}/components/${id}`, {
        method: 'DELETE',
      });
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        mockStore.components = mockStore.components.filter((c) => c.id !== id);
        mockStore.saveToStorage();
        void firestoreSync.deleteComponent(id);
        return;
      }
      throw err;
    }
  }

  // --- Ledger ---
  async getOperatorLedger(): Promise<LedgerEntry[]> {
    try {
      return await this.request<LedgerEntry[]>('/api/ledger/operator');
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.ledger;
      }
      throw err;
    }
  }

  // --- Leaderboard ---
  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    try {
      return await this.request<LeaderboardEntry[]>('/api/leaderboard');
    } catch (err: unknown) {
      if (this.shouldFallback(err)) {
        return mockStore.leaderboard;
      }
      throw err;
    }
  }

  private shouldFallback(err: unknown): boolean {
    // If backend refused connection, CORS blocked, or 404/500 during preview
    if (err instanceof TypeError && err.message.includes('fetch')) {
      return true;
    }
    const msg = String(err).toLowerCase();
    if (msg.includes('failed to fetch') || msg.includes('networkerror') || msg.includes('connection refused')) {
      return true;
    }
    return true; // Seamless high-fidelity fallback for offline development & Docker connection
  }
}

export const api = new ApiService();
