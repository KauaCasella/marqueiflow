// Moldura das telas dentro de Ajustes (serviços, horários, folgas, pagamento, plano) e das telas
// internas do WhatsApp (editar mensagem, gerenciar extra). aba: aba acesa no menu lateral.
// Celular: não muda nada, a tela continua cheia, com o voltar em cima (as caixas não contam no layout).
// Computador: menu lateral à esquerda e a tela numa coluna de 720 px
// (Figma · Telas — Profissional (Desktop) · 4 · Ajustes).
import { MenuLateral } from "@/presentation/components/painel/MenuLateral";

export function MolduraAjustes({ aba = "ajustes", children }) {
  return (
    <div className="moldura-ajustes">
      <MenuLateral ativa={aba} />
      <div className="moldura-ajustes-conteudo">{children}</div>
    </div>
  );
}
