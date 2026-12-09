import MovieCard from "./MovieCard";

function MovieDetails({
  detailsLoading,
  movieDetails,
  trailer,
  cast,
  selectedActor,
  actorMovies,
  actorLoading,
  handleSelectActor,
  handleOpenMovie,
  lang = 'en',
}) {
  return (
    <section className="movie_details_section">
      <div className="details_top_bar">
        <button
          type="button"
          className="page_btn"
          onClick={() => window.history.back()}
        >
          {lang === 'ar' ? 'الرجوع' : '← Close Details'}
        </button>
      </div>

      {detailsLoading && (
        <p className="status_msg">
          {lang === 'ar' ? 'جاري تحميل التفاصيل...' : 'Loading details...'}
        </p>
      )}

      {!detailsLoading && movieDetails && (
        <div className="details_content">
          <h2>{movieDetails.title}</h2>
          <p>{movieDetails.overview}</p>
          <div className="movie_meta">
            <span>
              {movieDetails.release_date?.slice(0, 4) ||
                (lang === 'ar' ? 'غير محدد' : 'TBA')}
            </span>
            {movieDetails.vote_average > 0 && (
              <span className="movie_rating">
                ★ {movieDetails.vote_average.toFixed(1)}
              </span>
            )}
          </div>

          {/* تصنيفات الفيلم */}
          {Array.isArray(movieDetails.genres) && movieDetails.genres.length > 0 && (
            <div className="movie_genres">
              <span className="genres_label">
                {lang === 'ar' ? 'التصنيف: ' : 'Genres: '}
              </span>
              <span className="genres_list">
                {movieDetails.genres
                  .map((genre) => genre.name)
                  .join(lang === 'ar' ? '، ' : ', ')}
              </span>
            </div>
          )}

          {/* مشغّل التريلر من YouTube */}
          <div className="trailer_box">
            <h3>{lang === 'ar' ? 'الإعلان الترويجي' : 'Trailer'}</h3>
            {trailer?.key ? (
              <div className="video_wrapper">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title={movieDetails.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <p className="status_msg">
                {lang === 'ar' ? 'لا يوجد إعلان متاح.' : 'No trailer available.'}
              </p>
            )}
          </div>

          {/* أبطال الفيلم */}
          <div className="cast_section">
            <h3>{lang === 'ar' ? 'طاقم التمثيل' : 'Cast'}</h3>
            <div className="cast_grid">
              {cast.slice(0, 12).map((actor) => {
                const profileUrl = actor.profile_path
                  ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                  : '';

                return (
                  <div
                    key={actor.id}
                    className={`cast_card ${selectedActor?.id === actor.id ? 'active' : ''}`}
                    onClick={() => handleSelectActor(actor)}
                    style={{ cursor: 'pointer' }}
                  >
                    {profileUrl ? (
                      <img
                        src={profileUrl}
                        alt={actor.name}
                        className="cast_photo"
                      />
                    ) : (
                      <div className="poster_placeholder">
                        {lang === 'ar' ? 'لا توجد صورة' : 'No Photo'}
                      </div>
                    )}
                    <p className="cast_name">{actor.name}</p>
                    {actor.character && (
                      <span className="cast_character" dir="auto">{actor.character}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* أفلام الممثل */}
          {selectedActor && (
            <div className="actor_movies_section">
              <h3>
                {lang === 'ar'
                  ? `أفلام مع ${selectedActor.name}`
                  : `Movies with ${selectedActor.name}`}
              </h3>
              {actorLoading ? (
                <p className="status_msg">
                  {lang === 'ar'
                    ? 'جاري تحميل أفلام الممثل...'
                    : 'Loading actor movies...'}
                </p>
              ) : actorMovies.length === 0 ? (
                <p className="status_msg">
                  {lang === 'ar'
                    ? 'لا توجد أفلام لهذا الممثل.'
                    : 'No movies found for this actor.'}
                </p>
              ) : (
                <div className="movies_grid">
                  {actorMovies.slice(0, 12).map((m, idx) => (
                    <MovieCard
                      key={`${m.id}-${idx}`}
                      movie={m}
                      handleOpenMovie={handleOpenMovie}
                      showMeta={false}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default MovieDetails;