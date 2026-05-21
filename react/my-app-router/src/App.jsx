import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projetos from './pages/Projetos';
import Contato from './pages/Contato';
import NotFound from './pages/NotFound';
import './App.css';

const PROJETOS_INICIAIS = [
  { id: 1, titulo: 'Site Semana Web', descricao: 'Landing page com HTML semântico e CSS Grid.', likes: 0 },
  { id: 2, titulo: 'Galeria Responsiva', descricao: 'Imagens em Grid que se adaptam a qualquer tela.', likes: 0 },
  { id: 3, titulo: 'Menu Interativo', descricao: 'Navegação com hover e alinhamento automático.', likes: 0 },
  { id: 4, titulo: 'Formulário Validado', descricao: 'JS tempo real para validar campos e mostrar mensagens de erro.', likes: 0 },
  { id: 5, titulo: 'Cards Dinâmicos', descricao: 'Arrays e Loops para criar cards de forma dinâmica a partir de dados.', likes: 0 }
];

function App() {
  const [tema, setTema] = useState(() => {
    const saved = localStorage.getItem('portfolio-tema');
    return saved ? saved : 'light';
  });
  const [termoBusca, setTermoBusca] = useState('');
  const [projetos, setProjetos] = useState(PROJETOS_INICIAIS);

  const toggleTema = () => setTema(prev => prev === 'light' ? 'dark' : 'light');
  const darkMode = tema === 'dark';

  const handleCurtir = (id) => {
    setProjetos(prev =>
      prev.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p)
    );
  };

  // Effect 1: Fetch projetos da API
  useEffect(() => {
    const fetchProjetos = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=6');
        const posts = await response.json();
        const apiProjetos = posts.map(post => ({
          id: post.id + 100,
          titulo: post.title,
          descricao: post.body.substring(0, 80) + '...',
          likes: 0,
          fonte: 'API'
        }));
        setProjetos(apiProjetos);
      } catch (error) {
        console.error('Erro ao buscar projetos:', error);
      }
    };
    fetchProjetos();
  }, []);

  // Effect 2: Salva tema no localStorage e aplica classe no body
  useEffect(() => {
    localStorage.setItem('portfolio-tema', tema);
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    return () => document.body.classList.remove('dark-mode');
  }, [tema, darkMode]);

  return (
    <Router>
      <div className={`app ${tema}`}>
        <Header darkMode={darkMode} toggleDarkMode={toggleTema} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/projetos"
            element={
              <Projetos
                projetos={projetos}
                handleCurtir={handleCurtir}
                termoBusca={termoBusca}
                setTermoBusca={setTermoBusca}
              />
            }
          />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;