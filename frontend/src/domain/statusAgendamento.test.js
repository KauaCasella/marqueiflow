import { describe, expect, it } from "vitest";
import { ATENDIMENTO, CONFIRMACAO, TEXTO_DO_STATUS, ocupaAgenda } from "./statusAgendamento";

describe("status do agendamento", () => {
  it("usa os mesmos valores do contrato da API", () => {
    expect(CONFIRMACAO.AGUARDANDO_SINAL).toBe("aguardando_sinal");
    expect(ATENDIMENTO.A_ATENDER).toBe("a_atender");
  });

  it("tem texto para todo status", () => {
    for (const valor of [...Object.values(CONFIRMACAO), ...Object.values(ATENDIMENTO)]) {
      expect(TEXTO_DO_STATUS[valor]).toBeTruthy();
    }
  });

  it("cancelado e expirado liberam a agenda", () => {
    expect(ocupaAgenda(CONFIRMACAO.AGUARDANDO_SINAL)).toBe(true);
    expect(ocupaAgenda(CONFIRMACAO.CANCELADO)).toBe(false);
    expect(ocupaAgenda(CONFIRMACAO.EXPIRADO)).toBe(false);
  });
});
