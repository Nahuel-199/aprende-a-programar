/** Lenguajes de la portada. Para sumar uno: agregalo acá, creá su ruta y pasá `available` a true. */
export type Language = {
  key: string;
  name: string;
  ext: string;
  color: string;
  available: boolean;
  href?: string;
  description: string;
  meta?: string;
};

export const LANGUAGES: Language[] = [
  {
    key: "python",
    name: "Python",
    ext: ".py",
    color: "#ff8fa3",
    available: true,
    href: "/python",
    description:
      "Desde cero hasta tus primeros programas con objetos. El lenguaje más usado para empezar, y para datos e inteligencia artificial.",
    meta: "16 clases · Principiante · Incluye introducción a POO",
  },
  {
    key: "javascript",
    name: "JavaScript",
    ext: ".js",
    color: "#b9a3d6",
    available: false,
    description: "El lenguaje de la web: páginas interactivas, botones, formularios y animaciones en el navegador.",
  },
  {
    key: "typescript",
    name: "TypeScript",
    ext: ".ts",
    color: "#8f7aa8",
    available: false,
    description: "JavaScript con tipos: detecta errores antes de ejecutar y ordena proyectos grandes.",
  },
];
