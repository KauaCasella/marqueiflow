// BOOK-05/06 — Confirmação do agendamento (Figma 04, 04b e 05; celular e computador).
// Mostra o que o cliente escolheu (?servico=&com=&dia=&hora=). Sem escolha na URL, o exemplo do Figma.
// - Serviço com sinal: "Horário reservado" com o Pix e o contador de 30 min (04).
//   No computador aparece o QR code para pagar pelo celular.
// - ?sinal=pago: "Horário confirmado" com o sinal recebido (04b).
// - Serviço sem sinal (ou ?sinal=nao): "Horário confirmado" (05).
import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import { Link, useSearchParams } from "react-router";
import { Button } from "@/presentation/components/ui/Button";
import { Toast } from "@/presentation/components/ui/Toast";
import { Logo } from "@/presentation/components/ui/Logo";
import { LinksLegais } from "@/presentation/components/legal/LinksLegais";
import { baixarEvento } from "@/presentation/utils/eventoAgenda";
import checkIcon from "@/presentation/assets/icons/check-28.svg";
import calendarioIcon from "@/presentation/assets/icons/calendario-18.svg";
import relogioIcon from "@/presentation/assets/icons/relogio-18-laranja.svg";
import mapaIcon from "@/presentation/assets/icons/mapa-18.svg";
import whatsappIcon from "@/presentation/assets/icons/whatsapp-18.svg";
import {
  NEGOCIO,
  dataDoHorario,
  escolhaOuExemplo,
  linkMapaDoNegocio,
  linkWhatsAppDoNegocio,
  precoEmReais,
} from "@/presentation/components/agendamento/agendarExemplo";

const PRAZO_DO_SINAL = 30 * 60; // segundos

/** Contador do prazo do sinal: "29:41". Para em 00:00. */
function useContador(segundos) {
  const [resta, setResta] = useState(segundos);
  useEffect(() => {
    const id = setInterval(() => setResta((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  const min = String(Math.floor(resta / 60)).padStart(2, "0");
  const seg = String(resta % 60).padStart(2, "0");
  return { texto: `${min}:${seg}`, acabou: resta === 0 };
}

export default function AgendamentoProntoPage() {
  const [params] = useSearchParams();
  const { servico, profissional, dia, hora } = escolhaOuExemplo(params);
  const temSinal = servico.sinal > 0 && params.get("sinal") !== "nao";
  const sinalPago = temSinal && params.get("sinal") === "pago";
  const aguardando = temSinal && !sinalPago;
  const [aviso, setAviso] = useState(null);
  const fecharAviso = useCallback(() => setAviso(null), [setAviso]);

  const resumo = [
    { label: "Serviço", valor: servico.nome },
    { label: "Quando", valor: `${dia.curto}, ${hora}` },
    ...(profissional ? [{ label: "Com", valor: profissional.nome }] : []),
    { label: "Onde", valor: `${NEGOCIO.nome} · ${NEGOCIO.bairro}` },
  ];
  const total = sinalPago
    ? `${precoEmReais(servico.preco)} · ${precoEmReais(servico.sinal)} pago`
    : precoEmReais(servico.preco);

  const porNaAgenda = () =>
    baixarEvento({
      titulo: `${servico.nome} · ${NEGOCIO.nome}`,
      inicio: dataDoHorario(dia, hora),
      fim: dataDoHorario(dia, hora, servico.minutos),
      local: NEGOCIO.endereco,
      descricao: "Agendado pelo MarqueiFlow.",
    });

  let titulo = "Horário confirmado.";
  let texto = `Te esperamos ${dia.nome}, às ${hora}.`;
  if (aguardando) {
    titulo = "Horário reservado.";
    texto = "Falta só pagar o sinal para confirmar.";
  } else if (sinalPago) {
    texto = `Recebemos o sinal de ${precoEmReais(servico.sinal)}. ${texto}`;
  }

  return (
    <div className="agendamento-pronto">
      <main className="agendamento-pronto-conteudo mov-lista">
        <header className="agendamento-pronto-cabecalho">
          <span className="agendamento-pronto-rotulo mov-sucesso">
            <img src={checkIcon} alt="" width={28} height={28} />
          </span>
          <h1 className="agendamento-pronto-titulo">{titulo}</h1>
          <p className="agendamento-pronto-texto">{texto}</p>
        </header>

        {aguardando && <PagarSinal servico={servico} onAviso={setAviso} />}

        <section className="agendamento-pronto-secao" aria-label="Resumo do agendamento">
          {resumo.map((r) => (
            <p key={r.label} className="agendamento-pronto-texto-2">
              <span className="agendamento-pronto-rotulo-2">{r.label}</span>
              <span className="agendamento-pronto-rotulo-3">{r.valor}</span>
            </p>
          ))}
          <hr className="agendamento-pronto-hr" />
          <p className="agendamento-pronto-texto-2">
            <span className="agendamento-pronto-rotulo-2">Total</span>
            <span className="agendamento-pronto-rotulo-4">{total}</span>
          </p>
        </section>

        {aguardando ? (
          <>
            {/* TODO(BOOK-05): avisar o profissional de verdade quando houver back-end. */}
            <Button
              variant="secundario"
              onClick={() =>
                setAviso(`Avisamos o ${NEGOCIO.nome}. A confirmação chega no WhatsApp.`)
              }
            >
              Já paguei
            </Button>
            <p className="pronto-nota">
              O {NEGOCIO.nome} confirma assim que receber e você recebe a confirmação no WhatsApp.
            </p>
          </>
        ) : (
          <>
            <section className="agendamento-pronto-secao-3">
              <img
                src={calendarioIcon}
                alt=""
                width={18}
                height={18}
                className="agendamento-pronto-imagem"
              />
              <p className="agendamento-pronto-texto-4">
                Você recebe um lembrete no WhatsApp 2 h antes. Para remarcar ou cancelar, é só usar
                o link da mensagem.
              </p>
            </section>

            <div className="pronto-acoes">
              <a
                href={linkMapaDoNegocio()}
                target="_blank"
                rel="noreferrer"
                className="pronto-acao"
              >
                <img src={mapaIcon} alt="" width={18} height={18} />
                Como chegar
              </a>
              <button type="button" onClick={porNaAgenda} className="pronto-acao">
                <img src={calendarioIcon} alt="" width={18} height={18} />
                Pôr na agenda
              </button>
              <a
                href={linkWhatsAppDoNegocio(`Oi! Marquei ${servico.nome} ${dia.curto}, ${hora}.`)}
                target="_blank"
                rel="noreferrer"
                className="pronto-acao"
              >
                <img src={whatsappIcon} alt="" width={18} height={18} />
                WhatsApp
              </a>
            </div>

            <Link to="/a/exemplo" className="pronto-ver">
              Ver meu agendamento
            </Link>
          </>
        )}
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

      <Toast aberto={aviso !== null} onFechar={fecharAviso}>
        {aviso}
      </Toast>
    </div>
  );
}

/** Cartão do sinal (Figma 04): valor, contador, código Pix, passos e (no computador) o QR. */
function PagarSinal({ servico, onAviso }) {
  const contador = useContador(PRAZO_DO_SINAL);
  const [qr, setQr] = useState(null);

  useEffect(() => {
    let ativo = true;
    QRCode.toDataURL(NEGOCIO.codigoPix, { margin: 0, width: 216 })
      .then((url) => ativo && setQr(url))
      .catch(() => {});
    return () => {
      ativo = false;
    };
  }, []);

  const copiar = async (texto, mensagem) => {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      // Sem permissão de área de transferência: o aviso aparece mesmo assim nesta fase.
    }
    onAviso(mensagem);
  };

  const botaoCopiar = (classe) => (
    <Button className={classe} onClick={() => copiar(NEGOCIO.codigoPix, "Código Pix copiado")}>
      Copiar código Pix
    </Button>
  );

  return (
    <section className="pronto-pix" aria-labelledby="pronto-pix-titulo">
      <div className="pronto-pix-topo">
        <div>
          <h2 id="pronto-pix-titulo" className="pronto-pix-titulo">
            Pague o sinal para garantir
          </h2>
          <p className="pronto-pix-texto">
            {precoEmReais(servico.sinal)} de {precoEmReais(servico.preco)}. O restante você paga no
            dia.
          </p>
        </div>
        <span
          className="pronto-pix-contador"
          role="timer"
          aria-label={`Faltam ${contador.texto} para pagar o sinal`}
        >
          <img src={relogioIcon} alt="" width={14} height={14} />
          {contador.texto}
        </span>
      </div>

      <p className="pronto-pix-valor">{precoEmReais(`${servico.sinal},00`)}</p>

      {botaoCopiar("pronto-so-celular")}

      <div className="pronto-pix-meio">
        {qr && (
          <figure className="pronto-pix-qr pronto-so-computador">
            <img src={qr} alt="QR code do Pix do sinal" width={108} height={108} />
            <figcaption>Pague pelo celular</figcaption>
          </figure>
        )}
        <ol className="pronto-pix-passos">
          <li>
            <span>
              <strong>Copie</strong> o código Pix
            </span>
          </li>
          <li>
            <span>
              Abra o app do seu banco e escolha <strong>Pix copia e cola</strong>
            </span>
          </li>
          <li>
            <span>
              Cole, confira o nome <strong>{NEGOCIO.titularPix}</strong> e pague
            </span>
          </li>
        </ol>
      </div>

      {botaoCopiar("pronto-so-computador")}

      <p className="pronto-pix-texto">
        Prefere a chave?{" "}
        <button
          type="button"
          className="pronto-pix-chave"
          onClick={() => copiar(NEGOCIO.chavePix, "Chave Pix copiada")}
        >
          {NEGOCIO.chavePix}
        </button>{" "}
        · {NEGOCIO.titularPix}
      </p>
      <p className="pronto-pix-texto">
        {contador.acabou
          ? "O prazo acabou e o horário voltou a ficar livre."
          : "Se não pagar em 30 min, o horário volta a ficar livre."}
      </p>
    </section>
  );
}
