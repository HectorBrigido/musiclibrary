import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const ResultItem = styled.li`
  background: ${({ theme }) => theme.colors.cardBackground};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
  border-radius: ${({ theme }) => theme.borderRadius};
  transition: background-color 0.3s ease;
  &:hover {
    background-color: ${({ theme }) => theme.colors.hover};
  }
`;

export const ResultLink = styled(Link)`
  display: flex;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.medium};
  text-decoration: none;
  color: inherit;
  &:hover {
    text-decoration: none;
  }
`;

export const ResultImage = styled.img`
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 50%;
  margin-right: ${({ theme }) => theme.spacing.medium};
`;

export const ResultInfo = styled.div`
  h3 {
    margin: 0;
  }
  p {
    margin: 4px 0 0;
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 0.9rem;
  }
`;

export const AddButton = styled.button`
  margin-left: auto;
  padding: 8px 12px;
  font-size: 0.8rem;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  border: none;
  border-radius: 20px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #1ed760;
  }
`;