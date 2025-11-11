import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/slices/librarySlice';
import { ResultItem, ResultLink, ResultImage, ResultInfo, AddButton } from './ArtistResult.styles'; // Asumo que este archivo existe

const ArtistResult = ({ artist }) => {
  const dispatch = useDispatch();

  // Adaptamos el objeto del artista para que coincida con lo que Redux espera.
  const artistForLibrary = {
    idArtist: artist.id, // idArtist es el identificador único
    strArtist: artist.name,
    strArtistThumb: artist.picture_medium,
  };

  const handleAdd = (e) => {
    e.preventDefault(); // Evita la navegación al hacer clic en el botón
    e.stopPropagation(); // Evita que el evento de clic se propague al enlace
    dispatch(addItem({ itemType: 'artist', item: artistForLibrary }));
    alert(`'${artistForLibrary.strArtist}' ha sido añadido a tu biblioteca.`);
  };

  return (
    <ResultItem>
      <ResultLink to={`/artist/${artist.id}`}>
        {artist.picture_medium && (
          <ResultImage src={artist.picture_medium} alt={`Foto de ${artist.name}`} />
        )}
        <ResultInfo>
          <h3>{artist.name}</h3>
          <p>{artist.nb_fan} fans</p>
        </ResultInfo>
        <AddButton onClick={handleAdd}>
          Agregar a mi biblioteca
        </AddButton>
      </ResultLink>
    </ResultItem>
  );
};

export default ArtistResult;