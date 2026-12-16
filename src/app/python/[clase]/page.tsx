import { notFound, redirect } from "next/navigation";
import { PYTHON_LESSONS } from "@/lib/python-lessons";

// Links para compartir una clase puntual: /python/clase-4 → /python#clase-4
export function generateStaticParams() {
  return PYTHON_LESSONS.map((l) => ({ clase: l.id }));
}

export default async function Page({ params }: { params: Promise<{ clase: string }> }) {
  const { clase } = await params;
  if (!PYTHON_LESSONS.some((l) => l.id === clase)) notFound();
  redirect(`/python#${clase}`);
}
