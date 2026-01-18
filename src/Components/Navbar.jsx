import logo from "../assets/images/image1.png";
import logo1 from "../assets/images/image2.png";
import { Link } from "react-router-dom";
import "./Navbar.css";
function Navbar() {
  return (
    <nav className="spotify-navbar">
      <div className="nav-left">
        <img src={logo} alt="Music Store Logo" className="logo-img" />
        <img src={logo1} alt="Music Store Logo" className="logo-img1" />
        

        <div className="search-box">
            {/* <i class="fa-solid fa-magnifying-glass"></i>*/}
            {/* <i class="fa-solid fa-magnifying-glass"></i> */}
            <i class="fa-brands fa-searchengin"></i> 
          <input
            type="text"
            placeholder="What do you want to play?" 
          />
        </div>
      </div>

      <div className="nav-right">
        <Link to="/">Premium</Link>
        <Link to="/">Support</Link>
        <Link to="/">Download</Link>

        <span className="divider">|</span>

        <Link to="/">Install App</Link>
        <Link to="/signin">Sign up</Link>
        <Link to="/login" className="login-btn">
          Log in
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

