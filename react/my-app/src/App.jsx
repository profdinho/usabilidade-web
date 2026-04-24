import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import HabilidadeItem from './components/HabilidadeItem';
import ProjetoCard from './components/ProjetoCard';
import Footer from './components/Footer'; 

function App() {
  const [tema, setTema] = useState('light');
  const [termoBusca, setTermoBusca] = useState('');
  const [projetos, setProjetos] = useState([
    {
      id: 1,
      titulo: 'Site Semana Web',
      descricao: 'Landing page com HTML semântico e CSS Grid.',
      likes: 0
    },
    {
      id: 2,
      titulo: 'Galeria Responsiva',
      descricao: 'Imagens em Grid que se adaptam a qualquer tela.',
      likes: 0
    },
    {
      id: 3,
      titulo: 'Menu Interativo',
      descricao: 'Navegação com hover e alinhamento automático.',
      likes: 0
    },
    {
      id: 4,
      titulo: 'Formulário Validado',
      descricao: 'JS tempo real para validar campos e mostrar mensagens de erro.',
      likes: 0
    },
    {
      id: 5,
      titulo: 'Cards Dinâmicos',
      descricao: 'Arrays e Loops para criar cards de forma dinâmica a partir de dados.',
      likes: 0
    },
    {
      id: 6,
      titulo: 'Portfolio React',
      descricao: 'Um portfólio pessoal construído com React, demonstrando habilidades em frontend.',
      likes: 0
    },
    {
      id: 7,
      titulo: 'App de Clima',
      descricao: 'Aplicação que consulta API de clima e exibe previsões em tempo real.',
      likes: 0
    },
    {
      id: 8,
      titulo: 'Lista de Tarefas',
      descricao: 'Gerenciador de tarefas com persistência local e drag & drop.',
      likes: 0
    }
  ]);

  const toggleTema = () => {
    setTema(tema === 'light' ? 'dark' : 'light');
  };

  const handleCurtir = (id) => {
    setProjetos(projetos.map((p) =>
      p.id === id ? { ...p, likes: p.likes + 1 } : p
    ));
  };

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

  const projetosFiltrados = projetos.filter((p) =>
    p.titulo.toLowerCase().includes(termoBusca.toLowerCase()) ||
    p.descricao.toLowerCase().includes(termoBusca.toLowerCase())
  );

  return (
    <div className={`app ${tema}`}>
      <Header
        title="Prof. Dinho Zanardi"
        searchTerm={termoBusca}
        onSearchChange={(e) => setTermoBusca(e.target.value)}
        darkMode={tema === 'dark'}
        toggleDarkMode={toggleTema}
      />
      
      <main>
        <section className="projetos">
          <h2>Projetos</h2>
          <section className="projetos-grid">
            {projetosFiltrados.map((projeto) => (
              <ProjetoCard
                key={projeto.id}
                projeto={projeto}
                onCurtir={() => handleCurtir(projeto.id)}
              />
            ))}
          </section>
        </section>

        <section className="habilidades">
          <h2>Habilidades</h2>
          <div className="habilidades-grid">
            {habilidades.map((h) => (
              <HabilidadeItem key={h.nome} nome={h.nome} nivel={h.nivel} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;