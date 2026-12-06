// Termo do WhatsApp com "Li e aceito" — aparece antes do código/QR de conexão
// (aba WhatsApp › Conectar e Cadastro 7/8). Texto provisório, revisar com jurídico.
// TODO(WA-03): guardar o aceite (data, hora e versão do termo) no back-end.
import { Link } from "react-router";
import { Checkbox } from "@/presentation/components/ui/Checkbox";
import { cn } from "@/presentation/utils/cn";

const TERMO_WHATSAPP = [
  "O WhatsApp pode limitar ou bloquear números que mandam mensagens automáticas. O marqueiflow não responde por restrições ou bloqueios feitos pelo WhatsApp.",
  "As mensagens são só sobre agendamentos: confirmação, lembrete, alteração e cancelamento. Nada de propaganda ou spam.",
  "Você é responsável pelos dados dos seus clientes e por ter a permissão deles para receber mensagens (LGPD).",
  "Você pode desconectar quando quiser, aqui ou no celular, em Aparelhos conectados.",
];

export function TermoWhatsApp({ aceito, onAceitar, className }) {
  return (
    <section className={cn("whatsapp-termo", className)} aria-labelledby="whatsapp-termo-titulo">
      <h3 id="whatsapp-termo-titulo" className="whatsapp-termo-titulo">
        Antes de conectar
      </h3>
      <ul className="whatsapp-termo-lista">
        {TERMO_WHATSAPP.map((item) => (
          <li key={item} className="whatsapp-termo-item">
            {item}
          </li>
        ))}
      </ul>
      <label className="whatsapp-termo-aceite">
        <Checkbox checked={aceito} onChange={onAceitar} />
        <span>
          Li e aceito o termo acima e os{" "}
          <Link to="/termos" className="whatsapp-link">
            Termos de uso
          </Link>{" "}
          do marqueiflow.
        </span>
      </label>
    </section>
  );
}

/**
 * Deixa o código/QR apagado até aceitar o termo, com um aviso por cima.
 * oQue: "QR code" ou "código" (texto do aviso).
 */
export function BloqueioAteAceitar({ aceito, oQue = "código", children }) {
  return (
    <div className="whatsapp-conectar-area">
      <div
        className={cn(!aceito && "whatsapp-conectar-bloqueado")}
        aria-hidden={!aceito || undefined}
        inert={!aceito || undefined}
      >
        {children}
      </div>
      {!aceito && <p className="whatsapp-conectar-aviso">Aceite o termo para ver o {oQue}.</p>}
    </div>
  );
}
