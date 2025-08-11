import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Movie, MovieState } from '../../types/movie';

const initialState: MovieState = {
  watchlist: [],
  selectedMovie: null,
  loading: false,
  error: null,
};

// Load watchlist from localStorage if available
const savedWatchlist = localStorage.getItem('movieWatchlist');
if (savedWatchlist) {
  try {
    initialState.watchlist = JSON.parse(savedWatchlist);
  } catch (e) {
    console.error('Failed to parse saved watchlist', e);
  }
}

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setSelectedMovie: (state, action: PayloadAction<Movie | null>) => {
      state.selectedMovie = action.payload;
    },
    addToWatchlist: (state, action: PayloadAction<Movie>) => {
      // Check if movie already exists in watchlist
      const exists = state.watchlist.some(movie => movie.id === action.payload.id);
      if (!exists) {
        state.watchlist.push(action.payload);
        // Save to localStorage for offline access
        localStorage.setItem('movieWatchlist', JSON.stringify(state.watchlist));
      }
    },
    removeFromWatchlist: (state, action: PayloadAction<number>) => {
      state.watchlist = state.watchlist.filter(movie => movie.id !== action.payload);
      // Update localStorage
      localStorage.setItem('movieWatchlist', JSON.stringify(state.watchlist));
    },
    clearWatchlist: (state) => {
      state.watchlist = [];
      localStorage.removeItem('movieWatchlist');
    },
  },
});

export const {
  setLoading,
  setError,
  setSelectedMovie,
  addToWatchlist,
  removeFromWatchlist,
  clearWatchlist,
} = movieSlice.actions;

export default movieSlice.reducer;