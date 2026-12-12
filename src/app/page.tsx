import { redirect } from "next/navigation";

async function irANoticia(formData: FormData) {
  "use server";
  const id = Number(formData.get("id"));
  if (Number.isInteger(id) && id > 0) redirect(`/noticias/${id}`);
}

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-semibold">DJ-CMS</h1>
      <p className="mt-1 text-zinc-500">Administración de Diario Jornada</p>

      <form action={irANoticia} className="mt-8 flex gap-2">
        <input
          name="id"
          type="number"
          min={1}
          required
          placeholder="ID de noticia"
          className="rounded border border-zinc-300 px-3 py-2 dark:border-zinc-700 dark:bg-zinc-900"
        />
        <button className="rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black">
          Abrir
        </button>
      </form>
    </main>
  );
}
