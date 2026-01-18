import "./ArtistCard.css";

function ArtistCard({ artist }) {
  return (
    <div className="artist-card">
      <img src={artist.image} alt={artist.name} />
      <h4>{artist.name}</h4>
      <p>Artist</p>
    </div>
  );
}

export default ArtistCard;
