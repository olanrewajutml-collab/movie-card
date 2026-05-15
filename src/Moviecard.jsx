const Moviecard = ({ movie }) => {
  return (
    <div className='movie-card'>
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />

        <div className='movie-content'>
                <h2>title</h2>
                <p>description</p>
                <span className="rating">⭐ {movie.vote_average.toFixed(1)}</span>
        </div>
    </div>
  );
};

export default Moviecard;