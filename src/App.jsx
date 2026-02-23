import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import Professionals from "./components/Professionals";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import Faq from "./components/Faq";
import WhatsappFloat from "./components/WhatsappFloat";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Professionals />
        <Testimonials />
        <Pricing />
        <Faq />
      </main>
      <Footer />
      <WhatsappFloat />
    </div>
  );
}