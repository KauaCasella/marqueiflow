// CLT-01 — Modal P6 · Chamar clientes sumidos (só a tela; clientes e mensagem de exemplo do Figma)
import { useState } from "react";
import { BottomSheet } from "@/presentation/components/ui/BottomSheet";
import { Button } from "@/presentation/components/ui/Button";
import { cn } from "@/presentation/utils/cn";
import { linkDaPagina } from "@/domain/linkPublico";

// Exemplo até existir back-end.
const SUMIDOS = [
  { iniciais: "RS", nome: "Rafael" },
  { iniciais: "GN", nome: "Gabriel" },
  { iniciais: "TM", nome: "Thiago" },
  { iniciais: "VC", nome: "Vitor" },
];
const MENSAGEM = `Faz um tempinho que você não aparece por aqui. Tenho horários livres esta semana — é só escolher: ${linkDaPagina("rafabarber")}`;

/**
 * Manda a mesma mensagem para os clientes sumidos, um de cada vez: cada toque no botão abre o
 * WhatsApp com a mensagem para um cliente e passa para o próximo; depois do último, fecha.
 * "Editar mensagem" troca o texto (o "Oi, Nome!" do começo é sempre do cliente da vez).
 * Para recomeçar do primeiro a cada abertura, mude a key ao abrir.
 */
export function ChamarSumidosSheet({ open, onClose }) {
  const [vez, setVez] = useState(0);
  const [texto, setTexto] = useState(MENSAGEM);
  const [editando, setEditando] = useState(false);
  const cliente = SUMIDOS[vez];
  const saudacao = `Oi, ${cliente.nome}!`;

  const enviar = () => {
    const mensagem = `${saudacao} ${texto}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener");
    if (vez === SUMIDOS.length - 1) onClose();
    else setVez(vez + 1);
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Chamar de volta"
      description={`${SUMIDOS.length} clientes não aparecem há mais de 30 dias. A mensagem abre no WhatsApp, um de cada vez.`}
    >
      <div className="chamar-sumidos-bloco">
        <div className="chamar-sumidos-bloco-2">
          {editando ? (
            <>
              <p className="chamar-sumidos-texto">{saudacao}</p>
              <textarea
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                aria-label="Mensagem para os clientes sumidos"
                autoFocus
                onFocus={(e) => e.target.setSelectionRange(texto.length, texto.length)}
                className="chamar-sumidos-area-texto"
              />
            </>
          ) : (
            <p className="chamar-sumidos-texto-2">
              {saudacao} {texto}
            </p>
          )}
          <p className="chamar-sumidos-texto-3">16:05</p>
        </div>
      </div>

      <div className="chamar-sumidos-bloco-3">
        <div className="chamar-sumidos-bloco-4" aria-hidden="true">
          {SUMIDOS.map((s, i) => (
            <span
              key={s.iniciais}
              className={cn(
                "chamar-sumidos-rotulo",
                i < vez ? "chamar-sumidos-rotulo-i" : "chamar-sumidos-rotulo-sem-i",
              )}
            >
              {s.iniciais}
            </span>
          ))}
        </div>
        <p className="chamar-sumidos-texto-4" aria-live="polite">
          {vez === 0
            ? `${SUMIDOS[0].nome}, ${SUMIDOS[1].nome} e mais ${SUMIDOS.length - 2}`
            : `${vez} de ${SUMIDOS.length} chamados`}
        </p>
      </div>

      <div className="chamar-sumidos-bloco-5">
        <Button className="chamar-sumidos-botao" onClick={enviar}>
          {vez === 0 ? `Começar pelo ${cliente.nome}` : `Continuar com o ${cliente.nome}`}
        </Button>
        <Button
          variant="texto"
          className="chamar-sumidos-botao"
          onClick={() => setEditando((v) => !v)}
        >
          {editando ? "Pronto" : "Editar mensagem"}
        </Button>
      </div>
    </BottomSheet>
  );
}
