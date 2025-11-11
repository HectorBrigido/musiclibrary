import { ADD_ITEM, REMOVE_ITEM } from './libraryActions';

const initialState = {
  artists: [],
  albums: [],
  songs: [],
};

const libraryReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_ITEM: {
      const { itemType, item } = action.payload;
      // Lógica flexible para manejar 'artist', 'album', 'song'
      const key = `${itemType}s`; // artist -> artists, etc.
      const idKey = `id${itemType.charAt(0).toUpperCase() + itemType.slice(1)}`; // artist -> idArtist, etc.

      // Evita agregar elementos duplicados
      if (!state[key] || state[key].some(existingItem => existingItem[idKey] === item[idKey])) {
        return state;
      }
      return { ...state, [key]: [...state[key], item] };
    }
    case REMOVE_ITEM: {
      const { itemType, itemId } = action.payload;
      const key = `${itemType}s`;
      const idKey = `id${itemType.charAt(0).toUpperCase() + itemType.slice(1)}`;

      if (!state[key]) return state;
      return { ...state, [key]: state[key].filter(item => item[idKey] !== itemId) };
    }
    default:
      return state;
  }
};

export default libraryReducer;
