"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AuthButton from "./AuthButton";
import { useAuth } from "./AuthProvider";
import LanguageCard from "./LanguageCard";
import { LANGUAGES } from "@/lib/languages";
import { readPythonProgress, type CourseProgress } from "@/lib/local-progress";

const STEPS = [
  "Elegís un lenguaje y arrancás por la primera clase, aunque nunca hayas programado.",
  "Cada clase explica un tema con escenas 3D y actividades para tocar y probar.",
  "Programás en el navegador y los ejercicios te dicen al instante qué está bien y qué falta.",
  "Si iniciás sesión con Google, tu avance se guarda en la nube y seguís desde cualquier dispositivo.",
];

export default function Home() {
  const { ready, user, enabled } = useAuth();
  const [progress, setProgress] = useState<CourseProgress | null>(null);

  // El avance local se lee apenas monta (así el link ya apunta a la última clase) y se vuelve
  // a leer cuando la sesión terminó de unirlo con el de la nube, por si cambió.
  useEffect(() => {
    setProgress(readPythonProgress());
  }, [ready, user]);

  return (
    <>
      <header className="top">
        <div className="wrap">
          <div className="brand">
            <a href="/">Aprendé a programar</a>
          </div>
          <AuthButton />
        </div>
      </header>

      <main>
        <section className="hero land">
          <div className="wrap">
            <h1>
              Aprendé a programar, <b>un lenguaje a la vez</b>
            </h1>
            <p className="lead">
              Cursos interactivos desde cero, en español: escenas 3D, simuladores y ejercicios que se corrigen solos,
              todo en el navegador. Elegí por dónde empezar.
            </p>
            <div className="langs">
              {LANGUAGES.map((l) => (
                <LanguageCard key={l.key} lang={l} progress={l.key === "python" ? progress : null} />
              ))}
            </div>
            {enabled && ready && !user && (
              <p className="save-hint">
                <strong>Podés empezar sin cuenta.</strong> Tu avance se guarda en este navegador; cuando quieras, tocá
                “Guardar mi progreso” y lo vas a tener en la compu y en el celular.
              </p>
            )}
          </div>
        </section>

        <section id="como">
          <div className="wrap">
            <h2>Cómo funciona</h2>
            <div className="how2">
              {STEPS.map((s, i) => (
                <div key={i}>
                  <b>{i + 1}</b>
                  {s}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <Link href="/privacidad" style={{ color: "inherit" }}>
            Privacidad
          </Link>{" "}
          · Aprendé a programar
        </div>
      </footer>
    </>
  );
}
