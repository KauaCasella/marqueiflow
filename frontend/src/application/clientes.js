// Clientes do negócio (CLT-01). Rota que vai existir: GET /clientes (docs/contrato-da-api.md).
// TODO(CLT-01): trocar a simulação por chamarApi("/clientes", { autenticado: true, sinal }).
import { CLIENTES, acharCliente } from "@/presentation/components/clientes/clientesExemplo";
import { naoEncontrado, simularResposta } from "./simularApi";

/** Lista de clientes. { sinal }: AbortSignal (o useDados passa). */
export function buscarClientes({ sinal } = {}) {
  return simularResposta(CLIENTES, { vazio: [], sinal });
}

/** Um cliente pelo id (CLT-02). Não existe → erro 404. Rota que vai existir: GET /clientes/{id}. */
export function buscarCliente(id, { sinal } = {}) {
  const cliente = acharCliente(id);
  if (!cliente) return naoEncontrado("Não achamos esse cliente.");
  return simularResposta(cliente, { sinal });
}
