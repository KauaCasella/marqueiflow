// P16 — Desconectar WhatsApp e P17 — Cancelar extra do WhatsApp (Figma · Modais). Só a tela.
// O extra pago é só o número do marqueiflow; pelo número do negócio não há cobrança.
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import { useCarregando } from "@/presentation/hooks/useCarregando";
import infoIcon from "@/presentation/assets/icons/info-18-cinza.svg";
import fecharVermelho from "@/presentation/assets/icons/fechar-16-vermelho.svg";
import checksBranco from "@/presentation/assets/icons/check-duplo-14-branco.svg";
import { AvisoWhatsApp } from "./PartesWhatsApp";

/** Botão principal (com "carregando") e o Voltar embaixo. */
function Acoes({ confirmar, voltar, onConfirmar, onClose }) {
  const [carregando, executar] = useCarregando();
  return (
    <div className="whatsapp-folha-acoes">
      <Button
        className="whatsapp-folha-botao"
        carregando={carregando}
        onClick={() => executar(onConfirmar)}
      >
        {confirmar}
      </Button>
      <Button variant="secundario" className="whatsapp-folha-botao" onClick={onClose}>
        {voltar}
      </Button>
    </div>
  );
}

/** P16: confirma antes de desconectar o número. */
export function DesconectarSheet({ open, onClose, onConfirmar }) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Desconectar o WhatsApp?"
      description="As confirmações e os lembretes param de sair. Seus clientes continuam agendando pelo link."
    >
      <AvisoWhatsApp icone={infoIcon}>
        Usando o seu número não há cobrança. Para voltar a enviar, é só conectar de novo.
      </AvisoWhatsApp>
      <Acoes confirmar="Desconectar" voltar="Voltar" onConfirmar={onConfirmar} onClose={onClose} />
    </BottomSheet>
  );
}

const PERDE = [
  "Confirmação automática dos agendamentos",
  "Pedido de confirmação e lembretes",
  "Avisos de alteração e cancelamento",
];

const MOTIVOS = [
  { value: "caro", label: "Está caro" },
  { value: "nao-usei", label: "Não usei" },
  { value: "sem-resposta", label: "Clientes não respondem" },
  { value: "outro", label: "Outro" },
];

/** P17: mostra o que para de funcionar e pergunta o motivo (opcional). */
export function CancelarExtraSheet({ open, onClose, onConfirmar }) {
  const [motivo, setMotivo] = useState(null);
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Cancelar o número do marqueiflow?"
      description="As mensagens deixam de sair do número do marqueiflow em 04/01/2027, no fim do período já pago. Você pode conectar o seu próprio WhatsApp, de graça."
    >
      <ul className="whatsapp-perde">
        {PERDE.map((item) => (
          <li key={item} className="whatsapp-perde-item">
            <img src={fecharVermelho} alt="" width={16} height={16} />
            {item}
          </li>
        ))}
      </ul>
      <fieldset className="grupo-escolha whatsapp-motivo">
        <legend className="grupo-escolha-rotulo">Por que você está cancelando? (opcional)</legend>
        <ChoiceChips
          label="Por que você está cancelando?"
          options={MOTIVOS}
          value={motivo}
          onChange={setMotivo}
          comCheck
          iconeCheck={checksBranco}
        />
      </fieldset>
      <Acoes
        confirmar="Cancelar extra"
        voltar="Manter o extra"
        onConfirmar={onConfirmar}
        onClose={onClose}
      />
    </BottomSheet>
  );
}
