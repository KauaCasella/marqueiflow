// ONB-06 — Link pronto (só a tela; dados de exemplo do Figma)
// O QR é de verdade (aponta para o link); "Baixar QR" salva a imagem e "Pôr na bio" copia o link
// e abre o Instagram.
import { useCallback, useEffect, useState } from "react";
import QRCode from "qrcode";
import { Link } from "react-router";
import { Button } from "@/presentation/components/ui/Button";
import { Toast } from "@/presentation/components/ui/Toast";
import checkIcon from "@/presentation/assets/icons/check-26.svg";
import qrIlustrativo from "@/presentation/assets/images/qr-ilustrativo.svg";
import { DOMINIO_DO_SITE, linkDaPagina } from "@/domain/linkPublico";

// Exemplo até existir back-end.
const SLUG = "rafabarber";
const LINK = linkDaPagina(SLUG);

export default function CadastroProntoPage() {
  const [copiado, setCopiado] = useState(false);
  const [aviso, setAviso] = useState(null);
  const fecharAviso = useCallback(() => setAviso(null), []);
  // Enquanto o QR de verdade não fica pronto, aparece o desenho ilustrativo.
  const [qr, setQr] = useState(null);

  useEffect(() => {
    let ativo = true;
    QRCode.toDataURL(`https://${LINK}`, {
      width: 660,
      margin: 2,
      color: { dark: "#0e0e0c", light: "#ffffff" },
    })
      .then((url) => ativo && setQr(url))
      .catch(() => {});
    return () => {
      ativo = false;
    };
  }, []);

  const copiarLink = async () => {
    try {
      await navigator.clipboard.writeText(`https://${LINK}`);
    } catch {
      // Sem permissão de área de transferência: segue só com o aviso visual.
    }
  };

  const copiar = async () => {
    await copiarLink();
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const mandarNoWhatsApp = () => {
    const texto = `Agende seu horário comigo pelo link: https://${LINK}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  };

  // A bio do Instagram se edita no perfil: o link vai copiado e o Instagram abre na edição.
  const porNaBio = async () => {
    await copiarLink();
    setAviso("Link copiado. Cole na bio do Instagram.");
    window.open("https://www.instagram.com/accounts/edit/", "_blank", "noopener");
  };

  const baixarQr = () => {
    if (!qr) return;
    const a = document.createElement("a");
    a.href = qr;
    a.download = `qr-marqueiflow-${SLUG}.png`;
    a.click();
    setAviso("QR baixado.");
  };

  return (
    <div className="cadastro-pronto">
      <main className="cadastro-pronto-conteudo mov-lista">
        <div className="cadastro-pronto-bloco mov-sucesso">
          <img src={checkIcon} alt="" width={26} height={26} />
        </div>
        <h1 className="cadastro-pronto-titulo">Seu link está no ar.</h1>
        <p className="cadastro-pronto-texto">
          Agora é divulgar. Quem toca no link já vê seus horários livres.
        </p>

        <div className="cadastro-pronto-bloco-2">
          <p className="cadastro-pronto-texto-2">
            <span className="cadastro-pronto-rotulo">{DOMINIO_DO_SITE}/</span>
            <span className="cadastro-pronto-rotulo-2">{SLUG}</span>
          </p>
          <button
            type="button"
            onClick={copiar}
            className="cadastro-pronto-botao"
            aria-live="polite"
          >
            {/* A key troca o elemento a cada mudança, e a troca de texto entra esmaecendo. */}
            <span key={copiado ? "copiado" : "copiar"} className="troca-suave">
              {copiado ? "Copiado" : "Copiar"}
            </span>
          </button>
        </div>

        <div className="cadastro-pronto-bloco-3">
          <img src={qr ?? qrIlustrativo} alt={`QR code do link ${LINK}`} width={132} height={132} />
          <p className="cadastro-pronto-texto-3">Para imprimir e deixar no balcão</p>
        </div>
      </main>

      <footer className="cadastro-pronto-rodape">
        <Button className="cadastro-pronto-botao-2" onClick={mandarNoWhatsApp}>
          Mandar no WhatsApp
        </Button>
        <div className="cadastro-pronto-bloco-4">
          <Button variant="secundario" className="cadastro-pronto-botao-3" onClick={porNaBio}>
            Pôr na bio
          </Button>
          <Button variant="secundario" className="cadastro-pronto-botao-3" onClick={baixarQr}>
            Baixar QR
          </Button>
        </div>
        <Link to="/painel?estado=vazia" className="cadastro-pronto-link">
          Ir para minha agenda
        </Link>
      </footer>

      <Toast aberto={aviso !== null} onFechar={fecharAviso}>
        {aviso}
      </Toast>
    </div>
  );
}
