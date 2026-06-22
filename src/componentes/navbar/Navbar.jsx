import "./Navbar.css";
import { FaSearch } from "react-icons/fa";
// import { GiPokecog } from "react-icons/gi";

import { FaMoon } from "react-icons/fa";
// import { FaSun } from "react-icons/fa";
function Navbar() {
  return (
    <>
      <nav className="navbar">
        <div className="navbar__logo">
          <div className="hero__background">
            <img
              src="/pokeball.svg"
              alt=""
              className="hero__background-ball"
            />
          </div>

          <div className="navbar__content">
            <span className="navbar__content-title">Poké</span>pedia
          </div>
        </div>

        <ul className="navbar__menu">
          <li className="navbar__item">
            <a href="#" className="navbar__link">
              Inicio
            </a>
          </li>
          <li className="navbar__item">
            <a href="#" className="navbar__link">
              Pokédex
            </a>
          </li>
          <li className="navbar__item">
            <a href="#" className="navbar__link">
              Tipos
            </a>
          </li>
        </ul>

        <div className="navbar__actions">
          <button className="navbar__search-btn">
            <FaSearch />
          </button>

          <button className="navbar__theme-btn">
            {" "}
            <FaMoon />
          </button>

          <button className="navbar__login-btn">Iniciar sesión</button>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
