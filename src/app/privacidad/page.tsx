import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Privacidad" };

const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export default function Page() {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <div className="brand">
            <Link href="/">Aprendé a programar</Link>
          </div>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="wrap legal">
            <h1>Privacidad</h1>
            <p className="lead">Qué datos guarda este sitio y para qué.</p>

            <h2>Sin iniciar sesión</h2>
            <p>
              Tu avance (actividades completadas, la última clase, el código de los ejercicios y los archivos que crean
              tus programas) se guarda solo en tu navegador. No se envía a ningún servidor.
            </p>

            <h2>Si iniciás sesión con Google</h2>
            <p>
              Usamos Firebase (Google) para el inicio de sesión. Recibimos tu nombre, tu email y un identificador de
              cuenta. Tu avance se guarda asociado a ese identificador para que puedas seguir desde cualquier
              dispositivo. Nadie más puede leerlo: las reglas de la base de datos solo te permiten acceder a lo tuyo.
            </p>
            <p>No vendemos ni compartimos tus datos, y no usamos publicidad ni rastreadores.</p>

            <h2>Cerrar sesión y borrar datos</h2>
            <p>
              Al cerrar sesión se borra el avance guardado en ese navegador (sigue en tu cuenta). Para borrar tu cuenta y
              todo tu avance, escribinos{CONTACT ? <> a <a href={`mailto:${CONTACT}`}>{CONTACT}</a></> : null}.
            </p>

            <h2>Servicios externos</h2>
            <p>
              Las escenas 3D usan Three.js y el editor usa Skulpt, que se descargan desde cdnjs.cloudflare.com y
              cdn.jsdelivr.net. El sitio está alojado en Vercel.
            </p>
            <p>
              <Link href="/">← Volver al inicio</Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
