// ONB — Cadastro 7/8: conectar o WhatsApp (opcional; grátis pelo número do negócio). Só a tela.
// /cadastro/7 mostra o QR para conectar; /cadastro/7?estado=conectado mostra o "WhatsApp conectado".
// O QR só aparece depois de aceitar o termo do WhatsApp.
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import {
  BloqueioAteAceitar,
  TermoWhatsApp,
} from "@/presentation/components/whatsapp/TermoWhatsApp";
import checkVerde from "@/presentation/assets/icons/check-14-verde.svg";
import conversaIcon from "@/presentation/assets/icons/conversa-18.svg";
import conversaVerde from "@/presentation/assets/icons/conversa-18-verde.svg";
import qrIlustrativo from "@/presentation/assets/images/qr-ilustrativo.svg";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";

const PASSOS_QR = [
  "Abra o WhatsApp no celular do negócio",
  "Toque em Aparelhos conectados",
  "Aponte a câmera para este código",
];

const MENSAGENS = [
  { titulo: "Confirmação do agendamento", quando: "Assim que o cliente marca" },
  { titulo: "Pedido de confirmação de presença", quando: "1 dia antes" },
  { titulo: "Lembrete do horário", quando: "2 horas antes" },
];

function NumeroDoNegocio({ conectado }) {
  return (
    <div className="whatsapp-step-numero">
      <span
        className={
          conectado
            ? "whatsapp-step-icone whatsapp-step-icone-conectado mov-sucesso"
            : "whatsapp-step-icone"
        }
        aria-hidden="true"
      >
        <img src={conectado ? conversaVerde : conversaIcon} alt="" width={18} height={18} />
      </span>
      <div className="whatsapp-step-numero-texto">
        <p className="whatsapp-step-rotulo">WhatsApp do negócio</p>
        <p className="whatsapp-step-telefone">(19) 9 8123-4567</p>
        <span
          className={
            conectado
              ? "whatsapp-step-estado whatsapp-step-estado-conectado"
              : "whatsapp-step-estado"
          }
        >
          <span
            className={conectado ? "whatsapp-step-ponto" : "whatsapp-step-ponto mov-aguardando"}
            aria-hidden="true"
          />
          {conectado ? "Conectado" : "Não conectado"}
        </span>
      </div>
    </div>
  );
}

export function WhatsAppStep() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const conectado = params.get("estado") === "conectado";
  const [aceito, setAceito] = useState(false);

  if (conectado) {
    return (
      <CadastroLayout
        passo={7}
        title="WhatsApp conectado"
        description="Pronto. A partir de agora, seus clientes recebem estas mensagens automaticamente:"
        onSubmit={() => navigate("/cadastro/8")}
        onBack={() => navigate("/cadastro/7")}
        acaoSecundaria={{ label: "Trocar número", onClick: () => navigate("/cadastro/7") }}
      >
        <NumeroDoNegocio conectado />
        <ListGroup className="mov-lista">
          {MENSAGENS.map((m) => (
            <div key={m.titulo} className="whatsapp-step-mensagem">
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
        <CadastroNota>Você muda os textos e os horários em Ajustes → WhatsApp.</CadastroNota>
      </CadastroLayout>
    );
  }

  return (
    <CadastroLayout
      passo={7}
      selo="Opcional · grátis com o seu número"
      title="Conecte seu WhatsApp"
      description="É por ele que saem as confirmações e lembretes para seus clientes."
      submitLabel="Já escaneei, verificar conexão"
      canSubmit={aceito}
      onSubmit={() => navigate("/cadastro/7?estado=conectado")}
      onBack={() => navigate("/cadastro/6")}
      acaoSecundaria={{ label: "Pular por enquanto", onClick: () => navigate("/cadastro/8") }}
    >
      <NumeroDoNegocio />
      <TermoWhatsApp aceito={aceito} onAceitar={setAceito} />
      <BloqueioAteAceitar aceito={aceito} oQue="QR code">
        <div className="whatsapp-step-qr">
          <img
            src={qrIlustrativo}
            alt="QR code para conectar o WhatsApp"
            width={132}
            height={132}
          />
          <ol className="whatsapp-step-passos">
            {PASSOS_QR.map((p, i) => (
              <li key={p} className="whatsapp-step-passo">
                <span className="whatsapp-step-passo-numero" aria-hidden="true">
                  {i + 1}
                </span>
                {p}
              </li>
            ))}
          </ol>
        </div>
      </BloqueioAteAceitar>
      <CadastroNota>
        Usando o seu número, não tem custo. Você pode conectar depois, na aba WhatsApp. Sem o
        WhatsApp conectado, os clientes ainda conseguem agendar, mas não recebem lembretes
        automáticos.
      </CadastroNota>
    </CadastroLayout>
  );
}
