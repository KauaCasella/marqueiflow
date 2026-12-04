// ONB — Cadastro 4/8: atende sozinho ou com equipe (só a tela)
import { useState } from "react";
import { useNavigate } from "react-router";
import { OptionCard } from "@/presentation/components/ui/OptionCard";
import pessoaIcon from "@/presentation/assets/icons/pessoa-18.svg";
import equipeIcon from "@/presentation/assets/icons/equipe-18-laranja.svg";
import { CadastroLayout, CadastroNota } from "./CadastroLayout";

const OPCOES = [
  {
    id: "sozinho",
    titulo: "Só eu",
    texto: "Eu atendo todos os clientes.",
    icone: pessoaIcon,
  },
  {
    id: "equipe",
    titulo: "Eu e minha equipe",
    texto: "Tenho outros profissionais atendendo comigo.",
    icone: equipeIcon,
    destaque: true,
  },
];

export function EquipeStep() {
  const navigate = useNavigate();
  const [modo, setModo] = useState("equipe");

  return (
    <CadastroLayout
      passo={4}
      title="Você atende sozinho?"
      description="Com equipe, cada profissional ganha a própria agenda e os clientes escolhem com quem marcar."
      // Sozinho: pula a etapa de profissionais.
      onSubmit={() => navigate(modo === "equipe" ? "/cadastro/5" : "/cadastro/6")}
      onBack={() => navigate("/cadastro/3")}
    >
      <fieldset className="equipe-step-opcoes">
        <legend className="sr-only">Quem atende</legend>
        {OPCOES.map((o) => (
          <OptionCard
            key={o.id}
            name="equipe"
            value={o.id}
            checked={modo === o.id}
            onChange={setModo}
            title={o.titulo}
            description={o.texto}
            className="equipe-step-cartao"
            icon={
              <span
                className={
                  o.destaque ? "equipe-step-icone equipe-step-icone-destaque" : "equipe-step-icone"
                }
                aria-hidden="true"
              >
                <img src={o.icone} alt="" width={18} height={18} />
              </span>
            }
          />
        ))}
      </fieldset>
      <CadastroNota>
        Atende sozinho? A gente pula a etapa de profissionais. Dá para chamar alguém depois em
        Ajustes.
      </CadastroNota>
    </CadastroLayout>
  );
}
