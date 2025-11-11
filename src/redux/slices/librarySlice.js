import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  artists: [],
  albums: [],
  songs: [],
};

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    addItem: (state, action) => {
      const { itemType, item } = action.payload;
      const key = `${itemType}s`; // 'artist' -> 'artists'
      const idKey = `id${itemType.charAt(0).toUpperCase() + itemType.slice(1)}`; // 'artist' -> 'idArtist'

      if (state[key].some((existingItem) => existingItem[idKey] === item[idKey])) {
        return; // Evita agregar duplicados
      }
      state[key].push(item);
    },
    removeItem: (state, action) => {
      const { itemType, itemId } = action.payload;
      const key = `${itemType}s`;
      const idKey = `id${itemType.charAt(0).toUpperCase() + itemType.slice(1)}`;

      state[key] = state[key].filter((item) => item[idKey] !== itemId);
    },
  },
});

export const { addItem, removeItem } = librarySlice.actions;

export default librarySlice.reducer;

