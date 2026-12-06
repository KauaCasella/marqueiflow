// Prazo para remarcar sem pagar outro sinal (só a tela). Usado em Ajustes › Sinal e no cadastro
// (passo 8). Opções rápidas ou "Outro", que abre um campo livre em horas.
// TODO(AJ-09): salvar o prazo quando o sinal existir no back-end.
import { useState } from "react";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import { TextField } from "@/presentation/components/ui/TextField";
import { cn } from "@/presentation/utils/cn";
import { regraInteiro } from "@/presentation/utils/regrasDeCampo";

const OPCOES = [
  { value: "2", label: "2 h" },
  { value: "12", label: "12 h" },
  { value: "24", label: "24 h" },
  { value: "48", label: "48 h" },
  { value: "outro", label: "Outro" },
];

const LIMITE_HORAS = 720; // 30 dias

export function PrazoRemarcar({ className }) {
  const [escolha, setEscolha] = useState("24");
  const [livre, setLivre] = useState("");

  const outro = escolha === "outro";
  const horas = outro ? Number(livre) : Number(escolha);
  const passou = outro && horas > LIMITE_HORAS;

  let nota = `Remarcando até ${horas} h antes, o sinal pago vale para o novo horário. Depois disso, o cliente paga um novo sinal.`;
  if (outro && !livre) nota = "Digite quantas horas antes do horário o cliente pode remarcar.";
  if (outro && horas === 0 && livre) nota = "Com 0 h, toda remarcação pede um novo sinal.";

  return (
    <fieldset className={cn("grupo-escolha", className)}>
      <legend className="grupo-escolha-rotulo">Remarcar sem pagar outro sinal até</legend>
      <ChoiceChips
        label="Remarcar sem pagar outro sinal até"
        options={OPCOES}
        value={escolha}
        onChange={setEscolha}
        comCheck
      />
      {outro && (
        <TextField
          label="Quantas horas antes"
          {...regraInteiro(0, LIMITE_HORAS, "horas")}
          required
          className="prazo-remarcar-campo mov-aparece"
          inputMode="numeric"
          placeholder="Ex.: 6"
          maxLength={3}
          autoFocus
          value={livre}
          onChange={(e) => setLivre(e.target.value.replace(/\D/g, ""))}
          suffix={<span className="prazo-remarcar-sufixo">horas antes</span>}
          hint={passou ? `Use até ${LIMITE_HORAS} h (30 dias).` : undefined}
          hintTone={passou ? "erro" : "neutro"}
        />
      )}
      {!passou && <p className="tela-ajustes-nota">{nota}</p>}
    </fieldset>
  );
}
