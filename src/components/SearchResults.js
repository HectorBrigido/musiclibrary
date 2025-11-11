import React from 'react';
import ArtistResult from './ArtistResult';

const SearchResults = ({ artists, searchTerm }) => {
  // Este componente solo se renderiza cuando una búsqueda ha devuelto datos.
  // Si 'artists' está vacío o es nulo, significa que la búsqueda no arrojó resultados.
  if (!artists || artists.length === 0) {
    // Mostramos un mensaje más específico usando el término de búsqueda.
    return <p>No se encontraron artistas para "<strong>{searchTerm}</strong>".</p>;
  }

  return (
    <ul>
      {artists.map((artist) => (
        <ArtistResult key={artist.id} artist={artist} />
      ))}
    </ul>
  );
};

export default SearchResults;