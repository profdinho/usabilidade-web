import { useParams, Link } from 'react-router-dom';

const DetalheProjeto = ({ projetos }) => {
  const { id } = useParams();
  const projeto = projetos.find(p => p.id === parseInt(id));

  if (!projeto) {
    return (
      <div className="detalhe-main">
        <Link to="/projetos" className="btn-voltar-detalhe">
          ← Voltar para Projetos
        </Link>
        <div className="detalhe-conteudo">
          <h1>Projeto não encontrado</h1>
          <p>O projeto com ID {id} não foi encontrado.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="detalhe-main">
      <Link to="/projetos" className="btn-voltar-detalhe">
        ← Voltar para Projetos
      </Link>
      <div className="detalhe-conteudo">
        <h1>{projeto.titulo}</h1>
        <p>{projeto.descricao}</p>
        <span className="badge">ID: {projeto.id}</span>
      </div>
    </div>
  );
};

export default DetalheProjeto;