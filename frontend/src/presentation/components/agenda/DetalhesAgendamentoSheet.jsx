// AG-01 — Modal P1 · Detalhes do agendamento (só a tela; dados de exemplo do Figma)
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import lapisIcon from "@/presentation/assets/icons/lapis-18.svg";
import relogioIcon from "@/presentation/assets/icons/relogio-18.svg";

/**
 * agendamento: { cliente, contato, status, servico, horario, valor, sinal }.
 * Os botões só fecham a folha nesta fase (sem regra).
 */
export function DetalhesAgendamentoSheet({ agendamento, onClose }) {
  const a = agendamento;
  const linhas = a
    ? [
        { label: "Serviço", valor: a.servico, icone: lapisIcon },
        { label: "Horário", valor: a.horario, icone: relogioIcon },
        { label: "Valor", valor: a.valor },
        { label: "Sinal", valor: a.sinal },
      ]
    : [];

  return (
    <BottomSheet open={Boolean(a)} onClose={onClose} title={a?.cliente} description={a?.contato}>
      {a && (
        <>
          <div className="detalhes-agendamento-bloco">
            <StatusBadge status={a.status} />
          </div>

          <ListGroup inset className="detalhes-agendamento-lista">
            {linhas.map((l) => (
              <div key={l.label} className="detalhes-agendamento-bloco-2">
                {l.icone && (
                  <img
                    src={l.icone}
                    alt=""
                    width={18}
                    height={18}
                    className="detalhes-agendamento-imagem"
                  />
                )}
                <span className="detalhes-agendamento-rotulo">{l.label}</span>
                <span className="detalhes-agendamento-rotulo-2">{l.valor}</span>
              </div>
            ))}
          </ListGroup>

          {/* TODO(AG-01): ações de verdade quando houver back-end. */}
          <div className="detalhes-agendamento-bloco-3">
            {a.status === "aguardando-sinal" && (
              <Button className="detalhes-agendamento-botao" onClick={onClose}>
                Marcar sinal recebido
              </Button>
            )}
            <div className="detalhes-agendamento-bloco-4">
              <Button
                variant="secundario"
                className="detalhes-agendamento-botao-2"
                onClick={onClose}
              >
                Atendido
              </Button>
              <Button
                variant="secundario"
                className="detalhes-agendamento-botao-2"
                onClick={onClose}
              >
                Faltou
              </Button>
            </div>
            <Button variant="texto" className="detalhes-agendamento-botao-3" onClick={onClose}>
              Cancelar horário
            </Button>
          </div>
        </>
      )}
    </BottomSheet>
  );
}
