import { useEffect, useState } from "react";

const reduzido = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Conta de 0 até `valor` em `duracao` ms quando o número aparece (só na primeira vez).
 * Depois, mudanças de valor aparecem direto, sem recontar. Movimento reduzido: o valor final na hora.
 * const n = useNumeroAnimado(1840); → use n no lugar de 1840 (formate como antes).
 */
export function useNumeroAnimado(valor, duracao = 600) {
  const [atual, setAtual] = useState(() => (reduzido() ? valor : 0));
  const [contou, setContou] = useState(() => reduzido());

  useEffect(() => {
    if (contou) return;
    let quadro;
    const inicio = performance.now();
    const passo = (agora) => {
      const t = Math.min(1, (agora - inicio) / duracao);
      // Começa rápido e chega devagar (ease-out cúbico).
      const suave = 1 - (1 - t) ** 3;
      setAtual(valor * suave);
      if (t < 1) quadro = requestAnimationFrame(passo);
      else setContou(true);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [contou, valor, duracao]);

  if (contou) return valor;
  // Inteiros contam de 1 em 1; valores com centavos contam com 2 casas.
  return Number.isInteger(valor) ? Math.round(atual) : Math.round(atual * 100) / 100;
}
