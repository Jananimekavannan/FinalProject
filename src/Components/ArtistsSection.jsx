import artists from "../Data/artists";
import ArtistCard from "./ArtistCard";
import "./ArtistsSection.css";

function ArtistsSection() {
  return (
    <div className="artists-section">
      <div className="section-header">
        <h2>Popular artists</h2>
        <span>Show all</span>
      </div>
    </div>
  );
}

export default ArtistsSection;
