import "./MusicCard.css";
import { useNavigate } from "react-router-dom";

import album1 from "../assets/images/image1.png";
import album2 from "../assets/images/image1.png";
import album3 from "../assets/images/image1.png";
import album4 from "../assets/images/image1.png";
// import Monica from "../assets/images/monica.png";
// import MutthaMazhai from "../assets/images/mu.png";
// import Kanimaa from "../assets/images/ka.png";
// import OorumBlood from "../assets/images/oo.png";
// import Thangapoovey from "../assets/images/tha.png";
// import KannadiPoove from "../assets/images/kan.png";
// import GoldenSparrow from "../assets/images/go.png";
// import Theekkoluthi from "../assets/images/the.png";
// import Vazhithunaiye from "../assets/images/val.png";
// import ThalapathyKacheri from "../assets/images/thala.png";
// import PottalaMuttaye from "../assets/images/pot.png";
// import Yedi from "../assets/images/yedi.png";

const images = {
  "album1.jpg": album1,
  "album2.jpg": album2,
  "album3.jpg": album3,
  "album4.jpg": album4,
  // "monica.png": Monica,
  // "mu.png": MutthaMazhai,
  // "ka.png": Kanimaa,
  // "oo.png": OorumBlood,
  // "tha.png": Thangapoovey,
  // "kan.png": KannadiPoove,
  // "go.png": GoldenSparrow,
  // "the.png": Theekkoluthi,
  // "val.png": Vazhithunaiye,
  // "thala.png": ThalapathyKacheri,
  // "pot.png": PottalaMuttaye,
  // "yedi.png": Yedi,
};

function MusicCard({ music }) {
  const navigate = useNavigate(); // ✅ REQUIRED

  return (
    <div className="music-card">

      {/* Album Image */}
      <img
        src={images[music.image]}
        alt={music.title}
        className="album-img"
      />

      {/* Song Info */}
      <h3>{music.title}</h3>
      <p className="artist">{music.artist}</p>
      <p className="price">₹{music.price}</p>

      {/* ✅ Buy Button */}
      <button
        className="buy-btn"
        onClick={() => navigate("/buy")}
      >
        Buy
      </button>

    </div>
  );
}

export default MusicCard;

