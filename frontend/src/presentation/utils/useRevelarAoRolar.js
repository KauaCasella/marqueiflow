import { useEffect } from "react";

/**
 * Faz os elementos com o atributo data-revelar aparecerem subindo quando entram na tela ao rolar.
 * Só esconde o que ainda está abaixo da tela: o que já aparece ao abrir fica como está.
 * Sem IntersectionObserver ou com "reduzir movimento" ligado, nada é escondido.
 * O atraso de cada item vem da variável CSS --i (ex.: style={{ "--i": 2 }}). Estilos em landing.css.
 */
export function useRevelarAoRolar(raizRef) {
  useEffect(() => {
    const raiz = raizRef.current;
    if (!raiz || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const itens = [...raiz.querySelectorAll("[data-revelar]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    itens.forEach((el) => el.classList.add("revelar-pendente"));

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;
          entrada.target.classList.add("revelar-visivel");
          observador.unobserve(entrada.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    itens.forEach((el) => observador.observe(el));

    return () => observador.disconnect();
  }, [raizRef]);
}
