// 13g — Ajustes › Indique e ganhe (só a tela; dados de exemplo do Figma).
// Copiar e os atalhos abrem o app com a mensagem pronta; o botão de baixo abre o 13i.
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ConviteSheet } from "@/presentation/components/ajustes/ConviteSheet";
import { TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import {
  CODIGO_CONVITE,
  INDICACOES,
  LINK_CONVITE,
  MENSAGEM_CONVITE,
  NUMEROS,
  PROGRESSO,
  copiarTexto,
} from "@/presentation/components/ajustes/indiqueExemplo";
import { Toast } from "@/presentation/components/ui/Toast";
import { cn } from "@/presentation/utils/cn";
import { NumeroAnimado } from "@/presentation/components/ui/NumeroAnimado";
import presenteIcon from "@/presentation/assets/icons/presente-22-branco.svg";
import linkIcon from "@/presentation/assets/icons/link-18.svg";
import copiarBrancoIcon from "@/presentation/assets/icons/copiar-14-branco.svg";
import copiarLaranjaIcon from "@/presentation/assets/icons/copiar-14-laranja.svg";
import chatIcon from "@/presentation/assets/icons/chat-24-verde.svg";
import instagramIcon from "@/presentation/assets/icons/instagram-24.svg";
import emailIcon from "@/presentation/assets/icons/email-24.svg";
import maisIcon from "@/presentation/assets/icons/mais-opcoes-24.svg";
import setaIcon from "@/presentation/assets/icons/seta-direita-14-laranja.svg";

export default function IndiquePage() {
  const [compartilhando, setCompartilhando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const fecharAviso = useCallback(() => setAviso(null), []);

  const copiar = async (texto, mensagem) => {
    await copiarTexto(texto);
    setAviso(mensagem);
  };
  // O botão Copiar do link vira "Copiado ✓" (fundo verde) por 2 s.
  const [linkCopiado, marcarCopiado] = useState(false);
  const timerCopiado = useRef(null);
  useEffect(() => () => clearTimeout(timerCopiado.current), []);
  const copiarLink = () => {
    copiar(`https://${LINK_CONVITE}`, "Link copiado");
    marcarCopiado(true);
    clearTimeout(timerCopiado.current);
    timerCopiado.current = setTimeout(() => marcarCopiado(false), 2000);
  };
  const texto = encodeURIComponent(MENSAGEM_CONVITE);

  const ATALHOS = [
    {
      id: "whatsapp",
      label: "WhatsApp",
      icone: chatIcon,
      destaque: true,
      onClick: () => window.open(`https://wa.me/?text=${texto}`, "_blank", "noopener"),
    },
    {
      id: "instagram",
      label: "Instagram",
      icone: instagramIcon,
      onClick: () => copiar(MENSAGEM_CONVITE, "Mensagem copiada para colar no Instagram"),
    },
    {
      id: "email",
      label: "E-mail",
      icone: emailIcon,
      onClick: () =>
        window.open(
          `mailto:?subject=${encodeURIComponent("Convite do marqueiflow")}&body=${texto}`,
        ),
    },
    {
      id: "mais",
      label: "Mais",
      icone: maisIcon,
      onClick: () =>
        navigator.share
          ? navigator.share({ text: MENSAGEM_CONVITE }).catch(() => {})
          : setCompartilhando(true),
    },
  ];

  return (
    <>
      <TelaAjustes
        titulo="Indique e ganhe"
        botao={{ label: "Compartilhar meu link", onClick: () => setCompartilhando(true) }}
      >
        <section className="indique-campanha">
          <div className="indique-campanha-topo">
            <span className="indique-selo">CAMPANHA DE DEZEMBRO</span>
            <span className="indique-campanha-icone" aria-hidden="true">
              <img src={presenteIcon} alt="" width={22} height={22} />
            </span>
          </div>
          <h2 className="indique-campanha-titulo">
            Ganhe 1 mês grátis para cada amigo que assinar
          </h2>
          <p className="indique-campanha-texto">
            Seu amigo também ganha 7 dias extras de teste. Válida até 31/12/2026.
          </p>
        </section>

        <section className="indique-cartao indique-link-cartao">
          <p className="indique-link-rotulo">Seu link de indicação</p>
          <div className="indique-link">
            <img src={linkIcon} alt="" width={18} height={18} />
            <span className="indique-link-texto">{LINK_CONVITE}</span>
            <button
              type="button"
              onClick={copiarLink}
              className="indique-copiar"
              data-copiado={linkCopiado || undefined}
            >
              <img src={copiarBrancoIcon} alt="" width={14} height={14} />
              <span key={String(linkCopiado)} className="troca-suave">
                {linkCopiado ? "Copiado ✓" : "Copiar"}
              </span>
            </button>
          </div>
          <div className="indique-codigo-linha">
            ou use o código
            <button
              type="button"
              onClick={() => copiar(CODIGO_CONVITE, "Código copiado")}
              aria-label={`Copiar o código ${CODIGO_CONVITE}`}
              className="indique-codigo"
            >
              {CODIGO_CONVITE}
              <img src={copiarLaranjaIcon} alt="" width={14} height={14} />
            </button>
          </div>
        </section>

        <div className="indique-atalhos">
          {ATALHOS.map((a) => (
            <button key={a.id} type="button" onClick={a.onClick} className="convite-destino">
              <span
                className={cn(
                  "convite-destino-icone indique-atalho-icone",
                  a.destaque && "convite-destino-destaque",
                )}
              >
                <img src={a.icone} alt="" width={24} height={24} />
              </span>
              {a.label}
            </button>
          ))}
        </div>

        <section className="indique-cartao indique-passos">
          <h2 className="indique-cartao-titulo">Como funciona</h2>
          <ol className="indique-passos-lista">
            <li>
              <span className="indique-passo-numero">1</span>
              <span>Envie seu link ou código para quem tem um negócio</span>
            </li>
            <li>
              <span className="indique-passo-numero">2</span>
              <span>
                Seu amigo cria a conta e <strong>assina um plano</strong>
              </span>
            </li>
            <li>
              <span className="indique-passo-numero">3</span>
              <span>
                Você ganha <strong>1 mês grátis</strong> quando ele pagar a 1ª mensalidade
              </span>
            </li>
          </ol>
        </section>

        <h2 className="indique-secao-titulo">Suas indicações</h2>
        <section className="indique-cartao indique-indicacoes" aria-label="Suas indicações">
          <dl className="indique-numeros">
            {NUMEROS.map((n) => (
              <div key={n.id} className="indique-numero">
                <dt className="indique-numero-rotulo">{n.rotulo}</dt>
                <dd className={cn("indique-numero-valor", n.destaque && "indique-numero-ganho")}>
                  <NumeroAnimado texto={String(n.valor)} />
                </dd>
              </div>
            ))}
          </dl>

          <div className="indique-progresso">
            <p className="indique-progresso-legenda">
              <span>{PROGRESSO.texto}</span>
              <strong>{PROGRESSO.porcento}%</strong>
            </p>
            <div
              className="indique-progresso-barra"
              role="progressbar"
              aria-label={PROGRESSO.texto}
              aria-valuenow={PROGRESSO.porcento}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: `${PROGRESSO.porcento}%` }} />
            </div>
          </div>

          <ul className="indique-lista mov-lista">
            {INDICACOES.map((i) => (
              <li key={i.id} className="indique-item">
                <span className="indique-avatar" aria-hidden="true">
                  {i.iniciais}
                </span>
                <span className="indique-item-texto">
                  <span className="indique-item-nome">{i.nome}</span>
                  <span className="indique-item-detalhe">{i.detalhe}</span>
                </span>
                <span className={cn("indique-status", `indique-status-${i.tom}`)}>{i.status}</span>
              </li>
            ))}
          </ul>
        </section>

        <Link to="/painel/ajustes/indique/regras" className="indique-regras-link">
          Ver regras da campanha
          <img src={setaIcon} alt="" width={14} height={14} />
        </Link>
      </TelaAjustes>

      <ConviteSheet open={compartilhando} onClose={() => setCompartilhando(false)} />
      <Toast aberto={aviso !== null} onFechar={fecharAviso}>
        {aviso}
      </Toast>
    </>
  );
}
