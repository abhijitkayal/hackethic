import React from "react";
import Herosection from "./components/hero_section/hero";
import Features from "./components/features/features";
import Courses from "./components/courses/courses";
import Testimonials from "./components/testimonial/testimonial";
import Contact from "./components/contact/contact";
import Navbar from "./components/Navbar";
import OsintAndAI from "./components/osint/osint";
import Dashboard from "./components/dashboard/dashboard";
import Footer from "./components/footer/footer";
import Gpt from "./components/gpt/gpt";
import PricingPage from "./pages/pricing";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/login";
import SignupPage from "./pages/signup";
import { useUser } from "@clerk/clerk-react";

function App() {
  const { user } = useUser();

  const email =
    user?.primaryEmailAddress?.emailAddress ||
    user?.emailAddresses?.[0]?.emailAddress ||
    "No email found";

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100 antialiased">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[-20%] h-[420px] w-[420px] rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute right-[-10%] top-1/3 h-[360px] w-[360px] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
      </div>
      <Routes>
        <Route path="/" element={<><Navbar /> <Herosection /> <Footer /></>} />
        <Route path="/courses" element={<><Navbar /> <Courses userEmail={email} /> <Footer /></>} />
        <Route path="/features" element={<><Navbar /> <Features /> <Footer /></>} />
        <Route path="/pricing" element={<><Navbar /> <PricingPage /> <Footer /></>} />
        <Route path="/osinttool" element={<><Navbar /> <OsintAndAI userEmail={email} /> <Footer /></>} />
        <Route path="/testimonials" element={<><Navbar /> <Testimonials /> <Footer /></>} />
        <Route path="/contact" element={<><Navbar /> <Contact /> <Footer /></>} />
        <Route path="/gpt" element={<><Navbar /> <Gpt /> <Footer /></>} />
        <Route path="/dashboard" element={<><Navbar /> <Dashboard userEmail={email} /> <Footer /></>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </div>
  );
}

export default App;