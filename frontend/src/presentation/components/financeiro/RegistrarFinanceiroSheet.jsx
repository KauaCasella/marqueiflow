// P11 — Registrar no financeiro: uma entrada ou saída que não veio de um atendimento (só a tela).
// Abre pelo "Nova entrada ou saída" (12b) e pelo item "Entrada / saída" do botão + da agenda.
// Ao registrar, a folha fecha e aparece o aviso; nada é salvo até existir back-end.
import { useCallback, useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import { SegmentedControl } from "@/presentation/components/ui/SegmentedControl";
import { TextField } from "@/presentation/components/ui/TextField";
import { Toast } from "@/presentation/components/ui/Toast";
import { validarFormulario } from "@/presentation/utils/validarFormulario";
import { CATEGORIAS, FORMAS_PAGAMENTO } from "./financeiroExemplo";
import { REGRA } from "@/presentation/utils/regrasDeCampo";

const TIPOS = [
  { value: "entrada", label: "Entrada" },
  { value: "saida", label: "Saída" },
];

const opcoes = (lista) => lista.map((v) => ({ value: v, label: v }));

export function RegistrarFinanceiroSheet({ open, onClose }) {
  const [tipo, setTipo] = useState("entrada");
  const [categoria, setCategoria] = useState(CATEGORIAS.entrada[0]);
  const [forma, setForma] = useState(FORMAS_PAGAMENTO[0]);
  const [aviso, setAviso] = useState(null);
  const fecharAviso = useCallback(() => setAviso(null), []);

  const trocarTipo = (novo) => {
    setTipo(novo);
    setCategoria(CATEGORIAS[novo][0]);
  };

  const registrar = (e) => {
    e.preventDefault();
    if (!validarFormulario(e.currentTarget)) return;
    onClose();
    setAviso(tipo === "entrada" ? "Entrada registrada" : "Saída registrada");
  };

  return (
    <>
      <BottomSheet
        open={open}
        onClose={onClose}
        title="Registrar no financeiro"
        description="Aparece no resumo do mês."
      >
        <form onSubmit={registrar} noValidate className="financeiro-form">
          <SegmentedControl
            label="Tipo"
            options={TIPOS}
            value={tipo}
            onChange={trocarTipo}
            className="segmentado-papel"
          />
          <TextField
            label="Valor"
            {...REGRA.dinheiro}
            required
            inputMode="decimal"
            placeholder="R$ 150,00"
          />
          <TextField
            label="Descrição"
            {...REGRA.texto}
            required
            placeholder={tipo === "entrada" ? "Venda de pomada modeladora" : "Compra de lâminas"}
          />
          <fieldset className="grupo-escolha">
            <legend className="grupo-escolha-rotulo">Categoria</legend>
            <ChoiceChips
              label="Categoria"
              options={opcoes(CATEGORIAS[tipo])}
              value={categoria}
              onChange={setCategoria}
              comCheck
            />
          </fieldset>
          <fieldset className="grupo-escolha">
            <legend className="grupo-escolha-rotulo">Forma de pagamento</legend>
            <ChoiceChips
              label="Forma de pagamento"
              options={opcoes(FORMAS_PAGAMENTO)}
              value={forma}
              onChange={setForma}
              comCheck
            />
          </fieldset>
          <TextField label="Data" required defaultValue="Hoje, seg 9/11" />
          <Button type="submit" className="financeiro-botao">
            {tipo === "entrada" ? "Registrar entrada" : "Registrar saída"}
          </Button>
        </form>
      </BottomSheet>
      <Toast aberto={aviso !== null} onFechar={fecharAviso}>
        {aviso}
      </Toast>
    </>
  );
}
