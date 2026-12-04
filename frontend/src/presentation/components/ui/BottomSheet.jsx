import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { cn } from "@/presentation/utils/cn";
import fecharIcon from "@/presentation/assets/icons/fechar-16.svg";

const FOCAVEIS =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Folha que sobe de baixo (Figma · Modais): fundo escurecido, alça, título, texto e botão de fechar.
 * Fecha ao tocar no fundo, no X ou com Esc. className: ajustes da folha (ex.: outro espaçamento).
 * semFechar: esconde o X (ex.: C3, em que a pessoa precisa escolher uma das opções).
 *
 * Animação: no celular a folha sobe de baixo; no computador a janela aparece crescendo um pouco.
 * Ao fechar, ela fica na tela só o tempo da saída (data-estado="fechando") e depois sai.
 * No celular, arrastar para baixo pela alça ou pelo título fecha (ou volta, se o arraste for curto).
 *
 * Acessibilidade: abre fora da tela (portal), deixa a tela de trás inerte, leva o foco para dentro,
 * prende o Tab na folha e devolve o foco para quem abriu quando fecha.
 */
export function BottomSheet({
  open,
  onClose,
  title,
  description,
  className,
  semFechar = false,
  children,
}) {
  const titleId = useId();
  // Continua na tela depois de open virar false, até a animação de saída terminar.
  const [montada, setMontada] = useState(open);
  if (open && !montada) setMontada(true);
  const folhaRef = useRef(null);
  const arrasteRef = useRef(null);
  // Guarda o onClose mais recente sem reabrir a folha quando ele muda.
  const fecharRef = useRef(onClose);
  useEffect(() => {
    fecharRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const folha = folhaRef.current;
    const anterior = document.activeElement;
    const raiz = document.getElementById("root");
    const overflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    raiz?.setAttribute("inert", "");
    (folha.querySelector(FOCAVEIS) ?? folha).focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        fecharRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const itens = [...folha.querySelectorAll(FOCAVEIS)];
      if (itens.length === 0) return;
      const primeiro = itens[0];
      const ultimo = itens[itens.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primeiro.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      raiz?.removeAttribute("inert");
      anterior?.focus?.();
    };
  }, [open]);

  if (!montada) return null;

  // Arrastar para fechar (só no celular; no computador é janela).
  const comecarArraste = (e) => {
    if (!open || window.matchMedia("(min-width: 1024px)").matches) return;
    if (!e.target.closest(".folha-alca, .folha-cabecalho")) return;
    if (e.target.closest("button, a, input, textarea, select")) return;
    arrasteRef.current = { inicio: e.clientY, y: e.clientY, t: performance.now(), dy: 0, v: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const moverArraste = (e) => {
    const a = arrasteRef.current;
    if (!a) return;
    const agora = performance.now();
    a.v = (e.clientY - a.y) / Math.max(1, agora - a.t);
    a.y = e.clientY;
    a.t = agora;
    a.dy = Math.max(0, e.clientY - a.inicio);
    const folha = folhaRef.current;
    folha.style.transition = "none";
    folha.style.transform = `translateY(${a.dy}px)`;
    // O fundo clareia conforme a folha desce.
    const fundo = folha.previousElementSibling;
    fundo.style.transition = "none";
    fundo.style.opacity = String(1 - Math.min(1, a.dy / folha.offsetHeight));
  };

  const soltarArraste = () => {
    const a = arrasteRef.current;
    if (!a) return;
    arrasteRef.current = null;
    const folha = folhaRef.current;
    const fundo = folha.previousElementSibling;
    // Longe o bastante ou rápido para baixo: fecha a partir de onde a folha está.
    if (a.dy > 120 || (a.dy > 24 && a.v > 0.5)) {
      fecharRef.current();
      return;
    }
    folha.style.transition = "transform var(--mov-base) var(--mov-entra)";
    folha.style.transform = "";
    fundo.style.transition = "opacity var(--mov-base) var(--mov-entra)";
    fundo.style.opacity = "";
  };

  // A saída é a última animação da folha: quando ela termina, a folha sai da tela.
  const aoTerminarAnimacao = (e) => {
    if (!open && e.target === e.currentTarget) setMontada(false);
  };

  return createPortal(
    <div className="folha-fundo" data-estado={open ? "aberta" : "fechando"}>
      <div className="folha-escurecimento" onClick={onClose} aria-hidden="true" />
      <div
        ref={folhaRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn("folha", className)}
        onAnimationEnd={aoTerminarAnimacao}
        onPointerDown={comecarArraste}
        onPointerMove={moverArraste}
        onPointerUp={soltarArraste}
        onPointerCancel={soltarArraste}
      >
        <div className="folha-alca" aria-hidden="true">
          <div className="folha-alca-barra" />
        </div>
        <div className="folha-cabecalho">
          <div className="folha-textos">
            <h2 id={titleId} className="folha-titulo">
              {title}
            </h2>
            {description && <p className="folha-descricao">{description}</p>}
          </div>
          {!semFechar && (
            <IconButton
              icon={fecharIcon}
              iconSize={16}
              label="Fechar"
              onClick={onClose}
              className="folha-fechar"
            />
          )}
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
}
