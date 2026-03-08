import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Features from "./components/Home/Features";
import Results from "./components/Home/Results";
import CTASection from "./components/Home/CTASection";
import Dashboard from "./components/Dashboard";
import Jobs from "./components/Jobs";

const Home = lazy(() => import("./components/Home/Home"));
const AuthPage = lazy(() => import("./components/Authpage"));

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/auth" element={<AuthPage />}></Route>
            <Route path="/features" element={<Features />}></Route>
            <Route path="/results" element={<Results />}></Route>
            <Route path="/CTA" element={<CTASection />}></Route>
            <Route path="/dashboard" element={<Dashboard />}></Route>
            <Route path="/jobs" element={<Jobs />}></Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </div>
  );
};

export default App;
