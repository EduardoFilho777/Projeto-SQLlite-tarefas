# Lista de Tarefas com SQLite

Aplicativo mobile em React Native (Expo Snack) para cadastrar, listar e excluir tarefas. Os dados ficam salvos no próprio aparelho usando banco de dados SQLite.

Trabalho prático da disciplina de Desenvolvimento Mobile, Prof. Dionésio.

## Link do Snack

https://snack.expo.dev/@eduardo777filho/projeto-sqllite-tarefas

## Recurso nativo utilizado

- **Armazenamento com SQLite** (`expo-sqlite`): as tarefas são gravadas em uma tabela `tarefas` e continuam disponíveis depois de fechar e abrir o app.

## Telas

1. **Tarefas:** lista as tarefas salvas e permite excluir cada uma.
2. **Nova tarefa:** formulário para cadastrar uma tarefa, com validação de campo vazio.

A navegação entre as telas é feita por estado (`useState`), sem biblioteca de navegação.

## Como executar

1. Abra o link do Snack acima.
2. Instale o app **Expo Go** no celular.
3. No Snack, clique em **My Device** e leia o QR Code com o celular.

> O SQLite não funciona de forma confiável na prévia web do Snack. Para testar, use o Expo Go no celular.

## Tecnologias

- React Native
- Expo (SDK 56)
- expo-sqlite

## Autor

Seu Nome
