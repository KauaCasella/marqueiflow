// AJ-04 — Ajustes › Horários de atendimento (só a tela; dados de exemplo do Figma)
import { Link, useNavigate } from "react-router";
import { MolduraAjustes } from "@/presentation/components/ajustes/MolduraAjustes";
import { HorariosSemana } from "@/presentation/components/horarios/HorariosSemana";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";

export default function HorariosPage() {
  const navigate = useNavigate();
  const voltar = () => navigate("/painel/ajustes");

  return (
    <MolduraAjustes>
      <div className="horarios">
        <header className="horarios-cabecalho">
          <IconButton icon={voltarIcon} iconSize={18} label="Voltar" onClick={voltar} />
          <h1 className="horarios-titulo">Horários de atendimento</h1>
        </header>

        <main className="horarios-conteudo">
          <p className="horarios-texto">
            Só esses horários aparecem no seu link. Quem já marcou não é afetado.
          </p>

          <HorariosSemana />

          <Link to="/painel/ajustes/folgas" className="horarios-link">
            <span className="horarios-rotulo">
              <span className="horarios-rotulo-2">Folgas e bloqueios</span>
              <span className="horarios-rotulo-3">1 ativa · ter 24/11, 13:00–15:00</span>
            </span>
            <img src={setaIcon} alt="" width={16} height={16} className="horarios-imagem" />
          </Link>
        </main>

        <footer className="horarios-rodape">
          <Button className="horarios-botao" onClick={voltar}>
            Salvar alterações
          </Button>
        </footer>
      </div>
    </MolduraAjustes>
  );
}
