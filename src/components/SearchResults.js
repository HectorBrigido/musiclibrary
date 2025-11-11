import React from 'react';
import SongResult from './SongResult';
import { ResultsContainer } from './SearchResults.styles';

const SearchResults = ({ songs, searchTerm }) => {
  // Si 'songs' está vacío o es nulo, significa que la búsqueda no arrojó resultados.
  if (!songs || songs.length === 0) {
    // Mostramos un mensaje más específico usando el término de búsqueda.
    return <p>No se encontraron canciones para "<strong>{searchTerm}</strong>".</p>;
  }

  return (
    <ResultsContainer>
      <ul>
        {songs.map((song) => (
          <SongResult key={song.id} song={song} />
        ))}
      </ul>
    </ResultsContainer>
  );
};

export default SearchResults;