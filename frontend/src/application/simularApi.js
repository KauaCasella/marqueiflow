// Resposta de mentira enquanto a API não existe: espera um pouco, como o servidor, e entrega os
// dados de exemplo. Quando a rota do back-end ficar pronta, a função de application/ que usa isto
// passa a chamar infrastructure/api/marqueiflow.js e esta simulação deixa de ser usada ali.
//
// Para ver os outros estados da tela, acrescente ?simular= na URL:
//   ?simular=erro   → sem conexão (mostra "Tentar de novo")
//   ?simular=vazio  → a lista vem vazia
//   ?simular=lento  → demora 3 s (para ver o "carregando")
import { ErroApi } from "@/infrastructure/api/cliente";

const ESPERA = 450;

function modoSimulado() {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get("simular");
}

/**
 * dados: o que a API devolveria. vazio: o que devolve com ?simular=vazio (padrão: dados).
 * sinal: AbortSignal; ao cancelar, a promessa é rejeitada com AbortError (a tela fechou).
 */
export function simularResposta(dados, { vazio = dados, sinal } = {}) {
  const modo = modoSimulado();
  const espera = modo === "lento" ? 3000 : ESPERA;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (modo === "erro") {
        reject(new ErroApi("Sem conexão. Confira a internet e tente de novo.", 0));
      } else {
        resolve(modo === "vazio" ? vazio : dados);
      }
    }, espera);
    sinal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new DOMException("Cancelado", "AbortError"));
    });
  });
}

/** Erro 404 de mentira (link ou agendamento que não existe). */
export function naoEncontrado(mensagem = "Não encontrado.") {
  return Promise.reject(new ErroApi(mensagem, 404));
}
