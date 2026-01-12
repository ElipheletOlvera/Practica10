import { useState, useEffect } from 'react';

function PokemonCard({ pokemon }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem('favs')) || [];
    setIsFavorite(favs.includes(pokemon.name));
  }, [pokemon]);

  const toggleFavorite = () => {
    let favs = JSON.parse(localStorage.getItem('favs')) || [];
    if (favs.includes(pokemon.name)) {
      favs = favs.filter(name => name !== pokemon.name);
    } else {
      favs.push(pokemon.name);
    }
    localStorage.setItem('favs', JSON.stringify(favs)); // Guardar en localStorage 
    setIsFavorite(!isFavorite);
  };

  if (!pokemon) return null;

  return (
    <div className="pokemon-card">
      <button onClick={toggleFavorite} className="fav-btn">
        {isFavorite ? '❤️ Quitar Favorito' : '🤍 Añadir Favorito'}
      </button>
      <h2>{pokemon.name}</h2>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      {/* ... resto de la info ... */}
    </div>
  );
}

export default PokemonCard;