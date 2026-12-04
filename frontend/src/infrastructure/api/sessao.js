// Guarda o token do login do profissional no navegador, para ele não precisar entrar de novo
// a cada visita. Se o navegador bloquear o armazenamento (ex.: aba anônima), segue sem guardar.
const CHAVE = "marqueiflow.token";

export function lerToken() {
  try {
    return localStorage.getItem(CHAVE);
  } catch {
    return null;
  }
}

export function guardarToken(token) {
  try {
    localStorage.setItem(CHAVE, token);
  } catch {
    // Sem armazenamento: o login vale só enquanto a página estiver aberta.
  }
}

export function apagarToken() {
  try {
    localStorage.removeItem(CHAVE);
  } catch {
    // Nada guardado para apagar.
  }
}
