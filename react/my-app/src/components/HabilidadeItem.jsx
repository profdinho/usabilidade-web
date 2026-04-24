const HabilidadeItem = ({ nome, nivel }) => (
  <div className="habilidade-item">
    <span>{nome}</span>
    <div className="nivel-barra">
      <div className="nivel" style={{ width: nivel }} />
    </div>
  </div>
);

export default HabilidadeItem;