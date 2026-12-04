// 13e / 13j — Ajustes › editar profissional ou novo profissional (só a tela; exemplo do Figma).
// /painel/ajustes/profissionais/novo = 13j (envia o convite); /painel/ajustes/profissionais/lucas = 13e.
// "Remover da equipe" volta para a lista; a confirmação (P15) entra na área de modais.
import { Navigate, useNavigate, useParams } from "react-router";
import { ProfissionalForm } from "@/presentation/components/ajustes/ProfissionalForm";
import { TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { acharProfissional } from "@/presentation/components/ajustes/equipeExemplo";

const LISTA = "/painel/ajustes/profissionais";

export default function ProfissionalPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const voltar = () => navigate(LISTA);
  const novo = id === "novo";
  const profissional = novo ? null : acharProfissional(id);

  if (!novo && !profissional) return <Navigate to={LISTA} replace />;

  return (
    <TelaAjustes
      key={id}
      titulo={novo ? "Novo profissional" : profissional.nome}
      voltarPara={LISTA}
      onSubmit={voltar}
      aviso={novo ? "Convite enviado" : "Salvo"}
      botao={{ label: novo ? "Enviar convite" : "Salvar alterações" }}
      secundario={
        novo || profissional.dono ? undefined : { label: "Remover da equipe", onClick: voltar }
      }
    >
      <ProfissionalForm
        profissional={profissional}
        horario={novo ? "Igual ao do negócio · Seg a Sáb, 9h–19h" : profissional.horario}
        horarioPara={
          novo || profissional.dono
            ? "/painel/ajustes/horarios"
            : `/painel/ajustes/horarios?de=${id}`
        }
      />
    </TelaAjustes>
  );
}
