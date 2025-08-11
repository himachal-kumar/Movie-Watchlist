import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Movie } from '../types/movie';

// Mock API for demonstration purposes
// In a real application, you would use a real API like TMDB
const mockMovies: Movie[] = [
  {
    id: 1,
    title: 'Inception',
    overview: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.This Movie is a Action, Science Fiction, Thriller MOVIE. The movie is about a man who is a secret agent who is trying to get a secret from his boss. he is given a task to steal the secret of his boss. he is given a chance to steal the secret of his boss.',
    poster_path: 'https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
    release_date: '2010-07-16',
    vote_average: 8.4,
    genres: [
      { id: 28, name: 'Action' },
      { id: 878, name: 'Science Fiction' },
      { id: 53, name: 'Thriller' }
    ]
  },
  {
    id: 2,
    title: 'The Shawshank Redemption',
    overview: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    poster_path: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg',
    release_date: '1994-09-23',
    vote_average: 8.7,
    genres: [
      { id: 18, name: 'Drama' },
      { id: 80, name: 'Crime' }
    ]
  },
  {
    id: 3,
    title: 'The Dark Knight',
    overview: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
    poster_path: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg',
    release_date: '2008-07-18',
    vote_average: 8.5,
    genres: [
      { id: 28, name: 'Action' },
      { id: 80, name: 'Crime' },
      { id: 18, name: 'Drama' }
    ]
  },
  {
    id: 4,
    title: 'Pulp Fiction',
    overview: 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption. This Movie is a Thriller, Crime MOVIE. The movie is about two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption. The movie is about two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption. The movie is about two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.',
    poster_path: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg',
    release_date: '1994-10-14',
    vote_average: 8.5,
    genres: [
      { id: 53, name: 'Thriller' },
      { id: 80, name: 'Crime' }
    ]
  },
  {
    id: 5,
    title: 'Forrest Gump',
    overview: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate, and other historical events unfold through the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.',
    poster_path: 'https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg',
    release_date: '1994-07-06',
    vote_average: 8.5,
    genres: [
      { id: 35, name: 'Comedy' },
      { id: 18, name: 'Drama' },
      { id: 10749, name: 'Romance' }
    ]
  },
  {
    id: 6,
    title: 'Interstellar',
    overview: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    poster_path: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
    release_date: '2014-11-07',
    vote_average: 8.6,
    genres: [
      { id: 12, name: 'Adventure' },
      { id: 18, name: 'Drama' },
      { id: 878, name: 'Science Fiction' }
    ]
  },
  {
    id: 7,
    title: 'The Matrix',
    overview: 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.',
    poster_path: 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg',
    release_date: '1999-03-31',
    vote_average: 8.2,
    genres: [
      { id: 28, name: 'Action' },
      { id: 878, name: 'Science Fiction' }
    ]
  },
  {
    id: 8,
    title: 'Parasite',
    overview: 'All unemployed, Ki-taek\'s family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.',
    poster_path: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg',
    release_date: '2019-05-30',
    vote_average: 8.5,
    genres: [
      { id: 35, name: 'Comedy' },
      { id: 53, name: 'Thriller' },
      { id: 18, name: 'Drama' }
    ]
  },
  {
    id: 9,
    title: 'Spirited Away',
    overview: 'During her family\'s move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.',
    poster_path: 'https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/mSDsSDwaP3E7dEfUPWy4J0djt4O.jpg',
    release_date: '2001-07-20',
    vote_average: 8.5,
    genres: [
      { id: 16, name: 'Animation' },
      { id: 14, name: 'Fantasy' },
      { id: 12, name: 'Adventure' }
    ]
  },
  {
    id: 10,
    title: 'Avengers: Endgame',
    overview: 'After the devastating events of Avengers: Infinity War, the universe is in ruins. 5 year old this movie is about the avanger.in this you see the avanger and his power then you see the spiderman who power is super then you see the iron man who power is super then you see the thor who power is most powerful light come in the sky when he applied the power.  With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos\' actions and restore balance to the universe.',
    poster_path: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
    release_date: '2019-04-26',
    vote_average: 8.3,
    genres: [
      { id: 12, name: 'Adventure' },
      { id: 878, name: 'Science Fiction' },
      { id: 28, name: 'Action' }
    ]
  },
  {
    id: 11,
    title: 'The Godfather',
    overview: 'Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. this movie is about the family business. and the family is in a constant conflict. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.',
    poster_path: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg',
    release_date: '1972-03-14',
    vote_average: 8.7,
    genres: [
      { id: 18, name: 'Drama' },
      { id: 80, name: 'Crime' }
    ]
  },
  {
    id: 12,
    title: 'Your Name',
    overview: 'High schoolers Mitsuha and Taki are complete strangers living separate lives. 5 year old this movie this movie is about two frindes whi fall in love. But one night, they suddenly switch places. Mitsuha wakes up in Taki\'s body, and he in hers. This bizarre occurrence continues to happen randomly, and the two must adjust their lives around each other.',
    poster_path: 'https://image.tmdb.org/t/p/w500/q719jXXEzOoYaps6babgKnONONX.jpg',
    backdrop_path: 'https://image.tmdb.org/t/p/original/mMtUybQ6hL24FXo0F3Z4j2KG7kZ.jpg',
    release_date: '2016-08-26',
    vote_average: 8.5,
    genres: [
      { id: 16, name: 'Animation' },
      { id: 18, name: 'Drama' },
      { id: 10749, name: 'Romance' }
    ]
  }
];

export const movieApi = createApi({
  reducerPath: 'movieApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    getMovies: builder.query<Movie[], void>({
      queryFn: () => {
        // Simulate network delay
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve({ data: mockMovies });
          }, 500);
        });
      },
    }),
    getMovieById: builder.query<Movie, number>({
      queryFn: (id) => {
        // Simulate network delay
        return new Promise((resolve) => {
          setTimeout(() => {
            const movie = mockMovies.find(m => m.id === id);
            if (movie) {
              resolve({ data: movie });
            } else {
              resolve({ error: { status: 404, data: 'Movie not found if id is not found in the database. please check the id and try again. if you are sure that the id is correct then check the database.' } });
            }
          }, 500);
        });
      },
    }),
    searchMovies: builder.query<Movie[], string>({
      queryFn: (query) => {
        // Simulate network delay
        return new Promise((resolve) => {
          setTimeout(() => {
            const filteredMovies = mockMovies.filter(movie => 
              movie.title.toLowerCase().includes(query.toLowerCase())
            );
            resolve({ data: filteredMovies });
          }, 500);
        });
      },
    }),
  }),
});

export const { 
  useGetMoviesQuery, 
  useGetMovieByIdQuery,
  useSearchMoviesQuery,
} = movieApi;