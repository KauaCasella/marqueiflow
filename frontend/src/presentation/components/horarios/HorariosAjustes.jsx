// Ajustes › Horários (Figma · 16 e 16e): dias da semana com um ou mais períodos e os intervalos.
// Tocar num período abre a edição do dia (16c); "Adicionar intervalo" abre o novo intervalo (16d).
import { useState } from "react";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { Switch } from "@/presentation/components/ui/Switch";
import { cn } from "@/presentation/utils/cn";
import maisLaranja from "@/presentation/assets/icons/mais-16.svg";
import { FaixaBotao } from "./HorariosSemana";
import { INTERVALOS } from "./horariosExemplo";

/** semana: dias (horariosExemplo). onEditarDia(id): abre a edição. Muda junto com a pessoa (key). */
export function DiasAjustes({ semana, onEditarDia }) {
  const [dias, setDias] = useState(semana);
  const alternar = (id, aberto) =>
    setDias((atual) => atual.map((d) => (d.id === id ? { ...d, aberto } : d)));

  return (
    <ListGroup inset>
      {dias.map((d) => (
        <div key={d.id} className="horarios-semana-bloco horarios-ajustes-dia">
          <Switch
            size="sm"
            label={`Atende ${d.nome}`}
            checked={d.aberto}
            onChange={(aberto) => alternar(d.id, aberto)}
          />
          <p
            className={cn(
              "horarios-semana-texto",
              d.aberto ? "horarios-semana-texto-aberto" : "horarios-semana-texto-sem-aberto",
            )}
          >
            {d.nome}
          </p>
          {d.aberto ? (
            <div className="horarios-ajustes-faixas">
              {(d.faixas.length ? d.faixas : [{ inicio: "09:00", fim: "19:00" }]).map((fx) => (
                <FaixaBotao
                  key={fx.inicio}
                  label={d.nome}
                  inicio={fx.inicio}
                  fim={fx.fim}
                  onClick={() => onEditarDia(d.id)}
                />
              ))}
            </div>
          ) : (
            <p className="horarios-semana-texto-2">{d.fechado ?? "Fechado"}</p>
          )}
        </div>
      ))}
    </ListGroup>
  );
}

/** Intervalos e pausas: almoço, café... onAdicionar abre o novo intervalo; onEditar(id) também. */
export function IntervalosAjustes({ onAdicionar, onEditar }) {
  const [intervalos, setIntervalos] = useState(INTERVALOS);
  const alternar = (id, ativo) =>
    setIntervalos((atual) => atual.map((i) => (i.id === id ? { ...i, ativo } : i)));

  return (
    <section className="horarios-ajustes-secao">
      <h2 className="horarios-ajustes-subtitulo">Intervalos e pausas</h2>
      <ListGroup inset>
        {intervalos.map((i) => (
          <div key={i.id} className="horarios-semana-bloco-2">
            <Switch
              size="sm"
              label={i.nome}
              checked={i.ativo}
              onChange={(ativo) => alternar(i.id, ativo)}
            />
            <div className="horarios-semana-bloco-3">
              <p className="horarios-semana-texto-3">{i.nome}</p>
              <p className="horarios-semana-texto-4">{i.dias}</p>
            </div>
            {i.ativo && (
              <FaixaBotao
                label={i.nome}
                inicio={i.inicio}
                fim={i.fim}
                onClick={() => onEditar(i.id)}
              />
            )}
          </div>
        ))}
        <button type="button" onClick={onAdicionar} className="horarios-ajustes-adicionar">
          <img src={maisLaranja} alt="" width={16} height={16} />
          Adicionar intervalo
        </button>
      </ListGroup>
    </section>
  );
}
