import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import { ServicesListPage } from "./pages/ServicesListPage";
import { ServiceDetailsPage } from "./pages/ServiceDetailsPage";
import "./App.css";

export const App: React.FC = () => {
  return (
    <div>
      <header style={{ marginBottom: "1rem" }}>
        <Link to="/">Список услуг</Link>
      </header>

      <Routes>
        <Route path="/" element={<ServicesListPage />} />
        <Route path="/:id/details" element={<ServiceDetailsPage />} />
      </Routes>
    </div>
  );
};
