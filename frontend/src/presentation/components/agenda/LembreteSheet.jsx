// AG-01 — Modal P3 · Enviar lembrete (só a tela; mensagem de exemplo do Figma).
// Também é a folha do "Enviar" da aba WhatsApp (confirmação, remarcação, cancelamento).
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import lapisIcon from "@/presentation/assets/icons/lapis-16-laranja.svg";

/**
 * Mostra a mensagem do lembrete como vai aparecer no WhatsApp e abre o app com ela pronta.
 * cliente: primeiro nome; mensagem: texto do lembrete.
 * titulo: troca o "Lembrete para {cliente}". telefone: só números com DDI; sem ele, o WhatsApp
 * abre pedindo para escolher a conversa. onEnviado: chamado depois de abrir o WhatsApp.
 * "Editar mensagem" troca o balão por um campo; ao fechar, volta para a mensagem original.
 */
export function LembreteSheet({
  open,
  onClose,
  cliente,
  mensagem,
  titulo,
  telefone = "",
  onEnviado,
}) {
  const [texto, setTexto] = useState(mensagem);
  const [editando, setEditando] = useState(false);

  const fechar = () => {
    setTexto(mensagem);
    setEditando(false);
    onClose();
  };

  const abrirWhatsApp = () => {
    window.open(
      `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`,
      "_blank",
      "noopener",
    );
    onEnviado?.();
    fechar();
  };

  return (
    <BottomSheet
      open={open}
      onClose={fechar}
      title={titulo ?? `Lembrete para ${cliente}`}
      description="A mensagem abre pronta no seu WhatsApp. É só enviar."
    >
      <div className="lembrete-bloco">
        <div className="lembrete-bloco-2">
          {editando ? (
            <textarea
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              aria-label="Mensagem do lembrete"
              autoFocus
              onFocus={(e) => e.target.setSelectionRange(texto.length, texto.length)}
              className="lembrete-area-texto"
            />
          ) : (
            <p className="lembrete-texto">{texto}</p>
          )}
          <p className="lembrete-texto-2">16:05</p>
        </div>
      </div>

      <button type="button" onClick={() => setEditando((v) => !v)} className="lembrete-botao">
        <img src={lapisIcon} alt="" width={16} height={16} />
        {editando ? "Pronto" : "Editar mensagem"}
      </button>

      <Button className="lembrete-botao-2" onClick={abrirWhatsApp}>
        Abrir no WhatsApp
      </Button>
    </BottomSheet>
  );
}
