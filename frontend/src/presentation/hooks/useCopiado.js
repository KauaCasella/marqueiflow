import { useEffect, useState } from "react";

/**
 * Botão "Copiar" que vira "Copiado ✓" por 2 s (Figma: crossfade + fundo verde).
 * const [copiado, copiar] = useCopiado();
 * copiar(texto) copia e liga `copiado`; depois de `duracao` ms ele volta a false sozinho.
 * Sem permissão de área de transferência, só a troca visual acontece (fase só de front).
 */
export function useCopiado(duracao = 2000) {
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!copiado) return;
    const t = setTimeout(() => setCopiado(false), duracao);
    return () => clearTimeout(t);
  }, [copiado, duracao]);

  const copiar = async (texto) => {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      // Sem permissão: segue só com a troca visual.
    }
    setCopiado(false);
    // Liga no próximo quadro para reiniciar o tempo se tocar de novo durante o "Copiado".
    requestAnimationFrame(() => setCopiado(true));
  };

  return [copiado, copiar];
}
