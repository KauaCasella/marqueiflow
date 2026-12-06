// Campos de um profissional em Ajustes (Figma · 13e editar e 13j novo): nome, WhatsApp, serviços
// que ele faz (com "Marcar todos") e o cartão do horário, que leva para Ajustes › Horários.
import { useState } from "react";
import { Link } from "react-router";
import { Checkbox } from "@/presentation/components/ui/Checkbox";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { TextField } from "@/presentation/components/ui/TextField";
import { cn } from "@/presentation/utils/cn";
import { NotaAjustes } from "./TelaAjustes";
import { SERVICOS } from "./equipeExemplo";
import { REGRA } from "@/presentation/utils/regrasDeCampo";

/**
 * profissional: o da equipe que está sendo editado (sem ele, é um novo).
 * horario: texto do cartão de horário. horarioPara: aonde o "Editar" leva.
 */
export function ProfissionalForm({ profissional, horario, horarioPara }) {
  const [nome, setNome] = useState(profissional?.nome ?? "");
  const [whatsapp, setWhatsapp] = useState(profissional?.whatsapp ?? "");
  const [marcados, setMarcados] = useState(
    () => new Set(profissional?.servicos ?? ["corte", "barba", "corte-barba"]),
  );

  const alternar = (id, marcar) =>
    setMarcados((atual) => {
      const novo = new Set(atual);
      if (marcar) novo.add(id);
      else novo.delete(id);
      return novo;
    });

  const primeiroNome = nome.trim().split(" ")[0];

  return (
    <>
      <TextField
        label="Nome"
        {...REGRA.texto}
        required
        placeholder="Lucas Andrade"
        autoComplete="off"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <TextField
        label="WhatsApp"
        {...REGRA.whatsapp}
        required
        type="tel"
        placeholder="(19) 9 0000-0000"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
      />

      <section className="profissional-form-servicos">
        <div className="profissional-form-topo">
          <h2 className="grupo-escolha-rotulo">Quais serviços ele faz?</h2>
          <button
            type="button"
            className="cadastro-link-laranja"
            onClick={() => setMarcados(new Set(SERVICOS.map((s) => s.id)))}
          >
            Marcar todos
          </button>
        </div>
        <ListGroup inset>
          {SERVICOS.map((s) => {
            const marcado = marcados.has(s.id);
            return (
              <label key={s.id} className="profissional-form-linha">
                <Checkbox checked={marcado} onChange={(v) => alternar(s.id, v)} />
                <span
                  className={cn("profissional-form-texto", !marcado && "profissional-form-apagado")}
                >
                  <span className="profissional-form-nome">{s.nome}</span>
                  <span className="profissional-form-duracao">{s.duracao}</span>
                </span>
              </label>
            );
          })}
        </ListGroup>
        <NotaAjustes>
          {profissional
            ? `Quando o cliente escolher o ${primeiroNome || "profissional"}, só aparecem os serviços marcados aqui.`
            : "Quando o cliente escolher esse profissional, só aparecem os serviços marcados aqui."}
        </NotaAjustes>
      </section>

      <div className="profissional-form-horario">
        <span className="horarios-rotulo">
          <span className="horarios-rotulo-2">Horário de atendimento</span>
          <span className="horarios-rotulo-3">{horario}</span>
        </span>
        <Link to={horarioPara} className="cadastro-link-laranja">
          Editar
        </Link>
      </div>
    </>
  );
}
