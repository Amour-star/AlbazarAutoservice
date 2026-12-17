import { NextResponse } from "next/server";
import { db, isFirebaseConfigured } from "../../lib/firebase";
import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  getDocs,
} from "firebase/firestore";
import crypto from "crypto";

export const runtime = "nodejs";

function isAuthorized(request) {
  const expected = process.env.ADMIN_API_SECRET;
  if (!expected) return false;
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) return false;
  const tokenBuf = Buffer.from(token, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (tokenBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(tokenBuf, expectedBuf);
}

export async function POST(request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { success: false, error: "Niet geautoriseerd." },
      { status: 401 }
    );
  }

  if (!isFirebaseConfigured || !db) {
    return NextResponse.json(
      { success: false, error: "Firebase niet geconfigureerd." },
      { status: 503 }
    );
  }

  const cars = await request.json().catch(() => null);
  if (!Array.isArray(cars)) {
    return NextResponse.json(
      { success: false, error: "Ongeldige gegevens." },
      { status: 400 }
    );
  }

  try {
    const carsCollection = collection(db, "cars");
    const existing = await getDocs(carsCollection);
    await Promise.all(
      existing.docs.map((docSnap) => deleteDoc(doc(db, "cars", docSnap.id)))
    );

    await Promise.all(
      cars.map(async (car) => {
        const newDoc = doc(collection(db, "cars"));
        await setDoc(newDoc, car);
      })
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Failed to save cars to Firestore:", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
