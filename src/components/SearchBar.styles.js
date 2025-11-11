import styled from 'styled-components';

export const StyledForm = styled.form`
  display: flex;
  justify-content: center;
  margin-bottom: ${({ theme }) => theme.spacing.large};
`;

export const StyledInput = styled.input`
  padding: 12px 20px;
  font-size: 1rem;
  border: 1px solid ${({ theme }) => theme.colors.hover};
  border-radius: 50px;
  margin-right: ${({ theme }) => theme.spacing.small};
  width: 300px;
  background-color: ${({ theme }) => theme.colors.cardBackground};
  color: ${({ theme }) => theme.colors.text};

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const StyledButton = styled.button`
  padding: 12px 24px;
  font-size: 1rem;
  font-weight: bold;
  background-color: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.background};
  border: none;
  border-radius: 50px;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;

  &:hover {
    background-color: #1ed760;
  }
`;