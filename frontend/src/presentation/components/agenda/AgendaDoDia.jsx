import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import maisIcon from "@/presentation/assets/icons/mais-16.svg";

/**
 * Lista de horários do dia: atendimentos marcados e horários livres.
 * itens: { hora, cliente, servico, status } ou { hora, livre: true }.
 */
export function AgendaDoDia({ itens, onAbrir, onMarcar }) {
  return (
    <ListGroup className="agenda-do-dia-lista mov-lista">
      {itens.map((item) =>
        item.livre ? (
          <div key={item.hora} className="agenda-do-dia-bloco">
            <p className="agenda-do-dia-texto">{item.hora}</p>
            <p className="agenda-do-dia-texto-2">Horário livre</p>
            <button type="button" onClick={() => onMarcar?.(item)} className="agenda-do-dia-botao">
              <img src={maisIcon} alt="" width={16} height={16} />
              Marcar
            </button>
          </div>
        ) : (
          <button
            key={item.hora}
            type="button"
            onClick={() => onAbrir?.(item)}
            className="agenda-do-dia-botao-2"
          >
            <p className="agenda-do-dia-texto-3">{item.hora}</p>
            <div className="agenda-do-dia-bloco-2">
              <p className="agenda-do-dia-texto-4">{item.cliente}</p>
              <p className="agenda-do-dia-texto-5">{item.servico}</p>
            </div>
            <StatusBadge status={item.status} />
          </button>
        ),
      )}
    </ListGroup>
  );
}
