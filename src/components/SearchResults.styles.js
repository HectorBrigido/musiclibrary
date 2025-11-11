import styled from 'styled-components';

export const ResultsContainer = styled.div`
  margin-top: ${({ theme }) => theme.spacing.large};
  border-top: 1px solid ${({ theme }) => theme.colors.hover};
  padding-top: ${({ theme }) => theme.spacing.large};

  ul {
    list-style: none;
    padding: 0;
  }
`;