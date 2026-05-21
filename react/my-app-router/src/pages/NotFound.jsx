import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <main className="notfound-main">
      <h1>404</h1>
      <h2>Página Não Encontrada</h2>
      <p>A página que você está procurando não existe ou foi removida.</p>
      <Link to="/" className="btn-voltar">Voltar para Home</Link>
    </main>
  );
};

export default NotFound;