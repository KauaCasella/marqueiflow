// 13f — Ajustes › Dúvidas frequentes (só a tela; perguntas e respostas de exemplo do Figma).
// A busca filtra as perguntas; tocar numa abre ou fecha a resposta (uma aberta por vez).
import { linkDoSuporte } from "@/domain/whatsapp";
import { useId, useState } from "react";
import { Link } from "react-router";
import { TelaAjustes } from "@/presentation/components/ajustes/TelaAjustes";
import { Button } from "@/presentation/components/ui/Button";
import { TextField } from "@/presentation/components/ui/TextField";
import buscaIcon from "@/presentation/assets/icons/busca-18.svg";
import maisIcon from "@/presentation/assets/icons/mais-16-escuro.svg";
import menosIcon from "@/presentation/assets/icons/menos-16-escuro.svg";
import conversaIcon from "@/presentation/assets/icons/conversa-18-branco.svg";

const DUVIDAS = [
  {
    id: "agenda",
    pergunta: "Como o cliente agenda comigo?",
    resposta:
      "Ele abre o seu link, escolhe o serviço, o profissional e um horário livre. Pronto: aparece na sua agenda e ele recebe a confirmação no WhatsApp.",
  },
  {
    id: "sinal",
    pergunta: "Como funciona o sinal pelo Pix?",
    resposta:
      "Você escolhe quanto cobrar em Ajustes › Sinal. O cliente paga direto na sua chave Pix e o horário fica garantido. Sem pagar no prazo, o horário volta a ficar livre.",
  },
  {
    id: "equipe",
    pergunta: "Posso ter mais de um profissional?",
    resposta:
      "Pode. Em Ajustes › Profissionais você adiciona quem atende com você, escolhe os serviços de cada um e o horário. Cada um vê só a própria agenda.",
  },
  {
    id: "link",
    pergunta: "Como mudo meu link?",
    resposta:
      "Em Ajustes › Dados da empresa, no campo Seu link. O link antigo para de funcionar, então avise quem já tinha.",
  },
  {
    id: "whatsapp",
    pergunta: "Preciso conectar meu WhatsApp?",
    resposta:
      "Não. As mensagens ficam prontas na aba WhatsApp: você toca em Enviar e ela abre no seu WhatsApp, na conversa do cliente. O envio automático vai chegar num plano pago.",
  },
  {
    id: "plano",
    pergunta: "Como cancelo ou troco meu plano?",
    resposta: "Em Ajustes › Plano. Se precisar de ajuda, fale com o suporte pelo WhatsApp.",
  },
];

const semAcento = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export default function AjudaPage() {
  const [busca, setBusca] = useState("");
  const [aberta, setAberta] = useState("agenda");
  const base = useId();

  const termo = semAcento(busca.trim());
  const lista = DUVIDAS.filter(
    (d) => !termo || semAcento(`${d.pergunta} ${d.resposta}`).includes(termo),
  );

  return (
    <TelaAjustes titulo="Dúvidas frequentes" className="ajuda-conteudo">
      <TextField
        aria-label="Buscar uma dúvida"
        type="search"
        placeholder="Buscar uma dúvida"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        prefix={<img src={buscaIcon} alt="" width={18} height={18} />}
        className="ajuda-busca"
      />

      {lista.length > 0 ? (
        <ul className="ajuda-lista mov-lista">
          {lista.map((d) => {
            const estaAberta = aberta === d.id;
            const respostaId = `${base}-${d.id}`;
            return (
              <li key={d.id} className="ajuda-item">
                <button
                  type="button"
                  aria-expanded={estaAberta}
                  aria-controls={respostaId}
                  onClick={() => setAberta(estaAberta ? null : d.id)}
                  className="ajuda-pergunta"
                >
                  {d.pergunta}
                  <img
                    src={estaAberta ? menosIcon : maisIcon}
                    alt=""
                    width={16}
                    height={16}
                    className="mov-seta"
                  />
                </button>
                {/* A resposta abre e fecha deslizando (a altura anima); fechada, fica fora do leitor. */}
                <div className="mov-altura" data-aberto={estaAberta} inert={!estaAberta}>
                  <div className="mov-altura-dentro">
                    <p id={respostaId} className="ajuda-resposta">
                      {d.resposta}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="ajuda-vazio mov-aparece">Nenhuma dúvida com “{busca.trim()}”.</p>
      )}

      {/* Abre a agenda do primeiro dia com o tour de novo (Figma · 18). */}
      <section className="ajuda-suporte">
        <h2 className="ajuda-suporte-titulo">Primeira vez por aqui?</h2>
        <p className="ajuda-suporte-texto">
          Veja de novo onde fica cada coisa no painel e como mexer na agenda.
        </p>
        <Button
          as={Link}
          to="/painel?estado=vazia&tour=1"
          variant="secundario"
          className="ajuda-suporte-botao"
        >
          Rever o tour do painel
        </Button>
        <Button
          as={Link}
          to="/painel?tour=agenda"
          variant="secundario"
          className="ajuda-suporte-botao"
        >
          Rever o tour da agenda
        </Button>
      </section>

      <section className="ajuda-suporte">
        <h2 className="ajuda-suporte-titulo">Não achou o que procurava?</h2>
        <p className="ajuda-suporte-texto">
          Fale com a gente pelo WhatsApp. Atendimento de seg a sex, das 9h às 18h.
        </p>
        <Button
          as="a"
          href={linkDoSuporte()}
          target="_blank"
          rel="noopener noreferrer"
          className="ajuda-suporte-botao"
        >
          <img src={conversaIcon} alt="" width={18} height={18} />
          Falar com o suporte
        </Button>
      </section>
    </TelaAjustes>
  );
}
