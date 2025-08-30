import React, { useState, useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./Components/HomePage";
import Navbar from "./Components/Navbar";
import AboutUs from "./Components/AboutUs";
import Collections from "./Components/Collections/Collections";
import Loader from "./Components/Loader/Loader";
import ContactUs from "./Components/Contact/ContactUs";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            backgroundColor: "#fdfdfd",
          }}
        >
          <Loader />
        </div>
      ) : (
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />}></Route>
            <Route path="/about" element={<AboutUs />}></Route>
            <Route path="/collections" element={<Collections />}></Route>
            <Route path="/contact" element={<ContactUs />}></Route>
          </Routes>
        </Router>
      )}
    </>
  );
}

export default App;
