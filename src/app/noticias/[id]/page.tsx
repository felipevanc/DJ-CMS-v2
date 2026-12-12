import { Suspense } from "react";
import { notFound } from "next/navigation";
import { obtenerNoticia } from "@/lib/api/cliente";

export default function NoticiaPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <Suspense fallback={<p className="text-zinc-500">Cargando noticia…</p>}>
        <DetalleNoticia params={params} />
      </Suspense>
    </main>
  );
}

async function DetalleNoticia({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const idNumerico = Number(id);
  if (!Number.isInteger(idNumerico) || idNumerico <= 0) notFound();

  const noticia = await obtenerNoticia(idNumerico);
  if (!noticia) notFound();

  return (
    <>
      <p className="text-sm text-zinc-500">
        {noticia.seccion} · #{noticia.id}
      </p>
      <h1 className="mt-1 text-3xl font-semibold">{noticia.titulo}</h1>
      <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">{noticia.subtitulo}</p>
      <dl className="mt-6 grid grid-cols-2 gap-2 text-sm">
        <dt className="text-zinc-500">Última modificación</dt>
        <dd>{noticia.fecha_modificacion}</dd>
        <dt className="text-zinc-500">Visitas</dt>
        <dd>{noticia.hits}</dd>
      </dl>
    </>
  );
}
