// Cliente HTTP da API do MarqueiFlow: monta o endereço, manda o token do login e transforma
// as respostas de erro em ErroApi, com uma mensagem que dá para mostrar na tela.
import { apagarToken, lerToken } from "./sessao";

// Endereço da API, sem barra no fim. Vem do .env (VITE_API_URL); veja o .env.example.
const BASE = (import.meta.env.VITE_API_URL ?? "").trim().replace(/\/+$/, "");

/** Erro de uma chamada à API. status 0 = nem chegou no servidor (sem internet, API fora do ar). */
export class ErroApi extends Error {
  constructor(mensagem, status, detalhe) {
    super(mensagem);
    this.name = "ErroApi";
    this.status = status;
    this.detalhe = detalhe;
  }
}

// O FastAPI devolve o erro em "detail": um texto, ou uma lista quando os dados enviados são inválidos.
function mensagemDoErro(dados, status) {
  const detalhe = dados?.detail;
  if (typeof detalhe === "string" && detalhe) return detalhe;
  if (Array.isArray(detalhe) && detalhe[0]?.msg) return detalhe[0].msg;
  if (status >= 500) return "O servidor teve um problema. Tente de novo em instantes.";
  return `Não foi possível concluir (erro ${status}).`;
}

/**
 * Chama a API.
 * caminho: ex. "/public/rafabarber". Opções:
 * - metodo: "GET" (padrão), "POST", "PUT", "PATCH", "DELETE";
 * - corpo: objeto enviado como JSON;
 * - formulario: objeto enviado como formulário (o login do FastAPI pede assim);
 * - autenticado: manda o token do login; sem token, nem chama e já dá erro 401;
 * - sinal: AbortSignal, para cancelar quando a tela fecha.
 * Devolve os dados da resposta (ou null quando ela vem vazia).
 */
export async function chamarApi(
  caminho,
  { metodo = "GET", corpo, formulario, autenticado = false, sinal } = {},
) {
  if (!BASE) {
    throw new ErroApi("O endereço da API não está configurado (VITE_API_URL).", 0);
  }

  const cabecalhos = { Accept: "application/json" };
  let body;
  if (formulario) {
    cabecalhos["Content-Type"] = "application/x-www-form-urlencoded";
    body = new URLSearchParams(formulario).toString();
  } else if (corpo !== undefined) {
    cabecalhos["Content-Type"] = "application/json";
    body = JSON.stringify(corpo);
  }
  if (autenticado) {
    const token = lerToken();
    if (!token) throw new ErroApi("Sua sessão terminou. Entre de novo.", 401);
    cabecalhos.Authorization = `Bearer ${token}`;
  }

  let resposta;
  try {
    resposta = await fetch(BASE + caminho, {
      method: metodo,
      headers: cabecalhos,
      body,
      signal: sinal,
    });
  } catch (erro) {
    if (erro?.name === "AbortError") throw erro;
    throw new ErroApi("Sem conexão com o servidor. Confira sua internet e tente de novo.", 0);
  }

  const ehJson = (resposta.headers.get("content-type") ?? "").includes("application/json");
  const dados = resposta.status === 204 || !ehJson ? null : await resposta.json().catch(() => null);

  if (!resposta.ok) {
    // Token vencido ou inválido: esquece o login para a tela mandar entrar de novo.
    if (resposta.status === 401 && autenticado) apagarToken();
    const mensagem =
      resposta.status === 401 && autenticado
        ? "Sua sessão terminou. Entre de novo."
        : mensagemDoErro(dados, resposta.status);
    throw new ErroApi(mensagem, resposta.status, dados?.detail);
  }
  return dados;
}
