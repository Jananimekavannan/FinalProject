import musicData from "../Data/MusicData";
import MusicCard from "../Components/MusicCard";

function Home() {
  return (
    <div className="container">
      {/* <h1 className="title">Discover Music</h1> */}
      <h1 className="title" style={{ color: "black" }}>
  Discover Music
</h1>

      <div className="music-grid">
        {musicData.map((item) => (
          <MusicCard key={item.id} music={item} />
        ))}
      </div>
    </div>
  );
}

export default Home;
