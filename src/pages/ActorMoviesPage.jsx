import MovieCard from "../components/MovieCard";
import "./ActorMoviesPage.css";
function ActorMoviesPage({
  actor,
  actorDetails,
  movies,
  loading,
  lang,
  handleBack,
  handleOpenMovie,
}) {
  const actorName = actorDetails?.name || actor?.name || "";
  const profilePath = actorDetails?.profile_path || actor?.profile_path;
  const biography = actorDetails?.biography?.trim();
  const birthday = actorDetails?.birthday;
  const placeOfBirth = actorDetails?.place_of_birth;

  const normalizeWork = (item) => ({
    ...item,
    title: item.title || item.name || "",
    release_date: item.release_date || item.first_air_date || "",
  });

  return (
    <section className="actor_page_section">
      <div className="actor_top_bar">
        <button className="page_btn" type="button" onClick={handleBack}>
          {lang === "ar" ? "← الرجوع" : "← Back"}
        </button>
      </div>

      <div className="actor_summary_card">
        <div className="actor_photo_wrapper">
          <img
            src={
              profilePath
                ? `https://image.tmdb.org/t/p/w300${profilePath}`
                : "https://via.placeholder.com/240x340?text=No+Photo"
            }
            alt={actorName}
            className="actor_profile_img"
          />
        </div>

        <div className="actor_summary_info" dir="auto">
          <h2 className="actor_title">{actorName}</h2>

          {(birthday || placeOfBirth) && (
            <div className="actor_meta">
              {birthday && (
                <span className="actor_meta_item">
                  <strong>{lang === "ar" ? "تاريخ الميلاد: " : "Born: "}</strong>
                  {birthday}
                </span>
              )}
              {placeOfBirth && (
                <span className="actor_meta_item">
                  <strong>{lang === "ar" ? "مكان الميلاد: " : "Place: "}</strong>
                  {placeOfBirth}
                </span>
              )}
            </div>
          )}

          {actorDetails?.isBioFallback && lang === "ar" && (
            <p className="actor_bio_note">
              النبذة غير متوفرة بالعربية في TMDB، تم عرضها بالإنجليزية.
            </p>
          )}

          <p
            className="actor_biography"
            dir={actorDetails?.isBioFallback ? "ltr" : "auto"}
          >
            {biography
              ? biography
              : lang === "ar"
                ? "لا تتوفر نبذة تعريفية لهذا الممثل حالياً."
                : "No biography available for this actor."}
          </p>
        </div>
      </div>

      <div className="actor_works_wrapper">
        <h3 className="actor_works_heading">
          {lang === "ar" ? "أفلامه ومسلسلاته" : "Movies & TV Shows"}
        </h3>

        {loading ? (
          <p className="page_info">
            {lang === "ar"
              ? "جاري تحميل التفاصيل والأعمال..."
              : "Loading details and works..."}
          </p>
        ) : movies.length > 0 ? (
          <div className="movies_grid">
            {movies.map((item) => {
              const work = normalizeWork(item);
              return (
                <MovieCard
                  key={`${work.media_type || "work"}-${work.id}-${work.credit_id || ""}`}
                  movie={work}
                  handleOpenMovie={handleOpenMovie}
                />
              );
            })}
          </div>
        ) : (
          <p className="page_info">
            {lang === "ar"
              ? "لا توجد أفلام أو مسلسلات متاحة لهذا الممثل!"
              : "No Movies or TV Shows Found for this Actor!"}
          </p>
        )}
      </div>
    </section>
  );
}

export default ActorMoviesPage;