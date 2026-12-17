import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import { normalizeCar } from "./carHelpers";

export async function fetchInventoryCars() {
  if (!isFirebaseConfigured || !db) {
    return { cars: [], configured: false, error: false };
  }

  try {
    const snapshot = await getDocs(collection(db, "cars"));
    const cars = snapshot.docs
      .map((docSnap) => normalizeCar(docSnap.data(), docSnap.id))
      .filter(Boolean);
    return { cars, configured: true, error: false };
  } catch (err) {
    console.error("Failed to fetch vehicles from Firestore:", err);
    return { cars: [], configured: true, error: true };
  }
}

export async function fetchInventoryCarById(id) {
  if (!id || !isFirebaseConfigured || !db) {
    return { car: null, configured: isFirebaseConfigured, error: false };
  }

  try {
    const snap = await getDoc(doc(db, "cars", String(id)));
    if (!snap.exists()) {
      return { car: null, configured: true, error: false };
    }
    return {
      car: normalizeCar(snap.data(), snap.id),
      configured: true,
      error: false,
    };
  } catch (err) {
    console.error("Failed to fetch vehicle detail from Firestore:", err);
    return { car: null, configured: true, error: true };
  }
}
