// 17c — WhatsApp · Editar modelo de mensagem (/painel/whatsapp/mensagens/:id). Só a tela.
// O texto é o que abre pronto no WhatsApp ao tocar em "Enviar" (envio pelo link wa.me).
// As variáveis ({nome}, {horário}...) aparecem em laranja dentro da caixa: o texto colorido fica
// atrás de um campo transparente que recebe a digitação. A prévia troca as variáveis por um exemplo.
import { useRef, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router";
import { TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { ChoiceChips } from "@/presentation/components/ui/ChoiceChips";
import {
  EXEMPLO_VARIAVEIS,
  MENSAGENS,
  VARIAVEIS,
} from "@/presentation/components/whatsapp/whatsappExemplo";
import checksBranco from "@/presentation/assets/icons/check-duplo-14-branco.svg";
import checksVerde from "@/presentation/assets/icons/check-duplo-14-verde.svg";

const LIMITE = 500;
const VOLTAR = "/painel/whatsapp";
const PADRAO_VARIAVEL = /(\{[^{}]+\})/g;
const EH_VARIAVEL = /^\{[^{}]+\}$/;

/** Texto com as {variáveis} em destaque (o fundo colorido da caixa de mensagem). */
function TextoDestacado({ texto }) {
  return texto.split(PADRAO_VARIAVEL).map((parte, i) =>
    EH_VARIAVEL.test(parte) ? (
      <span key={i} className="whatsapp-mensagem-variavel">
        {parte}
      </span>
    ) : (
      parte
    ),
  );
}

const preencher = (texto) =>
  texto.replace(PADRAO_VARIAVEL, (v) => EXEMPLO_VARIAVEIS[v.slice(1, -1)] ?? v);

export default function WhatsAppMensagemPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const mensagem = MENSAGENS.find((m) => m.id === id);
  const [texto, setTexto] = useState(mensagem?.texto ?? "");
  const [quando, setQuando] = useState(mensagem?.opcaoPadrao);
  const campo = useRef(null);
  const fundo = useRef(null);

  if (!mensagem) return <Navigate to={VOLTAR} replace />;

  // Põe a variável onde está o cursor (ou no fim) e devolve o cursor logo depois dela.
  const inserir = (variavel) => {
    const el = campo.current;
    const trecho = `{${variavel}}`;
    const inicio = el?.selectionStart ?? texto.length;
    const fim = el?.selectionEnd ?? texto.length;
    const novo = (texto.slice(0, inicio) + trecho + texto.slice(fim)).slice(0, LIMITE);
    setTexto(novo);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(inicio + trecho.length, inicio + trecho.length);
    });
  };

  return (
    <TelaAjustes
      titulo={mensagem.titulo}
      voltarPara={VOLTAR}
      aba="whatsapp"
      descricao={mensagem.descricao}
      onSubmit={() => navigate(VOLTAR)}
      aviso="Mensagem salva"
      botao={{ label: "Salvar mensagem" }}
      secundario={{
        label: "Restaurar texto padrão",
        neutro: true,
        onClick: () => setTexto(mensagem.texto),
      }}
    >
      {mensagem.opcoes && (
        <fieldset className="grupo-escolha">
          <legend className="grupo-escolha-rotulo">Quando aparecer para enviar</legend>
          <ChoiceChips
            label="Quando aparecer para enviar"
            options={mensagem.opcoes}
            value={quando}
            onChange={setQuando}
            comCheck
            iconeCheck={checksBranco}
            className="whatsapp-quando"
          />
        </fieldset>
      )}

      <div className="whatsapp-mensagem-bloco">
        <label htmlFor="whatsapp-mensagem" className="whatsapp-secao">
          Mensagem
        </label>
        <div className="whatsapp-mensagem-caixa">
          <div className="whatsapp-mensagem-area">
            <div ref={fundo} className="whatsapp-mensagem-fundo" aria-hidden="true">
              <TextoDestacado texto={texto} />
              {/* Espaço no fim para a última linha vazia ter altura, igual ao campo. */}
              {"​"}
            </div>
            <textarea
              id="whatsapp-mensagem"
              ref={campo}
              value={texto}
              maxLength={LIMITE}
              onChange={(e) => setTexto(e.target.value)}
              onScroll={(e) => {
                if (fundo.current) fundo.current.scrollTop = e.currentTarget.scrollTop;
              }}
              className="whatsapp-mensagem-campo"
              spellCheck={false}
            />
          </div>
          <p className="whatsapp-mensagem-contador">
            {texto.length} / {LIMITE}
          </p>
        </div>
      </div>

      <div className="whatsapp-variaveis">
        <p className="whatsapp-variaveis-rotulo">Toque para inserir no texto</p>
        <div className="whatsapp-variaveis-lista">
          {VARIAVEIS.map((v) => (
            <button
              key={v.variavel}
              type="button"
              className="whatsapp-variavel"
              onClick={() => inserir(v.variavel)}
            >
              + {v.label}
            </button>
          ))}
        </div>
      </div>

      <section className="whatsapp-previa" aria-label="Como o cliente recebe">
        <p className="whatsapp-variaveis-rotulo">Como o cliente recebe</p>
        <div className="whatsapp-previa-balao">
          <p className="whatsapp-previa-texto">{preencher(texto)}</p>
          <p className="whatsapp-previa-hora">
            14:30
            <img src={checksVerde} alt="" width={14} height={14} />
          </p>
        </div>
      </section>
    </TelaAjustes>
  );
}
