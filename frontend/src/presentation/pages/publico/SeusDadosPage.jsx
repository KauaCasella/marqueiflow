// BOOK-03 — Passo 3 de 3: seus dados (Figma 03 e 12, celular e computador).
// "Lembrar meus dados neste celular" guarda nome e WhatsApp neste navegador para a próxima vez.
// Com ?estado=erro, mostra o WhatsApp incompleto com a mensagem de erro (Figma 12).
// Com ?estado=reservado, confirmar abre o aviso C3 (alguém pegou o horário antes).
import { useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import {
  guardarDadosNoCelular,
  apagarDadosDoCelular,
  lerDadosDoCelular,
} from "@/infrastructure/dadosNoCelular";
import { FluxoAgendar } from "@/presentation/components/agendamento/FluxoAgendar";
import { HorarioReservadoSheet } from "@/presentation/components/agendamento/HorarioReservadoSheet";
import { Button } from "@/presentation/components/ui/Button";
import { Switch } from "@/presentation/components/ui/Switch";
import { TextField } from "@/presentation/components/ui/TextField";
import { useCarregando } from "@/presentation/hooks/useCarregando";
import { REGRA } from "@/presentation/utils/regrasDeCampo";
import { validarFormulario } from "@/presentation/utils/validarFormulario";
import {
  NEGOCIO,
  escolhaNaUrl,
  escolhaOuExemplo,
  nomeDeQuem,
  precoEmReais,
  somarMinutos,
} from "@/presentation/components/agendamento/agendarExemplo";

export default function SeusDadosPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const comErro = params.get("estado") === "erro";
  const horarioTomado = params.get("estado") === "reservado";
  const [guardados] = useState(lerDadosDoCelular);
  const [nome, setNome] = useState(comErro ? "Lucas Andrade" : (guardados?.nome ?? ""));
  const [whatsapp, setWhatsapp] = useState(
    comErro ? "(19) 9 8765-43" : (guardados?.whatsapp ?? ""),
  );
  const [lembrar, setLembrar] = useState(true);
  const [avisoReservado, setAvisoReservado] = useState(false);

  const { servico, profissional, dia, hora } = escolhaOuExemplo(params);
  const naUrl = escolhaNaUrl({ servico: servico.id, com: profissional?.id, dia: dia.id, hora });
  const voltarAoHorario = () => navigate(`/${slug}/agendar/horario${naUrl}`);
  const irParaPronto = () => navigate(`/${slug}/agendar/pronto${naUrl}`);

  const [carregando, executar] = useCarregando();
  const confirmar = (e) => {
    e.preventDefault();
    // Nome ou WhatsApp vazio ou errado: mostra o erro no campo e não confirma.
    if (!validarFormulario(e.currentTarget)) return;
    if (lembrar) guardarDadosNoCelular({ nome: nome.trim(), whatsapp });
    else apagarDadosDoCelular();
    // O botão mostra "carregando" enquanto confirma (o tempo imita o servidor).
    executar(() => {
      if (horarioTomado) setAvisoReservado(true);
      else irParaPronto();
    });
  };

  return (
    <FluxoAgendar
      as="form"
      onSubmit={confirmar}
      noValidate
      titulo="Seus dados"
      passo={3}
      nomeDoPasso="Seus dados"
      onVoltar={voltarAoHorario}
      resumo={
        <section className="seus-dados-secao">
          <h2 className="seus-dados-subtitulo">{servico.nome}</h2>
          <p className="seus-dados-texto">
            {dia.longo} · {hora} às {somarMinutos(hora, servico.minutos)}
          </p>
          <p className="seus-dados-texto">
            {NEGOCIO.nome} · com {nomeDeQuem(profissional)} · {precoEmReais(servico.preco)}
          </p>
        </section>
      }
      acao={
        <>
          <p className="seus-dados-texto-4">Você pode cancelar ou remarcar até 2h antes.</p>
          <Button type="submit" className="seus-dados-botao" carregando={carregando}>
            Confirmar agendamento
          </Button>
          <p className="seus-dados-texto-5">
            Ao confirmar, você concorda com os{" "}
            <Link to="/termos" className="seus-dados-link">
              Termos de uso
            </Link>{" "}
            e a{" "}
            <Link to="/privacidade" className="seus-dados-link">
              Política de privacidade
            </Link>
            .
          </p>
        </>
      }
    >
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

      <section className="seus-dados-lembrar">
        <div className="seus-dados-lembrar-texto">
          <p className="seus-dados-texto-2">Lembrar meus dados neste celular</p>
          <p className="seus-dados-texto-3">
            Na próxima vez, é só confirmar. Sem cadastro e sem senha.
          </p>
        </div>
        <Switch checked={lembrar} onChange={setLembrar} label="Lembrar meus dados neste celular" />
      </section>

      <HorarioReservadoSheet
        open={avisoReservado}
        onClose={() => setAvisoReservado(false)}
        onFicar={irParaPronto}
        onOutrosDias={voltarAoHorario}
      />
    </FluxoAgendar>
  );
}
