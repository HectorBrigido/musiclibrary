import styled from 'styled-components';

export const ArtistWrapper = styled.div`
  color: ${({ theme }) => theme.colors.text};
`;

export const ArtistBanner = styled.img`
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.borderRadius};
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

export const ArtistHeader = styled.header`
  text-align: center;
  margin-bottom: ${({ theme }) => theme.spacing.large};

  h1 {
    font-size: 3rem;
    margin-bottom: ${({ theme }) => theme.spacing.small};
  }

  p {
    font-size: 1.1rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export const ArtistInfo = styled.p`
  line-height: 1.6;
  text-align: justify;
  margin-bottom: ${({ theme }) => theme.spacing.xlarge};
`;

export const AlbumsSection = styled.section``;

export const AlbumGrid = styled.ul`
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: ${({ theme }) => theme.spacing.large};
`;