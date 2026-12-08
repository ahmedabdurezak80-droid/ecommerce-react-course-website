

function MovieCard({movie}) {

      function handleEvent(){
            alert("clicked");
      }
  return <div className="move-card">
             <div className="move-poster">
                  <img src={movie.url} alt={movie.title} />
                  <div className="movie-overlay">
                        <button className="fav-btn" onClick={handleEvent}>Like❤️</button>
                  </div>
                  <div className="movie_info">
                        <h3>{movie.title}</h3>
                        <p>{movie.realse_date}</p>
                  </div>
             </div>
  </div>
}

export default MovieCard;