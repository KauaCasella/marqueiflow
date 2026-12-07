// Guarda neste navegador que o profissional já viu o tour de primeiro acesso (Figma · 18).
// Se o navegador bloquear o armazenamento (ex.: aba anônima), o tour pode aparecer de novo.
// TODO(ONB-08): quando houver back-end, guardar na conta para não repetir em outro aparelho.
const CHAVE = "marqueiflow.tourVisto";

export function jaViuOTour() {
  try {
    return localStorage.getItem(CHAVE) === "1";
  } catch {
    return false;
  }
}

export function marcarTourVisto() {
  try {
    localStorage.setItem(CHAVE, "1");
  } catch {
    // Sem armazenamento: segue sem guardar.
  }
}
