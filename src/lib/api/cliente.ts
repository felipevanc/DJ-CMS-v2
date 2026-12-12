import type { components } from "./schema";

export type Noticia = components["schemas"]["NoticiaListado"];

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    mensaje: string,
  ) {
    super(mensaje);
  }
}

function urlBase(): string {
  const url = process.env.API_URL;
  if (!url) throw new Error("Falta la variable de entorno API_URL.");
  return url.replace(/\/$/, "");
}

/** Devuelve la noticia o null si no existe. Cualquier otro error de la API lanza ApiError. */
export async function obtenerNoticia(id: number): Promise<Noticia | null> {
  const respuesta = await fetch(`${urlBase()}/noticias/${id}`, { cache: "no-store" });
  if (respuesta.status === 404) return null;
  if (!respuesta.ok) throw new ApiError(respuesta.status, `La API respondió ${respuesta.status}.`);
  return (await respuesta.json()) as Noticia;
}
