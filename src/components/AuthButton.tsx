"use client";

import { useAuth } from "./AuthProvider";

/**
 * Estado del guardado, siempre visible arriba:
 * - sin Firebase configurado: avisa que se guarda en este navegador;
 * - mientras se averigua la sesión: "Cargando tu progreso…";
 * - sin cuenta: "Guardar mi progreso" (y que por ahora queda solo en este navegador);
 * - con sesión: el nombre, el estado de la nube y "Salir".
 */
export default function AuthButton() {
  const { enabled, user, ready, syncing, error, signIn, signOut } = useAuth();

  if (!enabled) {
    return (
      <div className="auth">
        <span className="auth-name">
          Progreso guardado
          <small>En este navegador</small>
        </span>
      </div>
    );
  }

  if (!ready) {
    return (
      <div className="auth" aria-live="polite">
        <span className="auth-name">
          <small>Cargando tu progreso…</small>
        </span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="auth">
        <span className="auth-name auth-local">
          <small>Guardado solo en este navegador</small>
        </span>
        <button className="main" onClick={signIn} title="Iniciá sesión con Google para guardar tu avance en la nube">
          Guardar mi progreso
        </button>
        {error && <span className="auth-err" role="alert">{error}</span>}
      </div>
    );
  }

  const name = user.displayName?.split(" ")[0] || user.email?.split("@")[0] || "Hola";
  return (
    <div className="auth">
      <span className="av" aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
      <span className="auth-name">
        {name}
        <small>{syncing ? "Sincronizando…" : error ? "Sin conexión con la nube" : "Progreso guardado en la nube"}</small>
      </span>
      <button onClick={signOut}>Salir</button>
    </div>
  );
}
