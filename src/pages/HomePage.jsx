import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar.jsx';
import Herobanner from '../components/Herobanner.jsx';
import MovieCard from '../components/MovieCard.jsx';
import MovieDetails from '../components/MovieDetails.jsx';
import Pagination from '../components/Pagination.jsx';
import ActorMoviesPage from './ActorMoviesPage.jsx';

import {
  getTrendingMovies,
  getMoviesByGenre,
  searchMovies,
  searchPeople,
  getMovieDetails,
  getMovieTrailer,
  getMoviesCredits,
  getPersonDetails,
  getPersonCombinedCredits,
} from '../services/tmdb.js';

import './HomePage.css';

const Genres = [
  { id: 'trending', label: 'Trending', labelAr: 'رائج' },
  { id: 28, label: 'Action', labelAr: 'أكشن' },
  { id: 35, label: 'Comedy', labelAr: 'كوميدي' },
  { id: 18, label: 'Drama', labelAr: 'دراما' },
  { id: 27, label: 'Horror', labelAr: 'رعب' },
  { id: 878, label: 'Sci-Fi', labelAr: 'خيال علمي' },
];

function HomePage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activeGenre, setActiveGenre] = useState('trending');
  const [heroMovie, setHeroMovie] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [peopleResults, setPeopleResults] = useState([]);
  const [actorDetails, setActorDetails] = useState(null);

  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [cast, setCast] = useState([]);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [isActorPageOn, setIsActorPageOn] = useState(false);
  const [selectedActor, setSelectedActor] = useState(null);
  const [actorMovies, setActorMovies] = useState([]);
  const [actorLoading, setActorLoading] = useState(false);
  const [lang, setLang] = useState('en');
  const [lightMode, setLightMode] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsActorPageOn(false);
    setSelectedActor(null);
    setActorDetails(null);
    setActorMovies([]);
    setSearchQuery(searchInput.trim());
    setCurrentPage(1);
  };

  const handleBackFromActor = () => {
    setIsActorPageOn(false);
    setSelectedActor(null);
    setActorDetails(null);
    setActorMovies([]);
  };

  const handleOpenMovie = async (movieId) => {
    window.history.pushState({ view: 'movie', movieId }, '');
    setIsActorPageOn(false);
    setSelectedMovieId(movieId);
    setMovieDetails(null);
    setTrailer(null);
    setCast([]);
    setSelectedActor(null);
    setActorDetails(null);
    setActorMovies([]);
    setDetailsLoading(true);

    try {
      const [detailsData, trailerData, castData] = await Promise.all([
        getMovieDetails(movieId, lang),
        getMovieTrailer(movieId, lang),
        getMoviesCredits(movieId, lang),
      ]);
      setMovieDetails(detailsData);
      setTrailer(trailerData);
      setCast(castData);
    } catch (error) {
      setErrorMsg(
        lang === 'ar'
          ? 'تعذر تحميل تفاصيل الفيلم'
          : 'Failed to Load Movie Details'
      );
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleSelectActor = async (actor) => {
    window.history.pushState({ view: 'actor', actorId: actor.id }, '');
    setSelectedActor(actor);
    setActorDetails(null);
    setIsActorPageOn(true);
    setSelectedMovieId(null);
    setActorLoading(true);
    try {
      const [detailsData, worksData] = await Promise.all([
        getPersonDetails(actor.id, lang),
        getPersonCombinedCredits(actor.id, lang),
      ]);
      console.log('ACTOR DETAILS:', detailsData, 'WORKS:', worksData);
      setActorDetails(detailsData);
      setActorMovies(worksData);
    } catch (error) {
      console.error('ACTOR ERROR:', error);
      setActorDetails(null);
      setActorMovies([]);
    } finally {
      setActorLoading(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeMovieDetails = () => {
    setSelectedMovieId(null);
    setMovieDetails(null);
    setTrailer(null);
    setCast([]);
    setSelectedActor(null);
    setActorDetails(null);
    setActorMovies([]);
  };

  const handleSelectGenre = (genreId) => {
    closeMovieDetails();
    setIsActorPageOn(false);
    setSearchQuery('');
    setSearchInput('');
    setActiveGenre(genreId);
    setCurrentPage(1);
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleToggleTheme = () => {
    setLightMode((prev) => !prev);
  };

  useEffect(() => {
    if (lightMode) {
      document.body.classList.add('light_mode_body');
    } else {
      document.body.classList.remove('light_mode_body');
    }

    return () => {
      document.body.classList.remove('light_mode_body');
    };
  }, [lightMode]);

  useEffect(() => {
    if (!selectedMovieId) return;

    const refreshMovieDetails = async () => {
      setDetailsLoading(true);
      try {
        const [detailsData, trailerData, castData] = await Promise.all([
          getMovieDetails(selectedMovieId, lang),
          getMovieTrailer(selectedMovieId, lang),
          getMoviesCredits(selectedMovieId, lang),
        ]);
        setMovieDetails(detailsData);
        setTrailer(trailerData);
        setCast(castData);
      } catch (error) {
        console.error('REFRESH MOVIE ERROR:', error);
      } finally {
        setDetailsLoading(false);
      }
    };

    refreshMovieDetails();
  }, [lang, selectedMovieId]);

  useEffect(() => {
    if (!isActorPageOn || !selectedActor?.id) return;

    const refreshActorData = async () => {
      setActorLoading(true);
      try {
        const [detailsData, worksData] = await Promise.all([
          getPersonDetails(selectedActor.id, lang),
          getPersonCombinedCredits(selectedActor.id, lang),
        ]);
        setActorDetails(detailsData);
        setActorMovies(worksData);
      } catch (error) {
        console.error('REFRESH ACTOR ERROR:', error);
      } finally {
        setActorLoading(false);
      }
    };

    refreshActorData();
  }, [lang, isActorPageOn, selectedActor?.id]);

  useEffect(() => {
    const handlePopState = () => {
      if (isActorPageOn || selectedActor) {
        handleBackFromActor();
        return;
      }

      if (selectedMovieId) {
        setSelectedMovieId(null);
        setMovieDetails(null);
        setTrailer(null);
        setCast([]);
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [isActorPageOn, selectedActor, selectedMovieId]);

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      setErrorMsg('');
      try {
        let data = [];
        if (searchQuery) {
          const [moviesData, actorsData] = await Promise.all([
            searchMovies(searchQuery, lang),
            searchPeople(searchQuery, lang),
          ]);
          data = moviesData;
          setPeopleResults(actorsData);

          const exactActor = actorsData.find(
            (person) =>
              person.name?.trim().toLowerCase() ===
              searchQuery.trim().toLowerCase()
          );

          if (exactActor) {
            handleSelectActor(exactActor);
          }
        } else {
          setPeopleResults([]);
          if (activeGenre === 'trending') {
            data = await getTrendingMovies(lang);
          } else {
            data = await getMoviesByGenre(activeGenre, currentPage, lang);
          }
        }

        setMovies(data);

        if (data.length > 0) {
          setHeroMovie((prev) => {
            if (!prev) return data[0];
            return data.find((item) => item.id === prev.id) || data[0];
          });
        } else {
          setHeroMovie(null);
        }
      } catch (error) {
        setErrorMsg(
          lang === 'ar' ? 'تعذر تحميل الأفلام.' : 'Failed to Load Movies.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [activeGenre, currentPage, searchQuery, lang]);

  const selectedGenre = Genres.find((genre) => genre.id === activeGenre);
  const genreName =
    lang === 'ar' && selectedGenre?.labelAr
      ? selectedGenre.labelAr
      : selectedGenre?.label || '';

  const sectionTitle = searchQuery
    ? lang === 'ar'
      ? `نتائج البحث عن "${searchQuery}"`
      : `Search Results for "${searchQuery}"`
    : activeGenre === 'trending'
      ? lang === 'ar'
        ? 'الأبرز والرائج'
        : 'Featured & Trending'
      : lang === 'ar'
        ? `أفلام ${genreName}`
        : `${genreName} Movies`;

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`home_page ${lightMode ? 'light_mode' : ''}`}
    >
      <Navbar
        Genres={Genres}
        activeGenre={activeGenre}
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        handleSearchSubmit={handleSearchSubmit}
        handleSelectGenre={handleSelectGenre}
        lang={lang}
        handleToggleLang={handleToggleLang}
        lightMode={lightMode}
        handleToggleTheme={handleToggleTheme}
      />

      {isActorPageOn && selectedActor && (
        <ActorMoviesPage
          actor={selectedActor}
          actorDetails={actorDetails}
          movies={actorMovies}
          loading={actorLoading}
          lang={lang}
          handleBack={handleBackFromActor}
          handleOpenMovie={(id) => {
            setIsActorPageOn(false);
            handleOpenMovie(id);
          }}
        />
      )}

      {!selectedMovieId && !isActorPageOn && (
        <Herobanner
        movies = {movies}
          heroMovie={heroMovie}
          handleOpenMovie={handleOpenMovie}
          lang={lang}
        />
      )}

      {selectedMovieId && !isActorPageOn && (
        <MovieDetails
          detailsLoading={detailsLoading}
          movieDetails={movieDetails}
          trailer={trailer}
          cast={cast}
          selectedActor={selectedActor}
          actorMovies={actorMovies}
          actorLoading={actorLoading}
          handleSelectActor={handleSelectActor}
          handleOpenMovie={handleOpenMovie}
          lang={lang}
        />
      )}

      {!isActorPageOn && loading && (
        <p className="status_msg">
          {lang === 'ar' ? 'جاري تحميل الأفلام...' : 'Loading movies...'}
        </p>
      )}
      {!isActorPageOn && !loading && errorMsg && (
        <p className="status_msg error_msg">{errorMsg}</p>
      )}

      {!selectedMovieId && !isActorPageOn && !loading && !errorMsg && (
        <main className="movies_section">
          {searchQuery && peopleResults.length > 0 && (
            <div className="actor_movies_section">
              <h3>{lang === 'ar' ? 'الممثلون' : 'Actors'}</h3>
              <div className="cast_grid">
                {peopleResults.map((actor) => (
                  <div
                    key={actor.id}
                    className={`cast_card ${selectedActor?.id === actor.id ? 'active' : ''}`}
                    onClick={() => handleSelectActor(actor)}
                  >
                    <img
                      src={
                        actor.profile_path
                          ? `https://image.tmdb.org/t/p/w200${actor.profile_path}`
                          : 'https://via.placeholder.com/150x200?text=No+Photo'
                      }
                      alt={actor.name}
                      className="cast_photo"
                    />
                    <p className="cast_name" dir="auto">
                      {actor.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <h2 className="section_title">{sectionTitle}</h2>

          {movies.length === 0 ? (
            <p className="status_msg">
              {lang === 'ar' ? 'لا توجد أفلام مطابقة.' : 'No movies found.'}
            </p>
          ) : (
            <div className="movies_grid">
              {movies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  handleOpenMovie={handleOpenMovie}
                />
              ))}
            </div>
          )}

          {!searchQuery && activeGenre !== 'trending' && (
            <Pagination
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              lang={lang}
            />
          )}
        </main>
      )}
    </div>
  );
}

export default HomePage;