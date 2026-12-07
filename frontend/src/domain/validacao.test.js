import { describe, expect, it } from "vitest";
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
  telefoneValido,
  textoValido,
} from "./validacao";

describe("WhatsApp", () => {
  it("formata enquanto digita", () => {
    expect(formatarTelefone("1")).toBe("(1");
    expect(formatarTelefone("199")).toBe("(19) 9");
    expect(formatarTelefone("1998123")).toBe("(19) 9 8123");
    expect(formatarTelefone("19981234567")).toBe("(19) 9 8123-4567");
    expect(formatarTelefone("(19) 9 8123-45678")).toBe("(19) 9 8123-4567");
  });
  it("aceita só celular completo com DDD que existe", () => {
    expect(telefoneValido("(19) 9 8123-4567")).toBe(true);
    expect(telefoneValido("1")).toBe(false);
    expect(telefoneValido("(19) 9 8123-456")).toBe(false);
    expect(telefoneValido("(20) 9 8123-4567")).toBe(false); // DDD 20 não existe
    expect(telefoneValido("(19) 3 8123-4567")).toBe(false); // fixo, sem o 9
    expect(telefoneValido("(19) 9 9999-9999")).toBe(false);
  });
});

describe("E-mail", () => {
  it("aceita e-mail completo", () => {
    expect(emailValido("rafa@email.com")).toBe(true);
    expect(emailValido("rafa.souza+agenda@empresa.com.br")).toBe(true);
  });
  it("recusa e-mail incompleto", () => {
    expect(emailValido("vv@gg")).toBe(false);
    expect(emailValido("rafa@")).toBe(false);
    expect(emailValido("@email.com")).toBe(false);
    expect(emailValido("rafa@email.c")).toBe(false);
    expect(emailValido("rafa souza@email.com")).toBe(false);
    expect(emailValido("rafa..souza@email.com")).toBe(false);
    expect(emailValido(".rafa@email.com")).toBe(false);
  });
});

describe("Senha e nomes", () => {
  it("senha nova tem 8+ caracteres com letras e números", () => {
    expect(senhaForte("abc12345")).toBe(true);
    expect(senhaForte("abc123")).toBe(false);
    expect(senhaForte("abcdefgh")).toBe(false);
    expect(senhaForte("12345678")).toBe(false);
  });
  it("nome precisa de pelo menos 2 letras", () => {
    expect(textoValido("Ana")).toBe(true);
    expect(textoValido("Zé")).toBe(true);
    expect(textoValido("a")).toBe(false);
    expect(textoValido("   ")).toBe(false);
    expect(textoValido("12")).toBe(false);
  });
});

describe("CPF, CNPJ e chave aleatória", () => {
  it("formata enquanto digita", () => {
    expect(formatarCpf("12345678909")).toBe("123.456.789-09");
    expect(formatarCnpj("11222333000181")).toBe("11.222.333/0001-81");
    expect(formatarCpfCnpj("1234567")).toBe("123.456.7");
    expect(formatarCpfCnpj("112223330001")).toBe("11.222.333/0001");
  });
  it("confere os dígitos verificadores", () => {
    expect(cpfValido("123.456.789-09")).toBe(true);
    expect(cpfValido("123.456.789-00")).toBe(false);
    expect(cpfValido("111.111.111-11")).toBe(false);
    expect(cnpjValido("11.222.333/0001-81")).toBe(true);
    expect(cnpjValido("11.222.333/0001-80")).toBe(false);
  });
  it("chave aleatória tem formato de UUID", () => {
    expect(chaveAleatoriaValida("123e4567-e89b-12d3-a456-426614174000")).toBe(true);
    expect(chaveAleatoriaValida("abc")).toBe(false);
  });
});

describe("Dinheiro e números", () => {
  it("limpa e lê o valor digitado", () => {
    expect(limparDinheiro("R$ 7,505")).toBe("7,50");
    expect(limparDinheiro("1.200,5")).toBe("1200,5");
    expect(limparDinheiro("007")).toBe("7");
    expect(lerDinheiro("7,5")).toBe(7.5);
    expect(lerDinheiro("")).toBe(null);
  });
  it("valor precisa ser maior que zero", () => {
    expect(dinheiroValido("25")).toBe(true);
    expect(dinheiroValido("0,50")).toBe(true);
    expect(dinheiroValido("0")).toBe(false);
    expect(dinheiroValido(",")).toBe(false);
    expect(dinheiroValido("200000")).toBe(false);
  });
  it("inteiro dentro do intervalo", () => {
    expect(inteiroEntre("40", 5, 480)).toBe(true);
    expect(inteiroEntre("2", 5, 480)).toBe(false);
    expect(inteiroEntre("4a", 5, 480)).toBe(false);
  });
});

describe("Datas e horários", () => {
  it("aniversário: formata e confere o dia do mês", () => {
    expect(formatarDiaMes("2207")).toBe("22/07");
    expect(diaMesValido("22/07")).toBe(true);
    expect(diaMesValido("29/02")).toBe(true);
    expect(diaMesValido("31/04")).toBe(false);
    expect(diaMesValido("10/13")).toBe(false);
    expect(diaMesValido("1/07")).toBe(false);
  });
  it("fim depois do início", () => {
    expect(fimDepoisDoInicio("09:00", "12:00")).toBe(true);
    expect(fimDepoisDoInicio("13:00", "12:00")).toBe(false);
    expect(fimDepoisDoInicio("12:00", "12:00")).toBe(false);
    expect(fimDepoisDoInicio("", "12:00")).toBe(true);
  });
});

describe("Link e Instagram", () => {
  it("link da página", () => {
    expect(linkValido("marqueiflow-three.vercel.app/rafabarber")).toBe(true);
    expect(linkValido("rafa-barber")).toBe(true);
    expect(linkValido("ra")).toBe(false);
    expect(linkValido("rafa barber")).toBe(false);
    expect(linkValido("rafa-")).toBe(false);
  });
  it("Instagram", () => {
    expect(instagramValido("@rafabarber")).toBe(true);
    expect(instagramValido("rafa.barber_")).toBe(true);
    expect(instagramValido("rafa barber")).toBe(false);
    expect(instagramValido("rafa.")).toBe(false);
  });
});
