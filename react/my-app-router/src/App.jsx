import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Projetos from './pages/Projetos';
import Contato from './pages/Contato';
import NotFound from './pages/NotFound';
import DetalheProjeto from './pages/DetalheProjeto';
import './App.css';

const PROJETOS_INICIAIS = [
  { id: 1, titulo: 'Site Semana Web', descricao: 'Landing page com HTML semântico e CSS Grid.', likes: 0 },
  { id: 2, titulo: 'Galeria Responsiva', descricao: 'Imagens em Grid que se adaptam a qualquer tela.', likes: 0 },
  { id: 3, titulo: 'Menu Interativo', descricao: 'Navegação com hover e alinhamento automático.', likes: 0 },
  { id: 4, titulo: 'Formulário Validado', descricao: 'JS tempo real para validar campos e mostrar mensagens de erro.', likes: 0 },
  { id: 5, titulo: 'Cards Dinâmicos', descricao: 'Arrays e Loops para criar cards de forma dinâmica a partir de dados.', likes: 0 }
];

function App() {
  const [tema, setTema] = useState(() => localStorage.getItem('portfolio-tema') || 'light');
  const [termoBusca, setTermoBusca] = useState('');
  const [projetos, setProjetos] = useState(PROJETOS_INICIAIS);

  const toggleTema = () => setTema(prev => prev === 'light' ? 'dark' : 'light');
  const darkMode = tema === 'dark';

  const handleCurtir = (id) => {
    setProjetos(prev => prev.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p));
  };

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then(response => response.json())
      .then(data => {
        const postsApi = data.map(post => ({
          id: post.id + 100,
          titulo: post.title,
          descricao: post.body.substring(0, 80) + '...',
          likes: 0,
          fonte: 'API'
        }));
        setProjetos(prev => [...prev, ...postsApi]);
      });
  }, []);

  useEffect(() => {
    localStorage.setItem('portfolio-tema', tema);
    document.body.className = darkMode ? 'dark-mode' : '';
  }, [tema]);

  return (
    <Router>
      <Routes>
        <Route element={<Layout darkMode={darkMode} toggleDarkMode={toggleTema} />}>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="/projetos" element={
            <Projetos projetos={projetos} handleCurtir={handleCurtir}
              termoBusca={termoBusca} setTermoBusca={setTermoBusca} />
          } />
          <Route path="/projetos/:id" element={<DetalheProjeto projetos={projetos} />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;