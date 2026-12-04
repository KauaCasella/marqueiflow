import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";

/**
 * Lista de clientes: iniciais, última visita, total gasto.
 * clientes: { id, iniciais, nome, ultimaVisita, total, sumido?, novo? }.
 * sumido: a linha da última visita fica em laranja.
 */
export function ListaClientes({ clientes, onAbrir }) {
  return (
    <ListGroup
      dividerClassName="lista-clientes-lista-divisoria"
      className="lista-clientes-lista mov-lista"
    >
      {clientes.map((c) => (
        <button
          key={c.id}
          type="button"
          onClick={() => onAbrir?.(c)}
          className="lista-clientes-botao"
        >
          <span className="lista-clientes-rotulo">{c.iniciais}</span>
          <span className="lista-clientes-rotulo-2">
            <span className="lista-clientes-rotulo-3">{c.nome}</span>
            <span
              className={cn(
                "lista-clientes-rotulo-4",
                c.sumido ? "lista-clientes-rotulo-sumido" : "lista-clientes-rotulo-sem-sumido",
              )}
            >
              {c.ultimaVisita}
            </span>
          </span>
          <span className="lista-clientes-rotulo-5">{c.total}</span>
          <img src={setaIcon} alt="" width={16} height={16} className="lista-clientes-imagem" />
        </button>
      ))}
    </ListGroup>
  );
}
