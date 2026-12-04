// ONB — Cadastro 5/8: profissionais da equipe (só a tela; equipe de exemplo do Figma)
import { Link, useNavigate } from "react-router";
import { DashedButton } from "@/presentation/components/ui/DashedButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import maisIcon from "@/presentation/assets/icons/mais.svg";
import setaIcon from "@/presentation/assets/icons/seta-direita-16.svg";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";

const EQUIPE = [
  { id: "rafa", iniciais: "RS", nome: "Rafa Souza", voce: true, servicos: "Todos os serviços" },
  { id: "lucas", iniciais: "LA", nome: "Lucas Andrade", servicos: "Corte, Barba, Corte + barba" },
  { id: "bruno", iniciais: "BL", nome: "Bruno Lima", servicos: "Corte, Pigmentação" },
];

export function ProfissionaisStep() {
  const navigate = useNavigate();

  return (
    <CadastroLayout
      passo={5}
      title="Quem atende com você?"
      description="Cadastre quem atende e marque os serviços que cada um faz."
      submitLabel="Continuar para horários"
      onSubmit={() => navigate("/cadastro/6")}
      onBack={() => navigate("/cadastro/4")}
    >
      <ListGroup dividerClassName="profissionais-step-divisoria" className="mov-lista">
        {EQUIPE.map((p) => (
          <Link key={p.id} to="/cadastro/profissionais/novo" className="profissionais-step-linha">
            <span className="profissionais-step-avatar" aria-hidden="true">
              {p.iniciais}
            </span>
            <span className="profissionais-step-texto">
              <span className="profissionais-step-nome">
                {p.nome}
                {p.voce && <span className="profissionais-step-voce">Você</span>}
              </span>
              <span className="profissionais-step-servicos">{p.servicos}</span>
            </span>
            <img src={setaIcon} alt="" width={16} height={16} />
          </Link>
        ))}
      </ListGroup>

      <DashedButton icon={maisIcon} onClick={() => navigate("/cadastro/profissionais/novo")}>
        Adicionar profissional
      </DashedButton>
      <CadastroNota>
        Cada profissional recebe um convite no WhatsApp para ver a própria agenda. Os horários de
        cada um você ajusta depois.
      </CadastroNota>
    </CadastroLayout>
  );
}
