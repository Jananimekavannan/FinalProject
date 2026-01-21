import "./Download.css";
// import heroImage from "../assets/images/image1.png"; 

const Download = () => {
  return (
    <div className="download-page">
      <section
        className="download-hero"
        // style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="overlay"></div>

        <div className="hero-content">
          <h1>Download WaveTune</h1>
          <p>Play millions of songs and podcasts on your device.</p>

          <button className="store-btn">
            Download from the Microsoft Store
          </button>

          <a href="#" className="direct-link">
            Download directly from WaveTune
          </a>
        </div>
      </section>
    </div>
  );
};

export default Download;
