# Protótipo — Projeto 2

Autor: Amanda Silva

## O produto

Um sistema para quem gosta de cozinhar e quer organizar suas receitas por categoria, que permite cadastrar, consultar, filtrar, editar e remover receitas com confirmação clara de cada ação.

## Telas do fluxo principal

1. Tela principal: lista de receitas em cartões, com filtro por categoria e aviso de resultado no topo (estados: carregando, vazio, erro e sucesso).
2. Formulário de receita (cadastrar ou editar): título, modo de preparo, tempo, porções e categoria, com botões "Cadastrar/Salvar" e "Cancelar".
3. Gerenciar categorias: lista e formulário para cadastrar, editar e remover categorias, com aviso quando a categoria ainda tem receitas.

## Os três problemas do Projeto 1 que este projeto resolve

| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolve |
|---|---|---|---|---|
| 8 | No primeiro acesso, as listas ficam em "Carregando…" por cerca de um minuto, sem explicação | 1 (visibilidade do status do sistema) | 3 | Depois de uns 5 segundos de espera, a tela troca o texto por "O servidor está iniciando, isso pode levar cerca de um minuto…", com o spinner e um contador de segundos |
| 16 | Depois de cadastrar, o aviso aparece no topo, longe do formulário, e o usuário não o vê | 1 (visibilidade do status do sistema) | 3 | O aviso fica fixo e visível no topo da área de trabalho, rola até a tela e some só quando o usuário o fecha |
| 9 | Depois de remover, o foco do teclado vai para "Cadastrar receita", longe da lista e do aviso | Acessibilidade (WCAG: O, operável) · específico de SPA | 3 | Depois de salvar ou remover, o foco vai para o aviso de resultado (`tabindex="-1"` e `.focus()`), que é anunciado por leitor de tela (`role="status"`) |

## Wireframe e componentes

![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: `Cabecalho`, `Aviso`, `FiltroCategoria`, `FormReceita`, `ListaReceitas`, `CartaoReceita` e `EstadoCarregando`.
- Estado e onde ele mora: estado é tudo o que muda com o tempo e faz a tela se redesenhar.
  - `categorias`, `receitaEmEdicao`, `aviso` e `filtro` moram no componente pai (`App`), porque mais de um componente usa cada um deles.
  - `receitas`, `status` e `erro` moram em `ListaReceitas`, que é quem desenha a lista.
  - `salvando` mora em `FormReceita`, porque só o formulário trava o botão.
  - `segundosDeEspera` mora em `EstadoCarregando`, porque só ele precisa do contador.
  - Não são estado: o nome da categoria de cada cartão (calculado a partir de `categorias`) e o texto do botão (calculado a partir de `receitaEmEdicao`).

## Link do Figma
(em casa: cole aqui o link de compartilhamento)

## Teste com uma pessoa
(em casa: quem testou e dois pontos em que ela travou)