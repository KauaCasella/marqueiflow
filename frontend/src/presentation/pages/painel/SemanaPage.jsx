// AG-03 — Semana (só a tela; dados de exemplo do Figma)
// As setas trocam entre 3 semanas de exemplo: a anterior, a atual e a próxima.
// Tocar num dia abre a agenda dele (AG-04); hoje abre a Agenda de hoje.
import { useState } from "react";
import { PainelLayout } from "@/presentation/components/painel/PainelLayout";
import { VisaoAgenda } from "@/presentation/components/agenda/VisaoAgenda";
import { SemanaDias } from "@/presentation/components/agenda/SemanaDias";
import { SEMANAS } from "@/presentation/components/agenda/semanasExemplo";
import { IconButton } from "@/presentation/components/ui/IconButton";
import setaEsquerda from "@/presentation/assets/icons/seta-esquerda-16.svg";
import setaDireita from "@/presentation/assets/icons/seta-direita-16.svg";

const ATUAL = 1;

export default function SemanaPage() {
  const [indice, setIndice] = useState(ATUAL);
  const semana = SEMANAS[indice];

  return (
    <PainelLayout aba="agenda" className="semana-painel-layout">
      <header className="semana-cabecalho">
        <div className="semana-bloco">
          <p className="semana-texto" aria-live="polite">
            {semana.periodo}
          </p>
          <h1 className="semana-titulo">Semana</h1>
        </div>
        <div className="semana-bloco-2">
          <IconButton
            icon={setaEsquerda}
            iconSize={16}
            label="Semana anterior"
            onClick={() => setIndice((i) => i - 1)}
            disabled={indice === 0}
            className="semana-botao-icone"
          />
          <IconButton
            icon={setaDireita}
            iconSize={16}
            label="Próxima semana"
            onClick={() => setIndice((i) => i + 1)}
            disabled={indice === SEMANAS.length - 1}
            className="semana-botao-icone"
          />
        </div>
      </header>

      <VisaoAgenda ativa="semana" />

      <p className="semana-texto-2">{semana.resumo}</p>

      <SemanaDias dias={semana.dias} />
    </PainelLayout>
  );
}
