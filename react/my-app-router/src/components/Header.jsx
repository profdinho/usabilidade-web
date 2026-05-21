import { NavLink } from 'react-router-dom';

const Header = ({ darkMode, toggleDarkMode }) => {
  return (
    <header className="header">
      <nav>
        <ul>
          <li>
            <NavLink to="/home" className={({ isActive }) => 
              isActive ? 'nav-link active' : 'nav-link'}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/sobre" className={({ isActive }) => 
              isActive ? 'nav-link active' : 'nav-link'}>
              Sobre
            </NavLink>
          </li>
          <li>
            <NavLink to="/projetos" className={({ isActive }) => 
              isActive ? 'nav-link active' : 'nav-link'}>
              Projetos
            </NavLink>
          </li>
          <li>
            <NavLink to="/contato" className={({ isActive }) => 
              isActive ? 'nav-link active' : 'nav-link'}>
              Contato
            </NavLink>
          </li>
        </ul>
      </nav>
      <button className="theme-btn" onClick={toggleDarkMode}>
        {darkMode ? '☀️' : '🌙'}
      </button>
    </header>
  );
};

export default Header;