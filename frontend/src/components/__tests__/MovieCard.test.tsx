import { render } from '@testing-library/react';
import * as reactTestingLibrary from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import MovieCard from '../MovieCard';
import { store } from '../../store/store';
import { I18nextProvider } from 'react-i18next';
import i18n from '../../i18n'; 

// Access screen and fireEvent from the imported module
import { screen, fireEvent } from '@testing-library/react';

// Mock the movie data
const mockMovie = {
  id: 1,
  title: 'Test Movie',
  overview: 'This is a test movie description',
  poster_path: 'https://example.com/poster.jpg',
  release_date: '2023-01-01',
  vote_average: 8.5,
  genres: [
    { id: 1, name: 'Action' },
    { id: 2, name: 'Drama' }
  ]
};

// Mock the redux dispatch function and selector function 
vi.mock('../../store/store', () => ({
  ...vi.importActual('../../store/store'),
  useAppDispatch: vi.fn().mockReturnValue(vi.fn()),
  useAppSelector: vi.fn().mockReturnValue(false)
}));

const renderMovieCard = (isInWatchlist = false) => {
  return render(
    <Provider store={store}>
      <I18nextProvider i18n={i18n}>
        <BrowserRouter>
          <MovieCard movie={mockMovie} isInWatchlist={isInWatchlist} />
        </BrowserRouter>
      </I18nextProvider>
    </Provider>
  );
};

describe('MovieCard Component', () => {
  test('renders movie title and overview ', () => {
    renderMovieCard();
    
    expect(screen.getByText('Test Movie')).toBeInTheDocument();
    expect(screen.getByText('This is a test movie description')).toBeInTheDocument();
  });

  test('renders movie release year and rating', () => {
    renderMovieCard();
    
    expect(screen.getByText('2023')).toBeInTheDocument();
    expect(screen.getByText('⭐ 8.5')).toBeInTheDocument();
  });

  test('renders genres', () => {
    renderMovieCard();
    
    expect(screen.getByText('Action')).toBeInTheDocument();
    expect(screen.getByText('Drama')).toBeInTheDocument();
  });

  test('displays add to watchlist button when not in watchlist', () => {
    renderMovieCard(false);
    
    const addButton = screen.getByLabelText('movies.add');
    expect(addButton).toBeInTheDocument();
  });

  test('displays remove from watchlist button when in watchlist', () => {
    renderMovieCard(true);
    
    const removeButton = screen.getByLabelText('movies.remove');
    expect(removeButton).toBeInTheDocument();
  });

  test('clicking add button dispatches addToWatchlist action', () => {
    const { useAppDispatch } = require('../../store/store');
    const mockDispatch = vi.fn();
    useAppDispatch.mockReturnValue(mockDispatch);
    
    renderMovieCard(false);
    
    const addButton = screen.getByLabelText('movies.add');
    fireEvent.click(addButton);
    
    expect(mockDispatch).toHaveBeenCalled();
  });

  test('clicking remove button dispatches removeFromWatchlist action', () => {
    const { useAppDispatch } = require('../../store/store');
    const mockDispatch = vi.fn();
    useAppDispatch.mockReturnValue(mockDispatch);
    
    renderMovieCard(true);
    
    const removeButton = screen.getByLabelText('movies.remove');
    fireEvent.click(removeButton);
    
    expect(mockDispatch).toHaveBeenCalled();
  });
});

// Add these declarations to fix TypeScript errors in the test file
// This is necessary for the test environment to recognize the global functions and variables used in the tests
// this enviroment is set up to use vitest, which is a testing framework that allow for the global functions.
declare global {
  function Tescribe(name: string, fn: () => void): void;
  function Test(name: string, fn: () => void): void;
  function Expect<T>(actual: T): any;
  const vi: {
    fn: () => any;
    mock: (path: string, factory: () => any) => void;
    importActual: (path: string) => any;
  };
}