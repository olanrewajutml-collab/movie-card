import { useState, useEffect } from 'react';
import './App.css';
import MovieList from './Movielist';

const API_KEY = '62b31c5283d609e2e5888b21895787c5';
const App = () => {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
  const fetchMovies = async () => {
      try {
       const response = await fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`);
         const data = await response.json();
        console.log(data)
        setMovies(data.results);
      } catch (error) {
         console.error('Error fetching movies:', error);
      }
    };
  fetchMovies();
  }, []);

  return ( 
  <div>
    <MovieList movies={movies} />
    </div>
  );
};

export default App;