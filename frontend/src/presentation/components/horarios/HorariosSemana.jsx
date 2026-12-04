// ONB-03 / AJ-04 — Lista dos dias da semana + pausa para almoço (só a tela).
// Usado no cadastro (passo 6) e em Ajustes › Horários.
// onEditar: quando existe, cada faixa vira um botão com lápis que chama onEditar(id do dia ou "pausa")
// (Figma · Cadastro 6/8, que abre a folha de editar o dia). Sem ele, as horas se editam ali mesmo.
import { useState } from "react";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { Switch } from "@/presentation/components/ui/Switch";
import { TimeRangeField } from "@/presentation/components/ui/TimeRangeField";
import { cn } from "@/presentation/utils/cn";
import lapisIcon from "@/presentation/assets/icons/lapis-18.svg";

// Valores de exemplo do Figma até existir back-end.
const semanaExemplo = [
  { id: "seg", nome: "Seg", aberto: true, inicio: "09:00", fim: "19:00" },
  { id: "ter", nome: "Ter", aberto: true, inicio: "09:00", fim: "19:00" },
  { id: "qua", nome: "Qua", aberto: true, inicio: "09:00", fim: "19:00" },
  { id: "qui", nome: "Qui", aberto: true, inicio: "09:00", fim: "19:00" },
  { id: "sex", nome: "Sex", aberto: true, inicio: "09:00", fim: "20:00" },
  { id: "sab", nome: "Sáb", aberto: true, inicio: "08:00", fim: "16:00" },
  { id: "dom", nome: "Dom", aberto: false, inicio: "09:00", fim: "13:00" },
];

/** Faixa "09:00 – 19:00" com lápis, que abre a edição. */
export function FaixaBotao({ label, inicio, fim, onClick }) {
  return (
    <button
      type="button"
      aria-label={`Editar ${label}: ${inicio} às ${fim}`}
      onClick={onClick}
      className="faixa-botao"
    >
      {inicio} – {fim}
      <img src={lapisIcon} alt="" width={14} height={14} />
    </button>
  );
}

export function HorariosSemana({ onEditar }) {
  const [dias, setDias] = useState(semanaExemplo);
  const [pausa, setPausa] = useState({ ativa: true, inicio: "12:00", fim: "13:00" });

  const mudarDia = (id, mudanca) =>
    setDias((atual) => atual.map((d) => (d.id === id ? { ...d, ...mudanca } : d)));

  return (
    <>
      <ListGroup inset>
        {dias.map((dia) => (
          <div key={dia.id} className="horarios-semana-bloco">
            <Switch
              size="sm"
              label={`Atende ${dia.nome}`}
              checked={dia.aberto}
              onChange={(aberto) => mudarDia(dia.id, { aberto })}
            />
            <p
              className={cn(
                "horarios-semana-texto",
                dia.aberto ? "horarios-semana-texto-aberto" : "horarios-semana-texto-sem-aberto",
              )}
            >
              {dia.nome}
            </p>
            {dia.aberto && onEditar ? (
              <FaixaBotao
                label={dia.nome}
                inicio={dia.inicio}
                fim={dia.fim}
                onClick={() => onEditar(dia.id)}
              />
            ) : dia.aberto ? (
              <TimeRangeField
                label={`Horário de ${dia.nome}`}
                start={dia.inicio}
                end={dia.fim}
                onChange={(faixa) => mudarDia(dia.id, faixa)}
              />
            ) : (
              <p className="horarios-semana-texto-2">Fechado</p>
            )}
          </div>
        ))}
      </ListGroup>

      <ListGroup>
        <div className="horarios-semana-bloco-2">
          <Switch
            size="sm"
            label="Pausa para almoço"
            checked={pausa.ativa}
            onChange={(ativa) => setPausa((p) => ({ ...p, ativa }))}
          />
          <div className="horarios-semana-bloco-3">
            <p className="horarios-semana-texto-3">Pausa para almoço</p>
            <p className="horarios-semana-texto-4">Todos os dias</p>
          </div>
          {pausa.ativa && onEditar && (
            <FaixaBotao
              label="pausa para almoço"
              inicio={pausa.inicio}
              fim={pausa.fim}
              onClick={() => onEditar("pausa")}
            />
          )}
          {pausa.ativa && !onEditar && (
            <TimeRangeField
              label="Pausa para almoço"
              start={pausa.inicio}
              end={pausa.fim}
              onChange={(faixa) => setPausa((p) => ({ ...p, ...faixa }))}
            />
          )}
        </div>
      </ListGroup>
    </>
  );
}
