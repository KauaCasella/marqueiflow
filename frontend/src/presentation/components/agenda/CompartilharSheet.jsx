// 08e — Divulgue seu link (só a tela; link de exemplo do Figma).
// Copiar põe o link na área de transferência; Compartilhar abre o menu do aparelho (ou copia, se não
// houver); Baixar salva o QR code do link.
import { useCallback, useState } from "react";
import QRCode from "qrcode";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { Toast } from "@/presentation/components/ui/Toast";
import copiarIcon from "@/presentation/assets/icons/copiar-18.svg";
import instagramIcon from "@/presentation/assets/icons/instagram-18.svg";
import statusIcon from "@/presentation/assets/icons/status-18.svg";
import respostaIcon from "@/presentation/assets/icons/resposta-18.svg";
import qrIcon from "@/presentation/assets/icons/qr-18.svg";
import { DOMINIO_DO_SITE, urlDaPagina } from "@/domain/linkPublico";

// Exemplo até existir back-end.
const SLUG = "rafabarber";
const LINK = urlDaPagina(SLUG);

const LUGARES = [
  {
    icone: instagramIcon,
    titulo: "Bio do Instagram",
    texto: "Quem chega no seu perfil agenda na hora.",
  },
  {
    icone: statusIcon,
    titulo: "Status do WhatsApp",
    texto: "Seus contatos veem o link sem você mandar mensagem.",
  },
  {
    icone: respostaIcon,
    titulo: "Resposta rápida do WhatsApp Business",
    texto: "Responda “tem horário?” com o link em um toque.",
  },
  { icone: qrIcon, titulo: "QR code no balcão", texto: "Imprima e deixe à vista.", qr: true },
];

export function CompartilharSheet({ open, onClose }) {
  const [aviso, setAviso] = useState(null);
  const fecharAviso = useCallback(() => setAviso(null), []);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(LINK);
    } catch {
      // Sem permissão de área de transferência: segue só com o aviso.
    }
    setAviso("Link copiado.");
  };

  const compartilhar = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Agende seu horário", url: LINK });
      } catch {
        // A pessoa fechou o menu de compartilhar: nada a fazer.
      }
      return;
    }
    copiar();
  };

  const baixarQr = async () => {
    try {
      const url = await QRCode.toDataURL(LINK, { width: 660, margin: 2 });
      const a = document.createElement("a");
      a.href = url;
      a.download = `qr-marqueiflow-${SLUG}.png`;
      a.click();
      setAviso("QR baixado.");
    } catch {
      setAviso("Não deu para gerar o QR agora.");
    }
  };

  return (
    <>
      <BottomSheet
        open={open}
        onClose={onClose}
        title="Divulgue seu link"
        description="Seus clientes escolhem o horário sozinhos, a qualquer hora."
      >
        <div className="compartilhar-link">
          <p className="compartilhar-link-texto">
            {DOMINIO_DO_SITE}/<strong>{SLUG}</strong>
          </p>
          <button
            type="button"
            aria-label="Copiar link"
            onClick={copiar}
            className="compartilhar-link-copiar"
          >
            <img src={copiarIcon} alt="" width={18} height={18} />
          </button>
        </div>

        <section className="compartilhar-lugares">
          <h3 className="compartilhar-subtitulo">Onde o link funciona melhor</h3>
          <ul className="compartilhar-lista">
            {LUGARES.map((l) => (
              <li key={l.titulo} className="compartilhar-lugar">
                <span className="compartilhar-icone" aria-hidden="true">
                  <img src={l.icone} alt="" width={18} height={18} />
                </span>
                <span className="compartilhar-lugar-textos">
                  <span className="compartilhar-lugar-titulo">{l.titulo}</span>
                  <span className="compartilhar-lugar-texto">{l.texto}</span>
                </span>
                {l.qr && (
                  <button type="button" onClick={baixarQr} className="compartilhar-baixar">
                    Baixar
                  </button>
                )}
              </li>
            ))}
          </ul>
        </section>

        <div className="compartilhar-botoes">
          <Button variant="secundario" onClick={compartilhar}>
            Compartilhar
          </Button>
          <Button onClick={copiar}>Copiar link</Button>
        </div>
      </BottomSheet>
      <Toast aberto={aviso !== null} onFechar={fecharAviso}>
        {aviso}
      </Toast>
    </>
  );
}
