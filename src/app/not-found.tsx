import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero nf">
          <div className="wrap">
            <pre className="code nf-code" aria-hidden="true">
              <span className="kw">print</span>(pagina)
              {"\n"}
              <span className="nf-err">NameError: name &apos;pagina&apos; is not defined</span>
            </pre>
            <p className="nf-num">404</p>
            <h1>
              Esta página <b>no existe</b>
            </h1>
            <p className="lead">
              Puede que el enlace esté mal escrito o que la página se haya movido. Como con cualquier bug: volvé a un
              lugar conocido y probá de nuevo.
            </p>
            <div className="nf-acts">
              <Link className="btn main" href="/">
                Ir al inicio
              </Link>
              {/* Enlace normal: el curso carga su propio motor al abrir la página. */}
              <a className="btn" href="/python">
                Curso de Python
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
