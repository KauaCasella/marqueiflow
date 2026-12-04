import { useEffect, useState } from "react";
import checkIcon from "@/presentation/assets/icons/check-14.svg";

/**
 * Aviso rápido (Figma · C4): pílula escura com o check verde, perto do fim da tela.
 * Some sozinho depois de `duracao` ms. aberto/onFechar: controlado por quem usa.
 * children: só texto (ex.: "Chave Pix copiada").
 * Animação: entra subindo um pouco; ao fechar, fica na tela só o tempo de esmaecer.
 */
export function Toast({ aberto, onFechar, children, duracao = 2500 }) {
  // Guarda o último texto para ele não sumir enquanto o aviso esmaece.
  const [visivel, setVisivel] = useState(aberto ? children : null);
  if (aberto && visivel !== children) setVisivel(children);

  useEffect(() => {
    if (!aberto) return;
    const t = setTimeout(onFechar, duracao);
    return () => clearTimeout(t);
  }, [aberto, onFechar, duracao]);

  // A saída é a última animação do aviso: quando termina, ele sai da tela.
  const aoTerminarAnimacao = () => {
    if (!aberto) setVisivel(null);
  };

  return (
    <div role="status" aria-live="polite" className="aviso-area">
      {visivel !== null && (
        <p
          className="aviso"
          data-estado={aberto ? "aberto" : "fechando"}
          onAnimationEnd={aoTerminarAnimacao}
        >
          <span className="aviso-icone">
            <img src={checkIcon} alt="" width={14} height={14} />
          </span>
          {visivel}
        </p>
      )}
    </div>
  );
}
