// 13k — Ajustes › Chave Pix (só a tela; dados de exemplo do Figma).
// O cartão "Como o cliente vê" acompanha o que está sendo digitado.
import { useState } from "react";
import { useNavigate } from "react-router";
import { NotaAjustes, TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import { TextField } from "@/presentation/components/ui/TextField";
import copiarIcon from "@/presentation/assets/icons/copiar-14-branco.svg";
import { REGRA, regraChavePix } from "@/presentation/utils/regrasDeCampo";

const TIPOS = [
  { value: "cpf", label: "CPF", placeholder: "000.000.000-00", inputMode: "numeric" },
  { value: "cnpj", label: "CNPJ", placeholder: "00.000.000/0000-00", inputMode: "numeric" },
  { value: "email", label: "E-mail", placeholder: "rafabarber@email.com", inputMode: "email" },
  { value: "celular", label: "Celular", placeholder: "(19) 9 8123-4567", inputMode: "tel" },
  { value: "aleatoria", label: "Aleatória", placeholder: "Cole a chave aqui", inputMode: "text" },
];

export default function PixPage() {
  const navigate = useNavigate();
  const [tipo, setTipo] = useState("email");
  const [chave, setChave] = useState("rafabarber@email.com");
  const [nome, setNome] = useState("Rafael Souza");
  const atual = TIPOS.find((t) => t.value === tipo);

  return (
    <TelaAjustes
      titulo="Chave Pix"
      onSubmit={() => navigate("/painel/ajustes")}
      botao={{ label: "Salvar chave Pix" }}
    >
      <p className="tela-ajustes-descricao">
        O sinal que o cliente paga cai <strong>direto nesta chave</strong>. O marqueiflow não fica
        com nenhuma parte.
      </p>

      <fieldset className="grupo-escolha">
        <legend className="grupo-escolha-rotulo">Tipo de chave</legend>
        <ChoiceChips
          label="Tipo de chave"
          options={TIPOS}
          value={tipo}
          onChange={setTipo}
          comCheck
        />
      </fieldset>

      <TextField
        label="Chave Pix"
        {...regraChavePix(tipo)}
        required
        placeholder={atual.placeholder}
        inputMode={atual.inputMode}
        autoCapitalize="none"
        value={chave}
        onChange={(e) => setChave(e.target.value)}
      />
      <div className="campo-com-nota">
        <TextField
          label="Nome de quem recebe"
          {...REGRA.texto}
          required
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <NotaAjustes>
          Aparece para o cliente na hora de pagar. Confira se é igual ao do banco.
        </NotaAjustes>
      </div>

      <section className="pix-previa" aria-label="Como o cliente vê">
        <p className="pix-previa-rotulo">Como o cliente vê</p>
        <div className="pix-previa-cartao">
          <p className="pix-previa-titulo">Pix para {nome || "você"}</p>
          <p className="pix-previa-chave">{chave || atual.placeholder}</p>
          <span className="pix-previa-botao" aria-hidden="true">
            <img src={copiarIcon} alt="" width={14} height={14} />
            Copiar chave Pix
          </span>
        </div>
      </section>
    </TelaAjustes>
  );
}
