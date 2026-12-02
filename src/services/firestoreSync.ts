import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import {
  Tour,
  TourDeparture,
  Booking,
  Review,
  Partner,
  TourComponent,
  LedgerEntry,
  LeaderboardEntry,
  UserProfile,
} from '../types';

export class FirestoreSyncService {
  private initialized = false;

  async ensureInitialized(initialTours: Tour[], initialDepartures: TourDeparture[], initialPartners: Partner[], initialReviews: Review[]) {
    if (this.initialized) return;
    try {
      const toursSnap = await getDocs(collection(db, 'tours'));
      if (toursSnap.empty) {
        // Seed initial Caucasus tours
        for (const tour of initialTours) {
          await setDoc(doc(db, 'tours', tour.id), tour);
        }
        for (const dep of initialDepartures) {
          await setDoc(doc(db, 'departures', dep.id), dep);
        }
        for (const partner of initialPartners) {
          await setDoc(doc(db, 'partners', partner.id), partner);
        }
        for (const review of initialReviews) {
          const revId = review.id || `rev_${Math.random().toString(36).substring(2, 9)}`;
          await setDoc(doc(db, 'reviews', revId), { ...review, id: revId });
        }
      }
      this.initialized = true;
    } catch (err) {
      console.warn('Firestore initial check or seed skipped:', err);
    }
  }

  // --- Tours ---
  async getTours(): Promise<Tour[] | null> {
    try {
      const snap = await getDocs(collection(db, 'tours'));
      if (snap.empty) return null;
      return snap.docs.map((d) => d.data() as Tour);
    } catch (err) {
      console.warn('Firestore getTours error:', err);
      return null;
    }
  }

  async saveTour(tour: Tour): Promise<void> {
    try {
      await setDoc(doc(db, 'tours', tour.id), tour);
    } catch (err) {
      console.warn('Firestore saveTour error:', err);
    }
  }

  async deleteTour(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'tours', id));
    } catch (err) {
      console.warn('Firestore deleteTour error:', err);
    }
  }

  // --- Departures ---
  async getDepartures(): Promise<TourDeparture[] | null> {
    try {
      const snap = await getDocs(collection(db, 'departures'));
      if (snap.empty) return null;
      return snap.docs.map((d) => d.data() as TourDeparture);
    } catch (err) {
      console.warn('Firestore getDepartures error:', err);
      return null;
    }
  }

  async saveDeparture(departure: TourDeparture): Promise<void> {
    try {
      await setDoc(doc(db, 'departures', departure.id), departure);
    } catch (err) {
      console.warn('Firestore saveDeparture error:', err);
    }
  }

  async deleteDeparture(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'departures', id));
    } catch (err) {
      console.warn('Firestore deleteDeparture error:', err);
    }
  }

  // --- Bookings ---
  async getBookings(): Promise<Booking[] | null> {
    try {
      const snap = await getDocs(collection(db, 'bookings'));
      if (snap.empty) return null;
      return snap.docs.map((d) => d.data() as Booking);
    } catch (err) {
      console.warn('Firestore getBookings error:', err);
      return null;
    }
  }

  async saveBooking(booking: Booking): Promise<void> {
    try {
      await setDoc(doc(db, 'bookings', booking.id), booking);
    } catch (err) {
      console.warn('Firestore saveBooking error:', err);
    }
  }

  async updateBooking(id: string, updates: Partial<Booking>): Promise<void> {
    try {
      await updateDoc(doc(db, 'bookings', id), updates as any);
    } catch (err) {
      console.warn('Firestore updateBooking error:', err);
    }
  }

  // --- Reviews ---
  async getReviews(): Promise<Review[] | null> {
    try {
      const snap = await getDocs(collection(db, 'reviews'));
      if (snap.empty) return null;
      return snap.docs.map((d) => d.data() as Review);
    } catch (err) {
      console.warn('Firestore getReviews error:', err);
      return null;
    }
  }

  async saveReview(review: Review): Promise<void> {
    try {
      const revId = review.id || `rev_${Date.now()}`;
      await setDoc(doc(db, 'reviews', revId), { ...review, id: revId });
    } catch (err) {
      console.warn('Firestore saveReview error:', err);
    }
  }

  // --- Partners ---
  async getPartners(): Promise<Partner[] | null> {
    try {
      const snap = await getDocs(collection(db, 'partners'));
      if (snap.empty) return null;
      return snap.docs.map((d) => d.data() as Partner);
    } catch (err) {
      console.warn('Firestore getPartners error:', err);
      return null;
    }
  }

  async savePartner(partner: Partner): Promise<void> {
    try {
      await setDoc(doc(db, 'partners', partner.id), partner);
    } catch (err) {
      console.warn('Firestore savePartner error:', err);
    }
  }

  async deletePartner(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'partners', id));
    } catch (err) {
      console.warn('Firestore deletePartner error:', err);
    }
  }

  // --- Tour Components ---
  async getComponents(): Promise<TourComponent[] | null> {
    try {
      const snap = await getDocs(collection(db, 'components'));
      if (snap.empty) return null;
      return snap.docs.map((d) => d.data() as TourComponent);
    } catch (err) {
      console.warn('Firestore getComponents error:', err);
      return null;
    }
  }

  async saveComponent(comp: TourComponent): Promise<void> {
    try {
      await setDoc(doc(db, 'components', comp.id), comp);
    } catch (err) {
      console.warn('Firestore saveComponent error:', err);
    }
  }

  async deleteComponent(id: string): Promise<void> {
    try {
      await deleteDoc(doc(db, 'components', id));
    } catch (err) {
      console.warn('Firestore deleteComponent error:', err);
    }
  }

  // --- Ledger ---
  async getLedger(): Promise<LedgerEntry[] | null> {
    try {
      const snap = await getDocs(collection(db, 'ledger'));
      if (snap.empty) return null;
      return snap.docs.map((d) => d.data() as LedgerEntry);
    } catch (err) {
      console.warn('Firestore getLedger error:', err);
      return null;
    }
  }

  async saveLedgerEntry(entry: LedgerEntry): Promise<void> {
    try {
      await setDoc(doc(db, 'ledger', entry.id), entry);
    } catch (err) {
      console.warn('Firestore saveLedgerEntry error:', err);
    }
  }

  // --- Users ---
  async getUserProfile(userId: string): Promise<UserProfile | null> {
    try {
      const snap = await getDoc(doc(db, 'users', userId));
      if (!snap.exists()) return null;
      return snap.data() as UserProfile;
    } catch (err) {
      console.warn('Firestore getUserProfile error:', err);
      return null;
    }
  }

  async saveUserProfile(profile: UserProfile): Promise<void> {
    try {
      await setDoc(doc(db, 'users', profile.userId), profile, { merge: true });
    } catch (err) {
      console.warn('Firestore saveUserProfile error:', err);
    }
  }
}

export const firestoreSync = new FirestoreSyncService();
