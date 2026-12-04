import { cn } from "@/presentation/utils/cn";

/**
 * Seção da landing com título (e subtítulo opcional). Centraliza o conteúdo em 1120 px no
 * computador. className: ajustes de espaçamento da seção. centralizado: título e subtítulo no meio.
 */
export function LandingSecao({ id, titulo, subtitulo, centralizado, className, children }) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-titulo` : undefined}
      className={cn("landing-secao", centralizado && "landing-secao-centro", className)}
    >
      <div data-revelar className="landing-secao-cabecalho">
        <h2 id={id ? `${id}-titulo` : undefined} className="landing-secao-titulo">
          {titulo}
        </h2>
        {subtitulo && <p className="landing-secao-subtitulo">{subtitulo}</p>}
      </div>
      {children}
    </section>
  );
}
