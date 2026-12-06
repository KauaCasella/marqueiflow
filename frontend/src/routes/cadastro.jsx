// Rotas de entrada e cadastro do profissional.
// logoInicio: nessas telas, tocar na logo do topo volta para a página inicial (landing).
import {
  CadastroEditarServicoPage,
  CadastroNovoProfissionalPage,
  CadastroNovoServicoPage,
  CadastroPassoPage,
  CadastroProntoPage,
  CriarContaPage,
  EntrarPage,
  EsqueciSenhaPage,
} from "@/presentation/pages/auth";

export const cadastroRoutes = [
  { path: "/entrar", element: <EntrarPage />, handle: { titulo: "Entrar", semLogo: true } }, // AUTH-03
  {
    path: "/esqueci-senha",
    element: <EsqueciSenhaPage />,
    handle: { titulo: "Esqueci a senha", semLogo: true },
  }, // AUTH-04
  {
    path: "/criar-conta",
    element: <CriarContaPage />,
    handle: { titulo: "Criar conta", semLogo: true },
  }, // AUTH-01
  {
    path: "/cadastro/:passo",
    element: <CadastroPassoPage />,
    handle: { titulo: "Cadastro", logoInicio: true },
  }, // ONB 1/8 … 8/8 (7?estado=conectado)
  {
    path: "/cadastro/servicos/novo",
    element: <CadastroNovoServicoPage />,
    handle: { titulo: "Novo serviço", logoInicio: true },
  }, // ONB 3b
  {
    path: "/cadastro/servicos/editar",
    element: <CadastroEditarServicoPage />,
    handle: { titulo: "Editar serviço", logoInicio: true },
  }, // ONB 3c
  {
    path: "/cadastro/profissionais/novo",
    element: <CadastroNovoProfissionalPage />,
    handle: { titulo: "Novo profissional", logoInicio: true },
  }, // ONB 5b
  {
    path: "/cadastro/pronto",
    element: <CadastroProntoPage />,
    handle: { titulo: "Seu link está pronto", logoInicio: true },
  }, // ONB-06
];
