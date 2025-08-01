import { NavLink } from "react-router-dom";

const Header = () => (
  <header className="bg-dark text-light">
    <div className="container py-3">
      <h1 className="display-4 fw-medium">My Social Media</h1>
    </div>
    <nav className="container">
      <ul className="nav">
        <li className="nav-item">
          <NavLink to="/" className="nav-link text-primary">
            Home
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/profile" className="nav-link text-primary">
            Profile
          </NavLink>
        </li>
      </ul>
    </nav>
  </header>
);

export default Header;
