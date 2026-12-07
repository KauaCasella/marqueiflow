// Links do WhatsApp (wa.me). Decisão de 7/12/2026: as mensagens saem do WhatsApp de quem envia.

/** "(19) 9 8765-4321" → "5519987654321" (põe o 55 do Brasil quando falta). */
export function numeroParaWhatsApp(telefone = "") {
  const digitos = telefone.replace(/\D/g, "");
  if (!digitos) return "";
  return digitos.startsWith("55") && digitos.length >= 12 ? digitos : `55${digitos}`;
}

/** Link que abre a conversa com o número (e o texto, se houver). Sem número, o WhatsApp pede o contato. */
export function linkWhatsApp(telefone, texto) {
  const numero = numeroParaWhatsApp(telefone);
  const mensagem = texto ? `?text=${encodeURIComponent(texto)}` : "";
  return `https://wa.me/${numero}${mensagem}`;
}

// Número do suporte do MarqueiFlow: vem do .env (VITE_WHATSAPP_SUPORTE). Veja o .env.example.
const SUPORTE = (import.meta.env.VITE_WHATSAPP_SUPORTE ?? "").trim();

/** Link do suporte com a mensagem começada. */
export const linkDoSuporte = () => linkWhatsApp(SUPORTE, "Oi! Preciso de ajuda com o MarqueiFlow.");
