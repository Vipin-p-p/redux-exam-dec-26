import React from "react";
import { Routes, Route } from "react-router-dom";

import "./App.css";

import Episode from "./Pages/Episode";
import PagesNotFound from "./Pages/PageNotFound";
import Footer from "./components/Footer";

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Episode />} />
                <Route path="*" element={<PagesNotFound />} />
            </Routes>
            <Footer />
        </>
    );
}

export default App;