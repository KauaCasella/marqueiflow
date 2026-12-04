// ONB — Cadastro 1/8: sua área (só a tela; a área escolhida ainda não vai para os outros passos)
import { useState } from "react";
import { useNavigate } from "react-router";
import { OptionCard } from "@/presentation/components/ui/OptionCard";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";

const AREAS = [
  { id: "barbearia", nome: "Barbearia", exemplos: "Corte, barba, pigmentação" },
  { id: "salao", nome: "Salão de beleza", exemplos: "Corte, escova, coloração" },
  { id: "unhas", nome: "Unhas", exemplos: "Manicure, pedicure, gel" },
  { id: "sobrancelha", nome: "Sobrancelha e cílios", exemplos: "Design, henna, extensão" },
  { id: "estetica", nome: "Estética", exemplos: "Limpeza de pele, depilação" },
  { id: "maquiagem", nome: "Maquiagem", exemplos: "Social, noiva, festa" },
  { id: "massagem", nome: "Massagem e bem-estar", exemplos: "Relaxante, drenagem" },
  { id: "tatuagem", nome: "Tatuagem e piercing", exemplos: "Sessão, orçamento" },
  { id: "saude", nome: "Saúde e terapia", exemplos: "Psicologia, nutrição, fisio" },
  { id: "aulas", nome: "Aulas e personal", exemplos: "Aula particular, treino" },
  { id: "pet", nome: "Pet", exemplos: "Banho, tosa, adestramento" },
  { id: "outra", nome: "Outra área", exemplos: "Você monta do zero" },
];

export function AreaStep() {
  const navigate = useNavigate();
  const [area, setArea] = useState("barbearia");

  return (
    <CadastroLayout
      passo={1}
      title="O que você faz?"
      description="Escolha sua área principal. A gente já sugere os serviços mais pedidos dela."
      onSubmit={() => navigate("/cadastro/2")}
    >
      <fieldset className="area-step-grade">
        <legend className="sr-only">Sua área principal</legend>
        {AREAS.map((a) => (
          <OptionCard
            key={a.id}
            name="area"
            value={a.id}
            checked={area === a.id}
            onChange={setArea}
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
