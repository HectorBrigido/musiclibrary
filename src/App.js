import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import Home from './components/Home';
import ArtistDetailPage from './components/ArtistDetailPage';
import AlbumDetailPage from './components/AlbumDetailPage';
import Library from './components/Library';
import Navbar from './components/Navbar';
import GlobalStyles from './styles/GlobalStyles';
import theme from './styles/theme';



function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: theme.spacing.large }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/artist/:artistId" element={<ArtistDetailPage />} />
          <Route path="/album/:albumId" element={<AlbumDetailPage />} />
          <Route path="/library" element={<Library />} />
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;