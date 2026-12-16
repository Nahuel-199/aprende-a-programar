"use client";

import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut as fbSignOut,
  type User,
} from "firebase/auth";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { firebaseEnabled, getFirebase } from "@/lib/firebase";
import { clearLocal, installLocalHook, pullAndMerge, stopSync } from "@/lib/sync";

type AuthState = {
  /** Firebase está configurado (si no, solo hay guardado local). */
  enabled: boolean;
  user: User | null;
  /** Ya se sabe si hay sesión y, si la hay, el progreso de la nube ya se unió con el local. */
  ready: boolean;
  syncing: boolean;
  error: string | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth tiene que usarse dentro de <AuthProvider>");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const firstCheck = useRef(true);

  useEffect(() => {
    installLocalHook();
    const fb = getFirebase();
    if (!fb) {
      setReady(true);
      return;
    }
    return onAuthStateChanged(fb.auth, async (u) => {
      setUser(u);
      if (u) {
        setSyncing(true);
        try {
          const changed = await pullAndMerge(u.uid);
          // Si inició sesión con la página ya abierta y trajo progreso de otro dispositivo, recargamos para mostrarlo.
          if (changed && !firstCheck.current) window.location.reload();
        } catch (e) {
          console.error(e);
          setError("No pudimos sincronizar tu progreso. Se sigue guardando en este navegador.");
        } finally {
          setSyncing(false);
        }
      } else {
        stopSync();
      }
      if (firstCheck.current) {
        firstCheck.current = false;
        setReady(true);
      }
    });
  }, []);

  const signIn = useCallback(async () => {
    const fb = getFirebase();
    if (!fb) return;
    setError(null);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    try {
      await signInWithPopup(fb.auth, provider);
    } catch (e) {
      const code = (e as { code?: string }).code ?? "";
      if (code === "auth/popup-blocked" || code === "auth/operation-not-supported-in-this-environment") {
        await signInWithRedirect(fb.auth, provider);
      } else if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
        console.error(e);
        setError("No se pudo iniciar sesión. Probá de nuevo.");
      }
    }
  }, []);

  const signOut = useCallback(async () => {
    const fb = getFirebase();
    if (!fb) return;
    stopSync();
    await fbSignOut(fb.auth);
    clearLocal();
    window.location.reload();
  }, []);

  return (
    <AuthContext.Provider value={{ enabled: firebaseEnabled, user, ready, syncing, error, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
