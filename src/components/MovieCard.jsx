function MovieCard({movie, handleOpenMovie, showMeta = true}){
 const posterUrl = movie.poster_path
                  ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                  : '';
                const year = movie.release_date
                  ? movie.release_date.slice(0, 4)
                  : '';
                  return(
                    <article
      className="movie_card"
      onClick={() => handleOpenMovie(movie.id)}
      style={{ cursor: 'pointer' }}
    >
      <div className="poster_wrapper">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title}
            className="movie_poster"
            loading="lazy"
          />
        ) : (
          <div className="poster_placeholder">No Poster</div>
        )}
      </div>

      <div className="movie_body">
        <h3 className="movie_title" title={movie.title}>
          {movie.title}
        </h3>

        {showMeta && (
          <div className="movie_meta">
            <span>{year || 'TBA'}</span>
            {movie.vote_average > 0 && (
              <span className="movie_rating">
                ★ {movie.vote_average.toFixed(1)}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
                  )
}
export default MovieCard;