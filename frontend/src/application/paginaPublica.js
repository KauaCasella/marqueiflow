// Página pública do profissional (PUB-01). Rota: GET /public/{slug} (já existe no back, mas ainda
// sem todos os campos que a tela usa; ver docs/contrato-da-api.md).
// TODO(PUB-01): trocar a simulação por buscarPaginaPublica(slug, { sinal }) da infrastructure/api.
import {
  EQUIPE_PUBLICA,
  NEGOCIO,
  SERVICOS_PUBLICOS,
} from "@/presentation/components/agendamento/agendarExemplo";
import { naoEncontrado, simularResposta } from "./simularApi";

// Só este link existe na demonstração; os outros dão "Não achamos essa agenda" (Figma 14).
export const SLUG_DE_EXEMPLO = "rafabarber";

/** Negócio, serviços e equipe do link. Erro 404 = o link não existe. */
export function buscarPaginaDoProfissional(slug, { sinal } = {}) {
  if (slug !== SLUG_DE_EXEMPLO) return naoEncontrado("Não achamos essa agenda.");
  return simularResposta(
    { negocio: NEGOCIO, servicos: SERVICOS_PUBLICOS, equipe: EQUIPE_PUBLICA },
    { sinal },
  );
}
