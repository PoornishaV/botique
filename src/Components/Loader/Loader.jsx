import React from "react";
import "./Loader.css";

const Loader = () => {
  return (
    <div className="dot-line-loader">
      <div className="dot big-dot"></div>
      <div className="dot medium-dot"></div>
      <div className="dot small-dot"></div>
    </div>
  );
};

export default Loader;
