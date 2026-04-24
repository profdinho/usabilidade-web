const Header = ({ title, searchTerm, onSearchChange, darkMode, toggleDarkMode }) => {
  return (
    <header className="header">
      <h1>{title}</h1>
      <div className="controles">
          <input
          type="text"
          placeholder="Buscar projetos..."
          value={searchTerm}
          onChange={onSearchChange}
          className="search-input"
          />
          <button onClick={toggleDarkMode} className="tema-toggle">
          {darkMode ? '☀️' : '🌙'}
          </button>
      </div>
    </header>
    
  );
};

export default Header;