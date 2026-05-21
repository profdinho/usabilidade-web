
const Sobre = () => {
  return (
    <div className="sobre-main">
      <section className="sobre-hero">
        <h1>Sobre Mim</h1>
        <p>
          Sou desenvolvedor há 5 anos, apaixonado por tecnologia. 
          Formado em Ciência da Computação, busco sempre criar soluções 
          elegantes e eficientes. Adoro aprender novas ferramentas e 
          compartilhar conhecimento com a comunidade.
        </p>
      </section>
      <div className="sobre-grid">
        <div className="sobre-card">
          <h2>Formação</h2>
          <p>Bacharel em Ciência da Computação</p>
        </div>
        <div className="sobre-card">
          <h2>Experiência</h2>
          <p>5 anos como desenvolvedor front-end</p>
        </div>
        <div className="sobre-card">
          <h2>Hobbies</h2>
          <p>Café, música e contribuições open source</p>
        </div>
      </div>
    </div>
  );
};

export default Sobre;