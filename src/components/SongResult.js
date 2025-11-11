import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/slices/librarySlice';
import { ResultItem, ResultImage, ResultInfo, AddButton } from './ArtistResult.styles';
import { Link } from 'react-router-dom';

const SongResult = ({ song }) => {
  const dispatch = useDispatch();

  const handleAddSong = () => {
    const songForLibrary = {
      idSong: song.id,
      title: song.title,
      duration: song.duration,
      artist: { id: song.artist.id, name: song.artist.name },
      album: { title: song.album.title, cover: song.album.cover_small },
    };
    dispatch(addItem({ itemType: 'song', item: songForLibrary }));
    alert(`'${songForLibrary.title}' ha sido añadida a tu biblioteca.`);
  };

  return (
    <ResultItem>
      <ResultImage src={song.album.cover_medium} alt={`Portada de ${song.album.title}`} style={{ borderRadius: '8px' }} />
      <ResultInfo style={{ flexGrow: 1 }}>
        <h3>{song.title}</h3>
        <p>
          <Link to={`/artist/${song.artist.id}`}>{song.artist.name}</Link>
          {' \u2022 '}
          <Link to={`/album/${song.album.id}`}>{song.album.title}</Link>
        </p>
      </ResultInfo>
      <AddButton onClick={handleAddSong}>
        Agregar a mi biblioteca
      </AddButton>
    </ResultItem>
  );
};

export default SongResult;