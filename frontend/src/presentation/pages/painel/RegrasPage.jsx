// 13h — Ajustes › Indique e ganhe › Regras da indicação (só a tela; texto do Figma).
import { useState } from "react";
import { ConviteSheet } from "@/presentation/components/ajustes/ConviteSheet";
import { TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import calendarioIcon from "@/presentation/assets/icons/calendario-18-laranja.svg";
import pessoasIcon from "@/presentation/assets/icons/pessoas-18.svg";
import carteiraIcon from "@/presentation/assets/icons/carteira-18.svg";
import presenteIcon from "@/presentation/assets/icons/presente-18.svg";
import calendarioRegraIcon from "@/presentation/assets/icons/calendario-18-regra.svg";
import limiteIcon from "@/presentation/assets/icons/limite-18.svg";
import desfazerIcon from "@/presentation/assets/icons/desfazer-18.svg";
import escudoIcon from "@/presentation/assets/icons/escudo-18.svg";

const REGRAS = [
  {
    id: "quem",
    icone: pessoasIcon,
    titulo: "Quem pode ser indicado",
    texto:
      "Negócios que ainda não têm conta no marqueiflow. Autoindicação e contas duplicadas não valem.",
  },
  {
    id: "quando",
    icone: carteiraIcon,
    titulo: "Quando você ganha",
    texto: (
      <>
        Depois que seu amigo pagar a <strong>1ª mensalidade</strong> de qualquer plano. O período de
        teste não conta.
      </>
    ),
  },
  {
    id: "quanto",
    icone: presenteIcon,
    titulo: "Quanto você ganha",
    texto: (
      <>
        <strong>Até 1 mês grátis por indicação</strong>, conforme a campanha do momento. Em algumas
        campanhas o prêmio pode ser menor, como 15 dias.
      </>
    ),
  },
  {
    id: "uso",
    icone: calendarioRegraIcon,
    titulo: "Como o prêmio é usado",
    texto:
      "O mês grátis é descontado na sua próxima fatura. Se tiver mais de um, eles são usados em sequência.",
  },
  {
    id: "limite",
    icone: limiteIcon,
    titulo: "Limite",
    texto: (
      <>
        Até <strong>12 meses grátis</strong> acumulados por ano.
      </>
    ),
  },
  {
    id: "cancelamentos",
    icone: desfazerIcon,
    titulo: "Cancelamentos",
    texto: "Se o amigo pedir reembolso da 1ª mensalidade, o prêmio daquela indicação é cancelado.",
  },
  {
    id: "mudancas",
    icone: escudoIcon,
    titulo: "Mudanças na campanha",
    texto:
      "As regras podem mudar. Cada indicação segue a regra que valia no dia em que o amigo assinou.",
  },
];

export default function RegrasPage() {
  const [compartilhando, setCompartilhando] = useState(false);

  return (
    <>
      <TelaAjustes
        titulo="Regras da indicação"
        voltarPara="/painel/ajustes/indique"
        botao={{ label: "Compartilhar meu link", onClick: () => setCompartilhando(true) }}
      >
        <p className="regras-periodo">
          <img src={calendarioIcon} alt="" width={18} height={18} />
          <span>
            <strong>Campanha de dezembro</strong> · de 01/12 a 31/12/2026
          </span>
        </p>

        <ul className="regras-lista mov-lista">
          {REGRAS.map((r) => (
            <li key={r.id} className="regras-item">
              <span className="regras-icone" aria-hidden="true">
                <img src={r.icone} alt="" width={18} height={18} />
              </span>
              <span className="regras-texto">
                <span className="regras-titulo">{r.titulo}</span>
                <span className="regras-detalhe">{r.texto}</span>
              </span>
            </li>
          ))}
        </ul>

        <p className="regras-nota">
          Dúvidas sobre um prêmio? Fale com o suporte em Ajustes › Ajuda.
        </p>
      </TelaAjustes>

      <ConviteSheet open={compartilhando} onClose={() => setCompartilhando(false)} />
    </>
  );
}
