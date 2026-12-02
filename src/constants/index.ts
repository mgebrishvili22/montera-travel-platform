import {
  TourType,
  DifficultyLevel,
  BookingStatus,
  DepartureStatus,
  PartnerType,
  ComponentType,
  ComponentStatus,
  LedgerType,
} from '../types';

export const STRIPE_PUBLISHABLE_KEY =
  'pk_test_51TlSjy4EMt1abVL6vbUb41TY76h48jgkBtYDeIqFaMfppFEfnx8p4PmhevRACrnJ8LMPMJXq2W88Zy4TdoqiQcwD00rmDJLJBc';

export const DEFAULT_API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5261';

export const HERO_IMAGE = '/images/hero_georgian_highlands_1790503255861.jpg';
export const KAZBEGI_IMAGE = '/images/tour_kazbegi_glacier_1790503272218.jpg';
export const FOOD_IMAGE = '/images/tour_tbilisi_wine_food_1790503285885.jpg';
export const CINEMA_IMAGE = '/images/tour_cinema_under_stars_1790503297637.jpg';

export const TOUR_TYPE_LABELS: Record<TourType, string> = {
  [TourType.Hiking]: 'Hiking',
  [TourType.Camping]: 'Camping',
  [TourType.Trekking]: 'Trekking',
  [TourType.Climbing]: 'Climbing',
  [TourType.Other]: 'Other',
  [TourType.CityTour]: 'City Tour',
  [TourType.Food]: 'Food & Wine',
  [TourType.Cinema]: 'Open-Air Cinema',
  [TourType.Wellness]: 'Wellness',
  [TourType.Custom]: 'Custom Tour',
};

export const getTourTypeLabel = (type: TourType, lang: string = 'ka'): string => {
  if (lang === 'ka') {
    switch (type) {
      case TourType.Hiking: return 'საფეხმავლო ტური';
      case TourType.Camping: return 'კემპინგი & კარვები';
      case TourType.Trekking: return 'სამთო ტრეკინგი';
      case TourType.Climbing: return 'ალპინიზმი / ცოცვა';
      case TourType.CityTour: return 'ქალაქის ტური';
      case TourType.Food: return 'ღვინო და გასტრონომია';
      case TourType.Cinema: return 'ღია კინოთეატრი';
      case TourType.Wellness: return 'ველნესი და რელაქსი';
      case TourType.Custom: return 'ავტორული ტური';
      default: return 'სხვა თავგადასავალი';
    }
  }
  if (lang === 'ru') {
    switch (type) {
      case TourType.Hiking: return 'Пеший поход';
      case TourType.Camping: return 'Кемпинг';
      case TourType.Trekking: return 'Горный треккинг';
      case TourType.Climbing: return 'Альпинизм';
      case TourType.CityTour: return 'Экскурсия по городу';
      case TourType.Food: return 'Гастрономия и вино';
      case TourType.Cinema: return 'Кино под звёздами';
      case TourType.Wellness: return 'Велнес';
      case TourType.Custom: return 'Авторский тур';
      default: return 'Другой тур';
    }
  }
  return TOUR_TYPE_LABELS[type] || 'Tour';
};

export const DIFFICULTY_LABELS: Record<DifficultyLevel, string> = {
  [DifficultyLevel.Easy]: 'Easy',
  [DifficultyLevel.Moderate]: 'Moderate',
  [DifficultyLevel.Hard]: 'Hard',
  [DifficultyLevel.Extreme]: 'Extreme',
  [DifficultyLevel.NotApplicable]: 'N/A',
};

export const getDifficultyLabel = (level: DifficultyLevel, lang: string = 'ka'): string => {
  if (lang === 'ka') {
    switch (level) {
      case DifficultyLevel.Easy: return 'მარტივი';
      case DifficultyLevel.Moderate: return 'საშუალო';
      case DifficultyLevel.Hard: return 'რთული';
      case DifficultyLevel.Extreme: return 'ექსტრემალური';
      default: return 'ზოგადი';
    }
  }
  if (lang === 'ru') {
    switch (level) {
      case DifficultyLevel.Easy: return 'Лёгкий';
      case DifficultyLevel.Moderate: return 'Средний';
      case DifficultyLevel.Hard: return 'Сложный';
      case DifficultyLevel.Extreme: return 'Экстремальный';
      default: return 'Обычный';
    }
  }
  return DIFFICULTY_LABELS[level] || 'Standard';
};

export const DIFFICULTY_COLORS: Record<DifficultyLevel, string> = {
  [DifficultyLevel.Easy]: 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800',
  [DifficultyLevel.Moderate]: 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800',
  [DifficultyLevel.Hard]: 'text-orange-700 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800',
  [DifficultyLevel.Extreme]: 'text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800',
  [DifficultyLevel.NotApplicable]: 'text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700',
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  [BookingStatus.PendingPayment]: 'Pending Payment',
  [BookingStatus.Confirmed]: 'Confirmed',
  [BookingStatus.Cancelled]: 'Cancelled',
};

export const DEPARTURE_STATUS_LABELS: Record<DepartureStatus, string> = {
  [DepartureStatus.Forming]: 'Forming Group',
  [DepartureStatus.Confirmed]: 'Confirmed',
  [DepartureStatus.Cancelled]: 'Cancelled',
};

export const PARTNER_TYPE_LABELS: Record<PartnerType, string> = {
  [PartnerType.Restaurant]: 'Restaurant / Food',
  [PartnerType.Cinema]: 'Cinema / Screen',
  [PartnerType.Transport]: 'Transport / Shuttle',
  [PartnerType.Accommodation]: 'Accommodation / Stay',
  [PartnerType.Other]: 'Other Vendor',
};

export const COMPONENT_TYPE_LABELS: Record<ComponentType, string> = {
  [ComponentType.Ticket]: 'Entry Ticket',
  [ComponentType.Meal]: 'Meal / Tasting',
  [ComponentType.Transport]: 'Transfer / Shuttle',
  [ComponentType.Stay]: 'Lodge / Camp Stay',
  [ComponentType.Other]: 'Activity Item',
};

export const COMPONENT_STATUS_LABELS: Record<ComponentStatus, string> = {
  [ComponentStatus.Planned]: 'Planned',
  [ComponentStatus.Ordered]: 'Ordered',
  [ComponentStatus.Confirmed]: 'Confirmed',
  [ComponentStatus.Cancelled]: 'Cancelled',
};

export const LEDGER_TYPE_LABELS: Record<LedgerType, { label: string; positive: boolean }> = {
  [LedgerType.Hold]: { label: 'Hold (Escrow)', positive: true },
  [LedgerType.Refund]: { label: 'Refund (Returned)', positive: false },
  [LedgerType.Payout]: { label: 'Payout (Operator Est.)', positive: true },
  [LedgerType.CommissionFee]: { label: 'Platform Commission (Est.)', positive: false },
};
