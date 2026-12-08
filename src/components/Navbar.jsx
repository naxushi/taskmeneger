import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Task Manager</div>
      <div className="nav-links">
        <Link to="/">Главная</Link>
        <Link to="/stats">Статистика</Link>
        <Link to="/hidden">Скрытые</Link>
      </div>
    </nav>
  );
}

export default Navbar;