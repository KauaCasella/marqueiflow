// Aba WhatsApp do painel (Figma · 5 · WhatsApp). Só a tela; o estado vem da URL:
//   /painel/whatsapp                       → 17a ainda não conectou (Visão geral)
//   /painel/whatsapp?aba=tutorial          → 17f tutorial
//   /painel/whatsapp?estado=conectado      → 17 número conectado (P16 Desconectar abre por cima)
//   /painel/whatsapp?estado=desconectado   → 17b já conectou antes, agora desconectado
// Pelo número do próprio negócio as automações são grátis; o extra pago é só para o número do
// marqueiflow (ainda "em breve").
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { Button } from "@/presentation/components/ui/Button";
import { SegmentedControl } from "@/presentation/components/ui/SegmentedControl";
import { ApresentacaoExtra } from "@/presentation/components/whatsapp/ApresentacaoExtra";
import { DesconectarSheet } from "@/presentation/components/whatsapp/FolhasWhatsApp";
import {
  AvisoWhatsApp,
  CartaoConexao,
  FaixaExtraAtivo,
  ListaAutomacoes,
  TopoWhatsApp,
} from "@/presentation/components/whatsapp/PartesWhatsApp";
import { TutorialWhatsApp } from "@/presentation/components/whatsapp/TutorialWhatsApp";
import { MENSAGENS } from "@/presentation/components/whatsapp/whatsappExemplo";
import { avisar } from "@/presentation/utils/avisos";
import cadeadoIcon from "@/presentation/assets/icons/cadeado-16.svg";

const ABAS = [
  { value: "visao", label: "Visão geral" },
  { value: "tutorial", label: "Tutorial" },
];

const TODAS_LIGADAS = Object.fromEntries(MENSAGENS.map((m) => [m.id, true]));

/** 17 e 17b: o WhatsApp já foi configurado; muda só se o número está conectado. */
function Configurado({ conectado }) {
  const navigate = useNavigate();
  const [ativas, setAtivas] = useState(TODAS_LIGADAS);
  const [desconectando, setDesconectando] = useState(false);

  return (
    <>
      <p className="whatsapp-descricao">
        {conectado
          ? "As mensagens saem do seu número. Os clientes respondem direto para você."
          : "Conecte o WhatsApp do negócio para enviar confirmações e lembretes automáticos."}
      </p>
      <FaixaExtraAtivo />
      <CartaoConexao
        conectado={conectado}
        onTrocar={() => navigate("/painel/whatsapp/numero")}
        onDesconectar={() => setDesconectando(true)}
      />
      {!conectado && (
        <AvisoWhatsApp icone={cadeadoIcon} tamanho={16} centro>
          Conecte o WhatsApp para ativar as mensagens automáticas.
        </AvisoWhatsApp>
      )}
      <h2 className="whatsapp-secao">Mensagens automáticas</h2>
      <ListaAutomacoes
        ativas={ativas}
        bloqueada={!conectado}
        onTrocar={(id, ligada) => setAtivas((a) => ({ ...a, [id]: ligada }))}
      />
      {conectado ? (
        <p className="whatsapp-descricao">
          Toque em “Editar” para mudar o texto e a hora de cada mensagem.
        </p>
      ) : (
        <div className="whatsapp-rodape">
          <Button className="whatsapp-botao" onClick={() => navigate("/painel/whatsapp/conectar")}>
            Conectar WhatsApp
          </Button>
        </div>
      )}

      {/* TODO(WA-02): desconectar de verdade quando o back-end existir. */}
      <DesconectarSheet
        open={desconectando}
        onClose={() => setDesconectando(false)}
        onConfirmar={() => {
          setDesconectando(false);
          navigate("/painel/whatsapp?estado=desconectado");
          avisar("WhatsApp desconectado");
        }}
      />
    </>
  );
}

/** 17a e 17f: o WhatsApp ainda não foi conectado; abas Visão geral e Tutorial. */
function NaoConectado() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const aba = params.get("aba") === "tutorial" ? "tutorial" : "visao";
  const trocarAba = (nova) => setParams(nova === "tutorial" ? { aba: "tutorial" } : {});
  const comecar = () => navigate("/painel/whatsapp/numero");

  return (
    <>
      <SegmentedControl
        label="Seções do WhatsApp"
        options={ABAS}
        value={aba}
        onChange={trocarAba}
        className="segmentado-papel whatsapp-abas"
      />

      {aba === "visao" ? <ApresentacaoExtra /> : <TutorialWhatsApp />}

      <div className="whatsapp-rodape">
        {aba === "visao" ? (
          <>
            <Button className="whatsapp-botao" onClick={comecar}>
              Conectar meu WhatsApp
            </Button>
            <Button
              variant="texto"
              className="whatsapp-botao"
              onClick={() => trocarAba("tutorial")}
            >
              Ver tutorial
            </Button>
          </>
        ) : (
          <>
            <Button className="whatsapp-botao" onClick={comecar}>
              Conectar agora
            </Button>
            <Button
              as="a"
              variant="texto"
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-botao"
            >
              Falar com o suporte
            </Button>
          </>
        )}
      </div>
    </>
  );
}

export default function WhatsAppPage() {
  const [params] = useSearchParams();
  const estado = params.get("estado");

  return (
    <PainelLayout aba="whatsapp" className="whatsapp-painel-layout">
      <TopoWhatsApp />
      {estado === "conectado" || estado === "desconectado" ? (
        <Configurado key={estado} conectado={estado === "conectado"} />
      ) : (
        <NaoConectado />
      )}
    </PainelLayout>
  );
}
