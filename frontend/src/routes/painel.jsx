import { Navigate } from "react-router";
// Rotas do painel do profissional: agenda, clientes, resumo, WhatsApp e ajustes.
import {
  AgendaHojePage,
  AjudaPage,
  AjustesPage,
  ClientePage,
  ClientesPage,
  DiaPage,
  EmpresaPage,
  FinanceiroPage,
  FolgasPage,
  HorariosPage,
  IndiquePage,
  MesPage,
  NotificacoesPage,
  PixPage,
  PlanoPage,
  ProfissionaisPage,
  ProfissionalPage,
  RegrasPage,
  ResumoPage,
  SemanaPage,
  SinalPage,
  ServicoPage,
  ServicosPage,
  WhatsAppConectarPage,
  WhatsAppExtraPage,
  WhatsAppMensagemPage,
  WhatsAppNumeroPage,
  WhatsAppPage,
} from "@/presentation/pages/painel";

export const painelRoutes = [
  { path: "/painel", element: <AgendaHojePage /> }, // AG-01
  { path: "/painel/semana", element: <SemanaPage /> }, // AG-03
  { path: "/painel/semana/:dia", element: <DiaPage /> }, // AG-04
  { path: "/painel/mes", element: <MesPage /> }, // 10c / 10d
  { path: "/painel/notificacoes", element: <NotificacoesPage /> }, // 08d
  { path: "/painel/whatsapp", element: <WhatsAppPage /> }, // 17a / 17f / 17 / 17b (?aba, ?estado)
  { path: "/painel/whatsapp/numero", element: <WhatsAppNumeroPage /> }, // 17d
  { path: "/painel/whatsapp/conectar", element: <WhatsAppConectarPage /> }, // 17e
  { path: "/painel/whatsapp/mensagens/:id", element: <WhatsAppMensagemPage /> }, // 17c
  { path: "/painel/whatsapp/extra", element: <WhatsAppExtraPage /> }, // 17g
  { path: "/painel/clientes", element: <ClientesPage /> }, // CLT-01
  { path: "/painel/clientes/:id", element: <ClientePage /> }, // CLT-02
  { path: "/painel/resumo", element: <ResumoPage /> }, // RES-01
  { path: "/painel/resumo/financeiro", element: <FinanceiroPage /> }, // 12b
  { path: "/painel/ajustes", element: <AjustesPage /> }, // AJ-01
  { path: "/painel/ajustes/servicos", element: <ServicosPage /> }, // AJ-02
  { path: "/painel/ajustes/servicos/:id", element: <ServicoPage /> }, // AJ-03
  { path: "/painel/ajustes/horarios", element: <HorariosPage /> }, // AJ-04
  { path: "/painel/ajustes/pix", element: <PixPage /> }, // 13k
  { path: "/painel/ajustes/sinal", element: <SinalPage /> }, // 13l
  { path: "/painel/ajustes/pagamento", element: <Navigate to="/painel/ajustes/pix" replace /> }, // antigo AJ-05
  { path: "/painel/ajustes/empresa", element: <EmpresaPage /> }, // 13c
  { path: "/painel/ajustes/profissionais", element: <ProfissionaisPage /> }, // 13d
  { path: "/painel/ajustes/profissionais/:id", element: <ProfissionalPage /> }, // 13e / 13j
  { path: "/painel/ajustes/ajuda", element: <AjudaPage /> }, // 13f
  { path: "/painel/ajustes/indique", element: <IndiquePage /> }, // 13g / 13i
  { path: "/painel/ajustes/indique/regras", element: <RegrasPage /> }, // 13h
  { path: "/painel/ajustes/folgas", element: <FolgasPage /> }, // AJ-06
  { path: "/painel/ajustes/plano", element: <PlanoPage /> }, // AJ-07
];
