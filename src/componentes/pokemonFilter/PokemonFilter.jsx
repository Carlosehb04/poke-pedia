import "./PokemonFilter.css";
import { MdCatchingPokemon } from "react-icons/md"; // Todos
import { FaFire } from "react-icons/fa"; // Fuego
import { FaTint } from "react-icons/fa"; // Agua
import { FaLeaf } from "react-icons/fa"; // Planta
import { FaBolt } from "react-icons/fa"; // Eléctrico
import { GiPsychicWaves } from "react-icons/gi"; // Psíquico
import { FaSnowflake } from "react-icons/fa"; // Hielo
import { FaDragon } from "react-icons/fa"; // Dragón
import { IoMoon } from "react-icons/io5"; // Siniestro
import { FaRegStar } from "react-icons/fa"; // Hada

function PokemonFilter() {
  return (
    <section className="pokemon-filters">
      <button className="pokemon-filters__button pokemon-filters__button--all">
        <MdCatchingPokemon />
        Todos
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--fire">
        <FaFire />
        Fuego
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--water">
        <FaTint />
        Agua
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--grass">
        <FaLeaf />
        Planta
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--electric">
        <FaBolt />
        Eléctrico
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--psychic">
        <GiPsychicWaves />
        Psíquico
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--ice">
        <FaSnowflake />
        Hielo
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--dragon">
        <FaDragon />
        Dragón
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--dark">
        <IoMoon />
        Siniestro
      </button>

      <button className="pokemon-filters__button pokemon-filters__button--fairy">
        <FaRegStar />
        Hada
      </button>
    </section>
  );
}

export default PokemonFilter;
