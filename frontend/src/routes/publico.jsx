// Rotas do cliente: página do profissional, agendamento e "meus horários".
// Ficam no fim da lista porque "/:slug" pega qualquer caminho de um nível.
import {
  AgendamentoProntoPage,
  CanceladoPage,
  EscolherHorarioPage,
  MeusHorariosPage,
  ProfissionalPage,
  RemarcadoPage,
  RemarcarPage,
  SeuAgendamentoPage,
  SeusDadosPage,
} from "@/presentation/pages/publico";
// TODO(PUB-01): o nome do negócio no título vem do back-end (por enquanto, o exemplo).
import { NEGOCIO } from "@/presentation/components/agendamento/agendarExemplo";

export const publicoRoutes = [
  { path: "/meus-horarios", element: <MeusHorariosPage />, handle: { titulo: "Meus horários" } }, // CLI-01
  { path: "/a/:token", element: <SeuAgendamentoPage />, handle: { titulo: "Seu agendamento" } }, // CLI-02
  { path: "/a/:token/remarcar", element: <RemarcarPage />, handle: { titulo: "Remarcar" } }, // CLI-03
  {
    path: "/a/:token/remarcado",
    element: <RemarcadoPage />,
    handle: { titulo: "Horário remarcado" },
  }, // CLI-03
  {
    path: "/a/:token/cancelado",
    element: <CanceladoPage />,
    handle: { titulo: "Horário cancelado" },
  }, // CLI-04
  { path: "/:slug", element: <ProfissionalPage />, handle: { titulo: () => NEGOCIO.nome } }, // PUB-01
  {
    path: "/:slug/agendar",
    element: <EscolherHorarioPage />,
    handle: { titulo: () => `Agendar · ${NEGOCIO.nome}` },
  }, // BOOK-01
  {
    path: "/:slug/agendar/dados",
    element: <SeusDadosPage />,
    handle: { titulo: () => `Seus dados · ${NEGOCIO.nome}` },
  }, // BOOK-03
  {
    path: "/:slug/agendar/pronto",
    element: <AgendamentoProntoPage />,
    handle: { titulo: () => `Agendamento · ${NEGOCIO.nome}` },
  }, // BOOK-05/06
];
