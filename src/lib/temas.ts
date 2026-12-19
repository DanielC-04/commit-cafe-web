/*
  Los temas del canal (spec 1 y 7.2). Esta es la única lista: el esquema de
  contenido, el log y el paso "Moler" del inicio la leen de aquí. Para sumar
  un tema, añádelo a TEMAS y también a las opciones de `.pages.yml`.
*/

export const TEMAS = ["programacion", "ciencia", "historia"] as const;

export type Tema = (typeof TEMAS)[number];

interface InfoTema {
  /** Nombre para mostrar. */
  nombre: string;
  /** "Notas de cata": de qué va el tema, en pocas palabras. */
  notas: string;
}

export const INFO_TEMAS: Record<Tema, InfoTema> = {
  programacion: {
    nombre: "Programación",
    notas: "proyectos reales, bugs, lo que se rompe",
  },
  ciencia: {
    nombre: "Ciencia y tecnología",
    notas: "cómo funcionan las cosas de todos los días",
  },
  historia: {
    nombre: "Historia y cultura",
    notas: "historias e ideas que explican el mundo",
  },
};
