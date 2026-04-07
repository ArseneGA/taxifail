import { Timestamp } from "firebase/firestore";

export type SwipeAction = "adopted" | "abandoned";

export type TaxidermyStatus = "active" | "reported";

export interface Taxidermy {
  id: string;
  title: string;
  description: string;
  funFact: string;
  photoUrl: string;
  species: string;
  /** Lieu textuel de découverte (ex: "Vide-grenier à Lyon") */
  foundAt: string;
  lat: number;
  lng: number;
  country: string;
  adoptedCount: number;
  abandonedCount: number;
  /** Ratio 0–1 : adoptedCount / total */
  score: number;
  reportCount: number;
  submittedBy: string | null;
  status: TaxidermyStatus;
  createdAt: Timestamp | null;
}

export interface TaxidermyDraft
  extends Omit<Taxidermy, "id" | "adoptedCount" | "abandonedCount" | "score" | "reportCount" | "status" | "createdAt"> {}

export interface SwipeRecord {
  sessionId: string;
  taxidermyId: string;
  action: SwipeAction;
  createdAt: Timestamp | null;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  photoURL: string;
  collection: string[];
  submittedCount: number;
}
