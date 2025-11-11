import { useState } from 'react';
import { StyledForm, StyledInput, StyledButton } from './SearchBar.styles';

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <StyledForm onSubmit={handleSubmit}>
      <StyledInput
        type="text"
        placeholder="Buscar artista"
        value={searchTerm}
        onChange={handleChange}
      />
      <StyledButton type="submit">Buscar</StyledButton>
    </StyledForm>
  );
}

export default SearchBar;