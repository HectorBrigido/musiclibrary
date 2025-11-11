import React from 'react';
import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetchMusic';
import TrackList from './TrackList'; // Asumo que este archivo existe
import { API_BASE_URL } from '../api/constants';

function AlbumDetailPage() {
  const { albumId } = useParams();

  // Obtener detalles del álbum desde la API de Deezer.
  const { data: albumDetailsData, loading: albumLoading, error: albumError } = useFetch(
    albumId ? `${API_BASE_URL}/album/${albumId}` : null
  );

  // Obtener las canciones del álbum. Deezer usa un endpoint diferente.
  const { data: trackData, loading: trackLoading, error: trackError } = useFetch(
    albumId ? `${API_BASE_URL}/album/${albumId}/tracks` : null
  );

  const loading = albumLoading || trackLoading;
  const error = albumError || trackError;
  // La estructura de datos de Deezer es diferente.
  const album = albumDetailsData;
  const tracks = trackData?.data;

  if (loading) return <p>Cargando detalles del álbum...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!album) return <p>No se encontraron detalles para este álbum.</p>;

  return (
    <div>
      {album.artist && <Link to={`/artist/${album.artist.id}`}>Volver a {album.artist.name}</Link>}
      <h1>{album.title}</h1>
      {album.cover_medium && <img src={album.cover_medium} alt={`Portada de ${album.title}`} style={{ width: '200px', height: 'auto' }} />}
      <p><strong>Artista:</strong> {album.artist?.name}</p>
      <p><strong>Año:</strong> {new Date(album.release_date).getFullYear()}</p>
      {/* Deezer no provee una descripción del álbum en este endpoint. */}
      <TrackList tracks={tracks} albumInfo={album} />
    </div>
  );
}

export default AlbumDetailPage;