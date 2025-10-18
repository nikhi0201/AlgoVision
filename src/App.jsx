import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Sorting from "./pages/Sorting.jsx";
import Trees from "./pages/Trees.jsx";
import Graphs from "./pages/Graphs.jsx";
import "./styles.css";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app flex flex-col min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="navbar flex justify-between items-center px-6 py-4 bg-purple-700 text-white shadow-md">
          <div className="brand text-2xl font-bold cursor-pointer">
            <Link to="/">AlgoVision</Link>
          </div>
          <div className="links space-x-6 text-lg">
            <Link
              to="/"
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              Home
            </Link>
            <Link
              to="/sorting"
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              Sorting
            </Link>
            <Link
              to="/trees"
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              Trees
            </Link>
            <Link
              to="/graphs"
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              Graphs
            </Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sorting" element={<Sorting />} />
            <Route path="/trees" element={<Trees />} />
            <Route path="/graphs" element={<Graphs />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer text-center py-4 bg-purple-700 text-white mt-auto shadow-inner">
          Made with ♥ — AlgoVision
        </footer>
      </div>
    </BrowserRouter>
  );
}
