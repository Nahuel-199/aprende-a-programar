import { readFileSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import PythonCourse from "@/components/PythonCourse";

export const metadata: Metadata = {
  title: "Curso de Python desde cero",
  description:
    "16 clases interactivas de Python, desde instalar todo hasta programar con objetos: escenas 3D, simuladores y ejercicios que se corrigen solos.",
  alternates: { canonical: "/python" },
};

// Se lee al compilar: la página se genera estática.
const html = readFileSync(path.join(process.cwd(), "src/legacy/python-course.html"), "utf8");

export default function Page() {
  return <PythonCourse html={html} />;
}
