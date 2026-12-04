import { useSyncExternalStore } from "react";

// Mesmo ponto de troca do CSS (styles: @media (min-width: 1024px)).
const CONSULTA = "(min-width: 1024px)";

const assinar = (avisar) => {
  const mq = window.matchMedia(CONSULTA);
  mq.addEventListener("change", avisar);
  return () => mq.removeEventListener("change", avisar);
};

/** true na tela de computador (a partir de 1024 px). Para quando o desenho muda, não só o estilo. */
export function useComputador() {
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia(CONSULTA).matches,
    () => false,
  );
}

/** Mesma pergunta, fora de componente (ex.: no clique). */
export const ehComputador = () => window.matchMedia(CONSULTA).matches;
