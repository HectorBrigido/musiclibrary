import styled from 'styled-components';

export const HomeContainer = styled.div`
  text-align: center;
`;

export const Title = styled.h1`
  font-size: 2.5rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

export const Message = styled.p`
  color: ${({ theme, error }) => (error ? theme.colors.error : theme.colors.textSecondary)};
  font-size: 1.1rem;
  margin-top: ${({ theme }) => theme.spacing.large};
`;