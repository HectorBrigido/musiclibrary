import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/slices/librarySlice';
import { AlbumCard, AlbumLink, AlbumImage, AlbumInfo, AddButton } from './AlbumResult.styles';

const AlbumResult = ({ album }) => {
  const dispatch = useDispatch();

  const albumForLibrary = {
    idAlbum: album.id, // idAlbum es el identificador único
    strAlbum: album.title,
    strAlbumThumb: album.cover_medium,
    artist: album.artist, // Guardamos el artista para mostrarlo en la biblioteca
  };

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addItem({ itemType: 'album', item: albumForLibrary }));
    alert(`El álbum '${albumForLibrary.strAlbum}' ha sido añadido a tu biblioteca.`);
  };

  return (
    <AlbumCard>
      <AlbumLink to={`/album/${album.id}`} title={album.title}>
        {album.cover_medium && (
          <AlbumImage src={album.cover_medium} alt={`Portada del álbum ${album.title}`} />
        )}
        <AlbumInfo>
          <h3>{album.title}</h3>
          <AddButton onClick={handleAdd}>Agregar</AddButton>
        </AlbumInfo>
      </AlbumLink>
    </AlbumCard>
  );
};

export default AlbumResult;