import './Header.css';
import logo from '../../assets/logo.png';
const Header = () => {
  return (
    <header className="header">
      <div className="header__inner">
        <a href="/">
          <img src={logo} />
        </a>
        <button
          className="theme-toggle"
          id="themeToggleBtn"
          aria-label="Переключить тему"
        >
          <span id="themeIcon"></span> Тема
        </button>
      </div>
    </header>
  );
};

export default Header;
