// 08c — Botão + flutuante da agenda e o menu do que dá para criar (só a tela).
// Agendamento, Bloqueio e Entrada/saída abrem os modais (P2, P4 e P11). Cliente, Serviço e Profissional
// levam para a tela mais próxima até os modais deles (P10, P5 e 13j) ficarem prontos.
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { BloquearHorarioSheet } from "@/presentation/components/folgas/BloquearHorarioSheet";
import { RegistrarFinanceiroSheet } from "@/presentation/components/financeiro/RegistrarFinanceiroSheet";
import { cn } from "@/presentation/utils/cn";
import maisIcon from "@/presentation/assets/icons/mais-22-branco.svg";
import fecharIcon from "@/presentation/assets/icons/fechar-20.svg";
import agendamentoIcon from "@/presentation/assets/icons/calendario-mais-18-branco.svg";
import bloqueioIcon from "@/presentation/assets/icons/bloqueio-18.svg";
import clienteIcon from "@/presentation/assets/icons/pessoa-mais-18.svg";
import servicoIcon from "@/presentation/assets/icons/tesoura-18.svg";
import profissionalIcon from "@/presentation/assets/icons/equipe-18.svg";
import financeiroIcon from "@/presentation/assets/icons/setas-18.svg";
import { NovoAgendamentoSheet } from "./NovoAgendamentoSheet";

const ITENS = [
  {
    id: "agendamento",
    titulo: "Agendamento",
    texto: "Marcar um horário para um cliente",
    icone: agendamentoIcon,
    destaque: true,
  },
  {
    id: "bloqueio",
    titulo: "Bloqueio de horário",
    texto: "Folga, almoço ou compromisso",
    icone: bloqueioIcon,
  },
  {
    id: "cliente",
    titulo: "Cliente",
    texto: "Cadastrar um cliente novo",
    icone: clienteIcon,
    to: "/painel/clientes",
  },
  {
    id: "servico",
    titulo: "Serviço",
    texto: "Novo serviço no seu link",
    icone: servicoIcon,
    to: "/painel/ajustes/servicos/novo",
  },
  {
    id: "profissional",
    titulo: "Profissional",
    texto: "Adicionar alguém à equipe",
    icone: profissionalIcon,
    to: "/painel/ajustes",
  },
  {
    id: "financeiro",
    titulo: "Entrada / saída",
    texto: "Registrar no financeiro",
    icone: financeiroIcon,
  },
];

export function MenuNovo() {
  const navigate = useNavigate();
  const [aberto, setAberto] = useState(false);
  const [modal, setModal] = useState(null);
  const menuRef = useRef(null);
  const botaoRef = useRef(null);

  // Aberto: foco no primeiro item, Esc fecha e devolve o foco ao +.
  useEffect(() => {
    if (!aberto) return;
    menuRef.current?.querySelector("button")?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setAberto(false);
        botaoRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [aberto]);

  const escolher = (item) => {
    setAberto(false);
    if (item.to) navigate(item.to);
    else setModal(item.id);
  };

  return (
    <>
      <div className="menu-novo" data-aberto={aberto || undefined}>
        {aberto && (
          <div className="menu-novo-fundo" aria-hidden="true" onClick={() => setAberto(false)} />
        )}
        {aberto && (
          <div
            ref={menuRef}
            id="menu-novo-itens"
            role="menu"
            aria-label="Criar"
            className="menu-novo-itens"
          >
            {ITENS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                onClick={() => escolher(item)}
                className={cn("menu-novo-item", item.destaque && "menu-novo-item-destaque")}
              >
                <span className="menu-novo-icone" aria-hidden="true">
                  <img src={item.icone} alt="" width={18} height={18} />
                </span>
                <span className="menu-novo-textos">
                  <span className="menu-novo-titulo">{item.titulo}</span>
                  <span className="menu-novo-texto">{item.texto}</span>
                </span>
              </button>
            ))}
          </div>
        )}
        <button
          ref={botaoRef}
          type="button"
          aria-label={aberto ? "Fechar menu" : "Criar"}
          aria-expanded={aberto}
          aria-controls={aberto ? "menu-novo-itens" : undefined}
          onClick={() => setAberto((a) => !a)}
          className="menu-novo-botao"
        >
          <img src={aberto ? fecharIcon : maisIcon} alt="" width={22} height={22} />
        </button>
      </div>

      <NovoAgendamentoSheet open={modal === "agendamento"} onClose={() => setModal(null)} />
      <BloquearHorarioSheet open={modal === "bloqueio"} onClose={() => setModal(null)} />
      <RegistrarFinanceiroSheet open={modal === "financeiro"} onClose={() => setModal(null)} />
    </>
  );
}
