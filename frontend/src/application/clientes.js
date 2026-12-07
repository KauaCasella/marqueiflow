// Clientes do negócio (CLT-01). Rota que vai existir: GET /clientes (docs/contrato-da-api.md).
// TODO(CLT-01): trocar a simulação por chamarApi("/clientes", { autenticado: true, sinal }).
import { CLIENTES } from "@/presentation/components/clientes/clientesExemplo";
import { simularResposta } from "./simularApi";

/** Lista de clientes. { sinal }: AbortSignal (o useDados passa). */
export function buscarClientes({ sinal } = {}) {
  return simularResposta(CLIENTES, { vazio: [], sinal });
}
