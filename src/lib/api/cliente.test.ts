import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError, obtenerNoticia } from "./cliente";

describe("obtenerNoticia", () => {
  beforeEach(() => {
    process.env.API_URL = "http://api.test/";
  });
  afterEach(() => vi.restoreAllMocks());

  it("devuelve null cuando la API responde 404", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 404 })));

    expect(await obtenerNoticia(1)).toBeNull();
  });

  it("devuelve la noticia y arma bien la URL", async () => {
    const fetchFalso = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify({ id: 5, titulo: "Hola" }), { status: 200 }));
    vi.stubGlobal("fetch", fetchFalso);

    const noticia = await obtenerNoticia(5);

    expect(noticia?.titulo).toBe("Hola");
    expect(fetchFalso.mock.calls[0][0]).toBe("http://api.test/noticias/5");
  });

  it("lanza ApiError ante un error del servidor", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 500 })));

    await expect(obtenerNoticia(1)).rejects.toBeInstanceOf(ApiError);
  });
});
