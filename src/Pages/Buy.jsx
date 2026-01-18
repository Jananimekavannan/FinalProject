// src/Pages/Buy.jsx
import "./Buy.css";
import albumImage from "../assets/images/image1.png";

function Buy() {
  return (
    <div className="buy-hero">
      <div className="buy-content">

        {/* LEFT TEXT */}
        <div className="buy-text">
          <h1>The ultimate album experience</h1>
          <p>
            Get unlimited access to this album.
            High-quality audio. Download anytime.
          </p>

          <div className="buy-buttons">
            <button className="primary-btn">
              Buy Album for ₹199
            </button>

            <button className="secondary-btn">
              View track list
            </button>
          </div>

          <small className="note">
            One-time payment · Lifetime access
          </small>
        </div>

        <div className="buy-art">
  <div className="circle">
    <img
      src={albumImage}
      alt="Album Art"
    />
  </div>
</div>


      </div>
    </div>
  );
}

export default Buy;




