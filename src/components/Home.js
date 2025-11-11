import { useState } from 'react';
import useFetch from '../hooks/useFetchMusic';
import SearchBar from '../components/SearchBar';
import SearchResults from './SearchResults';
import { HomeContainer, Title, Message } from './Home.styles'; 
import { API_BASE_URL } from '../api/constants';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const url = searchTerm ? `${API_BASE_URL}/search/artist?q=${encodeURIComponent(searchTerm)}` : null;
  const { data, loading, error } = useFetch(url);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  return (
    <HomeContainer>
      <Title>Buscador de Música</Title>
      <SearchBar onSearch={handleSearch} />
      {loading && searchTerm && <Message>Cargando...</Message>}
      {error && <Message error>Error: {error.message}</Message>}
      {/* La API de Deezer devuelve los resultados en `data.data` */}
      {!loading && !error && searchTerm && <SearchResults artists={data?.data} searchTerm={searchTerm} />}
    </HomeContainer>
  );
}

export default Home;