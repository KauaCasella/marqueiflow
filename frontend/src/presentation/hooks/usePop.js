import { useState } from "react";

/**
 * Pulinho de "escolhido agora" (0.9 → 1) só no que a pessoa acabou de tocar — nunca ao abrir a tela.
 * const [classePop, disparar] = usePop();
 * disparar(valor) no toque; className={classePop(valor)} no que deve pular.
 * Alterna entre duas classes para o pulo repetir quando o mesmo item é escolhido de novo.
 */
export function usePop() {
  const [toque, setToque] = useState({ alvo: null, vez: 0 });
  const disparar = (alvo) => setToque((t) => ({ alvo, vez: t.vez + 1 }));
  const classePop = (alvo) => {
    if (toque.vez === 0 || toque.alvo !== alvo) return undefined;
    return toque.vez % 2 ? "mov-pop" : "mov-pop-2";
  };
  return [classePop, disparar];
}
