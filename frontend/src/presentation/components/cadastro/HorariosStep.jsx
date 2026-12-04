// ONB — Cadastro 6/8: horários. Tocar numa faixa abre a folha de editar o dia (só a tela).
import { useState } from "react";
import { useNavigate } from "react-router";
import { EditarDiaSheet } from "@/presentation/components/horarios/EditarDiaSheet";
import { HorariosSemana } from "@/presentation/components/horarios/HorariosSemana";
import { CadastroLayout } from "./CadastroLayout";

const NOMES = {
  seg: "Segunda-feira",
  ter: "Terça-feira",
  qua: "Quarta-feira",
  qui: "Quinta-feira",
  sex: "Sexta-feira",
  sab: "Sábado",
  dom: "Domingo",
  pausa: "Pausa para almoço",
};

export function HorariosStep() {
  const navigate = useNavigate();
  const [editando, setEditando] = useState(null);
  // Guarda o último dia aberto para o título não sumir durante a animação de fechar.
  const [ultimo, setUltimo] = useState("seg");

  const abrir = (id) => {
    setUltimo(id);
    setEditando(id);
  };

  return (
    <CadastroLayout
      passo={6}
      title="Quando você atende?"
      description="Toque no horário para editar. Cada profissional pode ter o seu depois."
      onSubmit={() => navigate("/cadastro/7")}
      onBack={() => navigate("/cadastro/5")}
      backIcon="18"
      contentClassName="horarios-step-cadastro-layout"
    >
      <HorariosSemana onEditar={abrir} />
      <EditarDiaSheet
        key={ultimo}
        open={editando !== null}
        onClose={() => setEditando(null)}
        titulo={NOMES[ultimo]}
      />
    </CadastroLayout>
  );
}
