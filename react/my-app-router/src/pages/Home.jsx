
const HABILIDADES = [
  { nome: 'HTML5 Semântico', nivel: '95%' },
  { nome: 'CSS Grid', nivel: '85%' },
  { nome: 'JavaScript', nivel: '90%' },
  { nome: 'React', nivel: '75%' },
  { nome: 'Node.js', nivel: '70%' },
  { nome: 'Git', nivel: '85%' }
];

const Home = () => {
  return (
    <main className="home-main">
      <section className="hero">
        <h1>Olá, bem-vindo ao meu portfólio</h1>
        <p>Desenvolvedor Front-end apaixonado por criar experiências incríveis.</p>
      </section>
      <section>
        <h2>Habilidades</h2>
        <div className="habilidades-grid">
          {HABILIDADES.map((h, i) => (
            <div key={i} className="habilidade-item">
              <h3>{h.nome}</h3>
              <div className="nivel-barra">
                <div className="nivel-fill" style={{ width: h.nivel }}></div>
              </div>
              <span>{h.nivel}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Home;