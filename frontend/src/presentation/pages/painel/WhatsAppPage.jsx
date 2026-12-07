// WA-01 — Aba WhatsApp do painel: mensagens prontas para enviar do próprio WhatsApp.
// Decisão de produto de 7/12/2026 (docs/decisoes-de-produto.md): no lançamento não há conexão do
// número nem envio automático. O MarqueiFlow escreve a mensagem com os dados do agendamento e o
// profissional toca em "Enviar": o WhatsApp abre na conversa do cliente com o texto pronto.
// As telas de conexão por QR e do número do marqueiflow ficam guardadas para o plano pago.
import { useState } from "react";
import { Link } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { LembreteSheet } from "@/presentation/components/agenda/LembreteSheet";
import {
  AvisoWhatsApp,
  Selo,
  TopoWhatsApp,
} from "@/presentation/components/whatsapp/PartesWhatsApp";
import {
  MENSAGENS,
  PARA_ENVIAR,
  preencherMensagem,
} from "@/presentation/components/whatsapp/whatsappExemplo";
import infoIcon from "@/presentation/assets/icons/info-18-cinza.svg";
import checkVerde from "@/presentation/assets/icons/check-14-verde.svg";
import setaLaranja from "@/presentation/assets/icons/seta-direita-14-laranja-fina.svg";

const modeloDe = (tipo) => MENSAGENS.find((m) => m.id === tipo);
const primeiroNome = (nome) => nome.split(" ")[0];
const TIPO_CURTO = {
  confirmacao: "Confirmação",
  lembrete: "Lembrete",
  remarcacao: "Remarcação",
  cancelamento: "Cancelamento",
};

export default function WhatsAppPage() {
  // TODO(WA-01): o que já foi enviado vem do back-end (fica marcado ao tocar em Enviar).
  const [enviadas, setEnviadas] = useState([]);
  const [abrindo, setAbrindo] = useState(null);
  const faltam = PARA_ENVIAR.filter((p) => !enviadas.includes(p.id)).length;

  return (
    <PainelLayout aba="whatsapp" className="whatsapp-painel-layout">
      <TopoWhatsApp />
      <p className="whatsapp-descricao">
        A mensagem já vem escrita com o horário e o link do cliente. Você toca em Enviar e ela abre
        pronta no seu WhatsApp.
      </p>
      <div className="whatsapp-faixa-extra">
        <Selo>GRÁTIS</Selo>
        <p className="whatsapp-faixa-extra-texto">Sai do seu WhatsApp · sem conectar nada</p>
      </div>

      <div className="whatsapp-titulo-linha">
        <h2 className="whatsapp-secao">Para enviar hoje</h2>
        <span className="whatsapp-contagem" aria-live="polite">
          {faltam === 0 ? "Tudo enviado" : `${faltam} ${faltam === 1 ? "falta" : "faltam"}`}
        </span>
      </div>
      <section className="whatsapp-automacoes mov-lista" aria-label="Mensagens para enviar hoje">
        {PARA_ENVIAR.map((p) => {
          const modelo = modeloDe(p.tipo);
          const enviada = enviadas.includes(p.id);
          return (
            <div key={p.id} className="whatsapp-automacao">
              <span className="whatsapp-automacao-icone" aria-hidden="true">
                <img src={modelo.icone} alt="" width={20} height={20} />
              </span>
              <div className="whatsapp-automacao-texto">
                <p className="whatsapp-automacao-titulo">
                  {TIPO_CURTO[p.tipo]} · {p.cliente}
                </p>
                <p className="whatsapp-automacao-quando">{p.detalhe}</p>
              </div>
              {enviada ? (
                <span className="whatsapp-enviada">
                  <img src={checkVerde} alt="" width={14} height={14} />
                  Enviada
                </span>
              ) : (
                <button
                  type="button"
                  className="whatsapp-enviar"
                  onClick={() => setAbrindo(p)}
                  aria-label={`Enviar ${TIPO_CURTO[p.tipo].toLowerCase()} para ${p.cliente}`}
                >
                  Enviar
                </button>
              )}
            </div>
          );
        })}
      </section>

      <h2 className="whatsapp-secao">Modelos de mensagem</h2>
      <section className="whatsapp-automacoes" aria-label="Modelos de mensagem">
        {MENSAGENS.map((m) => (
          <div key={m.id} className="whatsapp-automacao">
            <span className="whatsapp-automacao-icone" aria-hidden="true">
              <img src={m.icone} alt="" width={20} height={20} />
            </span>
            <div className="whatsapp-automacao-texto">
              <p className="whatsapp-automacao-titulo">{m.titulo}</p>
              <p className="whatsapp-automacao-quando">{m.quando}</p>
            </div>
            <Link
              to={`/painel/whatsapp/mensagens/${m.id}`}
              className="whatsapp-automacao-editar"
              aria-label={`Editar ${m.titulo.toLowerCase()}`}
            >
              Editar
              <img src={setaLaranja} alt="" width={14} height={14} />
            </Link>
          </div>
        ))}
      </section>

      <AvisoWhatsApp icone={infoIcon}>
        <strong>Envio automático</strong>, sem precisar tocar em nada, vai chegar num plano pago.
        Avisamos quando estiver disponível.
      </AvisoWhatsApp>

      {abrindo && (
        <LembreteSheet
          key={abrindo.id}
          open
          onClose={() => setAbrindo(null)}
          titulo={`${TIPO_CURTO[abrindo.tipo]} para ${primeiroNome(abrindo.cliente)}`}
          cliente={primeiroNome(abrindo.cliente)}
          telefone={abrindo.telefone}
          mensagem={preencherMensagem(modeloDe(abrindo.tipo).texto, abrindo.valores)}
          onEnviado={() => setEnviadas((e) => [...e, abrindo.id])}
        />
      )}
    </PainelLayout>
  );
}
