// BOOK-03 — Seus dados (só a tela; dados de exemplo do Figma 03 e 12)
// Com ?estado=erro, mostra o WhatsApp incompleto com a mensagem de erro (Figma 12).
// Com ?estado=reservado, confirmar abre o aviso C3 (alguém pegou o horário antes).
import { useState } from "react";
import { useCarregando } from "@/presentation/hooks/useCarregando";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { HorarioReservadoSheet } from "@/presentation/components/agendamento/HorarioReservadoSheet";
import { Button } from "@/presentation/components/ui/Button";
import { IconButton } from "@/presentation/components/ui/IconButton";
import { StepProgress } from "@/presentation/components/ui/StepProgress";
import { TextField } from "@/presentation/components/ui/TextField";
import { validarFormulario } from "@/presentation/utils/validarFormulario";
import voltarIcon from "@/presentation/assets/icons/voltar-18.svg";
import cadeadoIcon from "@/presentation/assets/icons/cadeado-20.svg";
import { REGRA } from "@/presentation/utils/regrasDeCampo";
import {
  NEGOCIO,
  escolhaNaUrl,
  lerEscolha,
  nomeDeQuem,
  precoEmReais,
  somarMinutos,
} from "@/presentation/components/agendamento/agendarExemplo";

export default function SeusDadosPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const comErro = params.get("estado") === "erro";
  const [nome, setNome] = useState(comErro ? "Lucas Andrade" : "");
  const [whatsapp, setWhatsapp] = useState(comErro ? "(19) 9 8765-43" : "");
  const horarioTomado = params.get("estado") === "reservado";
  const [avisoReservado, setAvisoReservado] = useState(false);

  // A escolha da tela anterior vem pela URL; sem ela, volta a escolher o horário.
  const escolha = lerEscolha(params);
  const { servico, profissional, dia, hora } = escolha;
  const completa = servico && dia && hora;
  const naUrl = escolhaNaUrl({
    servico: servico?.id,
    com: profissional?.id,
    dia: dia?.id,
    hora,
  });
  const voltarAoHorario = () => navigate(`/${slug}/agendar${naUrl}`);
  const irParaPronto = () => navigate(`/${slug}/agendar/pronto${naUrl}`);

  const [carregando, executar] = useCarregando();
  const confirmar = (e) => {
    e.preventDefault();
    // Nome ou WhatsApp vazio: mostra o erro no campo e não confirma.
    if (!validarFormulario(e.currentTarget)) return;
    // O botão mostra "carregando" enquanto confirma (o tempo imita o servidor).
    executar(() => {
      if (horarioTomado) setAvisoReservado(true);
      else irParaPronto();
    });
  };

  return (
    <form onSubmit={confirmar} noValidate className="seus-dados">
      <header className="seus-dados-cabecalho">
        <IconButton
          icon={voltarIcon}
          iconSize={18}
          label="Voltar"
          onClick={voltarAoHorario}
          className="seus-dados-botao-icone"
        />
        <h1 className="seus-dados-titulo">Seus dados</h1>
      </header>
      <StepProgress current={2} total={3} className="seus-dados-passos" />

      <main className="seus-dados-conteudo">
        {completa ? (
          <section className="seus-dados-secao">
            <h2 className="seus-dados-subtitulo">{servico.nome}</h2>
            <p className="seus-dados-texto">
              {dia.longo} · {hora} às {somarMinutos(hora, servico.minutos)}
            </p>
            <p className="seus-dados-texto">
              {NEGOCIO.nome} · com {nomeDeQuem(profissional)} · {precoEmReais(servico.preco)}
            </p>
          </section>
        ) : (
          <section className="seus-dados-secao">
            <h2 className="seus-dados-subtitulo">Falta escolher o horário</h2>
            <Button variant="secundario" onClick={voltarAoHorario}>
              Escolher horário
            </Button>
          </section>
        )}

        <TextField
          label="Seu nome"
          {...REGRA.texto}
          required
          placeholder="Lucas Andrade"
          autoComplete="name"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <TextField
          label="WhatsApp"
          {...REGRA.whatsapp}
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="(19) 9 0000-0000"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          hint={
            comErro
              ? "Faltam números. Confira: (DDD) 9 0000-0000"
              : "Você recebe a confirmação e o lembrete por aqui."
          }
          hintTone={comErro ? "erro" : "neutro"}
        />

        <section className="seus-dados-secao-2">
          <img src={cadeadoIcon} alt="" width={20} height={20} className="seus-dados-imagem" />
          <div className="seus-dados-bloco">
            <p className="seus-dados-texto-2">Sem cadastro, sem senha</p>
            <p className="seus-dados-texto-3">
              Na próxima vez seus dados já aparecem preenchidos neste celular.
            </p>
          </div>
        </section>
      </main>

      <footer className="seus-dados-rodape">
        <p className="seus-dados-texto-4">Você pode cancelar ou remarcar até 2h antes.</p>
        <Button
          type="submit"
          className="seus-dados-botao"
          carregando={carregando}
          disabled={!completa}
        >
          Confirmar agendamento
        </Button>
        <p className="seus-dados-texto-5">
          Ao confirmar, você recebe a confirmação e os lembretes pelo WhatsApp e concorda com os{" "}
          <Link to="/termos" className="seus-dados-link">
            Termos de uso
          </Link>{" "}
          e a{" "}
          <Link to="/privacidade" className="seus-dados-link">
            Política de privacidade
          </Link>
          .
        </p>
      </footer>

      <HorarioReservadoSheet
        open={avisoReservado}
        onClose={() => setAvisoReservado(false)}
        onFicar={irParaPronto}
        onOutrosDias={voltarAoHorario}
      />
    </form>
  );
}
