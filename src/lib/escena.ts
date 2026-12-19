/*
  Datos del estudio 3D (spec 7.1 y 7.2). Los usan la columna del estudio y
  la portada del inicio, así que se calculan aquí una sola vez por página.
  Viajan a la escena en un atributo data-escena (no en un <script> en
  línea) para no chocar con la CSP.
*/
import { getCollection, getEntry } from "astro:content";
import { getImage } from "astro:assets";
import { getSections } from "./sections";
import { isPublished, getLog } from "./log";
import type { DatosEscena, Objeto } from "../scripts/estudio/tipos";
import { POR_COMPLETAR } from "../site";

export async function datosDeEscena(
  foco: Objeto = "general",
  tazaVolcada = false,
): Promise<DatosEscena> {
  const [sections, now, projects, breaks, log] = await Promise.all([
    getSections(),
    getEntry("now", "estudio"),
    getCollection("projects", isPublished),
    getCollection("breaks", isPublished),
    getLog(),
  ]);

  // Cada objeto enlaza a su sección solo si la sección existe.
  const enlaces = Object.fromEntries(
    sections
      .filter((s) => s.objeto !== "general")
      .map((s) => [s.objeto, s.href]),
  );

  /*
    Último video: la miniatura se descarga y optimiza en el build y se sirve
    desde nuestro dominio (sin CSP extra ni conexiones a Google al visitar).
    Si el build no puede descargarla, el monitor simplemente no la muestra.
  */
  let video: DatosEscena["video"];
  const ultimoVideo = log.find((e) => e.platform === "youtube");
  if (ultimoVideo) {
    const id = ultimoVideo.key.split("/")[1];
    try {
      const img = await getImage({
        src: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
        width: 448,
        height: 252,
        format: "webp",
      });
      video = { img: img.src, url: ultimoVideo.url, title: ultimoVideo.title };
    } catch {
      video = undefined;
    }
  }

  return {
    foco,
    tazaVolcada,
    proyectos: projects.length,
    roturas: breaks.length > 0,
    ahora: now?.data.building ?? POR_COMPLETAR,
    entradas: log.slice(0, 4).map((e) => ({ hash: e.hash, title: e.title })),
    enlaces,
    video,
  };
}
