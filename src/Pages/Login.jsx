import "./Login.css";

function Login() {
  return (
    <div className="login">
      <div className="login-box">

        <h1>Welcome back</h1>

        <label>Email or username</label>
        <input type="text" />

        <button className="continue-btn">Continue</button>

        <div className="divider">
          <span>or</span>
        </div>

        <button className="social-btn">
          <i className="fa-solid fa-mobile-screen"></i>
          Continue with phone number
        </button>

        <button className="social-btn">
          <i className="fa-brands fa-google"></i>
          Continue with Google
        </button>

        <button className="social-btn">
          <i className="fa-brands fa-facebook"></i>
          Continue with Facebook
        </button>

        <button className="social-btn">
          <i className="fa-brands fa-apple"></i>
          Continue with Apple
        </button>
      </div>
    </div>
  );
}

export default Login;

