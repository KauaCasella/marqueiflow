// CLT — Modais P10 · Novo cliente e P14 · Editar cliente (Figma · Modais). Só a tela:
// os campos guardam o que é digitado, mas nada é salvo de verdade.
// TODO(CLT): salvar, editar e excluir o cliente quando o back-end existir.
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { TextField } from "@/presentation/components/ui/TextField";
import { validarFormulario } from "@/presentation/utils/validarFormulario";
import { REGRA } from "@/presentation/utils/regrasDeCampo";

/** Nome, WhatsApp, Aniversário e Anotação — os mesmos nos dois modais. */
function CamposCliente({ dados, onChange }) {
  const mudar = (campo) => (e) => onChange({ ...dados, [campo]: e.target.value });
  return (
    <>
      <TextField
        label="Nome"
        {...REGRA.texto}
        required
        autoComplete="off"
        placeholder="Ana Ribeiro"
        value={dados.nome}
        onChange={mudar("nome")}
      />
      <TextField
        label="WhatsApp"
        {...REGRA.whatsapp}
        required
        type="tel"
        inputMode="tel"
        autoComplete="off"
        placeholder="(19) 9 9123-4567"
        value={dados.whatsapp}
        onChange={mudar("whatsapp")}
        hint="Usado para confirmações e lembretes."
      />
      <TextField
        label="Aniversário (opcional)"
        {...REGRA.aniversario}
        inputMode="numeric"
        placeholder="dd/mm"
        value={dados.aniversario}
        onChange={mudar("aniversario")}
      />
      <TextField
        label="Anotação (opcional)"
        placeholder="Ex.: prefere horários depois das 18h"
        value={dados.anotacao}
        onChange={mudar("anotacao")}
      />
    </>
  );
}

const VAZIO = { nome: "", whatsapp: "", aniversario: "", anotacao: "" };

/**
 * P10 · Novo cliente. onSalvar(dados): "Salvar cliente".
 * onSalvarEAgendar(dados): "Salvar e agendar" (ex.: abre o Novo agendamento em seguida).
 * Para os campos começarem vazios a cada abertura, mude a key ao abrir.
 */
export function NovoClienteSheet({ open, onClose, onSalvar, onSalvarEAgendar }) {
  const [dados, setDados] = useState(VAZIO);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Novo cliente"
      description="Fica salvo na sua lista de clientes."
    >
      <form
        noValidate
        className="cliente-folha-formulario"
        onSubmit={(e) => {
          e.preventDefault();
          if (!validarFormulario(e.currentTarget)) return;
          onSalvar(dados);
        }}
      >
        <CamposCliente dados={dados} onChange={setDados} />
        <div className="cliente-folha-acoes">
          <Button type="submit" className="cliente-folha-botao">
            Salvar cliente
          </Button>
          <Button
            variant="secundario"
            className="cliente-folha-botao"
            onClick={(e) => {
              if (!validarFormulario(e.currentTarget.form)) return;
              onSalvarEAgendar(dados);
            }}
          >
            Salvar e agendar
          </Button>
        </div>
      </form>
    </BottomSheet>
  );
}

/**
 * P14 · Editar cliente. cliente: { nome, whatsapp, aniversario, anotacao, desde }.
 * onSalvar(dados): "Salvar alterações". onExcluir(): "Excluir cliente".
 * Para os campos voltarem aos dados do cliente a cada abertura, mude a key ao abrir.
 */
export function EditarClienteSheet({ open, onClose, cliente, onSalvar, onExcluir }) {
  const [dados, setDados] = useState({
    nome: cliente.nome,
    whatsapp: cliente.whatsapp,
    aniversario: cliente.aniversario ?? "",
    anotacao: cliente.anotacao ?? "",
  });

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Editar cliente"
      description={`${cliente.nome} · cliente desde ${cliente.desde}`}
    >
      <form
        noValidate
        className="cliente-folha-formulario"
        onSubmit={(e) => {
          e.preventDefault();
          if (!validarFormulario(e.currentTarget)) return;
          onSalvar(dados);
        }}
      >
        <CamposCliente dados={dados} onChange={setDados} />
        <div className="cliente-folha-acoes cliente-folha-acoes-editar">
          <Button type="submit" className="cliente-folha-botao">
            Salvar alterações
          </Button>
          <button type="button" className="cliente-folha-excluir" onClick={onExcluir}>
            Excluir cliente
          </button>
        </div>
      </form>
    </BottomSheet>
  );
}
