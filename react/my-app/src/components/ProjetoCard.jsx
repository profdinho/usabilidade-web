const ProjetoCard = ({ projeto, onCurtir }) => (
  <article className="projeto-card">
    <h3>{projeto.titulo}</h3>
    <p>{projeto.descricao}</p>
    <button onClick={onCurtir} className="like-btn">
      ❤️ {projeto.likes}
    </button>
  </article>
);

export default ProjetoCard;