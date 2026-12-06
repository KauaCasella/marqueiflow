// "+ Novo cliente" do cabeçalho de Clientes (Figma 11 · Clientes): abre o P10 e, em
// "Salvar e agendar", segue para o P2 · Novo agendamento.
import { useState } from "react";
import { NovoAgendamentoSheet } from "@/presentation/components/agenda/NovoAgendamentoSheet";
import { avisar } from "@/presentation/utils/avisos";
import maisIcon from "@/presentation/assets/icons/mais-16-branco.svg";
import { NovoClienteSheet } from "./ClienteSheets";

export function BotaoNovoCliente() {
  const [aberto, setAberto] = useState(false);
  const [agendando, setAgendando] = useState(false);
  // Muda a cada abertura para o formulário começar vazio.
  const [vez, setVez] = useState(0);

  const abrir = () => {
    setVez((v) => v + 1);
    setAberto(true);
  };

  return (
    <>
      <button type="button" className="clientes-botao-2 clientes-botao-novo" onClick={abrir}>
        <img src={maisIcon} alt="" width={16} height={16} />
        Novo cliente
      </button>

      <NovoClienteSheet
        key={vez}
        open={aberto}
        onClose={() => setAberto(false)}
        onSalvar={() => {
          setAberto(false);
          avisar("Cliente salvo");
        }}
        onSalvarEAgendar={() => {
          setAberto(false);
          avisar("Cliente salvo");
          setAgendando(true);
        }}
      />
      <NovoAgendamentoSheet open={agendando} onClose={() => setAgendando(false)} />
    </>
  );
}
