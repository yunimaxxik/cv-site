import './Header.css';
const Header = () => {
  return (
    <header className="header">
      <h1>Noxis</h1>
      <button
        className="theme-toggle"
        id="themeToggleBtn"
        aria-label="Переключить тему"
      >
        <span id="themeIcon">🌙</span> Тема
      </button>
    </header>
  );
};

export default Header;
