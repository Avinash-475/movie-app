import { useEffect, useState } from "react";
import "./App.css";

const KEY = import.meta.env.VITE_TMDB_KEY;
const IMG = "https://image.tmdb.org/t/p/";

function Row({ title, path, onSelect }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/${path}?api_key=${KEY}`)
      .then((res) => res.json())
      .then((data) => setMovies(data.results || []))
      .catch((err) => console.error(err));
  }, [path]);

  return (
    <section>
      <h2>{title}</h2>
      <div className="row">
        {movies.filter((m) => m.poster_path).map((m) => (
          <img key={m.id} src={`${IMG}w300${m.poster_path}`} alt={m.title} onClick={() => onSelect(m.id)} />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  const [hero, setHero] = useState(null);
    const [trailer, setTrailer] = useState(null);

  const playTrailer = async (id) => {
    const res = await fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${KEY}`);
    const data = await res.json();
    const video = data.results?.find((v) => v.site === "YouTube" && v.type === "Trailer");
    if (video) setTrailer(video.key);
    else alert("No trailer available");
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/trending/movie/week?api_key=${KEY}`)
      .then((res) => res.json())
      .then((data) => setHero(data.results?.[0]))
      .catch((err) => console.error(err));
  }, []);

  return (
    <>
      <nav>MOVIEFLIX</nav>
      {hero && (
        <header style={{ backgroundImage: `url(${IMG}original${hero.backdrop_path})` }}>
          <h1>{hero.title}</h1>
          <p>{hero.overview}</p>
        </header>
      )}
           <Row title="Trending" path="trending/movie/week" onSelect={playTrailer} />
      <Row title="Top Rated" path="movie/top_rated" onSelect={playTrailer} />
      <Row title="Popular" path="movie/popular" onSelect={playTrailer} />
     <footer style={{ padding: "20px 40px", color: "#888" }}>
  This product uses the TMDB API but is not endorsed or certified by TMDB.
</footer>
      {trailer && (
        <div className="modal" onClick={() => setTrailer(null)}>
          <iframe src={`https://www.youtube.com/embed/${trailer}?autoplay=1`} title="Trailer" allow="autoplay; fullscreen" />
        </div>
      )}
    </>
  );
}