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
  padding: ${({ theme }) => theme.spacing.medium};
  margin-top: ${({ theme }) => theme.spacing.large};
  border-radius: ${({ theme }) => theme.borderRadius};
  background-color: ${({ theme, error }) => (error ? 'rgba(255, 0, 0, 0.1)' : theme.colors.hover)};
  color: ${({ theme, error }) => (error ? theme.colors.error : theme.colors.text)};
  font-size: 1.1rem;
  border: 1px solid ${({ theme, error }) => (error ? theme.colors.error : theme.colors.primary)};
`;