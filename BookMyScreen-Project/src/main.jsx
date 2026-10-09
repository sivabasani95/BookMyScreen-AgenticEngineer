// Third-party slick-carousel styles, required globally for any carousel
// components used throughout the app (e.g. movie banners/listings).
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { LocationProvider } from "./context/LocationContext";

// Application entry point: mounts the React tree into the #root DOM node
// (see index.html) and sets up the global providers every page needs:
// - BrowserRouter: enables client-side routing via react-router-dom.
// - LocationProvider: exposes the user's detected location (via geolocation
//   + reverse-geocoding) to the component tree through context.
// - StrictMode: enables React's extra development-only checks/warnings.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LocationProvider>
        <App />
      </LocationProvider>
    </BrowserRouter>
  </StrictMode>
);
