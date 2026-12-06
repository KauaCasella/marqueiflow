// 16d — Novo intervalo (só a tela; exemplo do Figma: café das 16:00 às 16:15, de segunda a sexta).
// Bloqueia o horário na agenda e no link. "Salvar intervalo" só fecha até existir back-end.
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import { PessoaChips } from "@/presentation/components/ui/PessoaChips";
import { TextField } from "@/presentation/components/ui/TextField";
import { validarFormulario } from "@/presentation/utils/validarFormulario";
import { regraFimDepoisDe } from "@/presentation/utils/regrasDeCampo";
import relogioIcon from "@/presentation/assets/icons/relogio-18.svg";
import { PESSOAS } from "./horariosExemplo";

const TIPOS = ["Almoço", "Café", "Outro"].map((v) => ({ value: v, label: v }));
const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((v) => ({ value: v, label: v }));
const VALE_PARA = [{ value: "todos", label: "Todos" }, ...PESSOAS.slice(1)];

/** regra: ex.: regraFimDepoisDe(inicio) no "Termina às". */
function CampoHora({ label, value, onChange, regra }) {
  return (
    <TextField
      label={label}
      required
      {...regra}
      type="time"
      step={300}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="editar-dia-campo"
      inputClassName="editar-dia-hora"
      suffix={<img src={relogioIcon} alt="" width={16} height={16} />}
    />
  );
}

export function NovoIntervaloSheet({ open, onClose }) {
  const [tipo, setTipo] = useState("Café");
  const [inicio, setInicio] = useState("16:00");
  const [fim, setFim] = useState("16:15");
  const [dias, setDias] = useState(["Seg", "Ter", "Qua", "Qui", "Sex"]);
  const [pessoas, setPessoas] = useState(["todos"]);

  // "Todos" e as pessoas não se misturam: escolher um tira o outro.
  const mudarPessoas = (lista) => {
    const tocouTodos = lista.includes("todos") && !pessoas.includes("todos");
    if (tocouTodos || lista.length === 0) return setPessoas(["todos"]);
    setPessoas(lista.filter((p) => p !== "todos"));
  };

  const salvar = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!validarFormulario(e.currentTarget)) return;
    onClose();
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Novo intervalo"
      description="Bloqueia esse horário na agenda e no seu link."
    >
      <form onSubmit={salvar} noValidate className="editar-dia novo-intervalo">
        <fieldset className="grupo-escolha">
          <legend className="grupo-escolha-rotulo">Tipo</legend>
          <ChoiceChips label="Tipo" options={TIPOS} value={tipo} onChange={setTipo} comCheck />
        </fieldset>

        <div className="editar-dia-horas">
          <CampoHora label="Começa às" value={inicio} onChange={setInicio} />
          <CampoHora
            label="Termina às"
            regra={regraFimDepoisDe(inicio, "começo")}
            value={fim}
            onChange={setFim}
          />
        </div>

        <fieldset className="grupo-escolha">
          <legend className="grupo-escolha-rotulo">Em quais dias?</legend>
          <PessoaChips
            label="Em quais dias?"
            opcoes={DIAS}
            value={dias}
            onChange={setDias}
            multiplo
          />
        </fieldset>

        <fieldset className="grupo-escolha">
          <legend className="grupo-escolha-rotulo">Vale para</legend>
          <PessoaChips
            label="Vale para"
            opcoes={VALE_PARA}
            value={pessoas}
            onChange={mudarPessoas}
            multiplo
          />
        </fieldset>

        <Button type="submit" className="editar-dia-salvar">
          Salvar intervalo
        </Button>
      </form>
    </BottomSheet>
  );
}
