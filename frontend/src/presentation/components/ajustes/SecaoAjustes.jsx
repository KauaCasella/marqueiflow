import { Link } from "react-router";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";
import externoIcon from "@/presentation/assets/icons/externo-16.svg";

const linha = "secao-ajustes-linha";

/**
 * Grupo de ajustes com título pequeno em cima.
 * itens: { id, label, valor?, to?, href?, onClick?, perigo? }.
 * to: vira link; href: link para fora (abre em outra aba, com o ícone de sair); sem os dois, vira botão. perigo: texto vermelho e sem seta (ex.: Sair).
 */
export function SecaoAjustes({ titulo, itens }) {
  return (
    <section className="secao-ajustes">
      <h2 className="secao-ajustes-subtitulo">{titulo}</h2>
      <ListGroup inset>
        {itens.map((item) => {
          const conteudo = (
            <>
              <span
                className={cn(
                  "secao-ajustes-rotulo",
                  item.perigo ? "secao-ajustes-rotulo-perigo" : "secao-ajustes-rotulo-sem-perigo",
                )}
              >
                {item.label}
              </span>
              {item.valor && <span className="secao-ajustes-rotulo-2">{item.valor}</span>}
              {!item.perigo && (
                <img
                  src={item.href ? externoIcon : setaIcon}
                  alt=""
                  width={16}
                  height={16}
                  className="secao-ajustes-imagem"
                />
              )}
            </>
          );

          if (item.href)
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={linha}
              >
                {conteudo}
              </a>
            );

          return item.to ? (
            <Link key={item.id} to={item.to} className={linha}>
              {conteudo}
            </Link>
          ) : (
            <button key={item.id} type="button" onClick={item.onClick} className={linha}>
              {conteudo}
            </button>
          );
        })}
      </ListGroup>
    </section>
  );
}
