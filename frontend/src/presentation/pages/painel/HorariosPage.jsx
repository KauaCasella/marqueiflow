// AJ-04 — Ajustes › Horários de atendimento (só a tela; Figma · 16, 16c, 16d e 16e)
// "De quem é esse horário?" troca entre o negócio e cada profissional (?de=lucas abre o do Lucas,
// como vem da tela do profissional). Tocar num período abre a edição do dia (16c) e
// "Adicionar intervalo" abre o novo intervalo (16d).
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { EditarDiaSheet } from "@/presentation/components/horarios/EditarDiaSheet";
import { DiasAjustes, IntervalosAjustes } from "@/presentation/components/horarios/HorariosAjustes";
import { NovoIntervaloSheet } from "@/presentation/components/horarios/NovoIntervaloSheet";
import {
  FOLGAS_RESUMO,
  NOMES_DIAS,
  PESSOAS,
  SEMANA_LUCAS,
  SEMANA_NEGOCIO,
} from "@/presentation/components/horarios/horariosExemplo";
import { ListGroup } from "@/presentation/components/ui/ListGroup";
import { PessoaChips } from "@/presentation/components/ui/PessoaChips";
import { Switch } from "@/presentation/components/ui/Switch";
import setaIcon from "@/presentation/assets/icons/seta-direita-16-clara.svg";

export default function HorariosPage() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const de = PESSOAS.some((p) => p.value === params.get("de")) ? params.get("de") : "negocio";
  const pessoa = PESSOAS.find((p) => p.value === de);
  const negocio = de === "negocio";

  // Só o Lucas tem horário próprio no exemplo; os outros seguem o do negócio.
  const [segueNegocio, setSegueNegocio] = useState({ rafa: true, lucas: false, bruno: true });
  const segue = !negocio && segueNegocio[de];

  const [editandoDia, setEditandoDia] = useState(null);
  const [ultimoDia, setUltimoDia] = useState("seg");
  const [novoIntervalo, setNovoIntervalo] = useState(false);

  const abrirDia = (id) => {
    setUltimoDia(id);
    setEditandoDia(id);
  };
  const escolher = (v) => setParams(v === "negocio" ? {} : { de: v }, { replace: true });

  return (
    <TelaAjustes
      titulo="Horários de atendimento"
      descricao={
        negocio
          ? "Toque no horário para editar. Só esses horários aparecem no seu link; quem já marcou não é afetado."
          : `Horários do ${pessoa.nome}. Só a agenda dele muda.`
      }
      botao={{ label: "Salvar alterações", onClick: () => navigate("/painel/ajustes") }}
    >
      <fieldset className="grupo-escolha">
        <legend className="grupo-escolha-rotulo">De quem é esse horário?</legend>
        <PessoaChips
          label="De quem é esse horário?"
          opcoes={PESSOAS}
          value={de}
          onChange={escolher}
        />
        {negocio && (
          <p className="tela-ajustes-nota">
            Cada profissional pode seguir o horário do negócio ou ter o seu.
          </p>
        )}
      </fieldset>

      {!negocio && (
        <ListGroup inset>
          <div className="horarios-ajustes-seguir">
            <div className="horarios-semana-bloco-3">
              <p className="horarios-semana-texto-3">Seguir o horário do negócio</p>
              <p className="horarios-semana-texto-4">
                {segue
                  ? `Ligado: o ${pessoa.label} atende nos horários do negócio.`
                  : `Desligado: o ${pessoa.label} tem horários próprios, como abaixo.`}
              </p>
            </div>
            <Switch
              size="sm"
              label="Seguir o horário do negócio"
              checked={segue}
              onChange={(v) => setSegueNegocio((s) => ({ ...s, [de]: v }))}
            />
          </div>
        </ListGroup>
      )}

      {/* Seguindo o negócio, os dias são os do negócio; a key recomeça a lista ao trocar de pessoa. */}
      <DiasAjustes
        key={`${de}-${segue}`}
        semana={negocio || segue ? SEMANA_NEGOCIO : SEMANA_LUCAS}
        onEditarDia={abrirDia}
      />

      <IntervalosAjustes
        onAdicionar={() => setNovoIntervalo(true)}
        onEditar={() => setNovoIntervalo(true)}
      />

      <Link to="/painel/ajustes/folgas" className="horarios-link">
        <span className="horarios-rotulo">
          <span className="horarios-rotulo-2">Folgas e bloqueios</span>
          <span className="horarios-rotulo-3">{FOLGAS_RESUMO}</span>
        </span>
        <img src={setaIcon} alt="" width={16} height={16} className="horarios-imagem" />
      </Link>

      <EditarDiaSheet
        key={ultimoDia}
        open={editandoDia !== null}
        onClose={() => setEditandoDia(null)}
        titulo={NOMES_DIAS[ultimoDia]}
        descricao="Edite, exclua ou adicione períodos nesse dia."
        onFolga={() => setEditandoDia(null)}
      />
      <NovoIntervaloSheet open={novoIntervalo} onClose={() => setNovoIntervalo(false)} />
    </TelaAjustes>
  );
}
