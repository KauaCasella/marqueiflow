// Guarda neste navegador quais tours o profissional já viu (Figma · 18 e 19).
// nome: "primeiro-acesso" (agenda vazia) ou "agenda" (agenda com horários).
// Se o navegador bloquear o armazenamento (ex.: aba anônima), o tour pode aparecer de novo.
// TODO(ONB-08): quando houver back-end, guardar na conta para não repetir em outro aparelho.
const chave = (nome) => `marqueiflow.tourVisto.${nome}`;

export function jaViuOTour(nome) {
  try {
    return localStorage.getItem(chave(nome)) === "1";
  } catch {
    return false;
  }
}

export function marcarTourVisto(nome) {
  try {
    localStorage.setItem(chave(nome), "1");
  } catch {
    // Sem armazenamento: segue sem guardar.
  }
}
