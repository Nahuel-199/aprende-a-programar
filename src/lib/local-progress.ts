import { PYTHON_CHECKPOINTS, PYTHON_LESSONS } from "./python-lessons";

export type CourseProgress = { done: number; total: number; lastLesson: number | null; lastId: string | null };

/** Lee el avance del curso de Python guardado en este navegador. */
export function readPythonProgress(): CourseProgress {
  let store: Record<string, unknown> = {};
  try {
    store = JSON.parse(localStorage.getItem("curso-py-c1") || "{}") ?? {};
  } catch {
    store = {};
  }
  const done = PYTHON_CHECKPOINTS.filter((k) => store[k]).length;
  const last = PYTHON_LESSONS.find((l) => l.id === store.last) ?? null;
  return { done, total: PYTHON_CHECKPOINTS.length, lastLesson: last?.n ?? null, lastId: last?.id ?? null };
}
