// Root application component: sets up the shared page layout (header/footer)
// and the client-side route definitions for the BookMyScreen app.

import { Route, Routes } from "react-router-dom";
import Header from "./assets/components/shared/Header";
import Footer from "./assets/components/shared/Footer";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import Profile from "./pages/Profile";
import About from "./assets/components/shared/About";

function App() {
  return (
    <div className="app-container">
      {/* Persistent site header shown on every route */}
      <Header />

      {/* Routed page content changes based on the current URL */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/movies" element={<Movies />} />
          {/* Dynamic segment: :movieId identifies which movie's details to show */}
          <Route path="/movies/:movieId" element={<MovieDetails />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      {/* Persistent site footer shown on every route */}
      <Footer />
    </div>
  );
}

export default App;