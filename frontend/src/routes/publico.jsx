// Rotas do cliente: página do profissional, agendamento e "meus horários".
// Ficam no fim da lista porque "/:slug" pega qualquer caminho de um nível.
import {
  AgendamentoProntoPage,
  CanceladoPage,
  EscolherHorarioPage,
  EscolherServicoPage,
  MeusHorariosPage,
  ProfissionalPage,
  RemarcadoPage,
  RemarcarPage,
  SeuAgendamentoPage,
  SeusDadosPage,
} from "@/presentation/pages/publico";
// TODO(PUB-01): o nome do negócio no título vem do back-end (por enquanto, o exemplo).
import { NEGOCIO } from "@/presentation/components/agendamento/agendarExemplo";
import { SLUG_DE_EXEMPLO } from "@/application/paginaPublica";

// Link que não existe mostra "Página não encontrada" na aba, não o nome do exemplo.
const doNegocio =
  (texto) =>
  ({ slug }) =>
    slug === SLUG_DE_EXEMPLO ? texto(NEGOCIO.nome) : "Página não encontrada";

export const publicoRoutes = [
  {
    path: "/meus-horarios",
    element: <MeusHorariosPage />,
    handle: { barraCliente: true, titulo: "Meus horários" },
  }, // CLI-01
  {
    path: "/a/:token",
    element: <SeuAgendamentoPage />,
    handle: { barraCliente: true, titulo: "Seu agendamento" },
  }, // CLI-02
  {
    path: "/a/:token/remarcar",
    element: <RemarcarPage />,
    handle: { barraCliente: true, titulo: "Remarcar" },
  }, // CLI-03
  {
    path: "/a/:token/remarcado",
    element: <RemarcadoPage />,
    handle: { barraCliente: true, titulo: "Horário remarcado" },
  }, // CLI-03
  {
    path: "/a/:token/cancelado",
    element: <CanceladoPage />,
    handle: { barraCliente: true, titulo: "Horário cancelado" },
  }, // CLI-04
  {
    path: "/:slug",
    element: <ProfissionalPage />,
    handle: { barraCliente: true, titulo: doNegocio((nome) => nome) },
  }, // PUB-01
  {
    path: "/:slug/agendar",
    element: <EscolherServicoPage />,
    handle: { barraCliente: true, titulo: doNegocio((nome) => `Agendar · ${nome}`) },
  }, // BOOK-01 · passo 1 (serviço e com quem)
  {
    path: "/:slug/agendar/horario",
    element: <EscolherHorarioPage />,
    handle: { barraCliente: true, titulo: doNegocio((nome) => `Escolher horário · ${nome}`) },
  }, // BOOK-01 · passo 2
  {
    path: "/:slug/agendar/dados",
    element: <SeusDadosPage />,
    handle: { barraCliente: true, titulo: doNegocio((nome) => `Seus dados · ${nome}`) },
  }, // BOOK-03
  {
    path: "/:slug/agendar/pronto",
    element: <AgendamentoProntoPage />,
    handle: { barraCliente: true, titulo: doNegocio((nome) => `Agendamento · ${nome}`) },
  }, // BOOK-05/06
];
