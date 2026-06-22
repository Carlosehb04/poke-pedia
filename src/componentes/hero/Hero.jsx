import "./Hero.css";
import SearchBar from "../searchBar/SearchBar";
import PokemonFilter from "../pokemonFilter/PokemonFilter";
import pokeball from "../../assets/img/pokeball.svg";

function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero__background"></div>
        <div className="hero__pokeball">
          <img src={pokeball} alt="" />


        </div>
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>

          <span className="hero__badge-text">
            Más de 1000 Pokémon catalogados
          </span>
        </div>
        <h1 className="hero__title">
          Explora el{" "}
          <span className="hero__title-highlight">Mundo Pokémon</span>
        </h1>

        <p className="hero__description">
          La enciclopedia definitiva de fans. Descubre estadísticas,
          evoluciones, habilidades y mucho más.
        </p>

        <SearchBar />

        <div className="hero__popular">
          <p className="hero__popular-text">Populares:</p>

          <button className="hero__popular-button">Pikachu</button>
          <button className="hero__popular-button">Charizard</button>
          <button className="hero__popular-button">Mewtwo</button>
          <button className="hero__popular-button">Eevee</button>
        </div>
        <PokemonFilter />
      </section>
    </>
  );
}

export default Hero;
