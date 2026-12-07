// Guarda o token do login do profissional no navegador, para ele não precisar entrar de novo
// a cada visita. Se o navegador bloquear o armazenamento (ex.: aba anônima), segue sem guardar.
const CHAVE = "marqueiflow.token";
const CHAVE_PAPEL = "marqueiflow.papel";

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

/** Papel de quem entrou ("dono" ou "profissional"). Hoje vem do login de demonstração. */
export function lerPapel() {
  try {
    return localStorage.getItem(CHAVE_PAPEL);
  } catch {
    return null;
  }
}

export function guardarPapel(papel) {
  try {
    if (papel) localStorage.setItem(CHAVE_PAPEL, papel);
    else localStorage.removeItem(CHAVE_PAPEL);
  } catch {
    // Sem armazenamento: vale só enquanto a página estiver aberta.
  }
}
