// 17g — WhatsApp · Gerenciar extra (/painel/whatsapp/extra). Só a tela; dados de exemplo do Figma.
// O extra é o envio pelo número do marqueiflow (quem usa o próprio número não paga nada).
// "Cancelar extra" abre o P17.
import { useState } from "react";
import { useNavigate } from "react-router";
import { TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { CancelarExtraSheet } from "@/presentation/components/whatsapp/FolhasWhatsApp";
import { AvisoWhatsApp, Selo } from "@/presentation/components/whatsapp/PartesWhatsApp";
import {
  FATURAS,
  PRECO_EXTRA,
  USO_DO_MES,
} from "@/presentation/components/whatsapp/whatsappExemplo";
import { avisar } from "@/presentation/utils/avisos";
import { cn } from "@/presentation/utils/cn";
import documentoIcon from "@/presentation/assets/icons/documento-20.svg";
import infoIcon from "@/presentation/assets/icons/info-18-cinza.svg";

export default function WhatsAppExtraPage() {
  const navigate = useNavigate();
  const [cancelando, setCancelando] = useState(false);
  // TODO(WA-04): trocar a forma de pagamento quando o pagamento do extra existir no back-end.
  const trocarPagamento = () => {};

  return (
    <TelaAjustes
      titulo="Gerenciar extra"
      voltarPara="/painel/whatsapp?estado=conectado"
      aba="whatsapp"
      botao={{
        label: "Trocar forma de pagamento",
        variant: "secundario",
        onClick: trocarPagamento,
      }}
      secundario={{ label: "Cancelar extra", onClick: () => setCancelando(true) }}
    >
      <section className="whatsapp-plano">
        <div className="whatsapp-plano-topo">
          <p className="whatsapp-plano-nome">Número do marqueiflow</p>
          <Selo>ATIVO</Selo>
        </div>
        <p className="whatsapp-plano-valor">
          <span className="whatsapp-plano-numero">{PRECO_EXTRA}</span>
          <span className="whatsapp-plano-mes">/mês</span>
        </p>
        <div className="whatsapp-divisoria" />
        <p className="whatsapp-plano-linha">
          <span className="whatsapp-plano-rotulo">Próxima cobrança</span>
          <span className="whatsapp-plano-dado">04/01/2027</span>
        </p>
        <p className="whatsapp-plano-linha">
          <span className="whatsapp-plano-rotulo">Forma de pagamento</span>
          <span className="whatsapp-plano-dado">Cartão •••• 4242</span>
          <button type="button" className="whatsapp-link" onClick={trocarPagamento}>
            Trocar
          </button>
        </p>
      </section>

      <h2 className="whatsapp-secao">Neste mês</h2>
      <div className="whatsapp-uso mov-lista">
        {USO_DO_MES.map((u) => (
          <div key={u.rotulo} className="whatsapp-uso-item">
            <p className={cn("whatsapp-uso-valor", u.destaque && "whatsapp-uso-valor-verde")}>
              {u.valor}
            </p>
            <p className="whatsapp-uso-rotulo">{u.rotulo}</p>
          </div>
        ))}
      </div>

      <h2 className="whatsapp-secao">Faturas</h2>
      <ul className="whatsapp-faturas">
        {FATURAS.map((f) => (
          <li key={f.mes} className="whatsapp-fatura">
            <img src={documentoIcon} alt="" width={20} height={20} />
            <div className="whatsapp-fatura-texto">
              <p className="whatsapp-fatura-mes">{f.mes}</p>
              <p className="whatsapp-fatura-valor">{f.valor}</p>
            </div>
            <Selo tom={f.paga ? "verde" : "cinza"}>{f.situacao}</Selo>
          </li>
        ))}
      </ul>

      <AvisoWhatsApp icone={infoIcon}>
        Se cancelar, as mensagens deixam de sair do número do marqueiflow no fim do período pago.
        Você pode conectar o seu próprio WhatsApp, de graça.
      </AvisoWhatsApp>

      {/* TODO(WA-04): cancelar de verdade quando o back-end existir. */}
      <CancelarExtraSheet
        open={cancelando}
        onClose={() => setCancelando(false)}
        onConfirmar={() => {
          setCancelando(false);
          navigate("/painel/whatsapp");
          avisar("Extra cancelado");
        }}
      />
    </TelaAjustes>
  );
}
