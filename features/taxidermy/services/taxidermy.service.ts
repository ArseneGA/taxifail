import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  increment,
  query,
  orderBy,
  limit,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/shared/lib/firebase";
import type { Taxidermy, TaxidermyDraft, SwipeRecord } from "../types";

const COL = "taxidermies";
const SWIPES = "swipes";

// ─── Read ───────────────────────────────────────────────

export async function getTaxidermies(count = 20): Promise<Taxidermy[]> {
  const q = query(collection(db, COL), where("status", "==", "active"), orderBy("createdAt", "desc"), limit(count));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Taxidermy));
}

export async function getTaxidermyById(id: string): Promise<Taxidermy | null> {
  const snap = await getDoc(doc(db, COL, id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as Taxidermy;
}

export async function getTopAdopted(count = 10): Promise<Taxidermy[]> {
  const q = query(collection(db, COL), where("status", "==", "active"), orderBy("adoptedCount", "desc"), limit(count));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Taxidermy));
}

export async function getTopAbandoned(count = 10): Promise<Taxidermy[]> {
  const q = query(collection(db, COL), where("status", "==", "active"), orderBy("abandonedCount", "desc"), limit(count));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Taxidermy));
}

export async function getAllForMap(): Promise<Taxidermy[]> {
  const q = query(collection(db, COL), where("status", "==", "active"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Taxidermy));
}

// ─── Write ──────────────────────────────────────────────

export async function recordSwipe(record: Omit<SwipeRecord, "createdAt">): Promise<void> {
  const swipeId = `${record.sessionId}_${record.taxidermyId}`;
  const docRef = doc(db, SWIPES, swipeId);

  // Upsert côté Firestore — on ignore les doublons
  await updateDoc(docRef, { action: record.action }).catch(async () => {
    // doc n'existe pas → créer
    const { setDoc } = await import("firebase/firestore");
    await setDoc(docRef, { ...record, createdAt: serverTimestamp() });
    // Incrémenter les compteurs
    const taxRef = doc(db, COL, record.taxidermyId);
    const field = record.action === "adopted" ? "adoptedCount" : "abandonedCount";
    await updateDoc(taxRef, { [field]: increment(1) });

    // Recalculer score côté client + mettre à jour
    const taxSnap = await getDoc(taxRef);
    if (taxSnap.exists()) {
      const data = taxSnap.data();
      const adopted = data.adoptedCount + (record.action === "adopted" ? 1 : 0);
      const abandoned = data.abandonedCount + (record.action === "abandoned" ? 1 : 0);
      const total = adopted + abandoned;
      await updateDoc(taxRef, { score: total > 0 ? adopted / total : 0 });
    }
  });
}

export async function reportTaxidermy(id: string): Promise<void> {
  const taxRef = doc(db, COL, id);
  await updateDoc(taxRef, { reportCount: increment(1) });
  // Auto-flag si > 5 signalements
  const snap = await getDoc(taxRef);
  if (snap.exists() && snap.data().reportCount >= 5) {
    await updateDoc(taxRef, { status: "reported" });
  }
}

export async function submitTaxidermy(
  draft: TaxidermyDraft,
  photoFile: File
): Promise<string> {
  // 1. Upload photo
  const fileRef = ref(storage, `taxidermies/${Date.now()}_${photoFile.name}`);
  await uploadBytes(fileRef, photoFile);
  const photoUrl = await getDownloadURL(fileRef);

  // 2. Créer le document
  const docRef = await addDoc(collection(db, COL), {
    ...draft,
    photoUrl,
    adoptedCount: 0,
    abandonedCount: 0,
    score: 0,
    reportCount: 0,
    status: "active",
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}
