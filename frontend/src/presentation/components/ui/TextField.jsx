import { useId, useState } from "react";
import { cn } from "@/presentation/utils/cn";

const hintTones = {
  neutro: "campo-dica-neutra",
  sucesso: "campo-dica-sucesso",
  erro: "campo-dica-erro",
};

/** Mensagem do erro de preenchimento, pelo motivo que o navegador acusou. */
function mensagemDeErro(entrada) {
  if (entrada.validity.valueMissing) return "Preencha este campo.";
  if (entrada.validity.typeMismatch && entrada.type === "email") return "Confira o e-mail.";
  return "Confira este campo.";
}

/**
 * Campo de texto (Figma · Componentes base). Em foco a borda fica preta.
 * prefix: texto fixo antes do valor (ex.: "marqueiflow.com.br/" ou "R$").
 * suffix: ícone no fim da caixa. hintTone: "neutro" | "sucesso" | "erro" (erro também pinta a borda).
 * Movimento: a borda muda suave no foco; ao entrar em erro a caixa treme e a mensagem aparece.
 *
 * Obrigatório: passe `required`. Quando o formulário confere os campos (validarFormulario) e este
 * está vazio, a borda fica vermelha com "Preencha este campo." embaixo; o primeiro campo com erro
 * ganha o foco e a tela rola até ele. Ao digitar, o erro some.
 */
export function TextField({
  label,
  hint,
  hintTone = "neutro",
  prefix,
  prefixClassName,
  suffix,
  className,
  inputClassName,
  id,
  onChange,
  onInvalid,
  ...inputProps
}) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const [erro, setErro] = useState(null);

  const dica = erro ?? hint;
  const tom = erro ? "erro" : hintTone;
  const hintId = dica ? `${inputId}-dica` : undefined;

  return (
    <div className={cn("campo", className)}>
      {label && (
        <label htmlFor={inputId} className="campo-rotulo">
          {label}
        </label>
      )}
      <div
        className={cn(
          "campo-caixa",
          tom === "erro" && "campo-caixa-erro",
          suffix && "campo-caixa-com-sufixo",
        )}
      >
        {prefix && <span className={cn("campo-prefixo", prefixClassName)}>{prefix}</span>}
        <input
          id={inputId}
          aria-describedby={hintId}
          aria-invalid={tom === "erro" || undefined}
          className={cn("campo-entrada", inputClassName)}
          onChange={(e) => {
            if (erro && e.target.validity.valid) setErro(null);
            onChange?.(e);
          }}
          onInvalid={(e) => {
            // Sem o balão do navegador: a mensagem aparece embaixo do campo.
            e.preventDefault();
            setErro(mensagemDeErro(e.target));
            // Só o primeiro campo com erro do formulário recebe o foco e é levado para a tela.
            if (e.target.form?.querySelector(":invalid") === e.target) {
              e.target.focus({ preventScroll: true });
              e.target.scrollIntoView({ block: "center", behavior: "smooth" });
            }
            onInvalid?.(e);
          }}
          {...inputProps}
        />
        {suffix && <span className="campo-sufixo">{suffix}</span>}
      </div>
      {dica && (
        // A key muda junto com o tom: a mensagem nova entra esmaecendo.
        <p key={tom} id={hintId} className={cn("campo-dica", hintTones[tom])}>
          {dica}
        </p>
      )}
    </div>
  );
}
