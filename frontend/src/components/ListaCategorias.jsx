import ItemCategoria from './ItemCategoria.jsx';

export default function ListaCategorias({ categorias, onRemover }) {
  // Estado vazio: renderização condicional com um if antes do return.
  if (categorias.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhuma categoria ainda. Cadastre a primeira no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Categorias cadastradas</caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nome</th>
            <th scope="col">Descrição</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((categoria) => (
            <ItemCategoria key={categoria.id} categoria={categoria} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
