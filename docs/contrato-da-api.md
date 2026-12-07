# Contrato da API (o que o front espera)

Escrito em 7/12/2026 a partir das telas prontas do front, para quem está construindo o back-end.
Segue os nomes que o back já usa (`snake_case`, `id_servico`, `duracao_minutos`...).
Regras de produto em [decisoes-de-produto.md](decisoes-de-produto.md).

Legenda: ✅ já existe no back · 🆕 falta criar · ✏️ existe, mas precisa mudar.

## Regras gerais

| Assunto | Combinado |
| --- | --- |
| Formato | JSON, `snake_case`. |
| Datas e horas | ISO 8601 **com fuso**: `2026-11-09T17:00:00-03:00`. Nunca tirar o fuso sem converter (hoje `_normalizar_dt` corta e dá 3 h de diferença). |
| Só data | `2026-11-09`. Só hora: `17:00`. |
| Dinheiro | Número **em centavos**, inteiro: `6000` = R$ 60,00. O front formata. |
| Duração | Minutos, inteiro: `50`. |
| Telefone | Só números com DDI: `5519987654321`. O front formata e valida. |
| Login | `Authorization: Bearer <token>` (JWT). Token vencido ou inválido → **401** (o front manda para /entrar). |
| Permissão | Sem permissão → **403**. Coisa de outra empresa → **404** (não revelar que existe). |
| Erros | `{ "detail": "Mensagem em português que pode ir para a tela" }`. Erro de campo: `422` com `{ "detail": [{ "campo": "telefone", "mensagem": "..." }] }`. |
| Horário tomado | **409** ao criar ou remarcar num horário que acabou de ser ocupado (o front mostra o aviso C3). |
| Listas | Arrays simples. Se precisar paginar: `?pagina=1&por_pagina=50` e resposta `{ "itens": [], "total": 0 }`. |

## Enums

| Campo | Valores |
| --- | --- |
| `confirmacao` | `aguardando_sinal`, `confirmado`, `cancelado`, `expirado` |
| `atendimento` | `a_atender`, `atendido`, `faltou` |
| `papel` | `dono`, `profissional` |
| `cancelado_por` | `cliente`, `profissional` |
| `origem` | `link`, `manual` |
| `tipo` (financeiro) | `entrada`, `saida` |
| `forma_pagamento` | `pix`, `dinheiro`, `cartao` |
| `tipo_chave_pix` | `cpf`, `cnpj`, `email`, `telefone`, `aleatoria` |

✏️ O campo `status` em texto livre (`"Pendente"`, `"Cancelado"`) vira os dois campos `confirmacao` e `atendimento`.

## Objetos

```jsonc
// Servico
{ "id_servico": 2, "nome": "Corte + barba", "descricao": "", "duracao_minutos": 50,
  "preco_centavos": 6000, "sinal_centavos": 1800, "visivel": true,
  "profissionais": [1, 2] }          // ids de quem faz

// Profissional
{ "id_profissional": 1, "nome": "Rafael Souza", "cargo": "Dono", "papel": "dono",
  "telefone": "5519981234567", "iniciais": "RS" }

// Agendamento (visão do profissional)
{ "id_agendamento": 10, "inicio": "2026-11-09T17:00:00-03:00", "fim": "2026-11-09T17:50:00-03:00",
  "confirmacao": "aguardando_sinal", "atendimento": "a_atender",
  "sinal_centavos": 1800, "sinal_recebido": false, "expira_em": "2026-11-09T16:35:00-03:00",
  "valor_centavos": 6000, "origem": "link",
  "cliente": { "id_cliente": 5, "nome": "Lucas Andrade", "telefone": "5519987654321", "visitas": 8 },
  "servico": { "id_servico": 2, "nome": "Corte + barba", "duracao_minutos": 50 },
  "profissional": { "id_profissional": 1, "nome": "Rafael Souza" } }
```

## Rotas

### Conta (profissional)

| | Método e caminho | Envia | Recebe | Tela |
| --- | --- | --- | --- | --- |
| ✅ | `POST /auth/login` | formulário `username`, `password` | `{ access_token }` | Entrar |
| 🆕 | `POST /auth/cadastro` | `nome`, `email`, `senha` | `{ access_token }` | Criar conta |
| 🆕 | `POST /auth/esqueci-senha` | `email` | 204 (sempre, mesmo se o e-mail não existe) | Esqueci a senha |
| 🆕 | `POST /auth/nova-senha` | `token`, `senha` | 204 | Link do e-mail |
| 🆕 | `GET /eu` | — | `{ profissional, empresa: { nome, slug_url, cadastro_completo } }` com `papel` | Painel (menu e permissões) |

### Página pública e agendar (cliente, sem login)

| | Método e caminho | Envia | Recebe | Tela |
| --- | --- | --- | --- | --- |
| ✏️ | `GET /public/{slug}` | — | empresa (abaixo). **404** se não existe | 01 página do profissional, 14 link não encontrado |
| 🆕 | `GET /public/{slug}/horarios` | `?servico=2&profissional=1&data=2026-11-09` (profissional opcional = qualquer um) | `{ "manha": ["09:00"], "tarde": ["16:30"], "noite": [] }` | 02 escolher horário |
| 🆕 | `GET /public/{slug}/dias` | `?servico=2&profissional=1&de=2026-11-01&ate=2026-11-30` | `[{ "data": "2026-11-09", "livre": true }]` | C7 calendário, 11 lotado |
| 🆕 | `POST /public/{slug}/agendamentos` | `id_servico`, `id_profissional` (ou `null`), `inicio`, `cliente: { nome, telefone }` | agendamento do cliente (abaixo) com `token`. **409** se o horário foi tomado | 03 seus dados → 04/05 |

`GET /public/{slug}` precisa trazer, além do que já traz:

```jsonc
{ "nome_fantasia": "Rafa Barber", "slug_url": "rafabarber", "descricao": "Barbearia no centro de Campinas",
  "endereco": "R. Barão de Jaguara, 1200", "bairro": "Centro", "telefone": "5519981234567",
  "instagram": "rafabarber", "foto_url": null, "fotos": [],
  "horario_resumo": "Seg a Sáb · 9h às 19h", "aberto_agora": true, "fecha_as": "19:00",
  "proximo_livre": "2026-11-09T16:30:00-03:00",
  "pausada_ate": null,                       // data = agenda pausada (13)
  "pix": { "chave": "rafabarber@email.com", "titular": "Rafael Souza" },
  "regras": { "prazo_remarcar_horas": 2, "sinal_prazo_minutos": 30 },
  "servicos": [/* Servico */], "profissionais": [/* Profissional sem telefone */] }
```

### Link do cliente (quem tem o token)

| | Método e caminho | Envia | Recebe | Tela |
| --- | --- | --- | --- | --- |
| ✏️ | `GET /agendamentos/token/{token}` | — | agendamento + empresa (nome, endereço, telefone) + `pode_alterar_ate`. **404** se não existe | 07 seu agendamento |
| 🆕 | `POST /agendamentos/token/{token}/remarcar` | `inicio` | agendamento. **409** horário tomado, **422** fora do prazo | 08 remarcar → 09 |
| 🆕 | `POST /agendamentos/token/{token}/trocar-servico` | `id_servico` | agendamento | C5 trocar serviço |
| 🆕 | `POST /agendamentos/token/{token}/cancelar` | — | 204. **422** fora do prazo | C6 → 10 cancelado |
| 🆕 | `PATCH /agendamentos/token/{token}/dados` | `nome`, `telefone` | agendamento | Meus dados |
| 🆕 | `POST /agendamentos/token/{token}/ja-paguei` | — | 204 (só avisa o profissional) | 04 "Já paguei" |
| 🆕 | `POST /meus-horarios` | `tokens: [...]` (os guardados no celular) | lista de agendamentos | Meus horários |

### Agenda (profissional)

| | Método e caminho | Envia | Recebe | Tela |
| --- | --- | --- | --- | --- |
| ✏️ | `GET /profissional/agendamentos` | `?de=2026-11-09&ate=2026-11-09&profissional=1` | lista de Agendamento. Profissional (papel) só vê os dele | Hoje, semana, mês |
| ✅ | `GET /profissional/agendamentos/{id}` | — | Agendamento | P1 detalhes |
| 🆕 | `POST /profissional/agendamentos` | `id_servico`, `id_profissional`, `inicio`, `cliente` (id ou nome + telefone) | Agendamento (`origem: manual`). **409** ocupado | P2 novo agendamento |
| 🆕 | `PATCH /profissional/agendamentos/{id}` | `atendimento` e/ou `inicio` | Agendamento | Marcar atendido/faltou |
| 🆕 | `POST /profissional/agendamentos/{id}/sinal-recebido` | — | Agendamento (`confirmado`) | P1 "Marcar sinal recebido" |
| 🆕 | `POST /profissional/agendamentos/{id}/cancelar` | — | 204 | P1 "Cancelar horário" |
| 🆕 | `GET/POST/DELETE /profissional/bloqueios` | `inicio`, `fim`, `id_profissional`, `motivo` | bloqueio | Bloquear horário, folgas |
| 🆕 | `GET /notificacoes` · `PATCH /notificacoes/{id}` | `lida: true` | `[{ id, tipo, texto, criado_em, lida, id_agendamento }]` | Notificações |

### Mensagens (WhatsApp por link wa.me)

| | Método e caminho | Envia | Recebe | Tela |
| --- | --- | --- | --- | --- |
| 🆕 | `GET /mensagens/para-enviar` | `?data=2026-11-09` | `[{ id, tipo, id_agendamento, cliente: { nome, telefone }, texto }]` (texto já preenchido) | Aba WhatsApp, aviso na agenda |
| 🆕 | `POST /mensagens/{id}/enviada` | — | 204 | Depois de tocar em Enviar |
| 🆕 | `GET /mensagens/modelos` · `PUT /mensagens/modelos/{tipo}` | `texto`, `antecedencia` (só lembrete: `30min`, `1h`, `2h`, `1dia`) | modelo | Editar modelo |

`tipo` da mensagem: `confirmacao`, `lembrete`, `remarcacao`, `cancelamento`. Variáveis no texto: `{nome}`, `{horário}`, `{data}`, `{serviço}`, `{profissional}`, `{link}`.

### Clientes (dono; profissional só os que atendeu)

| | Método e caminho | Envia | Recebe |
| --- | --- | --- | --- |
| 🆕 | `GET /clientes` | `?busca=&filtro=sumidos` | `[{ id_cliente, nome, telefone, visitas, ultima_visita, faltas }]` |
| 🆕 | `GET /clientes/{id}` | — | cliente + `historico` (agendamentos) + `anotacao`, `aniversario` |
| 🆕 | `POST /clientes` · `PATCH /clientes/{id}` · `DELETE /clientes/{id}` | `nome`, `telefone`, `aniversario`, `anotacao` | cliente. **409** telefone repetido |

### Resumo e financeiro (só dono)

| | Método e caminho | Envia | Recebe |
| --- | --- | --- | --- |
| 🆕 | `GET /resumo?mes=2026-11` | — | `{ faturado_centavos, comparacao_percentual, atendimentos, faltas_percentual, ticket_medio_centavos, dias_semana: [7 números], mais_vendidos: [{ id_servico, nome, vezes, total_centavos }] }` |
| 🆕 | `GET /financeiro?mes=2026-11` | `&tipo=entrada` opcional | `{ entradas_centavos, saidas_centavos, saldo_centavos, lancamentos: [{ id, tipo, titulo, categoria, forma_pagamento, valor_centavos, data, automatico }] }` |
| 🆕 | `POST /financeiro` · `DELETE /financeiro/{id}` | `tipo`, `titulo`, `categoria`, `forma_pagamento`, `valor_centavos`, `data` | lançamento |

Atendimento marcado como `atendido` gera uma entrada automática (`automatico: true`).

### Cadastro e ajustes (só dono)

| | Método e caminho | Envia |
| --- | --- | --- |
| 🆕 | `GET/PATCH /empresa` | `nome_fantasia`, `slug_url` (**409** se usado ou reservado), `area`, `telefone`, `endereco`, `bairro`, `instagram`, `descricao`, `atende_em` |
| 🆕 | `POST /empresa/foto` | arquivo (multipart) |
| 🆕 | `GET/POST/PATCH/DELETE /servicos` | Servico |
| 🆕 | `GET/PUT /horarios` | `[{ dia_semana: 1, abre: "09:00", fecha: "19:00", pausas: [{ de, ate }], id_profissional: null }]` |
| 🆕 | `GET/POST/PATCH/DELETE /equipe` | `nome`, `telefone`, `cargo`, `papel`, `servicos` → convite com link |
| 🆕 | `PUT /pix` | `tipo_chave_pix`, `chave`, `titular` |
| 🆕 | `PUT /regras` | `sinal_tipo` (`fixo`/`percentual`), `sinal_valor`, `prazo_remarcar_horas` |
| 🆕 | `POST /empresa/pausar` · `DELETE /empresa/pausar` | `ate` (data) |

Slugs reservados (não podem ser usados): `a`, `painel`, `entrar`, `criar-conta`, `cadastro`, `meus-horarios`, `termos`, `privacidade`, `esqueci-senha`, `api`.

## Tarefas automáticas no back

- A cada minuto: `aguardando_sinal` com `expira_em` vencido vira `expirado` (o horário volta a ficar livre).
- Gerar os itens de `GET /mensagens/para-enviar` (confirmação ao agendar, lembrete na antecedência escolhida, remarcação e cancelamento).
- Reativar a agenda no fim da pausa.
