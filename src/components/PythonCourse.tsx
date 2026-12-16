"use client";

import { memo, useEffect, useRef, useState } from "react";
import { createPortal, preconnect, preload } from "react-dom";
import AuthButton from "./AuthButton";
import { useAuth } from "./AuthProvider";
import Spinner from "./Spinner";

const THREE_URL = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
const ENGINE_URL = "/python/engine.js";

declare global {
  interface Window {
    __pythonEngine?: boolean;
    /** El contenedor sobre el que corrió el motor: no puede volver a correr en otra copia de la página. */
    __pythonEngineRoot?: HTMLElement | null;
  }
}

/** El HTML del curso se pinta una sola vez: el motor lo modifica y React no tiene que volver a tocarlo. */
const CourseHtml = memo(
  function CourseHtml({ html, rootRef }: { html: string; rootRef: React.RefObject<HTMLDivElement | null> }) {
    return <div ref={rootRef} dangerouslySetInnerHTML={{ __html: html }} />;
  },
  () => true,
);

/**
 * Agrega los scripts y resuelve, para cada uno, true si cargó o false si falló (nunca rechaza).
 * Se descargan en paralelo pero se ejecutan en el orden dado (async = false): Three.js antes que el motor.
 */
function loadScripts(srcs: string[]): Promise<boolean[]> {
  return Promise.all(
    srcs.map(
      (src) =>
        new Promise<boolean>((resolve) => {
          const s = document.createElement("script");
          s.src = src;
          s.async = false;
          s.onload = () => resolve(true);
          s.onerror = () => resolve(false);
          document.body.appendChild(s);
        }),
    ),
  );
}

/**
 * Las 16 clases del curso. El HTML llega ya renderizado desde el servidor y el motor
 * (public/python/engine.js) se ejecuta cuando la sesión y la sincronización terminaron,
 * así arranca con el progreso correcto.
 */
export default function PythonCourse({ html }: { html: string }) {
  // Three.js y el motor se empiezan a bajar apenas llega la página (van como <link rel="preload"> en el HTML),
  // mientras se carga la app y se averigua la sesión. Después se ejecutan desde la caché, sin esperar la red.
  preconnect("https://cdnjs.cloudflare.com");
  preload(THREE_URL, { as: "script" });
  preload(ENGINE_URL, { as: "script" });
  const { ready } = useAuth();
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const started = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    setSlot(document.getElementById("auth-slot"));
  }, []);

  useEffect(() => {
    if (!ready || started.current) return;
    started.current = true;
    if (window.__pythonEngine) {
      // El motor ya corrió en esta pestaña, pero sobre otra copia de la página (por ejemplo, al volver al
      // curso sin recargar): las escenas quedarían en "Cargando el mundo 3D…". Recargamos para arrancarlo limpio.
      if (window.__pythonEngineRoot !== rootRef.current) {
        window.location.reload();
        return;
      }
      setStatus("ready");
      return;
    }
    window.__pythonEngine = true;
    window.__pythonEngineRoot = rootRef.current;
    (async () => {
      // Si Three.js no carga, el curso igual arranca: muestra un aviso en lugar de las escenas 3D.
      const [, ok] = await loadScripts([THREE_URL, ENGINE_URL]);
      // El motor muestra una clase al ejecutarse; si no hay ninguna visible, algo falló.
      setStatus(ok && document.querySelector(".lesson:not([hidden])") ? "ready" : "error");
    })();
  }, [ready]);

  return (
    <>
      <CourseHtml html={html} rootRef={rootRef} />
      {status === "loading" && (
        <div className="course-loading">
          <Spinner label={ready ? "Preparando las clases…" : "Recuperando tu progreso…"} />
        </div>
      )}
      {status === "error" && (
        <div className="course-loading" role="alert">
          <div className="loader">
            <span>No se pudo cargar el curso. Revisá tu conexión e intentá de nuevo.</span>
            <button className="main" onClick={() => location.reload()}>
              Reintentar
            </button>
          </div>
        </div>
      )}
      {slot && createPortal(<AuthButton />, slot)}
    </>
  );
}
