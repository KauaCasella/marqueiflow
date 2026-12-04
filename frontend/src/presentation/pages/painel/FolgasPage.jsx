// AJ-06 — Ajustes › Folgas e bloqueios (só a tela; dados de exemplo do Figma 16b)
// Tocar num bloqueio abre o modal para editar ou remover; remover tira da lista só na tela.
import { useState } from "react";
import { trocarComTransicao } from "@/presentation/utils/transicoes";
import { useNavigate } from "react-router";
import { MolduraAjustes } from "@/presentation/components/ajustes/MolduraAjustes";
import { BloquearHorarioSheet } from "@/presentation/components/folgas/BloquearHorarioSheet";
import { DashedButton } from "@/presentation/components/ui/DashedButton";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { cn } from "@/presentation/utils/cn";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import maisIcon from "@/presentation/assets/icons/mais.svg";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";

// Exemplo até existir back-end.
const GRUPOS = [
  {
    id: "proximos",
    titulo: "Próximos",
    itens: [
      {
        id: "1",
        dia: "Ter, 24 de novembro",
        detalhe: "13:00 – 15:00 · Médico",
        tipo: "periodo",
        das: "13:00",
        ate: "15:00",
        motivo: "Médico",
      },
    ],
  },
  {
    id: "passados",
    titulo: "Já passaram",
    passado: true,
    itens: [
      {
        id: "2",
        dia: "Seg, 2 de novembro",
        detalhe: "Dia inteiro · Feriado",
        tipo: "dia",
        motivo: "Feriado",
      },
    ],
  },
];

export default function FolgasPage() {
  const navigate = useNavigate();
  const [bloqueando, setBloqueando] = useState(false);
  const [grupos, setGrupos] = useState(GRUPOS);
  // O bloqueio escolhido continua guardado enquanto o modal fecha, para o texto não trocar no meio.
  const [escolhido, setEscolhido] = useState(null);
  const [editando, setEditando] = useState(false);

  const editar = (item) => {
    setEscolhido(item);
    setEditando(true);
  };

  // O bloqueio removido encolhe e some; os de baixo sobem para o lugar.
  const remover = () => {
    setEditando(false);
    trocarComTransicao(() =>
      setGrupos((gs) =>
        gs
          .map((g) => ({ ...g, itens: g.itens.filter((i) => i.id !== escolhido.id) }))
          .filter((g) => g.itens.length > 0),
      ),
    );
  };

  return (
    <MolduraAjustes>
      <div className="folgas">
        <header className="folgas-cabecalho">
          <IconButton
            icon={voltarIcon}
            iconSize={18}
            label="Voltar"
            onClick={() => navigate("/painel/ajustes")}
          />
          <h1 className="folgas-titulo">Folgas e bloqueios</h1>
        </header>

        <main className="folgas-conteudo mov-lista">
          <p className="folgas-texto">
            Os horários bloqueados somem do seu link. Quem já marcou não é afetado.
          </p>

          {grupos.map((g) => (
            <section
              key={g.id}
              className="folgas-secao"
              style={{ viewTransitionName: `folgas-${g.id}` }}
            >
              <h2 className="folgas-subtitulo">{g.titulo}</h2>
              <ListGroup inset>
                {g.itens.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => editar(item)}
                    className="folgas-botao"
                    style={{ viewTransitionName: `folga-${item.id}` }}
                  >
                    <span className="folgas-rotulo">
                      <span
                        className={cn(
                          "folgas-rotulo-2",
                          g.passado ? "folgas-rotulo-passado" : "folgas-rotulo-sem-passado",
                        )}
                      >
                        {item.dia}
                      </span>
                      <span className="folgas-rotulo-3">{item.detalhe}</span>
                    </span>
                    <img src={setaIcon} alt="" width={16} height={16} className="folgas-imagem" />
                  </button>
                ))}
              </ListGroup>
            </section>
          ))}

          <DashedButton icon={maisIcon} onClick={() => setBloqueando(true)}>
            Bloquear horário
          </DashedButton>
        </main>

        <BloquearHorarioSheet open={bloqueando} onClose={() => setBloqueando(false)} />
        {escolhido && (
          <BloquearHorarioSheet
            key={escolhido.id}
            open={editando}
            bloqueio={escolhido}
            onClose={() => setEditando(false)}
            onRemover={remover}
          />
        )}
      </div>
    </MolduraAjustes>
  );
}
