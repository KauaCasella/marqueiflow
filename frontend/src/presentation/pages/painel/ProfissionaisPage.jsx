// 13d — Ajustes › Profissionais (a equipe vem de application/equipe.js, hoje simulada).
// Tocar em alguém abre a edição (13e); "Adicionar profissional" abre o novo (13j).
import { Link, useNavigate } from "react-router";
import { NotaAjustes, TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { buscarEquipe } from "@/application/equipe";
import { useDados } from "@/application/useDados";
import { EstadoDaTela } from "@/presentation/components/ui/EstadoDaTela";
import { DashedButton } from "@/presentation/components/ui/DashedButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import maisIcon from "@/presentation/assets/icons/mais.svg";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";

export default function ProfissionaisPage() {
  const navigate = useNavigate();
  const { dados: equipe, carregando, erro, recarregar } = useDados(buscarEquipe);

  return (
    <TelaAjustes
      titulo="Profissionais"
      descricao="Quem atende no seu negócio. Toque em alguém para mudar serviços e horários."
    >
      <EstadoDaTela carregando={carregando} erro={erro} onTentarDeNovo={recarregar} linhas={3}>
        <ListGroup inset className="mov-lista">
          {equipe?.map((p) => (
            <Link key={p.id} to={`/painel/ajustes/profissionais/${p.id}`} className="equipe-linha">
              <span className="equipe-avatar" aria-hidden="true">
                {p.iniciais}
              </span>
              <span className="equipe-texto">
                <span className="equipe-nome">
                  {p.nome}
                  {p.dono && <span className="equipe-selo">Dono</span>}
                </span>
                <span className="equipe-resumo">{p.resumo}</span>
              </span>
              <img src={setaIcon} alt="" width={16} height={16} />
            </Link>
          ))}
        </ListGroup>
      </EstadoDaTela>

      <DashedButton
        icon={maisIcon}
        onClick={() => navigate("/painel/ajustes/profissionais/novo")}
        className="equipe-adicionar"
      >
        Adicionar profissional
      </DashedButton>
      <NotaAjustes>
        Cada profissional recebe um convite no WhatsApp e vê só a própria agenda.
      </NotaAjustes>
    </TelaAjustes>
  );
}
