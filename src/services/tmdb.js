import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';

const tmbdClient = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

const getTmbdLang = (lang = 'en') => (lang === 'ar' ? 'ar-SA' : 'en-US');

export const searchMovies = async (query, lang = 'en') => {
  console.log(
    'Calling searchMovies with:',
    query,
    'BASE_URL:',
    BASE_URL,
    'HAS_KEY:',
    Boolean(API_KEY),
    query.trim()
  );
  const response = await tmbdClient.get('/search/movie', {
    params: {
      query: query,
      language: getTmbdLang(lang),
    },
  });
  return response.data.results;
};

export const searchPeople = async (query, lang = 'en') => {
  const response = await tmbdClient.get('/search/person', {
    params: {
      query: query,
      language: getTmbdLang(lang),
    },
  });
  return response.data.results;
};

export const getTrendingMovies = async (lang = 'en') => {
  const response = await tmbdClient.get('/trending/movie/week', {
    params: {
      language: getTmbdLang(lang),
    },
  });
  return Array.isArray(response.data?.results) ? response.data.results : [];
};

export const getMoviesByGenre = async (genreId, page = 1, lang = 'en') => {
  const response = await tmbdClient.get('/discover/movie', {
    params: {
      with_genres: genreId,
      sort_by: 'popularity.desc',
      page,
      language: getTmbdLang(lang),
    },
  });
  return Array.isArray(response.data?.results) ? response.data.results : [];
};

export const getMovieDetails = async (movieId, lang = 'en') => {
  const response = await tmbdClient.get(`/movie/${movieId}`, {
    params: {
      language: getTmbdLang(lang),
    },
  });
  return response.data;
};

export const getMovieTrailer = async (movieId, lang = 'en') => {
  const response = await tmbdClient.get(`/movie/${movieId}/videos`, {
    params: {
      language: getTmbdLang(lang),
    },
  });
  const videos = Array.isArray(response.data?.results)
    ? response.data.results
    : [];

  return (
    videos.find((vid) => vid.site === 'YouTube' && vid.type === 'Trailer') ||
    videos.find((vid) => vid.site === 'YouTube') ||
    null
  );
};

export const getMoviesCredits = async (movieId, lang = 'en') => {
  const response = await tmbdClient.get(`/movie/${movieId}/credits`, {
    params: {
      language: getTmbdLang(lang),
    },
  });
  return Array.isArray(response.data?.cast)
    ? response.data.cast.slice(0, 12)
    : [];
};

export const getPersonMovies = async (personId, lang = 'en') => {
  const response = await tmbdClient.get(`/person/${personId}/movie_credits`, {
    params: {
      language: getTmbdLang(lang),
    },
  });
  return Array.isArray(response.data?.cast) ? response.data.cast : [];
};

export const getPersonDetails = async (personId, lang = 'en') => {
  const response = await tmbdClient.get(`/person/${personId}`, {
    params: {
      language: getTmbdLang(lang),
    },
  });

  const data = response.data || null;
  if (!data) return null;

  const hasBio = Boolean(data.biography && data.biography.trim());
  if (hasBio || lang === 'en') {
    return {
      ...data,
      isBioFallback: false,
    };
  }

  try {
    const enResponse = await tmbdClient.get(`/person/${personId}`, {
      params: {
        language: 'en-US',
      },
    });
    const enBio = enResponse.data?.biography?.trim();
    return {
      ...data,
      biography: enBio || '',
      isBioFallback: Boolean(enBio),
    };
  } catch {
    return {
      ...data,
      isBioFallback: false,
    };
  }
};

export const getPersonCombinedCredits = async (personId, lang = 'en') => {
  const response = await tmbdClient.get(
    `/person/${personId}/combined_credits`,
    {
      params: {
        language: getTmbdLang(lang),
      },
    }
  );
  const castList = Array.isArray(response.data?.cast)
    ? response.data.cast
    : [];
  return castList.filter(
    (item) => item.media_type === 'movie' || item.media_type === 'tv'
  );
};