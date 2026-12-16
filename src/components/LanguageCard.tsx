import type { Language } from "@/lib/languages";
import type { CourseProgress } from "@/lib/local-progress";

type Props = { lang: Language; progress?: CourseProgress | null };

export default function LanguageCard({ lang, progress }: Props) {
  const emblem = (
    <div className="emb" style={{ ["--c" as string]: lang.color }} aria-hidden="true">
      <span>
        <i>{"{"}</i>
        {lang.ext}
        <i>{"}"}</i>
      </span>
    </div>
  );

  if (!lang.available) {
    return (
      <article className="lang soon">
        <span className="pill">Próximamente</span>
        {emblem}
        <h2>{lang.name}</h2>
        <p>{lang.description}</p>
        <span className="go">En preparación</span>
      </article>
    );
  }

  const started = !!progress && progress.done > 0;
  const pct = progress && progress.total ? Math.round((progress.done / progress.total) * 100) : 0;
  const href = `${lang.href}${progress?.lastId ? `#${progress.lastId}` : ""}`;

  return (
    <article className="lang on">
      <span className="pill">Disponible</span>
      {emblem}
      <h2>{lang.name}</h2>
      <p>{lang.description}</p>
      <p className="meta">
        {lang.meta}
        {started ? ` · ${pct}% completado` : ""}
      </p>
      {started && (
        <div className="pb2">
          <i style={{ width: `${pct}%` }} />
        </div>
      )}
      {/* Enlace normal (no <Link>): el curso carga su propio motor al abrir la página. */}
      <a className="go" href={href} style={started ? undefined : { marginTop: "auto" }}>
        {progress?.lastLesson != null ? `Continuar · Clase ${progress.lastLesson}` : "Empezar el curso"}
      </a>
    </article>
  );
}
