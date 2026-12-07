import { describe, expect, it } from "vitest";
import { passosDoTour } from "./passosDoTour";

describe("passosDoTour", () => {
  it("tem boas-vindas e 5 passos com alvo", () => {
    const passos = passosDoTour({ computador: false, nome: "Rafa" });
    expect(passos[0].titulo).toBe("Bem-vindo, Rafa!");
    expect(passos.filter((p) => p.alvo).map((p) => p.alvo)).toEqual([
      "link",
      "criar",
      "avisos",
      "abas",
      "passos",
    ]);
  });

  it("no computador fala em clicar e no menu", () => {
    const passos = passosDoTour({ computador: true });
    expect(passos[0].titulo).toBe("Bem-vindo!");
    expect(passos.find((p) => p.id === "criar").texto).toContain("Clique no +");
    expect(passos.find((p) => p.id === "abas").titulo).toBe("Tudo no menu");
  });

  it("o último passo não tem Pular", () => {
    const passos = passosDoTour({ computador: false });
    expect(passos.at(-1).semPular).toBe(true);
  });
});
