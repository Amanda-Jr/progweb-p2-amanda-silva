import { useEffect, useRef } from 'react';

// O resultado das ações (cadastrar, remover) aparece aqui.
// A região com role="status" existe desde o início, mesmo vazia: é assim que o leitor de tela anuncia o texto.
const CLASSE = { sucesso: 'alert-success', erro: 'alert-danger' };
const PREFIXO = { sucesso: 'Pronto: ', erro: 'Erro: ' }; // o erro não depende só da cor

export default function Aviso({ aviso }) {
  const ref = useRef(null);

  // Problemas 9 e 16 do relatório: depois de cada ação, o foco e a rolagem vão até o aviso.
  // Cada setAviso cria um objeto novo, então isto roda a cada ação, mesmo com o mesmo texto.
  useEffect(() => {
    if (aviso) ref.current?.focus();
  }, [aviso]);

  return (
    <div ref={ref} role="status" aria-live="polite" tabIndex={-1}>
      {aviso && (
        <div className={`alert ${CLASSE[aviso.tipo]}`}>
          {PREFIXO[aviso.tipo]}
          {aviso.texto}
        </div>
      )}
    </div>
  );
}