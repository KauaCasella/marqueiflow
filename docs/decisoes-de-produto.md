# Decisões de produto

Decididas em 7/12/2026, antes de codar o back-end (passo 2 do plano da auditoria).
Front e back seguem estas regras. Para mudar uma delas, atualize este arquivo primeiro.

## 1. Papéis da equipe

| Papel | Vê | Faz |
| --- | --- | --- |
| **Dono** | Tudo | Tudo: agenda de todos, clientes, resumo, financeiro, ajustes, equipe, WhatsApp |
| **Profissional** | Só a própria agenda e os clientes que atendeu | Atende, marca atendido/faltou, marca sinal recebido e bloqueia os próprios horários |

- O profissional **não vê**: financeiro, resumo, ajustes do negócio, equipe, WhatsApp e agenda dos outros.
- O back-end confere o papel em toda rota (não basta esconder no front) e filtra tudo pela empresa do usuário logado.
- Campo no back: `profissionais.papel` = `dono` | `profissional`.

## 2. Status do agendamento

Dois campos separados: um diz se o horário está de pé, o outro o que aconteceu no horário.

**`confirmacao`**: o horário está garantido?

| Valor | Quando |
| --- | --- |
| `aguardando_sinal` | Serviço com sinal, Pix ainda não marcado como recebido (prazo de 30 min) |
| `confirmado` | Sem sinal, ou sinal marcado como recebido |
| `cancelado` | Cancelado pelo cliente ou pelo profissional (guardar `cancelado_por`) |
| `expirado` | O sinal não foi marcado em 30 min e o horário voltou a ficar livre |

**`atendimento`**: o que aconteceu (só faz sentido com `confirmacao = confirmado`)

| Valor | Quando |
| --- | --- |
| `a_atender` | Padrão, até o horário passar |
| `atendido` | O profissional marcou que atendeu |
| `faltou` | O profissional marcou que o cliente faltou |

- A API manda e recebe esses valores exatos (minúsculos, com `_`). O texto da tela ("Aguardando sinal") é só do front.
- Hoje o front usa `aguardando-sinal` (com hífen) nos exemplos: trocar para `aguardando_sinal` ao ligar a API.
- O back hoje usa `"Pendente"` e `"Cancelado"` em texto livre: trocar pelo enum.

## 3. Sinal via Pix

- O Pix vai **direto para a chave do profissional**. O MarqueiFlow não recebe nem guarda dinheiro.
- A confirmação é **manual**: o profissional toca em "Marcar sinal recebido".
- Prazo de 30 min: se não for marcado, o agendamento vira `expirado` e o horário volta a ficar livre (tarefa automática no back).
- "Já paguei" do cliente só avisa o profissional; não confirma nada.
- Um PSP com confirmação automática fica para um plano pago no futuro.

## 4. WhatsApp

- No lançamento: **link wa.me**. O profissional envia confirmação, lembrete e avisos com um toque (mensagem pronta), do próprio WhatsApp.
- Sem conexão por QR (risco de bloqueio do número) e sem API oficial da Meta por enquanto.
- API oficial da Meta depois, num plano pago: cobra por mensagem (utilidade, perto de R$ 0,03 a R$ 0,05 cada) e exige empresa verificada e modelos aprovados.
- Consequência no front: as telas de "Conectar WhatsApp" (QR), "Número do marqueiflow" e as promessas de "mensagens automáticas" na landing precisam mudar. Ver a lista no fim.

## O que muda no front (a fazer, com autorização)

1. **Equipe**: esconder do profissional os itens que ele não vê (Resumo, Financeiro, Ajustes do negócio, WhatsApp, colunas de outros na agenda).
2. **Status**: um só arquivo em `domain/` com os valores dos dois campos e o texto/cor de cada um, usado pela agenda, detalhes e cliente.
3. **Sinal**: "Marcar sinal recebido" já existe na tela; ao ligar a API, mudar a confirmação. Mostrar "expirado" na agenda.
4. **WhatsApp**:
   - Trocar a conexão por QR por mensagens prontas com botão "Enviar no WhatsApp" (confirmação, lembrete, remarcação, cancelamento).
   - Aviso na agenda dos lembretes a enviar hoje.
   - Revisar textos da landing que prometem envio automático.
   - Esconder "Número do marqueiflow (extra)" até existir.
