// AJ-07 — Ajustes › Plano (só a tela; Figma 13b). Por enquanto existe só o plano Grátis.
import { useNavigate } from "react-router";
import { MolduraAjustes } from "@/presentation/components/ajustes/MolduraAjustes";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import checkIcon from "@/presentation/assets/icons/check-14.svg";

const INCLUIDO = [
  "Seu link de agendamento",
  "Agenda do dia e da semana",
  "Sinal via Pix",
  "Lembretes prontos para o WhatsApp",
  "Clientes e resumo do mês",
];

export default function PlanoPage() {
  const navigate = useNavigate();

  return (
    <MolduraAjustes>
      <div className="plano">
        <header className="plano-cabecalho">
          <IconButton
            icon={voltarIcon}
            iconSize={18}
            label="Voltar"
            onClick={() => navigate("/painel/ajustes")}
          />
          <h1 className="plano-titulo">Plano</h1>
        </header>

        <main className="plano-conteudo">
          <section className="plano-secao">
            <h2 className="plano-subtitulo">Você está no plano Grátis.</h2>
            <p className="plano-texto">Sem mensalidade. O sinal do Pix cai direto na sua conta.</p>
          </section>

          <section className="plano-secao-2">
            <h2 className="plano-subtitulo-2">O que está incluído</h2>
            <ListGroup dividerClassName="plano-lista-divisoria" className="mov-lista">
              {INCLUIDO.map((item) => (
                <div key={item} className="plano-bloco">
                  <span className="plano-rotulo">
                    <img src={checkIcon} alt="" width={14} height={14} />
                  </span>
                  <p className="plano-texto-2">{item}</p>
                </div>
              ))}
            </ListGroup>
          </section>
        </main>
      </div>
    </MolduraAjustes>
  );
}
