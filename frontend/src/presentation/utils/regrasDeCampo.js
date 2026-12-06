// Regras prontas para os campos de texto: máscara, teclado certo no celular e a mensagem de erro.
// Uso: <TextField label="WhatsApp" required {...REGRA.whatsapp} value={...} onChange={...} />
// As regras de verdade ficam em domain/validacao.js (puras e testadas); aqui só as mensagens.
import {
  chaveAleatoriaValida,
  cnpjValido,
  cpfValido,
  diaMesValido,
  dinheiroValido,
  emailValido,
  fimDepoisDoInicio,
  formatarCnpj,
  formatarCpf,
  formatarCpfCnpj,
  formatarDiaMes,
  formatarTelefone,
  instagramValido,
  inteiroEntre,
  lerDinheiro,
  limparDinheiro,
  linkValido,
  senhaForte,
  soDigitos,
  telefoneValido,
  textoValido,
} from "@/domain/validacao";

const regra = (ok, mensagem) => (valor) => (ok(valor) ? null : mensagem);

export const REGRA = {
  /** Nome de pessoa, negócio, serviço, descrição: pelo menos 2 letras. */
  texto: { validar: regra(textoValido, "Digite pelo menos 2 letras.") },

  whatsapp: {
    type: "tel",
    inputMode: "numeric",
    maxLength: 16,
    mascara: formatarTelefone,
    validar: regra(telefoneValido, "Digite o celular com DDD, como (19) 9 8123-4567."),
  },

  email: {
    type: "email",
    inputMode: "email",
    autoCapitalize: "none",
    spellCheck: false,
    validar: regra(emailValido, "Digite um e-mail válido, como nome@email.com."),
  },

  /** Senha nova (criar conta). Na hora de entrar, basta não estar vazia. */
  senhaNova: {
    validar: regra(senhaForte, "Use pelo menos 8 caracteres, com letras e números."),
  },

  dinheiro: {
    inputMode: "decimal",
    mascara: limparDinheiro,
    validar: regra(dinheiroValido, "Digite um valor maior que zero."),
  },

  aniversario: {
    inputMode: "numeric",
    maxLength: 5,
    mascara: formatarDiaMes,
    validar: regra(diaMesValido, "Digite dia e mês que existam, como 22/07."),
  },

  instagram: {
    autoCapitalize: "none",
    autoCorrect: "off",
    spellCheck: false,
    validar: regra(instagramValido, "Use só letras, números, ponto e _, como @rafabarber."),
  },

  link: {
    autoCapitalize: "none",
    autoCorrect: "off",
    spellCheck: false,
    validar: regra(
      linkValido,
      "Use de 3 a 30 letras minúsculas, números ou hífen, como marqueiflow.com.br/rafabarber.",
    ),
  },
};

/** Número inteiro entre min e max (ex.: minutos de um serviço, horas antes). */
export const regraInteiro = (min, max, unidade) => ({
  inputMode: "numeric",
  mascara: soDigitos,
  validar: regra(
    (v) => inteiroEntre(v, min, max),
    `Digite um número de ${min} a ${max}${unidade ? ` ${unidade}` : ""}.`,
  ),
});

/** Valor em reais que não pode passar de outro (ex.: sinal fixo até o preço do serviço). */
export const regraDinheiroAte = (limiteTexto, nomeDoLimite) => ({
  ...REGRA.dinheiro,
  validar: (v) => {
    const erroBase = REGRA.dinheiro.validar(v);
    if (erroBase) return erroBase;
    const limite = lerDinheiro(limiteTexto ?? "");
    return limite !== null && lerDinheiro(v) > limite
      ? `Não pode passar do ${nomeDoLimite}.`
      : null;
  },
});

/** Horário de fim: tem que ser depois do início. */
export const regraFimDepoisDe = (inicio, nomeDoInicio = "início") => ({
  validar: (fim) =>
    fimDepoisDoInicio(inicio, fim) ? null : `Tem que ser depois do ${nomeDoInicio}.`,
});

/** Chave Pix conforme o tipo escolhido. tipo: celular | email | documento | cpf | cnpj | aleatoria. */
export function regraChavePix(tipo) {
  switch (tipo) {
    case "celular":
      return REGRA.whatsapp;
    case "email":
      return REGRA.email;
    case "cpf":
      return {
        inputMode: "numeric",
        mascara: formatarCpf,
        validar: regra(cpfValido, "Confira o CPF: os números não batem."),
      };
    case "cnpj":
      return {
        inputMode: "numeric",
        mascara: formatarCnpj,
        validar: regra(cnpjValido, "Confira o CNPJ: os números não batem."),
      };
    case "documento":
      return {
        inputMode: "numeric",
        mascara: formatarCpfCnpj,
        validar: regra(
          (v) => cpfValido(v) || cnpjValido(v),
          "Confira o CPF ou CNPJ: os números não batem.",
        ),
      };
    case "aleatoria":
      return {
        autoCapitalize: "none",
        autoCorrect: "off",
        spellCheck: false,
        validar: regra(chaveAleatoriaValida, "Cole a chave aleatória completa, com os hífens."),
      };
    default:
      return {};
  }
}

/** "Cliente" do novo agendamento: nome (2 letras) ou WhatsApp completo. */
export const REGRA_NOME_OU_WHATSAPP = {
  validar: (v) => {
    const temNumero = soDigitos(v).length >= 3;
    if (temNumero) return telefoneValido(v) ? null : REGRA.whatsapp.validar(v);
    return REGRA.texto.validar(v);
  },
};
