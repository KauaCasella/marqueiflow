// Equipe e serviços do negócio (Ajustes). Rotas que vão existir: GET /profissionais e
// GET /servicos (docs/contrato-da-api.md).
// TODO(AJ-02, 13d): trocar a simulação por chamarApi(..., { autenticado: true, sinal }).
import { EQUIPE } from "@/presentation/components/ajustes/equipeExemplo";
import { SERVICOS_DO_NEGOCIO } from "@/presentation/components/ajustes/servicosExemplo";
import { simularResposta } from "./simularApi";

/** Profissionais do negócio. { sinal }: AbortSignal (o useDados passa). */
export function buscarEquipe({ sinal } = {}) {
  return simularResposta(EQUIPE, { vazio: [], sinal });
}

/** Serviços do negócio, na ordem em que aparecem na página pública. */
export function buscarServicos({ sinal } = {}) {
  return simularResposta(SERVICOS_DO_NEGOCIO, { vazio: [], sinal });
}
