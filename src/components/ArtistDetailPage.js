import React from 'react';
import { useParams } from 'react-router-dom';
import useFetch from '../hooks/useFetchMusic';
import AlbumResult from './AlbumResult'; // Asumo que este archivo existe
import {
  ArtistWrapper,
  ArtistBanner,
  ArtistHeader,
  AlbumsSection,
  AlbumGrid,
} from './ArtistDetailPage.styles'; // Asumo que este archivo existe
import { API_BASE_URL } from '../api/constants';

function ArtistDetailPage() {
  const { artistId } = useParams();

  // 1. Obtener detalles del artista desde la API de Deezer.
  const { data: artistData, loading: artistLoading, error: artistError } = useFetch(
    artistId ? `${API_BASE_URL}/artist/${artistId}` : null
  );

  // 2. Obtener los álbumes del artista. Deezer usa un endpoint diferente.
  const { data: albumData, loading: albumLoading, error: albumError } = useFetch(
    artistId ? `${API_BASE_URL}/artist/${artistId}/albums` : null
  );

  const loading = artistLoading || albumLoading;
  const error = artistError || albumError;
  // La estructura de datos de Deezer es diferente.
  const artist = artistData;
  const albums = albumData?.data;

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!artist) return <p>No se encontró el artista.</p>;

  return (
    <ArtistWrapper>
      {artist.picture_xl && <ArtistBanner src={artist.picture_xl} alt={`Banner de ${artist.name}`} />}
      <ArtistHeader>
        <h1>{artist.name}</h1>
        <p><strong>{artist.nb_fan}</strong> fans &bull; <strong>{artist.nb_album}</strong> álbumes</p>
      </ArtistHeader>
      {/* Deezer no provee una biografía en este endpoint, así que la omitimos. */}
      <AlbumsSection>
        <h2>Álbumes</h2>
        {albums && albums.length > 0 ? (
          <AlbumGrid>
            {/* Enrich album object with artist info before passing it down */}
            {albums.map(album => (
              <AlbumResult key={album.id} album={{ ...album, artist: { id: artist.id, name: artist.name } }} />
            ))}
          </AlbumGrid>
        ) : <p>No se encontraron álbumes para este artista.</p>}
      </AlbumsSection>
    </ArtistWrapper>
  );
}

export default ArtistDetailPage;