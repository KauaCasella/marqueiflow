import { useId, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/presentation/utils/cn";

const hintTones = {
  neutro: "campo-dica-neutra",
  sucesso: "campo-dica-sucesso",
  erro: "campo-dica-erro",
};

/** Mensagem do erro de preenchimento, pelo motivo que o navegador acusou. */
function mensagemDeErro(entrada) {
  if (entrada.validity.valueMissing) return "Preencha este campo.";
  if (entrada.validity.customError) return entrada.validationMessage;
  if (entrada.validity.typeMismatch && entrada.type === "email") {
    return "Digite um e-mail válido, como nome@email.com.";
  }
  return "Confira este campo.";
}

/**
 * Campo de texto (Figma · Componentes base). Em foco a borda fica preta.
 * prefix: texto fixo antes do valor (ex.: "marqueiflow.com.br/" ou "R$").
 * suffix: ícone no fim da caixa. hintTone: "neutro" | "sucesso" | "erro" (erro também pinta a borda).
 * Movimento: a borda muda suave no foco; ao entrar em erro a caixa treme e a mensagem aparece.
 *
 * Validação (ver utils/regrasDeCampo.js e utils/validarFormulario.js):
 * - required: não pode ficar vazio ("Preencha este campo.").
 * - validar(valor): devolve a mensagem de erro, ou null se estiver certo. Só roda com algo digitado.
 * - mascara(valor): formata enquanto digita (ex.: "(19) 9 8123-4567").
 * O erro aparece quando o formulário confere os campos; o primeiro com erro ganha o foco e a tela
 * rola até ele. Depois disso a mensagem acompanha a digitação e some quando o valor fica certo.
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
  validar,
  mascara,
  ...inputProps
}) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const entradaRef = useRef(null);
  const [erro, setErro] = useState(null);

  // Mantém a regra de formato em dia a cada renderização (o valor ou um campo vizinho pode ter mudado).
  useLayoutEffect(() => {
    const el = entradaRef.current;
    if (!el) return;
    const mensagem = validar && el.value ? validar(el.value) : null;
    el.setCustomValidity(mensagem ?? "");
  });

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
          ref={entradaRef}
          id={inputId}
          aria-describedby={hintId}
          aria-invalid={tom === "erro" || undefined}
          className={cn("campo-entrada", inputClassName)}
          onChange={(e) => {
            const el = e.target;
            if (mascara) {
              const formatado = mascara(el.value);
              if (formatado !== el.value) el.value = formatado;
            }
            const mensagem = validar && el.value ? validar(el.value) : null;
            el.setCustomValidity(mensagem ?? "");
            // Com o erro já à mostra, a mensagem acompanha o que a pessoa digita.
            if (erro) setErro(el.validity.valid ? null : mensagemDeErro(el));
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
