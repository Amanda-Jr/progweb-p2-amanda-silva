// Uma linha da tabela. Recebe UMA categoria por props e só lê.
// Para remover, a linha não mexe em lista nenhuma: ela AVISA o pai, chamando onRemover.
export default function ItemCategoria({ categoria, onRemover }) {
  return (
    <tr>
      <td>{categoria.id}</td>
      <td>{categoria.nome}</td>
      <td>{categoria.descricao ?? '—'}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(categoria)}
        >
          Remover
          {/* Problema 5 do relatório: o leitor de tela diz de qual categoria é o botão. */}
          <span className="visually-hidden"> categoria {categoria.nome}</span>
        </button>
      </td>
    </tr>
  );
}