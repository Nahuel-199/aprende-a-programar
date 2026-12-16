// Generado a partir del motor del curso (public/python/engine.js): clases y actividades
export type Lesson = { id: string; n: number; title: string; checkpoints: string[] };

export const PYTHON_LESSONS: Lesson[] = [
  { id: "clase-0", n: 0, title: "Instalar Python y VS Code", checkpoints: ["x_vscode", "x_term", "x_estr", "x_check"] },
  { id: "clase-1", n: 1, title: "¿Qué es programar?", checkpoints: ["r1", "r2", "r3", "mate", "e1", "e2", "e3"] },
  { id: "clase-2", n: 2, title: "Variables y tipos de datos", checkpoints: ["v_caja", "v_traza", "v_tipos", "v_e1", "v_e2", "v_e3"] },
  { id: "clase-3", n: 3, title: "Pedir datos al usuario", checkpoints: ["i_maq", "i_conv", "i_eps", "i_e1", "i_e2", "i_e3"] },
  { id: "clase-4", n: 4, title: "Decisiones: if / else", checkpoints: ["d_cam", "d_cmp", "d_elif", "d_e1", "d_e2", "d_e3"] },
  { id: "clase-5", n: 5, title: "Repeticiones: bucles", checkpoints: ["b_torre", "b_range", "b_traza", "b_e1", "b_e2", "b_e3"] },
  { id: "clase-6", n: 6, title: "Listas", checkpoints: ["l_tren", "l_idx", "l_for", "l_e1", "l_e2", "l_e3"] },
  { id: "clase-7", n: 7, title: "Funciones", checkpoints: ["f_llam", "f_ret", "f_e1", "f_e2", "f_e3"] },
  { id: "clase-8", n: 8, title: "Textos y diccionarios", checkpoints: ["t_txt", "t_dic", "t_e1", "t_e2", "t_e3"] },
  { id: "clase-9", n: 9, title: "Manejo de errores", checkpoints: ["e_red", "e_tipos", "e_bug", "e_e1", "e_e2", "e_e3"] },
  { id: "clase-10", n: 10, title: "Archivos y librerías", checkpoints: ["a_disco", "a_mod", "a_e1", "a_e2", "a_e3"] },
  { id: "clase-11", n: 11, title: "Proyecto integrador", checkpoints: ["p_jugar", "p_plan", "p_e1", "p_e2", "p_e3", "p_e4"] },
  { id: "clase-12", n: 12, title: "Clases y objetos", checkpoints: ["o_fab", "o_ana", "o_e1", "o_e2", "o_e3"] },
  { id: "clase-13", n: 13, title: "Métodos y encapsulamiento", checkpoints: ["m_cuenta", "m_priv", "m_e1", "m_e2", "m_e3"] },
  { id: "clase-14", n: 14, title: "Herencia y polimorfismo", checkpoints: ["h_arbol", "h_poli", "h_e1", "h_e2", "h_e3"] },
  { id: "clase-15", n: 15, title: "Proyecto final con objetos", checkpoints: ["z_demo", "z_plan", "z_e1", "z_e2", "z_e3"] },
];

export const PYTHON_CHECKPOINTS: string[] = PYTHON_LESSONS.flatMap((l) => l.checkpoints);
