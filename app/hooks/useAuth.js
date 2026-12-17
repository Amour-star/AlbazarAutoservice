import { useCallback, useEffect, useState } from "react";
import {
  auth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "../lib/firebaseAuth";

const messages = {
  "auth/invalid-credential": "E-mailadres of wachtwoord is onjuist.",
  "auth/wrong-password": "E-mailadres of wachtwoord is onjuist.",
  "auth/user-not-found": "E-mailadres of wachtwoord is onjuist.",
  "auth/invalid-email": "Dit e-mailadres is ongeldig.",
  "auth/too-many-requests": "Te veel pogingen. Probeer het later opnieuw.",
  "auth/network-request-failed": "Geen verbinding. Controleer je internet.",
  "auth/unauthorized-domain":
    "Dit domein is niet toegestaan in Firebase (Authentication → Settings → Authorized domains).",
};

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = useCallback(async (email, password) => {
    if (!auth) {
      throw new Error(
        "Firebase Authentication is nog niet geconfigureerd in deze omgeving."
      );
    }
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      throw new Error(messages[err.code] || "Inloggen mislukt. Probeer het opnieuw.");
    }
  }, []);

  const logout = useCallback(async () => {
    if (!auth) return;
    await signOut(auth);
  }, []);

  return { user, loading, login, logout };
}
