// App.tsx
import { Routes, Route, Link } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import CountryComponent from "./components/pages/Country/Country";
import MovieComponent from "./components/pages/Movie/Movie";
import HomePage from "./components/pages/Home/HomePage";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Navbar */}
      <nav className="bg-indigo-700 text-white p-4 flex justify-center space-x-6 text-lg">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/countries" className="hover:underline">Countries</Link>
        <Link to="/movies" className="hover:underline">Movies</Link>
      </nav>

      {/* Main routes */}
      <div className="flex-grow p-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/countries" element={<CountryComponent />} />
          <Route path="/movies" element={<MovieComponent />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
};

export default App;
