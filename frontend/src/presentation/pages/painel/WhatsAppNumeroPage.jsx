// 17d — WhatsApp · Escolher número (passo 1 de 2). Só a tela: "Do número do marqueiflow" ainda
// não existe (EM BREVE), então a escolha fica no número do negócio.
import { useNavigate } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { Button } from "@/presentation/components/ui/Button";
import {
  AvisoWhatsApp,
  Selo,
  TopoWhatsApp,
} from "@/presentation/components/whatsapp/PartesWhatsApp";
import { NEGOCIO, PRECO_EXTRA } from "@/presentation/components/whatsapp/whatsappExemplo";
import { cn } from "@/presentation/utils/cn";
import celularIcon from "@/presentation/assets/icons/celular-20.svg";
import lojaIcon from "@/presentation/assets/icons/loja-20.svg";
import radioLigado from "@/presentation/assets/icons/radio-ligado.svg";
import radioDesligado from "@/presentation/assets/icons/radio-desligado.svg";
import checkVerde from "@/presentation/assets/icons/check-14-verde-fino.svg";
import checkCinza from "@/presentation/assets/icons/check-14-cinza.svg";
import ajudaIcon from "@/presentation/assets/icons/ajuda-18.svg";

const OPCOES = [
  {
    id: "meu",
    titulo: "Do meu número",
    icone: celularIcon,
    selo: <Selo>RECOMENDADO</Selo>,
    avatar: NEGOCIO.iniciais,
    clienteVe: `${NEGOCIO.nome} · (19) 98123-4567`,
    itens: [
      "Grátis, sem limite de mensagens",
      "O cliente responde direto para você",
      "Usa o WhatsApp que você já tem",
    ],
  },
  {
    id: "marqueiflow",
    titulo: "Do número do marqueiflow",
    icone: lojaIcon,
    selo: <Selo tom="cinza">EM BREVE</Selo>,
    avatar: "m.",
    clienteVe: "marqueiflow",
    aviso: "Não é o seu número.",
    itens: [
      `Extra de ${PRECO_EXTRA}/mês`,
      "Respostas do cliente chegam como notificação no marqueiflow",
      "Para quem não quer usar o próprio WhatsApp",
    ],
    emBreve: true,
  },
];

export default function WhatsAppNumeroPage() {
  const navigate = useNavigate();

  return (
    <PainelLayout aba="whatsapp" className="whatsapp-painel-layout">
      <TopoWhatsApp voltarPara="/painel/whatsapp" />

      <div className="whatsapp-cabecalho">
        <p className="whatsapp-passo-de">PASSO 1 DE 2</p>
        <h2 className="whatsapp-cabecalho-titulo">
          Seus clientes recebem as mensagens de qual número?
        </h2>
        <p className="whatsapp-cabecalho-texto">Confirmações e lembretes dos agendamentos.</p>
      </div>

      <div
        role="radiogroup"
        aria-label="Número que envia as mensagens"
        className="whatsapp-numeros"
      >
        {OPCOES.map((o) => (
          <div
            key={o.id}
            role="radio"
            aria-checked={!o.emBreve}
            aria-disabled={o.emBreve || undefined}
            className={cn(
              "whatsapp-numero",
              o.emBreve ? "whatsapp-numero-em-breve" : "whatsapp-numero-ativo",
            )}
          >
            <div className="whatsapp-numero-topo">
              <span className="whatsapp-numero-icone" aria-hidden="true">
                <img src={o.icone} alt="" width={20} height={20} />
              </span>
              <div className="whatsapp-numero-titulo">
                <p className="whatsapp-numero-nome">{o.titulo}</p>
                {o.selo}
              </div>
              <img src={o.emBreve ? radioDesligado : radioLigado} alt="" width={20} height={20} />
            </div>
            <div
              className={cn(
                "whatsapp-numero-cliente",
                o.emBreve && "whatsapp-numero-cliente-laranja",
              )}
            >
              <span className="whatsapp-numero-avatar" aria-hidden="true">
                {o.avatar}
              </span>
              <div className="whatsapp-numero-cliente-info">
                <p className="whatsapp-numero-cliente-rotulo">Seu cliente vê</p>
                <p className="whatsapp-numero-cliente-nome">{o.clienteVe}</p>
              </div>
            </div>
            {o.aviso && <p className="whatsapp-numero-aviso">{o.aviso}</p>}
            <ul className="whatsapp-numero-itens">
              {o.itens.map((item) => (
                <li key={item} className="whatsapp-numero-item">
                  <img src={o.emBreve ? checkCinza : checkVerde} alt="" width={14} height={14} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <AvisoWhatsApp icone={ajudaIcon}>
        Você pode trocar de número depois, em <strong>WhatsApp › Trocar número</strong>.
      </AvisoWhatsApp>

      <div className="whatsapp-rodape">
        <Button className="whatsapp-botao" onClick={() => navigate("/painel/whatsapp/conectar")}>
          Continuar
        </Button>
      </div>
    </PainelLayout>
  );
}
