// Funções para cada rota que a API do MarqueiFlow já tem. As telas usam estas, não o chamarApi direto.
// Rotas novas do back entram aqui, uma função por rota.
import { chamarApi } from "./cliente";
import { apagarToken, guardarToken, lerToken } from "./sessao";

const parte = (valor) => encodeURIComponent(String(valor));

// ---------- Login do profissional ----------

/** Entra com e-mail e senha e guarda o token. Erro 401 = e-mail ou senha incorretos. */
export async function entrar(email, senha) {
  const { access_token } = await chamarApi("/auth/login", {
    metodo: "POST",
    formulario: { username: email.trim(), password: senha },
  });
  guardarToken(access_token);
}

export function sair() {
  apagarToken();
}

/** Se há um token guardado. Não confere se ainda vale: a primeira chamada autenticada confere. */
export function estaLogado() {
  return Boolean(lerToken());
}

// ---------- Cliente (sem login) ----------

/** Página pública do profissional: nome, serviços e profissionais. Erro 404 = link não existe. */
export function buscarPaginaPublica(slug, opcoes) {
  return chamarApi(`/public/${parte(slug)}`, opcoes);
}

/** Agendamento do cliente pelo link que ele recebeu. Erro 404 = agendamento não encontrado. */
export function buscarAgendamentoPorToken(token, opcoes) {
  return chamarApi(`/agendamentos/token/${parte(token)}`, opcoes);
}

// ---------- Profissional (com login) ----------

/** Todos os agendamentos do profissional que está logado. */
export function listarMeusAgendamentos(opcoes) {
  return chamarApi("/profissional/agendamentos", { ...opcoes, autenticado: true });
}

/** Um agendamento do profissional logado. Erro 404 = não existe ou é de outro profissional. */
export function buscarMeuAgendamento(id, opcoes) {
  return chamarApi(`/profissional/agendamentos/${parte(id)}`, { ...opcoes, autenticado: true });
}
