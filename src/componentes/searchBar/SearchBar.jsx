import "./SearchBar.css";
import { FaSearch } from "react-icons/fa";
function SearchBar() {
  return (
    <>
      <div className="search-bar">
        <div className="search-bar__input-container">
          <FaSearch className="search-bar__icon" />

          <input
            type="text"
            className="search-bar__input"
            placeholder="Busca un Pokémon..."
          />
        </div>

        <button className="search-bar__button">
          <FaSearch />
          Buscar
        </button>
      </div>
    </>
  );
}

export default SearchBar;
