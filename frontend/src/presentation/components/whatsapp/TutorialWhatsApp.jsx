// 17f — WhatsApp · Tutorial: vídeo, passo a passo e dúvidas comuns. Só a tela; os botões ficam
// na página.
import playIcon from "@/presentation/assets/icons/play-22.svg";
import setaCinza from "@/presentation/assets/icons/seta-direita-12-cinza.svg";

const CAMINHO = ["WhatsApp", "Configurações", "Aparelhos conectados", "Conectar um aparelho"];

const PASSOS = [
  {
    titulo: "Comece a conexão",
    texto: (
      <>
        Na aba <strong>WhatsApp</strong>, toque em <strong>Conectar meu WhatsApp</strong>.
      </>
    ),
  },
  {
    titulo: "Escolha o número",
    texto: (
      <>
        Recomendamos <strong>o seu número</strong>: é grátis e o cliente responde direto para você.
      </>
    ),
  },
  {
    titulo: "Abra o WhatsApp no celular",
    texto: "Vá em Aparelhos conectados e toque em Conectar um aparelho.",
    caminho: true,
  },
  {
    titulo: "Escaneie ou digite o código",
    texto: (
      <>
        No computador, aponte a câmera para o QR code. No celular, toque em{" "}
        <strong>Conectar com número de telefone</strong> e digite o código.
      </>
    ),
  },
  {
    titulo: "Faça um teste",
    texto: "Agende um horário para você mesmo pelo seu link e veja a confirmação chegar.",
  },
];

const DUVIDAS = [
  {
    pergunta: "Tem custo?",
    resposta:
      "Usando o seu número, não. O extra pago é só para quem quiser enviar as mensagens do número do marqueiflow.",
  },
  {
    pergunta: "Preciso deixar o celular ligado?",
    resposta:
      "Não. Depois de conectado, as mensagens saem mesmo com o celular desligado. Só abra o WhatsApp no celular pelo menos uma vez a cada 14 dias.",
  },
  {
    pergunta: "As mensagens aparecem no meu WhatsApp?",
    resposta: "Sim. Ficam na conversa com cada cliente, como se você tivesse enviado.",
  },
  {
    pergunta: "Posso desconectar quando quiser?",
    resposta: "Pode. Aqui em WhatsApp › Desconectar, ou no celular, em Aparelhos conectados.",
  },
];

export function TutorialWhatsApp() {
  return (
    <>
      <div className="whatsapp-cabecalho">
        <h2 className="whatsapp-cabecalho-titulo">Como conectar o WhatsApp</h2>
        <p className="whatsapp-cabecalho-texto">
          Leva uns 2 minutos. Tenha em mãos o celular com o WhatsApp do negócio.
        </p>
      </div>

      {/* TODO(WA-01): tocar o vídeo de verdade quando ele existir. */}
      <button type="button" className="whatsapp-video" aria-label="Assistir: conectando em 2 min">
        <span className="whatsapp-video-play mov-pulso" aria-hidden="true">
          <img src={playIcon} alt="" width={22} height={22} />
        </span>
        <span className="whatsapp-video-titulo">Assista: conectando em 2 min</span>
        <span className="whatsapp-video-duracao">Vídeo · 1:58</span>
      </button>

      <h3 className="whatsapp-secao">Passo a passo</h3>
      <ol className="whatsapp-passos mov-lista">
        {PASSOS.map((p, i) => (
          <li key={p.titulo} className="whatsapp-passo">
            <span className="whatsapp-passo-numero" aria-hidden="true">
              {i + 1}
            </span>
            <div className="whatsapp-passo-texto">
              <p className="whatsapp-passo-titulo">{p.titulo}</p>
              <p className="whatsapp-passo-descricao">{p.texto}</p>
              {p.caminho && (
                <p className="whatsapp-caminho">
                  {CAMINHO.map((etapa, j) => (
                    <span key={etapa} className="whatsapp-caminho-parte">
                      {j > 0 && <img src={setaCinza} alt="" width={12} height={12} />}
                      <span className="whatsapp-caminho-etapa">{etapa}</span>
                    </span>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="whatsapp-secao">Dúvidas comuns</h3>
      <dl className="whatsapp-duvidas">
        {DUVIDAS.map((d) => (
          <div key={d.pergunta} className="whatsapp-duvida">
            <dt className="whatsapp-duvida-pergunta">{d.pergunta}</dt>
            <dd className="whatsapp-duvida-resposta">{d.resposta}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
