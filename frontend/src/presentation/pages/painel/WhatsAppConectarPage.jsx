// 17e — WhatsApp · Conectar (passo 2 de 2). Só a tela.
// No celular aparece o código para digitar no WhatsApp; no computador, o QR code (Figma 17e
// computador). O link de baixo troca um pelo outro.
// Antes do código/QR aparece o termo do WhatsApp: só depois de marcar "Li e aceito" o código
// fica visível. Texto provisório, revisar com jurídico.
// Fase só de front: depois de aceitar e de alguns segundos "aguardando", a tela finge que conectou
// e volta para a aba com o número conectado (17). TODO(WA-03): trocar pela resposta do servidor
// e guardar o aceite (data, hora e versão do termo) no back-end.
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { Button } from "@/presentation/components/ui/Button";
import {
  BloqueioAteAceitar,
  TermoWhatsApp,
} from "@/presentation/components/whatsapp/TermoWhatsApp";
import { AvisoWhatsApp, TopoWhatsApp } from "@/presentation/components/whatsapp/PartesWhatsApp";
import { useCopiado } from "@/presentation/hooks/useCopiado";
import { avisar } from "@/presentation/utils/avisos";
import { useComputador } from "@/presentation/utils/useComputador";
import copiarIcon from "@/presentation/assets/icons/copiar-16-laranja.svg";
import localIcon from "@/presentation/assets/icons/local-18.svg";
import conversaBranco from "@/presentation/assets/icons/conversa-22-branco.svg";
import qrWhatsApp from "@/presentation/assets/images/qr-whatsapp.svg";

const CODIGO = "K7QD2M9X";
const ESPERA_CONEXAO = 10000;

function Status({ children }) {
  return (
    <p className="whatsapp-aguardando" role="status">
      <span className="whatsapp-aguardando-ponto mov-aguardando" aria-hidden="true" />
      {children}
    </p>
  );
}

function Passo({ numero, children }) {
  return (
    <li className="whatsapp-como-passo">
      <span className="whatsapp-como-numero" aria-hidden="true">
        {numero}
      </span>
      <p>{children}</p>
    </li>
  );
}

/** Celular: o código de 8 letras (4 – 4) e o "Como fazer" embaixo. */
function ComCodigo() {
  const [copiado, copiar] = useCopiado();
  return (
    <>
      <section className="whatsapp-codigo" aria-label="Seu código">
        <p className="whatsapp-codigo-rotulo">Seu código</p>
        <p
          className="whatsapp-codigo-letras"
          aria-label={`${CODIGO.slice(0, 4)} ${CODIGO.slice(4)}`}
        >
          {[...CODIGO].map((letra, i) => (
            <span key={i} className="whatsapp-codigo-grupo" aria-hidden="true">
              {i === 4 && <span className="whatsapp-codigo-traco">–</span>}
              <span className="whatsapp-codigo-letra">{letra}</span>
            </span>
          ))}
        </p>
        <button type="button" className="whatsapp-copiar" onClick={() => copiar(CODIGO)}>
          <img src={copiarIcon} alt="" width={16} height={16} />
          <span key={String(copiado)} className="mov-aparece">
            {copiado ? "Código copiado" : "Copiar código"}
          </span>
        </button>
        <Status>Aguardando conexão · expira em 2:45</Status>
      </section>

      <section className="whatsapp-como">
        <h3 className="whatsapp-como-titulo">Como fazer</h3>
        <ol className="whatsapp-como-passos">
          <Passo numero={1}>
            Abra o <strong>WhatsApp</strong> deste celular
          </Passo>
          <Passo numero={2}>
            Toque em <strong>Aparelhos conectados</strong> › <strong>Conectar um aparelho</strong>
          </Passo>
          <Passo numero={3}>
            Toque em <strong>Conectar com número de telefone</strong> e digite o código acima
          </Passo>
        </ol>
      </section>
    </>
  );
}

/** Computador: o QR code com o "Como fazer" ao lado. */
function ComQr() {
  return (
    <section className="whatsapp-qr">
      <div className="whatsapp-qr-codigo">
        <div className="whatsapp-qr-imagem">
          <img src={qrWhatsApp} alt="QR code para conectar o WhatsApp" width={220} height={220} />
          <span className="whatsapp-qr-logo" aria-hidden="true">
            <img src={conversaBranco} alt="" width={22} height={22} />
          </span>
        </div>
        <Status>Aguardando · renova em 0:24</Status>
      </div>
      <div className="whatsapp-qr-como">
        <h3 className="whatsapp-como-titulo">Como fazer</h3>
        <ol className="whatsapp-como-passos">
          <Passo numero={1}>
            Abra o <strong>WhatsApp</strong> no celular do negócio
          </Passo>
          <Passo numero={2}>
            Toque em <strong>Aparelhos conectados</strong> › <strong>Conectar um aparelho</strong>
          </Passo>
          <Passo numero={3}>Aponte a câmera do celular para este código</Passo>
        </ol>
        <p className="whatsapp-qr-nota">
          No iPhone, fica em Configurações. No Android, no menu ⋮ do canto.
        </p>
      </div>
    </section>
  );
}

export default function WhatsAppConectarPage() {
  const navigate = useNavigate();
  const computador = useComputador();
  // null = segue o aparelho (QR no computador, código no celular); o link de baixo troca.
  const [escolha, setEscolha] = useState(null);
  const qr = escolha ?? (computador ? "qr" : "codigo");
  const [aceito, setAceito] = useState(false);

  // A "conexão" de mentira só começa a contar depois do aceite.
  useEffect(() => {
    if (!aceito) return;
    const t = setTimeout(() => {
      navigate("/painel/whatsapp?estado=conectado");
      avisar("WhatsApp conectado");
    }, ESPERA_CONEXAO);
    return () => clearTimeout(t);
  }, [aceito, navigate]);

  return (
    <PainelLayout aba="whatsapp" className="whatsapp-painel-layout">
      <TopoWhatsApp titulo="Conectar WhatsApp" voltarPara="/painel/whatsapp/numero" />

      <div className="whatsapp-cabecalho">
        <p className="whatsapp-passo-de">PASSO 2 DE 2</p>
        {qr === "qr" ? (
          <h2 className="whatsapp-cabecalho-titulo whatsapp-cabecalho-titulo-grande">
            Escaneie o QR code com o WhatsApp do negócio
          </h2>
        ) : (
          <>
            <h2 className="whatsapp-cabecalho-titulo">Conecte com o código abaixo</h2>
            <p className="whatsapp-cabecalho-texto">
              Como você está no celular, use o código. O QR code só funciona se abrir o marqueiflow
              em outro aparelho.
            </p>
          </>
        )}
      </div>

      <TermoWhatsApp aceito={aceito} onAceitar={setAceito} />

      <BloqueioAteAceitar aceito={aceito} oQue={qr === "qr" ? "QR code" : "código"}>
        <div key={qr} className="whatsapp-conectar mov-aparece">
          {qr === "qr" ? <ComQr /> : <ComCodigo />}
        </div>
      </BloqueioAteAceitar>

      <AvisoWhatsApp icone={localIcon}>
        O WhatsApp pode avisar que o aparelho conectado está <strong>em outra cidade</strong>. É o
        servidor que envia suas mensagens automáticas. Pode confirmar com tranquilidade.
      </AvisoWhatsApp>

      <div className="whatsapp-rodape">
        <Button
          variant="secundario"
          className="whatsapp-botao"
          onClick={() => navigate("/painel/whatsapp?aba=tutorial")}
        >
          Ver tutorial passo a passo
        </Button>
        <Button
          variant="texto"
          className="whatsapp-botao"
          onClick={() => setEscolha(qr === "qr" ? "codigo" : "qr")}
        >
          {qr === "qr"
            ? "Não consegue escanear? Conectar com código"
            : "Prefere QR code? Use o computador"}
        </Button>
        <p className="whatsapp-termos">
          Ao conectar, você concorda com os Termos de uso do WhatsApp.
        </p>
      </div>
    </PainelLayout>
  );
}
