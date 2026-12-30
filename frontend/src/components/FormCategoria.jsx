import { useState } from 'react';

// Formulário controlado: o que está em cada campo mora no estado.
// O formulário não sabe o que é "cadastrar": ele entrega os campos ao pai (onCadastrar).
export default function FormCategoria({ onCadastrar }) {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');

  function handleSubmit(evento) {
    evento.preventDefault(); // sem isto, o navegador recarrega a página
    const deuCerto = onCadastrar({ nome, descricao });
    if (deuCerto) {
      // Limpar o formulário é limpar o estado.
      setNome('');
      setDescricao('');
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="cat-nome" className="form-label">Nome</label>
        <input
          id="cat-nome"
          type="text"
          className="form-control"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
      </div>
      <div className="mb-3">
        <label htmlFor="cat-descricao" className="form-label">Descrição (opcional)</label>
        <input
          id="cat-descricao"
          type="text"
          className="form-control"
          value={descricao}
          onChange={(evento) => setDescricao(evento.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary">Cadastrar categoria</button>
    </form>
  );
}