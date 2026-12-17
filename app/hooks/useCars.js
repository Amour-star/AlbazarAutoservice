import { useState, useCallback } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../lib/firebase";

export function useCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadCars = useCallback(async () => {
    if (!db) {
      setCars([]);
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const snapshot = await getDocs(collection(db, "cars"));
      setCars(
        snapshot.docs.map((d) => {
          const data = d.data();
          return { id: d.id, ...data, images: Array.isArray(data.images) ? data.images : [] };
        })
      );
    } catch (err) {
      console.error("Error loading cars from Firebase:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Saves by document id (never by list index, so filtering/sorting is safe).
  const saveCar = useCallback(
    async (form, id = null) => {
      if (!db) {
        throw new Error("Firebase is nog niet geconfigureerd in deze omgeving.");
      }
      const { id: _ignored, ...rest } = form;
      const title = (rest.title || `${rest.brand || ""} ${rest.model || ""}`).trim();
      if (!title) throw new Error("Vul een titel of merk en model in.");

      const data = {
        ...rest,
        title,
        images: Array.isArray(rest.images) ? rest.images : [],
        updatedAt: Date.now(),
      };

      if (id) {
        await updateDoc(doc(db, "cars", id), data);
      } else {
        await addDoc(collection(db, "cars"), { ...data, createdAt: Date.now() });
      }
      await loadCars();
    },
    [loadCars]
  );

  const deleteCar = useCallback(
    async (id) => {
      if (!db) {
        throw new Error("Firebase is nog niet geconfigureerd in deze omgeving.");
      }
      await deleteDoc(doc(db, "cars", id));
      await loadCars();
    },
    [loadCars]
  );

  return { cars, loading, error, loadCars, saveCar, deleteCar };
}
