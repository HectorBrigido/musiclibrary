import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import libraryReducer from './slices/librarySlice';
import searchReducer from './slices/searchSlice';

const persistConfig = {
  key: 'library', // Solo persistimos la biblioteca
  version: 1,
  storage,
};

const persistedLibraryReducer = persistReducer(persistConfig, libraryReducer);

const rootReducer = combineReducers({
  library: persistedLibraryReducer,
  search: searchReducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
