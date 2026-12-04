// Aviso rápido de baixo (Toast) que continua na tela mesmo trocando de tela
// (ex.: "Salvo" ao voltar para Ajustes). Quem mostra é o <AvisoGlobal />, na raiz das rotas.
let mostrar = null;

/** avisar("Salvo"): mostra o aviso de qualquer lugar do app. */
export function avisar(texto) {
  mostrar?.(texto);
}

/** Usado só pelo AvisoGlobal: liga quem mostra; devolve a função que desliga. */
export function registrarAviso(fn) {
  mostrar = fn;
  return () => {
    if (mostrar === fn) mostrar = null;
  };
}
