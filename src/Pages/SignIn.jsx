import "./SignIn.css";
import { useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();

  return (
    <div className="signup">
      <div className="signup-box">
        <h1>Sign up to start listening</h1>

        <label>Email address</label>
        <input
          type="email"
          placeholder="name@domain.com"
        />

        <span className="phone-link">Use phone number instead.</span>

        <button className="next-btn">Next</button>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="social-btn google">
          <i className="fa-brands fa-google"></i>
          Sign up with Google
        </button>

        <button className="social-btn apple">
          <i className="fa-brands fa-apple"></i>
          Sign up with Apple
        </button>

        <p className="login-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Log in</span>
        </p>
      </div>
    </div>
  );
}

export default SignIn;


