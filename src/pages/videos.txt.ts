/*
  /videos.txt: los ids de los videos de YouTube que tiene esta versión de
  la web, uno por línea. Lo lee la tarea diaria de GitHub
  (.github/workflows/videos-nuevos.yml) para saber si hay un video nuevo
  en el canal que todavía no está publicado aquí. Son ids públicos.
*/
import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

export const GET: APIRoute = async () => {
  const videos = await getCollection("videos");
  const ids = videos.map((v) => v.id).join("\n");
  return new Response(ids ? `${ids}\n` : "", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
