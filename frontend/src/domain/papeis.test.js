import { describe, expect, it } from "vitest";
import { PAPEL, podeAbrir, podeVerAba } from "./papeis";

describe("papéis da equipe", () => {
  it("dono vê todas as abas e telas", () => {
    expect(podeVerAba(PAPEL.DONO, "resumo")).toBe(true);
    expect(podeAbrir(PAPEL.DONO, "/painel/ajustes/pix")).toBe(true);
  });

  it("profissional não vê resumo, WhatsApp nem ajustes do negócio", () => {
    expect(podeVerAba(PAPEL.PROFISSIONAL, "resumo")).toBe(false);
    expect(podeVerAba(PAPEL.PROFISSIONAL, "whatsapp")).toBe(false);
    expect(podeAbrir(PAPEL.PROFISSIONAL, "/painel/resumo/financeiro")).toBe(false);
    expect(podeAbrir(PAPEL.PROFISSIONAL, "/painel/ajustes/pix")).toBe(false);
  });

  it("profissional abre a agenda, os clientes, as folgas e a ajuda", () => {
    expect(podeAbrir(PAPEL.PROFISSIONAL, "/painel")).toBe(true);
    expect(podeAbrir(PAPEL.PROFISSIONAL, "/painel/semana/ter")).toBe(true);
    expect(podeAbrir(PAPEL.PROFISSIONAL, "/painel/clientes/3")).toBe(true);
    expect(podeAbrir(PAPEL.PROFISSIONAL, "/painel/ajustes/folgas")).toBe(true);
    expect(podeAbrir(PAPEL.PROFISSIONAL, "/painel/ajustes")).toBe(true);
  });
});
