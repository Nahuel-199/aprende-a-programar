/** Indicador de carga accesible: anillo animado más un texto que leen los lectores de pantalla. */
export default function Spinner({ label = "Cargando…" }: { label?: string }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
