// ONB — Cadastro 1/8: sua área. A escolha define os serviços sugeridos no passo 3.
import { useState } from "react";
import { useNavigate } from "react-router";
import { OptionCard } from "@/presentation/components/ui/OptionCard";
import { AREAS, guardarArea, lerArea } from "./areasCadastro";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";

export function AreaStep() {
  const navigate = useNavigate();
  const [area, setArea] = useState(lerArea);

  const escolher = (id) => {
    setArea(id);
    guardarArea(id);
  };

  return (
    <CadastroLayout
      passo={1}
      title="O que você faz?"
      description="Escolha sua área principal. A gente já sugere os serviços mais pedidos dela."
      onSubmit={() => {
        guardarArea(area);
        navigate("/cadastro/2");
      }}
    >
      <fieldset className="area-step-grade">
        <legend className="sr-only">Sua área principal</legend>
        {AREAS.map((a) => (
          <OptionCard
            key={a.id}
            name="area"
            value={a.id}
            checked={area === a.id}
            onChange={escolher}
            title={a.nome}
            description={a.exemplos}
          />
        ))}
      </fieldset>
      <CadastroNota>
        Trabalha com mais de uma área? Escolha a principal agora e adicione as outras depois em
        Ajustes.
      </CadastroNota>
    </CadastroLayout>
  );
}
