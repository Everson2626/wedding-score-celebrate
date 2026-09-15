# Cadastro de usuários e mesas no administrativo

## Objetivo
Permitir que o cerimonial cadastre e edite convidados e mesas, vinculando cada convidado a uma mesa. Tudo continuará salvo somente no navegador, como o restante do protótipo.

## Alterações
- **Usuários:** adicionar ação “Novo usuário”, formulário com nome, telefone e mesa, validações e confirmação visual.
- **Vínculo com mesa:** permitir escolher ou trocar a mesa de cada convidado pela própria tela de usuários.
- **Mesas:** adicionar ação “Nova mesa” e edição do nome e número da mesa.
- **Listagens:** atualizar imediatamente contagem de convidados, pontuação e médias após cada cadastro ou alteração.
- **Estados vazios e erros:** impedir telefone inválido, mesa duplicada e salvar usuário sem mesa.

## Detalhes técnicos
- Ampliar os serviços mockados de usuários e mesas com operações locais de criação e edição.
- Persistir as alterações no estado existente e no armazenamento local do navegador.
- Manter telefones completos apenas nos dados; a listagem continuará exibindo somente os quatro últimos dígitos.
- Reutilizar os componentes e o visual Metro já existentes, sem backend ou autenticação real.

## Validação
- Cadastrar uma mesa e confirmar sua aparição na tela.
- Cadastrar um convidado vinculado à nova mesa.
- Trocar o convidado de mesa e conferir as contagens e médias atualizadas.
- Verificar o uso em celular e desktop.
