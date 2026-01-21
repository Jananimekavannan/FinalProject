import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import SignIn from "./Pages/SignIn";
import Login from "./Pages/Login";
import Buy from "./Pages/Buy";
import Footer from "./Components/Footer";
import Premium from "./Pages/Premium";
import Support from "./Pages/Support";
import Download from "./Pages/Download";

function App() {
  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/login" element={<Login />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/support" element={<Support />} />
        <Route path="/download" element={<Download />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;



