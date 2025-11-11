import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { AddButton as BaseAddButton } from './ArtistResult.styles';

export const AlbumCard = styled.li`
  background: ${({ theme }) => theme.colors.cardBackground};
  border-radius: ${({ theme }) => theme.borderRadius};
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  overflow: hidden;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
  }
`;

export const AlbumLink = styled(Link)`
  display: block;
  text-decoration: none;
  color: inherit;
`;

export const AlbumImage = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-bottom: 1px solid ${({ theme }) => theme.colors.hover};
`;

export const AlbumInfo = styled.div`
  padding: ${({ theme }) => theme.spacing.medium};
  text-align: center;

  h3 {
    margin: 0;
    font-size: 0.9rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

export const AddButton = styled(BaseAddButton)`
  margin-top: 8px;
  margin-left: 0;
  width: 100%;
  font-size: 0.9rem;
`;
