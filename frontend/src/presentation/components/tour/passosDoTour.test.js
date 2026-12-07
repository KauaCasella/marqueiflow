import { describe, expect, it } from "vitest";
import { passosDaAgenda, passosDoPrimeiroAcesso } from "./passosDoTour";

const alvos = (passos) => passos.filter((p) => p.alvo).map((p) => p.alvo);

describe("passosDoPrimeiroAcesso", () => {
  it("tem abertura com o nome e 5 passos com alvo", () => {
    const passos = passosDoPrimeiroAcesso({ computador: false, nome: "Rafa" });
    expect(passos[0].titulo).toBe("Bem-vindo, Rafa!");
    expect(passos[0].texto(5)).toContain("Em 5 passos");
    expect(alvos(passos)).toEqual(["link", "criar", "avisos", "abas", "passos"]);
  });

  it("no computador fala em clicar e no menu", () => {
    const passos = passosDoPrimeiroAcesso({ computador: true });
    expect(passos[0].titulo).toBe("Bem-vindo!");
    expect(passos.find((p) => p.id === "criar").texto).toContain("Clique no +");
    expect(passos.find((p) => p.id === "abas").titulo).toBe("Tudo no menu");
  });
});

describe("passosDaAgenda", () => {
  it("passa pela visão, modo, resumo, horário, agora e calendário", () => {
    const passos = passosDaAgenda({ computador: false });
    expect(alvos(passos)).toEqual([
      "visao",
      "modo",
      "resumo-dia",
      "horario",
      "agora",
      "calendario",
    ]);
    expect(passos[0].texto(5)).toContain("em 5 passos");
  });

  it("no celular fala em tocar; no computador, em clicar e nas colunas", () => {
    expect(passosDaAgenda({ computador: false }).find((p) => p.id === "horario").titulo).toBe(
      "Toque num horário",
    );
    const horario = passosDaAgenda({ computador: true }).find((p) => p.id === "horario");
    expect(horario.titulo).toBe("Clique num horário");
    expect(horario.texto).toContain("Cada coluna é um profissional");
  });

  it("explica que dá para marcar atendido ou faltou no cliente", () => {
    const passos = passosDaAgenda({ computador: false });
    expect(passos.find((p) => p.id === "horario").texto).toContain("atendido ou faltou");
    expect(passos.find((p) => p.id === "agora").texto).toContain(
      "Toque no cliente e marque se ele foi atendido ou faltou",
    );
  });
});
