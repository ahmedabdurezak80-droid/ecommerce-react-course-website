
import MovieCard from "../componets/MovieCard";

function Home() {
const movies = [
      {id: 1, title: "The mother monestary", relase_date: "2022"},
      {id: 2, title: "johan wick", relase_date: "2027" },
      {id: 3, title: "tomas namee", relase_date: "2018" },
      {id: 4, title: "king og jungle", relase_date: "2014" }
]
      return 
            <div className="Home">
                  {movies.map((movie) => (<MovieCard movie={movie} key={movie.id} />))}

            </div>
      
}

export default Home;