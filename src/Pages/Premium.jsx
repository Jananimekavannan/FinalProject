import "./Premium.css";
import { useNavigate } from "react-router-dom";

function Premium() {
  const navigate = useNavigate();

  return (
    <div className="premium-page">
      <div className="premium-hero">
        <h1>Made for fans who want more</h1>

        <div className="features">
          <div className="feature-card">
            <i className="icon">🚫</i>
            <h3>Ad-free music listening</h3>
            <p>All the music, without ads. Just nonstop beats.</p>
          </div>

          <div className="feature-card">
            <i className="icon">🎧</i>
            <h3>Very high audio quality</h3>
            <p>Enjoy sound quality up to 320 kbps.</p>
          </div>

          <div className="feature-card">
            <i className="icon">⬇️</i>
            <h3>Offline listening</h3>
            <p>Download songs and listen anywhere.</p>
          </div>

          <div className="feature-card">
            <i className="icon">🔀</i>
            <h3>Full control</h3>
            <p>Play albums in order and skip anytime.</p>
          </div>
        </div>

        <div className="premium-actions">
          <button className="primary-btn">
            Try 2 months for ₹199
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/")}
          >
            Back to Home
          </button>
        </div>

        <p className="premium-note">
          ₹199 for 2 months, then ₹199/month. Offer only for users
          who haven’t tried Premium before.
        </p>
      </div>
    </div>
  );
}

export default Premium;
