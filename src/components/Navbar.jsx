function Navbar({
  Genres = [],
  activeGenre,
  searchInput,
  setSearchInput,
  handleSearchSubmit,
  handleSelectGenre,
  lang = 'en',
  handleToggleLang,
  lightMode = false,
  handleToggleTheme,
}) {
  return (
    <header className="app_bar">
      <h1 className="app_title">Watchly</h1>

      <nav className="genre_nav">
        {Genres.map((genre) => (
          <button
            key={genre.id}
            type="button"
            className={`genre_btn ${activeGenre === genre.id ? 'active' : ''}`}
            onClick={() => handleSelectGenre?.(genre.id)}
          >
            {lang === 'ar' && genre.labelAr ? genre.labelAr : genre.label}
          </button>
        ))}
      </nav>

      <form className="search_box" onSubmit={handleSearchSubmit}>
        <input
          className="search_input"
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder={
            lang === 'ar'
              ? 'ابحث عن فيلم او مسلسل ...'
              : 'Search for a Movie or Show...'
          }
        />
        <button className="search_button" type="submit">
          {lang === 'ar' ? 'بحث' : 'Search'}
        </button>
      </form>

      <div className="nav_actions">
        <button
          type="button"
          className="nav_action_btn"
          onClick={handleToggleLang}
        >
          {lang === 'ar' ? 'الأنجليزية' : 'Arabic'}
        </button>

        <button
          type="button"
          className="nav_action_btn"
          onClick={handleToggleTheme}
        >
          {lightMode
            ? lang === 'ar'
              ? 'داكن'
              : 'Dark'
            : lang === 'ar'
              ? 'فاتح'
              : 'Light'}
        </button>
      </div>
    </header>
  );
}

export default Navbar;