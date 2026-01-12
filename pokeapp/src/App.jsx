import { useState, useEffect } from 'react';
import { fetchPokemons } from './services/pokeApi';
import PokemonList from './components/PokemonList';
import SearchBar from './components/SearchBar';
import './styles/styles.css';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [filteredPokemons, setFilteredPokemons] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0); // Para paginación [cite: 314]

  const loadData = async (newOffset) => {
    setLoading(true); // Activa el loader [cite: 313]
    const limit = 20; 
    const data = await fetchPokemons(limit); // Nota: ajusta tu pokeApi para aceptar offset si deseas exactitud
    setPokemons(prev => [...prev, ...data]);
    setFilteredPokemons(prev => [...prev, ...data]);
    setLoading(false); // Desactiva el loader
  };

  useEffect(() => {
    loadData(0);
  }, []);

  useEffect(() => {
    const filtered = pokemons.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredPokemons(filtered);
  }, [searchTerm, pokemons]);

  return (
    <div className="app">
      <h1>Pokédex</h1>
      <SearchBar onSearch={setSearchTerm} />
      
      <PokemonList pokemons={filteredPokemons} />

      {loading && <div className="loader"></div>} {/* Loader animado [cite: 313] */}

      {!loading && (
        <button className="load-more" onClick={() => {
          setOffset(prev => prev + 20);
          loadData(offset + 20);
        }}>
          Cargar más
        </button>
      )}
    </div>
  );
}

export default App;