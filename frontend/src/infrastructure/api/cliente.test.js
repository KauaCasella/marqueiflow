import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const API = "https://api.exemplo.test";
let guardado;
let chamadas;

// Resposta falsa no formato do fetch.
const resposta = (status, dados) => ({
  ok: status >= 200 && status < 300,
  status,
  headers: { get: () => (dados === undefined ? "" : "application/json") },
  json: async () => dados,
});

async function carregar(url = API) {
  vi.resetModules();
  vi.stubEnv("VITE_API_URL", url);
  return {
    ...(await import("./cliente")),
    ...(await import("./marqueiflow")),
    ...(await import("./sessao")),
  };
}

beforeEach(() => {
  guardado = new Map();
  chamadas = [];
  vi.stubGlobal("localStorage", {
    getItem: (k) => guardado.get(k) ?? null,
    setItem: (k, v) => guardado.set(k, v),
    removeItem: (k) => guardado.delete(k),
  });
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const fetchQueResponde = (...respostas) =>
  vi.stubGlobal("fetch", async (url, init) => {
    chamadas.push({ url, init });
    return respostas.shift();
  });

describe("cliente da API", () => {
  it("entra: manda e-mail e senha como formulário e guarda o token", async () => {
    const api = await carregar(API + "/");
    fetchQueResponde(resposta(200, { access_token: "abc", token_type: "bearer" }));
    await api.entrar(" rafa@ex.com ", "segredo 1");
    expect(chamadas[0].url).toBe(API + "/auth/login");
    expect(chamadas[0].init.method).toBe("POST");
    expect(chamadas[0].init.headers["Content-Type"]).toBe("application/x-www-form-urlencoded");
    expect(chamadas[0].init.body).toBe("username=rafa%40ex.com&password=segredo+1");
    expect(api.lerToken()).toBe("abc");
    expect(api.estaLogado()).toBe(true);
  });

  it("login errado: erro com a mensagem do servidor e nada guardado", async () => {
    const api = await carregar();
    fetchQueResponde(resposta(401, { detail: "E-mail ou senha incorretos." }));
    await expect(api.entrar("x@ex.com", "errada")).rejects.toMatchObject({
      name: "ErroApi",
      status: 401,
      message: "E-mail ou senha incorretos.",
    });
    expect(api.estaLogado()).toBe(false);
  });

  it("rota com login: manda o token no cabeçalho", async () => {
    const api = await carregar();
    api.guardarToken("tok");
    fetchQueResponde(resposta(200, [{ id_agendamento: 1 }]));
    expect(await api.listarMeusAgendamentos()).toEqual([{ id_agendamento: 1 }]);
    expect(chamadas[0].url).toBe(API + "/profissional/agendamentos");
    expect(chamadas[0].init.headers.Authorization).toBe("Bearer tok");
  });

  it("token vencido: apaga o login e avisa para entrar de novo", async () => {
    const api = await carregar();
    api.guardarToken("velho");
    fetchQueResponde(resposta(401, { detail: "Credenciais inválidas ou token expirado" }));
    await expect(api.buscarMeuAgendamento(7)).rejects.toMatchObject({
      status: 401,
      message: "Sua sessão terminou. Entre de novo.",
    });
    expect(api.estaLogado()).toBe(false);
  });

  it("rota com login sem estar logado: nem chama a API", async () => {
    const api = await carregar();
    fetchQueResponde();
    await expect(api.listarMeusAgendamentos()).rejects.toMatchObject({ status: 401 });
    expect(chamadas).toHaveLength(0);
  });

  it("rota pública: sem token e com o endereço protegido", async () => {
    const api = await carregar();
    api.guardarToken("tok");
    fetchQueResponde(resposta(200, { nome_fantasia: "Rafa" }));
    await api.buscarPaginaPublica("rafa barber/x");
    expect(chamadas[0].url).toBe(API + "/public/rafa%20barber%2Fx");
    expect(chamadas[0].init.headers.Authorization).toBeUndefined();
  });

  it("dados inválidos (422): usa a primeira mensagem da lista do FastAPI", async () => {
    const api = await carregar();
    fetchQueResponde(resposta(422, { detail: [{ msg: "Campo obrigatório" }] }));
    await expect(api.buscarAgendamentoPorToken("x")).rejects.toMatchObject({
      status: 422,
      message: "Campo obrigatório",
    });
  });

  it("servidor fora do ar: erro de conexão com status 0", async () => {
    const api = await carregar();
    vi.stubGlobal("fetch", async () => {
      throw new TypeError("Failed to fetch");
    });
    await expect(api.buscarPaginaPublica("rafa")).rejects.toMatchObject({ status: 0 });
  });

  it("sem VITE_API_URL: avisa que falta configurar", async () => {
    const api = await carregar("");
    fetchQueResponde();
    await expect(api.buscarPaginaPublica("rafa")).rejects.toMatchObject({
      status: 0,
      message: expect.stringContaining("VITE_API_URL"),
    });
    expect(chamadas).toHaveLength(0);
  });

  it("enviando JSON e resposta vazia (204)", async () => {
    const { chamarApi } = await carregar();
    fetchQueResponde(resposta(204));
    expect(await chamarApi("/x", { metodo: "POST", corpo: { a: 1 } })).toBeNull();
    expect(chamadas[0].init.headers["Content-Type"]).toBe("application/json");
    expect(chamadas[0].init.body).toBe('{"a":1}');
  });
});
