import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import "./App.css";
import Navigation from "./Navigation";
import MoviesPage from "../pages/MoviesPage";
const HomePage = lazy(() => import("../pages/HomePage"));
function App() {
  return (
    <div>
      <Navigation />
      <Suspense>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movies" element={<MoviesPage />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
