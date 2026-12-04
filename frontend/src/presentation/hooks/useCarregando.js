import { useEffect, useRef, useState } from "react";

/**
 * Botão que mostra "carregando" um instante antes de seguir (fase só de front: o tempo imita a
 * resposta do servidor). Quando existir back-end, troque o setTimeout pela chamada de verdade.
 * const [carregando, executar] = useCarregando();
 * executar(() => navigate("/x")); → <Button carregando={carregando}>
 */
export function useCarregando(espera = 700) {
  const [carregando, setCarregando] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const executar = (depois) => {
    if (carregando) return;
    setCarregando(true);
    timer.current = setTimeout(() => {
      setCarregando(false);
      depois?.();
    }, espera);
  };

  return [carregando, executar];
}
