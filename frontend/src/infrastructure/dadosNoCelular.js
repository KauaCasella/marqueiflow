// Nome e WhatsApp do cliente guardados neste navegador ("Lembrar meus dados neste celular"),
// para a próxima vez ele só confirmar. Sem cadastro e sem senha. Se o navegador bloquear o
// armazenamento (ex.: aba anônima), segue sem guardar.
const CHAVE = "marqueiflow.cliente";

/** { nome, whatsapp } ou null. */
export function lerDadosDoCelular() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE) ?? "null");
    return dados && typeof dados.nome === "string" && typeof dados.whatsapp === "string"
      ? dados
      : null;
  } catch {
    return null;
  }
}

export function guardarDadosNoCelular({ nome, whatsapp }) {
  try {
    localStorage.setItem(CHAVE, JSON.stringify({ nome, whatsapp }));
  } catch {
    // Sem armazenamento: o cliente digita de novo na próxima vez.
  }
}

export function apagarDadosDoCelular() {
  try {
    localStorage.removeItem(CHAVE);
  } catch {
    // Nada guardado para apagar.
  }
}
