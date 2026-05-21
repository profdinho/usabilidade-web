import { Link } from 'react-router-dom';

const Projetos = ({ projetos, handleCurtir, termoBusca, setTermoBusca }) => {
  const filtrados = projetos.filter(p =>
    p.titulo.toLowerCase().includes(termoBusca.toLowerCase()) ||
    p.descricao.toLowerCase().includes(termoBusca.toLowerCase())
  );

  return (
    <main className="projetos-main">
      <h1>Meus Projetos</h1>
      <input
        type="text"
        className="busca-input"
        placeholder="Buscar projetos..."
        value={termoBusca}
        onChange={e => setTermoBusca(e.target.value)}
      />
      <div className="projetos-grid">
        {filtrados.map(projeto => (
          <div key={projeto.id} className="projeto-card">
            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>
            <p>Likes: <strong>{projeto.likes}</strong></p>
            <button className="like-btn" onClick={() => handleCurtir(projeto.id)}>
              ❤️ Curtir
            </button>
            <Link to={`/projetos/${projeto.id}`} className="btn-detalhes">
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>
      {filtrados.length === 0 && (
        <p className="sem-resultados">Nenhum projeto encontrado.</p>
      )}
    </main>
  );
};

export default Projetos;