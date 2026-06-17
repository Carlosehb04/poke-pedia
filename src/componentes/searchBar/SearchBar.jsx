import './SearchBar.css';
import { FaSearch } from "react-icons/fa";
function SearchBar() {
  return (
    <div className="search-bar">
      <FaSearch className="search-bar__icon" />
      <input
        className="search-bar__input"
        type="text"
        placeholder="Busca un Pokémon..."
      />

      <button className="search-bar__button">
       <FaSearch /> Buscar
      </button>
    </div>
  );
}

export default SearchBar;