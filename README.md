# Wedding Scoreboard

Crie APENAS O FRONTEND de um sistema web responsivo, com foco prioritário em uso pelo celular, para ser utilizado como sistema de pontuação durante uma festa de casamento.

IMPORTANTE: neste momento NÃO implementar backend, banco de dados, autenticação real, APIs, Supabase ou qualquer integração externa.

Toda a aplicação deve funcionar utilizando dados mockados locais, mas a estrutura do código deve ser organizada de forma que futuramente seja simples substituir os mocks por uma API/backend real.

1. Conceito

O sistema será utilizado pelos convidados durante o casamento para participar de brincadeiras e tarefas, acumular pontos e competir individualmente e por mesa.

Existirão:

convidados;

administradores;

mesas;

tarefas;

brincadeiras;

pontuações;

rankings;

fotos;

QR Codes.

A aplicação deve ter uma experiência extremamente simples e rápida para uso em celular.

2. Identidade visual

Criar uma interface:

predominantemente branca;

verde como cor principal;

moderna;

limpa;

minimalista;

inspirada no Metro Design / Microsoft Metro;

mobile-first;

responsiva para desktop e tablet.

Utilizar:

cards grandes;

botões grandes;

ícones;

tipografia legível;

bastante espaço entre elementos;

poucos elementos por tela;

feedback visual para ações;

animações sutis.

Evitar:

excesso de sombras;

excesso de gradientes;

interfaces muito complexas;

telas visualmente poluídas.

A experiência deve parecer uma aplicação feita especificamente para um evento, e não um sistema corporativo.

3. Arquitetura do frontend

Organizar o frontend de maneira modular.

Criar uma camada de serviços/mock API, por exemplo:

mockUsersService

mockTablesService

mockTasksService

mockQuizService

mockPhotosService

mockRankingService

mockScoreService

Os componentes NÃO devem espalhar arrays de dados diretamente pela interface.

Centralizar os dados mockados e as operações simuladas.

Por exemplo:

services/
  mockUsersService
  mockTablesService
  mockTasksService
  mockQuizService
  mockPhotosService
  mockRankingService
  mockScoreService

data/
  users
  tables
  tasks
  quiz
  photos
  scoreEvents


Utilizar TypeScript com interfaces/types bem definidos.

Criar modelos para:

User

Table

Task

ScoreEvent

Quiz

QuizQuestion

Photo

PaymentRule

A ideia é que posteriormente os serviços mockados possam ser substituídos por chamadas HTTP sem precisar refazer os componentes.

4. Usuários mockados

Os usuários serão pré-cadastrados.

Não criar tela de cadastro.

Criar dados mockados contendo:

Usuário

id

nome

telefone

mesaId

tipo: guest | admin

qrCode

pontos

Os telefones completos devem existir nos dados mockados, mas nunca devem ser exibidos integralmente na interface.

Criar pelo menos:

5 mesas;

5 a 8 convidados por mesa;

2 administradores.

Criar nomes fictícios.

5. Identificação do convidado

Não criar autenticação real.

Simular o fluxo de login no frontend.

Fluxo:

Tela 1 — Selecionar mesa

Mostrar cards com as mesas.

Exemplo:

Mesa 1
Mesa 2
Mesa 3
Mesa 4
Mesa 5

Tela 2 — Selecionar usuário

Depois que a mesa for selecionada, mostrar somente os convidados daquela mesa.

Exemplo:

"Quem é você?"

[ João ]

[ Maria ]

[ Carlos ]

Tela 3 — Confirmar identidade

Solicitar parte do telefone.

Exemplo:

"Digite os 4 últimos números do seu telefone"

Validar contra o telefone mockado.

Se estiver correto:

→ entrar no sistema.

Se estiver errado:

→ mostrar mensagem de erro.

Manter o usuário selecionado em um estado global/local storage para simular uma sessão.

6. Modo administrador

Criar uma forma simples de alternar entre usuário convidado e administrador durante o desenvolvimento.

Pode existir uma tela inicial ou opção de "Modo demonstração".

Exemplo:

"Entrar como convidado"

"Entrar como administrador"

Isso serve somente para demonstração do frontend.

Não implementar autenticação real.

7. Navegação do convidado

Criar navegação mobile.

Sugestão de menu inferior:

Início

Ranking

Brincadeiras

Fotos

Meu QR

A navegação deve ficar fixa na parte inferior em dispositivos móveis.

8. Home do convidado

Mostrar de forma muito destacada:

Minha pontuação

Exemplo:

1.250

PONTOS

Mostrar também:

8º lugar

no ranking individual.

Mostrar a mesa do usuário.

Abaixo, criar cards de acesso rápido:

Quiz

Tirar foto

Tarefas

Ranking

Meu QR Code

Mostrar também atividades disponíveis.

9. Ranking individual

Criar ranking com todos os convidados.

Mostrar:

posição;

nome;

mesa;

pontos.

Exemplo:

🥇 João — Mesa 3 — 2.500
🥈 Maria — Mesa 1 — 2.350
🥉 Carlos — Mesa 5 — 2.100

Destacar visualmente o usuário atual.

Criar uma interface agradável para os três primeiros colocados.

10. Ranking por mesa

Criar segundo ranking.

IMPORTANTE:

O ranking das mesas utiliza a MÉDIA de pontos por convidado, e não a soma.

Exemplo:

Mesa 1:

João — 1.000
Maria — 2.000
Carlos — 3.000

Média:

2.000 pontos

Mostrar:

1º Mesa 1 — 2.000 média
2º Mesa 3 — 1.850 média
3º Mesa 2 — 1.700 média

Permitir alternar entre:

Ranking Individual

e

Ranking por Mesa

11. Sistema de pontuação mockado

Criar uma estrutura de score events.

Cada evento deve possuir:

id;

userId;

taskId ou activityId;

nome da atividade;

pontos;

data;

tipo.

O frontend deve calcular a pontuação a partir desses dados mockados sempre que possível.

Criar funções simuladas como:

getUserScore(userId)
getIndividualRanking()
getTableRanking()
addScore(...)


Essas funções devem apenas alterar o estado local/mock durante a demonstração.

Não existe persistência real necessária.

Se possível, utilizar localStorage para manter as alterações durante a sessão do navegador.

12. Quiz — Noivo ou Noiva

Criar uma brincadeira de quiz.

Cada pergunta possui:

id;

pergunta;

ordem;

pontos;

resposta correta.

Opções:

Noiva

Noivo

Impasse

Tela do convidado

Mostrar uma pergunta por vez.

Exemplo:

Pergunta 1

"Quem é mais provável de chegar atrasado?"

[ NOIVA ]

[ NOIVO ]

[ IMPASSE ]

Permitir que o convidado selecione sua resposta.

Antes do administrador iniciar a brincadeira:

respostas podem ser alteradas.

Depois que o administrador iniciar:

respostas ficam bloqueadas.

13. Tela administrativa do Quiz

Criar uma tela exclusiva para administrador.

Mostrar:

status do quiz;

lista de perguntas;

pergunta atual;

respostas.

Botão:

INICIAR BRINCADEIRA

Depois de iniciar:

Mostrar:

BRINCADEIRA INICIADA

E bloquear alterações das respostas dos convidados.

Para cada pergunta, permitir ao administrador definir a resposta correta.

Exemplo:

Resposta definitiva:

[ NOIVA ]

[ NOIVO ]

[ IMPASSE ]

Botão:

CONFIRMAR RESPOSTA

Ao confirmar:

mostrar quais participantes acertaram;

calcular os pontos;

atualizar os pontos mockados;

avançar para a próxima pergunta.

Tudo deve funcionar somente no frontend utilizando estado mock.

14. Fotos

Criar uma tela chamada:

Fotos

O convidado poderá:

tirar foto;

selecionar uma foto do dispositivo;

visualizar a galeria.

Criar uma interface de câmera usando as capacidades disponíveis do navegador, mas caso o ambiente não permita câmera, disponibilizar seleção de imagem como fallback.

15. Regra de pontuação das fotos

Cada foto vale uma quantidade configurável de pontos.

Criar mock:

photoPoints = 50
photoIntervalMinutes = 10


Regra:

O usuário só ganha pontos por uma foto a cada 10 minutos.

Exemplo:

12:00 → +50
12:02 → +0
12:09 → +0
12:11 → +50

As fotos que não geram pontos continuam aparecendo na galeria.

Mostrar feedback:

Foto registrada! +50 pontos

ou:

Foto registrada!

"Essa foto não gera pontos porque você tirou uma foto pontuada há menos de 10 minutos."

Para demonstração, criar algumas fotos mockadas com horários diferentes.

16. Galeria

Criar uma galeria compartilhada.

Utilizar grid de fotos.

Cada foto mock deve possuir:

id;

userId;

nome do usuário;

imagem;

data/hora;

gerouPontos;

pontos.

Ao clicar na foto, abrir visualização ampliada.

17. Gravata do Noivo

Criar tela administrativa:

Gravata do Noivo

Fluxo:

Administrador abre a tela.

Clica em "Escanear QR Code".

Abrir interface de scanner mockada.

Para o protótipo, permitir selecionar um usuário da lista como alternativa ao scanner real.

Mostrar usuário identificado.

Administrador informa valor pago.

Calcular pontos.

Mostrar resumo.

Confirmar.

Exemplo:

João Silva

Mesa 3

Valor pago:

R$ 50,00

Pontos:

500 pontos

[ CONFIRMAR ]

18. Regras da Gravata

Criar regras mockadas.

Exemplo:

R$ 0 — R$ 20 → 100 pontos
R$ 20,01 — R$ 50 → 300 pontos
R$ 50,01 — R$ 100 → 500 pontos
R$ 100,01+ → 1.000 pontos

IMPORTANTE:

Esses valores são apenas dados de demonstração.

As regras devem ficar separadas da interface para posteriormente serem carregadas do backend.

19. Sapato da Noiva

Criar uma tela administrativa independente:

Sapato da Noiva

Mesmo fluxo da Gravata:

identificar convidado;

informar valor;

calcular pontos;

mostrar resumo;

confirmar.

Utilizar regras diferentes das regras da Gravata.

20. Tarefas avulsas

Criar várias tarefas mockadas.

Exemplos:

Dance com os noivos — 200 pontos

Tire uma foto com os noivos — 300 pontos

Encontre o objeto secreto — 500 pontos

Cumprimente o noivo — 100 pontos

Cumprimente a noiva — 100 pontos

Cada tarefa deve possuir:

id;

nome;

descrição;

pontos;

acumulativa;

qrCode;

ativa.

21. Scanner de tarefas

Criar tela:

Escanear tarefa

Para o protótipo frontend:

criar uma interface visual de scanner;

simular leitura de QR Code;

disponibilizar uma lista de QR Codes mockados para testar rapidamente.

Depois de identificar uma tarefa:

Mostrar:

Tarefa encontrada

"Danse com os noivos"

+200 pontos

[ CONCLUIR TAREFA ]

Ao concluir:

adicionar pontuação mock;

marcar tarefa como concluída;

mostrar feedback.

22. Tarefas acumulativas

Cada tarefa possui:

accumulative: true | false


Se false:

O usuário só pode completar uma vez.

Se true:

Pode completar várias vezes.

Implementar essa regra no estado mock.

23. Meu QR Code

Criar uma tela:

Meu QR Code

Mostrar:

nome;

mesa;

pontuação;

QR Code grande.

O QR Code deve ser gerado a partir do ID do usuário mockado.

Exemplo conceitual:

USER:12345


Não precisa existir backend.

24. Área administrativa

Criar dashboard administrativo.

Menu:

Dashboard

Ranking

Quiz

Gravata

Sapato

Tarefas

Usuários

Mesas

Pontuação

Fotos

25. Dashboard administrativo

Mostrar cards:

Convidados

35

Mesas

5

Pontos distribuídos

18.450

Fotos

126

Tarefas concluídas

84

Abaixo:

ranking atual;

últimas pontuações;

últimas atividades.

26. Gerenciamento mockado

Criar telas de visualização para:

Usuários

Mostrar:

nome;

mesa;

pontos;

QR Code.

Mesas

Mostrar:

nome;

quantidade de convidados;

média de pontos.

Tarefas

Mostrar:

nome;

pontos;

acumulativa;

status.

Regras

Mostrar as regras de:

fotos;

gravata;

sapato;

quiz.

Neste momento podem ser somente interfaces de visualização/edição local dos mocks.

27. Histórico

Criar tela:

Histórico de Pontuação

Mostrar registros como:

12:35 — João — Gravata — +500
12:30 — Maria — Foto — +50
12:25 — Carlos — Tarefa — +200
12:20 — João — Quiz — +100

Permitir filtros visuais por:

usuário;

mesa;

atividade.

28. Responsividade

Mobile é a prioridade absoluta.

Testar principalmente:

360px;

390px;

430px.

A aplicação deve continuar agradável em:

tablets;

notebooks;

desktops.

No mobile:

navegação inferior;

cards em uma coluna;

botões grandes;

scanner ocupando boa parte da tela.

No desktop:

utilizar sidebar para área administrativa;

aproveitar melhor o espaço horizontal.

29. Dados de demonstração

Criar uma quantidade suficiente de dados para que todas as telas pareçam reais.

Criar:

5 mesas;

5–8 convidados por mesa;

2 administradores;

10 tarefas;

10 perguntas de quiz;

regras de pontuação;

20+ eventos de pontuação;

15+ fotos;

respostas de quiz;

tarefas concluídas.

Os dados devem gerar rankings diferentes entre usuários e mesas.

30. Estado e persistência

Como não haverá backend:

utilizar estado local;

utilizar Context/Store apropriado;

utilizar localStorage quando necessário.

Quando o usuário executar uma ação durante a demonstração, os dados devem ser atualizados visualmente.

Por exemplo:

Antes:

João — 1.000 pontos

Depois de completar tarefa de +200:

João — 1.200 pontos

O ranking também deve ser atualizado automaticamente.

31. Preparação para backend futuro

Mesmo sendo apenas frontend, NÃO criar a aplicação de maneira que os dados fiquem presos aos componentes.

Utilizar uma arquitetura semelhante a:

UI
 ↓
Hooks / State
 ↓
Services
 ↓
Mock Data


Futuramente deverá ser possível substituir:

mockScoreService


por:

scoreService


que fará chamadas para uma API real.

Não utilizar dados fictícios diretamente dentro dos componentes quando puderem estar nos serviços/mock data.

32. Requisitos de UX

A aplicação será usada durante uma festa.

Portanto:

minimizar quantidade de cliques;

mostrar claramente o que está acontecendo;

usar feedback visual após cada ação;

evitar formulários longos;

evitar textos desnecessários;

usar botões grandes;

destacar pontos ganhos;

destacar ranking;

criar pequenas animações quando o usuário ganhar pontos.

Quando o usuário ganhar pontos, mostrar uma animação rápida:

+200 PONTOS!

Essa animação deve desaparecer automaticamente.

33. Prioridade de implementação

Implemente nesta ordem:

Fase 1

estrutura visual;

navegação;

dados mock;

seleção de mesa;

seleção de usuário;

confirmação de telefone;

home;

ranking.

Fase 2

sistema de pontuação mock;

tarefas;

QR Codes;

Meu QR Code.

Fase 3

Quiz;

painel administrativo;

fluxo de respostas.

Fase 4

Fotos;

galeria;

regra dos 10 minutos.

Fase 5

Gravata;

Sapato;

dashboard administrativo.

Fase 6

refinamento visual;

animações;

responsividade;

estados de loading;

estados vazios;

mensagens de erro;

acessibilidade.

34. Resultado esperado

O resultado deve ser um protótipo frontend funcional e navegável, no qual seja possível simular praticamente toda a experiência do casamento.

Não quero apenas telas estáticas.

As interações devem funcionar com dados mockados:

selecionar usuário;

entrar;

responder quiz;

iniciar quiz como administrador;

confirmar respostas;

ganhar pontos;

completar tarefas;

registrar fotos;

aplicar regra de 10 minutos;

registrar gravata;

registrar sapato;

atualizar pontuação;

atualizar rankings;

visualizar histórico.

Porém, reforçando:

NÃO criar backend neste momento.

NÃO criar banco de dados neste momento.

NÃO utilizar Supabase neste momento.

NÃO criar autenticação real neste momento.

Toda persistência deve ser simulada localmente.

A prioridade é criar um frontend bonito, funcional, mobile-first e preparado para posteriormente receber um backend real.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f83d39c0-b317-4ec7-bfb4-81e4699b4eec).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
