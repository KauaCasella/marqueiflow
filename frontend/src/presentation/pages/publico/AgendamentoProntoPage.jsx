// BOOK-05/06 — Confirmação do agendamento (só a tela; dados de exemplo do Figma 04 e 05)
// /:slug/agendar/pronto mostra "aguardando sinal" (04); com ?sinal=nao, "confirmado" (05).
import { useCallback, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Button } from "@/presentation/components/ui/Button";
import { Toast } from "@/presentation/components/ui/Toast";
import { cn } from "@/presentation/utils/cn";
import { Logo } from "@/presentation/components/ui/Logo";
import { LinksLegais } from "@/presentation/components/legal/LinksLegais";
import { StatusBadge } from "@/presentation/components/ui/StatusBadge";
import checkIcon from "@/presentation/assets/icons/check-28.svg";
import calendarioIcon from "@/presentation/assets/icons/calendario-18.svg";

// Exemplo até existir back-end.
const CHAVE_PIX = "rafabarber@email.com";
const RESUMO = [
  { label: "Serviço", valor: "Corte + barba" },
  { label: "Quando", valor: "Seg 9/11, 17:00" },
  { label: "Onde", valor: "Rafa Barber · Centro" },
];

export default function AgendamentoProntoPage() {
  const [params] = useSearchParams();
  const comSinal = params.get("sinal") !== "nao";
  const [copiado, setCopiado] = useState(false);
  const fecharAviso = useCallback(() => setCopiado(false), []);

  // Copia a chave e mostra o aviso C4 "Chave Pix copiada".
  const copiarChave = async () => {
    try {
      await navigator.clipboard.writeText(CHAVE_PIX);
    } catch {
      // Sem permissão de área de transferência: o aviso aparece mesmo assim nesta fase.
    }
    setCopiado(true);
  };

  return (
    <div className="agendamento-pronto">
      <main className="agendamento-pronto-conteudo mov-lista">
        <header className="agendamento-pronto-cabecalho">
          <span className="agendamento-pronto-rotulo mov-sucesso">
            <img src={checkIcon} alt="" width={28} height={28} />
          </span>
          <h1 className="agendamento-pronto-titulo">
            {comSinal ? "Horário reservado." : "Horário confirmado."}
          </h1>
          <p className="agendamento-pronto-texto">
            {comSinal ? "Falta só o sinal para confirmar." : "Te esperamos segunda, às 17:00."}
          </p>
        </header>

        <section className="agendamento-pronto-secao">
          {RESUMO.map((r) => (
            <p key={r.label} className="agendamento-pronto-texto-2">
              <span className="agendamento-pronto-rotulo-2">{r.label}</span>
              <span className="agendamento-pronto-rotulo-3">{r.valor}</span>
            </p>
          ))}
          <hr className="agendamento-pronto-hr" />
          <p className="agendamento-pronto-texto-2">
            <span className="agendamento-pronto-rotulo-2">Total</span>
            <span className="agendamento-pronto-rotulo-4">R$ 60</span>
          </p>
        </section>

        {comSinal ? (
          <section className="agendamento-pronto-secao-2">
            <div className="agendamento-pronto-bloco">
              <h2 className="agendamento-pronto-subtitulo">Sinal via Pix</h2>
              <StatusBadge status="aguardando-sinal" />
            </div>
            <p className="agendamento-pronto-titulo">R$ 18</p>
            <div className="agendamento-pronto-bloco-2">
              <span className="agendamento-pronto-rotulo-5">{CHAVE_PIX}</span>
              <button
                type="button"
                onClick={copiarChave}
                className={cn("agendamento-pronto-botao", copiado && "agendamento-pronto-copiado")}
              >
                <span key={String(copiado)} className="troca-suave">
                  {copiado ? "Copiado ✓" : "Copiar"}
                </span>
              </button>
            </div>
            <p className="agendamento-pronto-texto-3">
              O Rafa confirma assim que receber. O restante você paga no dia.
            </p>
          </section>
        ) : (
          <section className="agendamento-pronto-secao-3">
            <img
              src={calendarioIcon}
              alt=""
              width={18}
              height={18}
              className="agendamento-pronto-imagem"
            />
            <p className="agendamento-pronto-texto-4">
              Salve o link desta página: é por ele que você remarca ou cancela, até 2h antes.
            </p>
          </section>
        )}

        <div className="agendamento-pronto-bloco-3">
          {/* TODO(BOOK-05): gerar o evento para a agenda do celular. */}
          <Button variant="secundario" className="agendamento-pronto-botao-2">
            Pôr na agenda
          </Button>
          <Link to="/a/exemplo" className="agendamento-pronto-link">
            Ver agendamento
          </Link>
        </div>
      </main>

      <footer className="agendamento-pronto-rodape">
        <p className="agendamento-pronto-texto-5">
          Você também atende? Crie grátis no
          <Link to="/criar-conta">
            <Logo as="span" className="agendamento-pronto-logo" />
          </Link>
        </p>
        <LinksLegais />
      </footer>

      <Toast aberto={copiado} onFechar={fecharAviso}>
        Chave Pix copiada
      </Toast>
    </div>
  );
}
