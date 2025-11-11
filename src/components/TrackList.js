import React from 'react';
import { useDispatch } from 'react-redux';
import styled from 'styled-components';
import { addItem } from '../redux/slices/librarySlice';
import { AddButton as BaseAddButton } from './ArtistResult.styles';

const TrackListItem = styled.li`
  display: flex;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.hover};
`;

const TrackInfo = styled.span`
  flex-grow: 1;
`;

const AddButton = styled(BaseAddButton)`
  font-size: 0.75rem;
  padding: 6px 10px;
`;

const TrackList = ({ tracks, albumInfo }) => {
  const dispatch = useDispatch();

  if (!tracks || tracks.length === 0) {
    return <h4>No se encontraron canciones para este álbum.</h4>;
  }

  const handleAddSong = (track) => {
    const songForLibrary = {
      idSong: track.id,
      title: track.title,
      duration: track.duration,
      artist: albumInfo.artist, // Añadimos la info del artista
      album: { title: albumInfo.title, cover: albumInfo.cover_small }, // y del álbum
    };
    dispatch(addItem({ itemType: 'song', item: songForLibrary }));
    alert(`'${songForLibrary.title}' ha sido añadida a tu biblioteca.`);
  };

  return (
    <div>
      <h2>Canciones</h2>
      <ol>
        {tracks.map(track => (
          <TrackListItem key={track.id}>
            <TrackInfo>{track.title} ({track.duration ? `${Math.floor(track.duration / 60)}:${(track.duration % 60).toString().padStart(2, '0')}` : 'N/A'})</TrackInfo>
            <AddButton onClick={() => handleAddSong(track)}>Agregar</AddButton>
          </TrackListItem>
        ))}
      </ol>
    </div>
  );
};

export default TrackList;