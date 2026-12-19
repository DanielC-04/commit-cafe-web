/*
  El estado de un proyecto contado como café (spec 7.2). Lo usan las
  bolsas del paso 3 (Servir) y la ficha de cada proyecto en /taller/…
*/
import type { CollectionEntry } from "astro:content";

/** Tueste = estado del proyecto. */
export const TUESTE = {
  idea: "grano verde",
  building: "en el horno",
  shipped: "listo para servir",
  paused: "reposando",
  broken: "se quemó",
} as const;

/**
  Número de lote de cada proyecto (id → "001"). El lote 001 es el primer
  proyecto que se empezó, así el número no cambia al publicar otros.
*/
export function lotes(
  proyectos: CollectionEntry<"projects">[],
): Map<string, string> {
  return new Map(
    [...proyectos]
      .sort((a, b) => a.data.startedAt.getTime() - b.data.startedAt.getTime())
      .map((p, i) => [p.id, String(i + 1).padStart(3, "0")]),
  );
}
