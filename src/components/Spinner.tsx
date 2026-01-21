import React from "react";
import spinnerImg from "../assets/spinner.png";

export const Spinner: React.FC = () => (
  <div className="spinner-container">
    <img src={spinnerImg} alt="Загрузка..." />
  </div>
);
