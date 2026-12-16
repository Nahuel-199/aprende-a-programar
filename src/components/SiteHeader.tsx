import Link from "next/link";

/** Encabezado mínimo para páginas sueltas (404, carga). */
export default function SiteHeader() {
  return (
    <header className="top">
      <div className="wrap">
        <div className="brand">
          <Link href="/">Aprendé a programar</Link>
        </div>
      </div>
    </header>
  );
}
