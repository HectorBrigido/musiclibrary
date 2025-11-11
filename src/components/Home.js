import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SearchBar from '../components/SearchBar';
import SearchResults from './SearchResults';
import { HomeContainer, Title, Message } from './Home.styles';
import { fetchSongs } from '../redux/slices/searchSlice';
import { StyledButton } from './SearchBar.styles';

function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const dispatch = useDispatch();
  const { results, loading, error } = useSelector((state) => state.search);

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term) {
      dispatch(fetchSongs(term));
    }
  };

  const handleRetry = () => {
    if (searchTerm) {
      dispatch(fetchSongs(searchTerm));
    }
  };

  return (
    <HomeContainer>
      <Title>Buscador de Música</Title>
      <SearchBar onSearch={handleSearch} />
      {loading && searchTerm && <Message>Cargando...</Message>}
      {error && !loading && (
        <div>
          <Message error>Error: {error}</Message>
          <StyledButton onClick={handleRetry}>Reintentar</StyledButton>
        </div>
      )}
      {!loading && !error && searchTerm && <SearchResults songs={results} searchTerm={searchTerm} />}
    </HomeContainer>
  );
}

export default Home;