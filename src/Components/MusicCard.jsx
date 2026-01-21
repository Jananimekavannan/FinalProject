import React from "react";
import { useNavigate } from "react-router-dom";
import "./MusicCard.css";
 function MusicCard({ music }) {
  const navigate = useNavigate();

  return (
    <div className="music-card" key={music.id}>
      <img src={music.image} alt={music.title} className="album-img" />
      <h3>{music.title}</h3>
      <p className="artist">{music.artist}</p>
      <p className="price">₹{music.price}</p>

      {music.locked ? (
        <button className="buy-btn locked" disabled>
          Locked
        </button>
      ) : (
        <button
          className="buy-btn"
          onClick={() => navigate("/buy", { state: music })}
        >
          Buy
        </button>
      )}
    </div>
  );
}

export default MusicCard
