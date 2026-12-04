// 13i — Convide um amigo (só a tela; mensagem de exemplo do Figma).
// "Editar" deixa mudar a mensagem; os botões abrem o app escolhido com a mensagem pronta.
import { useCallback, useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { Toast } from "@/presentation/components/ui/Toast";
import { cn } from "@/presentation/utils/cn";
import lapisIcon from "@/presentation/assets/icons/lapis-16-laranja.svg";
import chatIcon from "@/presentation/assets/icons/chat-24-verde.svg";
import instagramIcon from "@/presentation/assets/icons/instagram-24.svg";
import emailIcon from "@/presentation/assets/icons/email-24.svg";
import linkIcon from "@/presentation/assets/icons/link-18.svg";
import { LINK_CONVITE, MENSAGEM_CONVITE, copiarTexto as copiar } from "./indiqueExemplo";

export function ConviteSheet({ open, onClose }) {
  const [mensagem, setMensagem] = useState(MENSAGEM_CONVITE);
  const [editando, setEditando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const fecharAviso = useCallback(() => setAviso(null), []);

  const texto = encodeURIComponent(mensagem);
  const abrirWhatsApp = () => window.open(`https://wa.me/?text=${texto}`, "_blank", "noopener");

  const DESTINOS = [
    { id: "whatsapp", label: "WhatsApp", icone: chatIcon, destaque: true, onClick: abrirWhatsApp },
    {
      id: "instagram",
      label: "Instagram",
      icone: instagramIcon,
      onClick: async () => {
        await copiar(mensagem);
        setAviso("Mensagem copiada para colar no Instagram");
      },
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
      id: "copiar",
      label: "Copiar link",
      icone: linkIcon,
      onClick: async () => {
        await copiar(`https://${LINK_CONVITE}`);
        setAviso("Link copiado");
      },
    },
  ];

  return (
    <>
      <BottomSheet
        open={open}
        onClose={onClose}
        title="Convide um amigo"
        description="Você ganha 1 mês grátis quando ele assinar."
        className="convite-folha"
      >
        <div className="convite">
          <div className="convite-mensagem">
            <div className="convite-mensagem-topo">
              <span className="convite-mensagem-rotulo">Mensagem que vai junto</span>
              <button
                type="button"
                onClick={() => setEditando((e) => !e)}
                className="convite-editar"
              >
                <img src={lapisIcon} alt="" width={14} height={14} />
                {editando ? "Pronto" : "Editar"}
              </button>
            </div>
            {editando ? (
              <textarea
                aria-label="Mensagem que vai junto"
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                rows={5}
                className="convite-texto convite-texto-editando"
              />
            ) : (
              <p className="convite-texto">
                {mensagem.replace(LINK_CONVITE, "")}
                {mensagem.includes(LINK_CONVITE) && (
                  <span className="convite-link">{LINK_CONVITE}</span>
                )}
              </p>
            )}
          </div>

          <div className="convite-destinos">
            {DESTINOS.map((d) => (
              <button key={d.id} type="button" onClick={d.onClick} className="convite-destino">
                <span
                  className={cn("convite-destino-icone", d.destaque && "convite-destino-destaque")}
                >
                  <img src={d.icone} alt="" width={22} height={22} />
                </span>
                {d.label}
              </button>
            ))}
          </div>

          <Button onClick={abrirWhatsApp} className="convite-botao">
            Enviar pelo WhatsApp
          </Button>
        </div>
      </BottomSheet>
      <Toast aberto={aviso !== null} onFechar={fecharAviso}>
        {aviso}
      </Toast>
    </>
  );
}
