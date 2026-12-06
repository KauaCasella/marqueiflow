// Rotas do painel do profissional: agenda, clientes, resumo, WhatsApp e ajustes.
// Todas ficam dentro da RotaProtegida: sem login, vão para /entrar.
import { Navigate } from "react-router";
import { RotaProtegida } from "@/presentation/components/auth/RotaProtegida";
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

const telasDoPainel = [
  { path: "/painel", element: <AgendaHojePage />, handle: { titulo: "Agenda" } }, // AG-01
  { path: "/painel/semana", element: <SemanaPage />, handle: { titulo: "Agenda da semana" } }, // AG-03
  { path: "/painel/semana/:dia", element: <DiaPage />, handle: { titulo: "Agenda do dia" } }, // AG-04
  { path: "/painel/mes", element: <MesPage />, handle: { titulo: "Agenda do mês" } }, // 10c / 10d
  {
    path: "/painel/notificacoes",
    element: <NotificacoesPage />,
    handle: { titulo: "Notificações" },
  }, // 08d
  { path: "/painel/whatsapp", element: <WhatsAppPage />, handle: { titulo: "WhatsApp" } }, // 17a / 17f / 17 / 17b (?aba, ?estado)
  {
    path: "/painel/whatsapp/numero",
    element: <WhatsAppNumeroPage />,
    handle: { titulo: "Número do WhatsApp" },
  }, // 17d
  {
    path: "/painel/whatsapp/conectar",
    element: <WhatsAppConectarPage />,
    handle: { titulo: "Conectar WhatsApp" },
  }, // 17e
  {
    path: "/painel/whatsapp/mensagens/:id",
    element: <WhatsAppMensagemPage />,
    handle: { titulo: "Mensagem automática" },
  }, // 17c
  {
    path: "/painel/whatsapp/extra",
    element: <WhatsAppExtraPage />,
    handle: { titulo: "Número do MarqueiFlow" },
  }, // 17g
  { path: "/painel/clientes", element: <ClientesPage />, handle: { titulo: "Clientes" } }, // CLT-01
  { path: "/painel/clientes/:id", element: <ClientePage />, handle: { titulo: "Cliente" } }, // CLT-02
  { path: "/painel/resumo", element: <ResumoPage />, handle: { titulo: "Resumo" } }, // RES-01
  {
    path: "/painel/resumo/financeiro",
    element: <FinanceiroPage />,
    handle: { titulo: "Financeiro" },
  }, // 12b
  { path: "/painel/ajustes", element: <AjustesPage />, handle: { titulo: "Ajustes" } }, // AJ-01
  { path: "/painel/ajustes/servicos", element: <ServicosPage />, handle: { titulo: "Serviços" } }, // AJ-02
  { path: "/painel/ajustes/servicos/:id", element: <ServicoPage />, handle: { titulo: "Serviço" } }, // AJ-03
  { path: "/painel/ajustes/horarios", element: <HorariosPage />, handle: { titulo: "Horários" } }, // AJ-04
  { path: "/painel/ajustes/pix", element: <PixPage />, handle: { titulo: "Pix" } }, // 13k
  { path: "/painel/ajustes/sinal", element: <SinalPage />, handle: { titulo: "Sinal" } }, // 13l
  { path: "/painel/ajustes/pagamento", element: <Navigate to="/painel/ajustes/pix" replace /> }, // antigo AJ-05
  { path: "/painel/ajustes/empresa", element: <EmpresaPage />, handle: { titulo: "Empresa" } }, // 13c
  {
    path: "/painel/ajustes/profissionais",
    element: <ProfissionaisPage />,
    handle: { titulo: "Profissionais" },
  }, // 13d
  {
    path: "/painel/ajustes/profissionais/:id",
    element: <ProfissionalPage />,
    handle: { titulo: "Profissional" },
  }, // 13e / 13j
  { path: "/painel/ajustes/ajuda", element: <AjudaPage />, handle: { titulo: "Ajuda" } }, // 13f
  {
    path: "/painel/ajustes/indique",
    element: <IndiquePage />,
    handle: { titulo: "Indique e ganhe" },
  }, // 13g / 13i
  {
    path: "/painel/ajustes/indique/regras",
    element: <RegrasPage />,
    handle: { titulo: "Regras da indicação" },
  }, // 13h
  {
    path: "/painel/ajustes/folgas",
    element: <FolgasPage />,
    handle: { titulo: "Folgas e bloqueios" },
  }, // AJ-06
  { path: "/painel/ajustes/plano", element: <PlanoPage />, handle: { titulo: "Plano" } }, // AJ-07
];

export const painelRoutes = [{ element: <RotaProtegida />, children: telasDoPainel }];
