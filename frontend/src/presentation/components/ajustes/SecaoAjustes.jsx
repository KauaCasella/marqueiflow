import { Link } from "react-router";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";

const linha = "secao-ajustes-linha";

/**
 * Grupo de ajustes com título pequeno em cima.
 * itens: { id, label, valor?, to?, onClick?, perigo? }.
 * to: vira link; sem to, vira botão. perigo: texto vermelho e sem seta (ex.: Sair).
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
                  src={setaIcon}
                  alt=""
                  width={16}
                  height={16}
                  className="secao-ajustes-imagem"
                />
              )}
            </>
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
