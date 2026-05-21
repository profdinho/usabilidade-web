import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import HabilidadeItem from './components/HabilidadeItem';
import ProjetoCard from './components/ProjetoCard';
import Footer from './components/Footer';

const App = () => {
  const [tema, setTema] = useState(() => {
    const saved = localStorage.getItem('portfolio-tema');
    return saved ? saved : 'light';
  });
  const [termoBusca, setTermoBusca] = useState('');
  const [projetos, setProjetos] = useState([]);

  const habilidades = [
    { nome: 'HTML5 Semântico', nivel: '100%' },
    { nome: 'CSS Grid & Flexbox', nivel: '85%' },
    { nome: 'JavaScript', nivel: '95%' },
    { nome: 'Responsividade', nivel: '90%' },
    { nome: 'React', nivel: '70%' },
    { nome: 'Node.js', nivel: '70%' },
    { nome: 'Git', nivel: '90%' },
    { nome: 'MongoDB', nivel: '50%' }
  ];

  const projetosFiltrados = projetos.filter((projeto) =>
    termoBusca === '' ||
    projeto.titulo.toLowerCase().includes(termoBusca.toLowerCase()) ||
    projeto.descricao.toLowerCase().includes(termoBusca.toLowerCase())
  );

  const toggleTema = () => {
    setTema((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleCurtir = (id) => {
    setProjetos((prev) =>
      prev.map((projeto) =>
        projeto.id === id ? { ...projeto, likes: projeto.likes + 1 } : projeto
      )
    );
  };

  useEffect(() => {
    const fetchProjetos = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
        const posts = await response.json();
        const apiProjetos = posts.map((post) => ({
          id: post.id,
          titulo: post.title,
          descricao: post.body.substring(0, 80) + '...',
          likes: 0,
          fonte: 'API',
        }));
        setProjetos(apiProjetos);
      } catch (error) {
        console.error('Erro ao buscar projetos:', error);
      }
    };
    fetchProjetos();
  }, []);

  useEffect(() => {
    localStorage.setItem('portfolio-tema', tema);
  }, [tema]);

  useEffect(() => {
    if (tema === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }

    return () => {
      document.body.classList.remove('dark-mode');
    };
  }, [tema]);

  // useEffect Define título da página
  useEffect(() => {
    document.title = 'Portfólio React - useEffect - Prof. Dinho Zanardi';
  }, []);

  return (
    <div className={`app ${tema}`}>
      <Header
        title="Meu Portfólio"
        searchTerm={termoBusca}
        onSearchChange={(e) => setTermoBusca(e.target.value)}
        darkMode={tema === 'dark'}
        toggleDarkMode={toggleTema}
      />
      <section>
        <h2>Projetos</h2>
        <div className="projetos-grid">
          {projetosFiltrados.map((projeto) => (
            <div key={projeto.id}>
              <ProjetoCard
                projeto={projeto}
                onCurtir={() => handleCurtir(projeto.id)}
              />
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2>Habilidades</h2>
        <div className="habilidades-grid">
          {habilidades.map((h) => (
            <HabilidadeItem key={h.nome} nome={h.nome} nivel={h.nivel} />
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default App;
