import styled from 'styled-components';
import { NavLink as RouterNavLink } from 'react-router-dom';

export const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.medium} ${({ theme }) => theme.spacing.large};
  background-color: ${({ theme }) => theme.colors.cardBackground};
  margin-bottom: ${({ theme }) => theme.spacing.large};
  border-radius: ${({ theme }) => theme.borderRadius};
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

export const NavLink = styled(RouterNavLink)`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-weight: bold;
  padding: 10px 20px;
  border-radius: 25px;
  transition: background-color 0.2s ease, color 0.2s ease;

  &.active, &:hover {
    background-color: ${({ theme }) => theme.colors.primary};
    color: #fff;
  }
`;