// Folha de editar o horário de um dia (Figma · Cadastro 6b · editar horário).
// Só a tela: os períodos começam com o exemplo do Figma e "Salvar" só fecha.
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { Checkbox } from "@/presentation/components/ui/Checkbox";
import { DashedButton } from "@/presentation/components/ui/DashedButton";
import { TextField } from "@/presentation/components/ui/TextField";
import { validarFormulario } from "@/presentation/utils/validarFormulario";
import { regraFimDepoisDe } from "@/presentation/utils/regrasDeCampo";
import maisIcon from "@/presentation/assets/icons/mais.svg";
import relogioIcon from "@/presentation/assets/icons/relogio-18.svg";

const PERIODOS_EXEMPLO = [
  { id: 1, abre: "09:00", fecha: "12:00" },
  { id: 2, abre: "13:00", fecha: "19:00" },
];

/** regra: ex.: regraFimDepoisDe(abre) no "Fecha às". */
function CampoHora({ label, value, onChange, regra }) {
  return (
    <TextField
      label={label}
      required
      {...regra}
      type="time"
      step={900}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="editar-dia-campo"
      inputClassName="editar-dia-hora"
      suffix={<img src={relogioIcon} alt="" width={16} height={16} />}
    />
  );
}

/**
 * titulo: nome do dia por extenso (ex.: "Segunda-feira").
 * descricao: texto embaixo do título (Ajustes usa o do Figma 16c).
 * onFolga: quando existe, aparece "Fechar este dia (folga)" embaixo do botão (Figma 16c).
 */
export function EditarDiaSheet({
  open,
  onClose,
  titulo,
  descricao = "Defina quando você atende nesse dia.",
  onFolga,
}) {
  const [periodos, setPeriodos] = useState(PERIODOS_EXEMPLO);
  const [semana, setSemana] = useState(true);

  const mudar = (id, mudanca) =>
    setPeriodos((atual) => atual.map((p) => (p.id === id ? { ...p, ...mudanca } : p)));
  const remover = (id) => setPeriodos((atual) => atual.filter((p) => p.id !== id));
  const adicionar = () =>
    setPeriodos((atual) => [
      ...atual,
      { id: Math.max(0, ...atual.map((p) => p.id)) + 1, abre: "", fecha: "" },
    ]);

  const salvar = (e) => {
    e.preventDefault();
    // A folha abre fora da tela (portal), mas o envio ainda sobe pelo React até o form do passo.
    e.stopPropagation();
    if (!validarFormulario(e.currentTarget)) return;
    onClose();
  };

  return (
    <BottomSheet open={open} onClose={onClose} title={titulo} description={descricao}>
      <form onSubmit={salvar} noValidate className="editar-dia">
        {periodos.map((p, i) => (
          <div
            key={p.id}
            role="group"
            aria-label={`Período ${i + 1}`}
            className="editar-dia-periodo"
          >
            <div className="editar-dia-periodo-topo">
              <p className="editar-dia-periodo-nome">Período {i + 1}</p>
              {i > 0 && (
                <button type="button" className="editar-dia-remover" onClick={() => remover(p.id)}>
                  Remover
                </button>
              )}
            </div>
            <div className="editar-dia-horas">
              <CampoHora
                label="Abre às"
                value={p.abre}
                onChange={(abre) => mudar(p.id, { abre })}
              />
              <CampoHora
                label="Fecha às"
                regra={regraFimDepoisDe(p.abre, "horário de abrir")}
                value={p.fecha}
                onChange={(fecha) => mudar(p.id, { fecha })}
              />
            </div>
          </div>
        ))}

        <DashedButton icon={maisIcon} onClick={adicionar} className="editar-dia-adicionar">
          Adicionar outro período
        </DashedButton>

        <label className="editar-dia-semana">
          <Checkbox checked={semana} onChange={setSemana} />
          Usar esse horário de segunda a sexta
        </label>

        <Button type="submit" className="editar-dia-salvar">
          Salvar horário
        </Button>
        {onFolga && (
          <button type="button" className="editar-dia-folga" onClick={onFolga}>
            Fechar este dia (folga)
          </button>
        )}
      </form>
    </BottomSheet>
  );
}
