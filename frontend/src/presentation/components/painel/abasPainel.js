// Abas do painel do profissional: as mesmas no celular (barra de baixo) e no computador (menu lateral).
// Ícones do Figma no estado inativo e ativo. abasDoPainel() tira as que o papel não vê.
import { podeVerAba } from "@/domain/papeis";
import { papelAtual } from "@/infrastructure/api/marqueiflow";
import agenda from "@/presentation/assets/icons/aba-agenda.svg";
import agendaAtiva from "@/presentation/assets/icons/aba-agenda-ativa.svg";
import clientes from "@/presentation/assets/icons/aba-clientes.svg";
import clientesAtiva from "@/presentation/assets/icons/aba-clientes-ativa.svg";
import resumo from "@/presentation/assets/icons/aba-resumo.svg";
import resumoAtiva from "@/presentation/assets/icons/aba-resumo-ativa.svg";
import whatsapp from "@/presentation/assets/icons/aba-whatsapp.svg";
import whatsappAtiva from "@/presentation/assets/icons/aba-whatsapp-ativa.svg";
import ajustes from "@/presentation/assets/icons/aba-ajustes.svg";
import ajustesAtiva from "@/presentation/assets/icons/aba-ajustes-ativa.svg";

export const ABAS_PAINEL = [
  { id: "agenda", label: "Agenda", to: "/painel", icone: agenda, iconeAtivo: agendaAtiva },
  {
    id: "clientes",
    label: "Clientes",
    to: "/painel/clientes",
    icone: clientes,
    iconeAtivo: clientesAtiva,
  },
  { id: "resumo", label: "Resumo", to: "/painel/resumo", icone: resumo, iconeAtivo: resumoAtiva },
  {
    id: "whatsapp",
    label: "WhatsApp",
    to: "/painel/whatsapp",
    icone: whatsapp,
    iconeAtivo: whatsappAtiva,
  },
  {
    id: "ajustes",
    label: "Ajustes",
    to: "/painel/ajustes",
    icone: ajustes,
    iconeAtivo: ajustesAtiva,
  },
];

/** As abas que quem está logado pode ver (profissional da equipe não vê Resumo nem WhatsApp). */
export const abasDoPainel = () => ABAS_PAINEL.filter((aba) => podeVerAba(papelAtual(), aba.id));
