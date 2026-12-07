// Papéis da equipe (decisão de 7/12/2026, docs/decisoes-de-produto.md).
// Dono vê tudo. Profissional vê só a própria agenda e os clientes que atendeu, bloqueia os próprios
// horários e não vê resumo, financeiro, WhatsApp nem os ajustes do negócio.
// O back-end confere de novo em cada rota; aqui é só para a tela não mostrar o que ele não pode usar.

export const PAPEL = Object.freeze({ DONO: "dono", PROFISSIONAL: "profissional" });

const ABAS_DO_PROFISSIONAL = ["agenda", "clientes", "ajustes"];

/** A aba do painel ("agenda", "clientes", "resumo", "whatsapp", "ajustes") aparece para o papel? */
export const podeVerAba = (papel, aba) =>
  papel !== PAPEL.PROFISSIONAL || ABAS_DO_PROFISSIONAL.includes(aba);

// Telas do painel que o profissional pode abrir (o resto é só do dono).
const CAMINHOS_DO_PROFISSIONAL = [
  /^\/painel\/?$/,
  /^\/painel\/(semana|mes|notificacoes)(\/.*)?$/,
  /^\/painel\/clientes(\/.*)?$/,
  /^\/painel\/ajustes\/?$/,
  /^\/painel\/ajustes\/(ajuda|folgas)$/,
];

/** O papel pode abrir esta tela do painel? caminho: ex. "/painel/resumo". */
export const podeAbrir = (papel, caminho) =>
  papel !== PAPEL.PROFISSIONAL || CAMINHOS_DO_PROFISSIONAL.some((r) => r.test(caminho));
