import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem } from '../redux/slices/librarySlice';
import { ResultItem, ResultLink, ResultImage, ResultInfo, AddButton } from './ArtistResult.styles';
import styled from 'styled-components';

const LibraryContainer = styled.div`
  padding: ${({ theme }) => theme.spacing.large};
`;

const Title = styled.h1`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

const Section = styled.section`
  margin-bottom: ${({ theme }) => theme.spacing.xlarge};
`;

const SectionTitle = styled.h2`
  border-bottom: 2px solid ${({ theme }) => theme.colors.primary};
  padding-bottom: ${({ theme }) => theme.spacing.small};
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

const Library = () => {
  // Accedemos a la nueva estructura del estado
  const { artists, albums, songs } = useSelector(state => state.library);
  const dispatch = useDispatch();

  if (artists.length === 0 && albums.length === 0 && songs.length === 0) {
    return <LibraryContainer><Title>Mi Biblioteca</Title><p>Aún no has agregado nada a tu biblioteca.</p></LibraryContainer>;
  }

  return (
    <LibraryContainer>
      <Title>Mi Biblioteca</Title>
      {artists.length > 0 && (
        <Section>
          <SectionTitle>Artistas</SectionTitle>
          <ul>
            {artists.map(artist => (
              <ResultLink key={artist.idArtist} to={`/artist/${artist.idArtist}`}>
                <ResultItem>
                  <ResultImage src={artist.strArtistThumb} alt={`Foto de ${artist.strArtist}`} />
                  <ResultInfo><h3>{artist.strArtist}</h3></ResultInfo>
                  <AddButton onClick={(e) => { e.preventDefault(); e.stopPropagation(); dispatch(removeItem({ itemType: 'artist', itemId: artist.idArtist })); }}>
                    Eliminar
                  </AddButton>
                </ResultItem>
              </ResultLink>
            ))}
          </ul>
        </Section>
      )}
      {albums.length > 0 && (
        <Section>
          <SectionTitle>Álbumes</SectionTitle>
          <ul>
            {albums.map(album => (
              <ResultLink key={album.idAlbum} to={`/album/${album.idAlbum}`}>
                <ResultItem>
                  <ResultImage src={album.strAlbumThumb} alt={`Portada de ${album.strAlbum}`} />
                  <ResultInfo>
                    <h3>{album.strAlbum}</h3>
                    <p>{album.artist?.name || 'Artista desconocido'}</p>
                  </ResultInfo>
                  <AddButton onClick={(e) => { e.preventDefault(); e.stopPropagation(); dispatch(removeItem({ itemType: 'album', itemId: album.idAlbum })); }}>
                    Eliminar
                  </AddButton>
                </ResultItem>
              </ResultLink>
            ))}
          </ul>
        </Section>
      )}
      {songs.length > 0 && (
        <Section>
          <SectionTitle>Canciones</SectionTitle>
          <ul>
            {songs.map(song => (
              <ResultItem key={song.idSong}>
                <ResultImage src={song.album.cover} alt={`Portada de ${song.album.title}`} style={{ borderRadius: '8px' }}/>
                <ResultInfo>
                  <h3>{song.title}</h3>
                  <p>
                    {song.artist?.name || 'Artista desconocido'} &bull; {song.album.title}
                  </p>
                </ResultInfo>
                <AddButton onClick={(e) => { e.preventDefault(); e.stopPropagation(); dispatch(removeItem({ itemType: 'song', itemId: song.idSong })); }}>
                  Eliminar
                </AddButton>
              </ResultItem>
            ))}
          </ul>
        </Section>
      )}
    </LibraryContainer>
  );
};

export default Library;