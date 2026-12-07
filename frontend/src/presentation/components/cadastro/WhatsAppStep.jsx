// ONB — Cadastro 7/8: mensagens no WhatsApp (opcional para ler; nada a conectar). Só a tela.
// Decisão de 7/12/2026 (docs/decisoes-de-produto.md): as mensagens saem do WhatsApp do próprio
// profissional pelo link wa.me. Esta etapa só explica como funciona e mostra o que fica pronto.
import { useNavigate } from "react-router";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { MENSAGENS } from "@/presentation/components/whatsapp/whatsappExemplo";
import checkVerde from "@/presentation/assets/icons/check-14-verde.svg";
import conversaVerde from "@/presentation/assets/icons/conversa-18-verde.svg";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";

export function WhatsAppStep() {
  const navigate = useNavigate();

  return (
    <CadastroLayout
      passo={7}
      selo="Sem custo · nada para conectar"
      title="Mensagens no seu WhatsApp"
      description="O MarqueiFlow escreve as mensagens para você. Na aba WhatsApp, é só tocar em Enviar e ela abre pronta na conversa do cliente."
      onSubmit={() => navigate("/cadastro/8")}
      onBack={() => navigate("/cadastro/6")}
    >
      <div className="whatsapp-step-numero">
        <span className="whatsapp-step-icone whatsapp-step-icone-conectado" aria-hidden="true">
          <img src={conversaVerde} alt="" width={18} height={18} />
        </span>
        <div className="whatsapp-step-numero-texto">
          <p className="whatsapp-step-rotulo">Sai do WhatsApp do negócio</p>
          {/* TODO(ONB-07): o número que a pessoa informou no passo do negócio. */}
          <p className="whatsapp-step-telefone">(19) 9 8123-4567</p>
        </div>
      </div>
      <ListGroup className="mov-lista">
        {MENSAGENS.map((m) => (
          <div key={m.id} className="whatsapp-step-mensagem">
            <span className="whatsapp-step-check" aria-hidden="true">
              <img src={checkVerde} alt="" width={14} height={14} />
            </span>
            <div>
              <p className="whatsapp-step-mensagem-titulo">{m.titulo}</p>
              <p className="whatsapp-step-mensagem-quando">{m.quando}</p>
            </div>
          </div>
        ))}
      </ListGroup>
      <CadastroNota>
        Você muda os textos depois, na aba WhatsApp. Envio automático, sem precisar tocar, vai
        chegar num plano pago.
      </CadastroNota>
    </CadastroLayout>
  );
}
