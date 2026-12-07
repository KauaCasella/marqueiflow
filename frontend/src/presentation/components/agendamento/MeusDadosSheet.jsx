// CLI-02 — Modal C6 · Editar meus dados (só a tela; dados de exemplo do Figma)
import { useState } from "react";
import { apagarDadosDoCelular } from "@/infrastructure/dadosNoCelular";
import { avisar } from "@/presentation/utils/avisos";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { TextField } from "@/presentation/components/ui/TextField";
import { validarFormulario } from "@/presentation/utils/validarFormulario";
import { REGRA } from "@/presentation/utils/regrasDeCampo";

/**
 * O cliente corrige o nome e o WhatsApp do agendamento.
 * dados: { nome, whatsapp } — começam nos campos. onSalvar(dados): tocou em "Salvar alterações".
 * Para os campos voltarem aos dados salvos a cada abertura, mude a key ao abrir.
 */
export function MeusDadosSheet({ open, onClose, dados, onSalvar }) {
  const [nome, setNome] = useState(dados.nome);
  const [whatsapp, setWhatsapp] = useState(dados.whatsapp);

  const salvar = (e) => {
    e.preventDefault();
    if (!validarFormulario(e.currentTarget)) return;
    onSalvar({ nome, whatsapp });
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Meus dados"
      description="O Rafa usa esses dados para falar com você sobre este horário."
    >
      <form onSubmit={salvar} noValidate className="meus-dados-formulario">
        <TextField
          label="Seu nome"
          {...REGRA.texto}
          required
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <TextField
          label="WhatsApp"
          {...REGRA.whatsapp}
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
        />
        <div className="meus-dados-bloco">
          <Button type="submit" className="meus-dados-botao">
            Salvar alterações
          </Button>
          {/* Apaga o nome e o WhatsApp guardados no "Lembrar meus dados neste celular". */}
          <button
            type="button"
            onClick={() => {
              apagarDadosDoCelular();
              avisar("Seus dados foram apagados deste celular");
              onClose();
            }}
            className="meus-dados-botao-2"
          >
            Apagar meus dados deste celular
          </button>
        </div>
      </form>
    </BottomSheet>
  );
}
