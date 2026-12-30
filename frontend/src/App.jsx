import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormCategoria from './components/FormCategoria.jsx';
import ListaCategorias from './components/ListaCategorias.jsx';
import { categoriasIniciais } from './data/categorias.js';
import { prepararCategoria } from './services/categoriaRegras.js';

export default function App() {
  // Estado mora aqui porque o formulário e a lista precisam dele: o App é o pai comum dos dois.
  const [categorias, setCategorias] = useState(categoriasIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }

  // Devolve true se cadastrou e false se não, para o formulário saber se pode limpar.
  function cadastrar(campos) {
    try {
      const dados = prepararCategoria(campos);
      // Mesma regra da API (409): o nome é único, sem diferenciar maiúsculas.
      if (categorias.some((c) => c.nome.toLowerCase() === dados.nome.toLowerCase())) {
        throw new Error('Já existe uma categoria com este nome.');
      }
      const id = Math.max(0, ...categorias.map((c) => c.id)) + 1;
      // Nunca altere o array do estado: crie um novo, com a categoria no fim.
      setCategorias([...categorias, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `categoria ${dados.nome} cadastrada.` });
      return true;
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
      return false;
    }
  }

  function remover(categoria) {
    // Problema 6 do relatório: a confirmação diz o nome, não o número.
    if (!confirm(`Remover a categoria ${categoria.nome}?`)) return;
    setCategorias(categorias.filter((c) => c.id !== categoria.id));
    setAviso({ tipo: 'sucesso', texto: `categoria ${categoria.nome} removida.` });
  }

  return (
    <>
      <Cabecalho
        titulo="🍳 Catálogo de Receitas"
        subtitulo="Suas receitas favoritas, organizadas por categoria."
      />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Nova categoria</h2>
              </div>
              <div className="card-body">
                <FormCategoria onCadastrar={cadastrar} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Categorias ({categorias.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaCategorias categorias={categorias} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}