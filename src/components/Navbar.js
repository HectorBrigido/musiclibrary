import React from 'react';
import { Nav, NavLink } from './Navbar.styles';

const Navbar = () => {
  return (
    <Nav>
      <NavLink to="/" end>Buscador</NavLink>
      <NavLink to="/library">Mi Biblioteca</NavLink>
    </Nav>
  );
};

export default Navbar;