import React from "react";
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Appointment from "./pages/Appointment.jsx";
import Specialties from "./pages/Specialties.jsx";

function App() {
  return (
    <Router>
      <div className="health-app">
        <Header />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/appointment" element={<Appointment />} />
            <Route path="/specialties" element={<Specialties />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
