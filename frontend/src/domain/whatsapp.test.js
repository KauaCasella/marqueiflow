import { describe, expect, it } from "vitest";
import { linkWhatsApp, numeroParaWhatsApp } from "./whatsapp";

describe("links do WhatsApp", () => {
  it("põe o 55 e tira a máscara", () => {
    expect(numeroParaWhatsApp("(19) 9 8765-4321")).toBe("5519987654321");
    expect(numeroParaWhatsApp("5519987654321")).toBe("5519987654321");
    expect(numeroParaWhatsApp("")).toBe("");
  });

  it("monta o link com o texto", () => {
    expect(linkWhatsApp("(19) 9 8765-4321", "Oi, tudo bem?")).toBe(
      "https://wa.me/5519987654321?text=Oi%2C%20tudo%20bem%3F",
    );
    expect(linkWhatsApp("")).toBe("https://wa.me/");
  });
});
