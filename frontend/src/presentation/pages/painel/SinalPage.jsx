// 13l — Ajustes › Sinal (só a tela; dados de exemplo do Figma).
// Desligar "Cobrar sinal" esconde as opções. O exemplo de baixo acompanha a escolha.
// "Remarcar sem pagar outro sinal" (PrazoRemarcar): opções rápidas ou um prazo livre em horas.
import { useState } from "react";
import { useNavigate } from "react-router";
import { NotaAjustes, TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { PrazoRemarcar } from "@/presentation/components/pagamento/PrazoRemarcar";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { SegmentedControl } from "@/presentation/components/ui/SegmentedControl";
import { Switch } from "@/presentation/components/ui/Switch";
import infoIcon from "@/presentation/assets/icons/info-18.svg";

const opcoes = (lista) => lista.map(([value, label]) => ({ value, label }));

const MODOS = opcoes([
  ["porcentagem", "Porcentagem"],
  ["fixo", "Valor fixo"],
]);
const QUANTO = {
  porcentagem: opcoes([
    [20, "20%"],
    [30, "30%"],
    [50, "50%"],
  ]),
  fixo: opcoes([
    [10, "R$ 10"],
    [15, "R$ 15"],
    [20, "R$ 20"],
  ]),
};
const SERVICOS = opcoes([
  ["todos", "Todos"],
  ["longos", "Só os longos (40 min ou mais)"],
  ["escolher", "Escolher"],
]);
const PRAZOS = opcoes([
  ["15", "15 min"],
  ["30", "30 min"],
  ["60", "1 hora"],
]);
const DEVOLUCAO = opcoes([
  ["12", "12 h"],
  ["24", "24 h"],
  ["48", "48 h"],
]);

const COBRA_EM = {
  todos: "Hoje cobra em: todos os serviços.",
  longos: "Hoje cobra em: Corte + barba e Pigmentação.",
  escolher: "Hoje cobra em: Corte + barba.",
};

export default function SinalPage() {
  const navigate = useNavigate();
  const [cobrar, setCobrar] = useState(true);
  const [modo, setModo] = useState("porcentagem");
  const [quanto, setQuanto] = useState(30);
  const [servicos, setServicos] = useState("longos");
  const [prazo, setPrazo] = useState("30");
  const [devolucao, setDevolucao] = useState("24");

  const trocarModo = (m) => {
    setModo(m);
    setQuanto(QUANTO[m][1].value);
  };
  // Exemplo com o Corte + barba de R$ 60.
  const sinal = modo === "porcentagem" ? Math.round((60 * quanto) / 100) : quanto;

  return (
    <TelaAjustes
      titulo="Sinal"
      onSubmit={() => navigate("/painel/ajustes")}
      botao={{ label: "Salvar" }}
    >
      <ListGroup inset>
        <div className="sinal-cobrar">
          <span className="horarios-semana-bloco-3">
            <span className="sinal-cobrar-titulo">Cobrar sinal</span>
            <span className="sinal-cobrar-texto">
              O cliente paga uma parte pelo Pix para garantir o horário.
            </span>
          </span>
          <Switch label="Cobrar sinal" checked={cobrar} onChange={setCobrar} />
        </div>
      </ListGroup>

      {cobrar && (
        <>
          <SegmentedControl
            label="Como cobrar"
            options={MODOS}
            value={modo}
            onChange={trocarModo}
            className="segmentado-papel"
          />

          <fieldset className="grupo-escolha">
            <legend className="grupo-escolha-rotulo">Quanto cobrar</legend>
            <ChoiceChips
              label="Quanto cobrar"
              options={QUANTO[modo]}
              value={quanto}
              onChange={setQuanto}
              comCheck
            />
          </fieldset>

          <fieldset className="grupo-escolha">
            <legend className="grupo-escolha-rotulo">Em quais serviços</legend>
            <ChoiceChips
              label="Em quais serviços"
              options={SERVICOS}
              value={servicos}
              onChange={setServicos}
              comCheck
            />
            <NotaAjustes>{COBRA_EM[servicos]}</NotaAjustes>
          </fieldset>

          <fieldset className="grupo-escolha">
            <legend className="grupo-escolha-rotulo">Prazo para pagar</legend>
            <ChoiceChips
              label="Prazo para pagar"
              options={PRAZOS}
              value={prazo}
              onChange={setPrazo}
              comCheck
            />
            <NotaAjustes>Se não pagar a tempo, o horário volta a ficar livre.</NotaAjustes>
          </fieldset>

          <fieldset className="grupo-escolha">
            <legend className="grupo-escolha-rotulo">Não devolver se cancelar com menos de</legend>
            <ChoiceChips
              label="Não devolver se cancelar com menos de"
              options={DEVOLUCAO}
              value={devolucao}
              onChange={setDevolucao}
              comCheck
            />
            <NotaAjustes>Antes disso, o sinal é devolvido pelo Pix.</NotaAjustes>
          </fieldset>

          <PrazoRemarcar />

          <p className="aviso-info">
            <img src={infoIcon} alt="" width={18} height={18} />
            <span>
              Exemplo: Corte + barba de R$ 60 → sinal de <strong>R$ {sinal}</strong>.
            </span>
          </p>
        </>
      )}
    </TelaAjustes>
  );
}
