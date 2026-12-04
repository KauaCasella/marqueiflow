import { useNumeroAnimado } from "@/presentation/hooks/useNumeroAnimado";

// Acha o primeiro número de um texto em português ("R$ 4.010", "6%", "R$ 46,90").
const NUMERO = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/;

/**
 * Mostra um número que conta a partir do zero quando aparece, mantendo o resto do texto
 * (ex.: "R$ " e "%"). Parado, fica igual ao texto original.
 * <NumeroAnimado texto="R$ 4.010" />
 */
export function NumeroAnimado({ texto }) {
  const achado = String(texto).match(NUMERO);
  const [inteiro = "0", decimais = ""] = achado ? achado[0].split(",") : [];
  const casas = decimais.length;
  const valor = Number(`${inteiro.replace(/\./g, "")}.${decimais || 0}`);
  const atual = useNumeroAnimado(valor);

  if (!achado) return texto;
  const formatado = atual.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas,
  });
  return (
    <>
      {texto.slice(0, achado.index)}
      {formatado}
      {texto.slice(achado.index + achado[0].length)}
    </>
  );
}
