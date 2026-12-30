// Regras do lado do front, as mesmas do categoriaService.js do Projeto 1.
// Funções puras: não conhecem React, nem DOM, nem fetch.

// Limpa e valida o que veio do formulário. Se algo estiver errado, lança um Error.
export function prepararCategoria({ nome, descricao }) {
  const dados = {
    nome: (nome ?? '').trim(),
    descricao: (descricao ?? '').trim() || null,
  };
  if (!dados.nome) throw new Error('Informe o nome da categoria.');
  return dados;
}