"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const IMAGES = [
  "/engine-hero.png",
  "/ut-fuselage.png",
  "/aircraft-eddy.png",
  "/lab-eddy.png",
  "/pt.png",
  "/fluorescent.png",
  "/ut.png",
  "/evtol.png",
];

export default function LabsPage() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % IMAGES.length);
    }, 4000); // 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="relative h-screen w-full bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${IMAGES[currentImage]})`,
      }}
    >
      {/* Navbar */}
      <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-4 z-20">
        <div className="flex items-center space-x-3">
          <img
            src="/lyfta-logo.png"
            alt="Lyfta Labs Logo"
            className="h-14 w-14 rounded-full"
          />
          <span className="text-white font-bold text-xl">Lyfta Labs</span>
        </div>
        <ul className="flex space-x-8 text-white text-lg font-medium">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="#about">About Us</Link>
          </li>
          <li>
            <Link href="#services">Services</Link>
          </li>
          <li>
            <Link href="#contact">Contact</Link>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 h-screen">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-white">
          Advancing Aerospace <br /> Testing & Certification
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-8">
          From aircraft engines to eVTOL & rockets, we test the future of flight.
        </p>
        <a
          href="#services"
          className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition"
        >
          Explore Services
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white text-black py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">🛰 About Us</h2>
          <p className="text-lg leading-relaxed">
            Lyfta Labs is a next-generation aerospace testing hub dedicated to
            flight technologies. From mechanical, chemical, and material testing
            to advanced simulation and certification support, we empower innovators
            and manufacturers to push boundaries safely and efficiently.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-gray-100 text-black py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">⚙️ Services</h2>
          <ul className="grid md:grid-cols-2 gap-6 text-lg">
            <li className="p-4 bg-white shadow rounded">Mechanical & Material Testing</li>
            <li className="p-4 bg-white shadow rounded">Chemical & Metallurgical Analysis</li>
            <li className="p-4 bg-white shadow rounded">eVTOL & UAV Validation</li>
            <li className="p-4 bg-white shadow rounded">Rocket & Propulsion Testing</li>
            <li className="p-4 bg-white shadow rounded">Custom R&D Projects</li>
          </ul>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-indigo-600 text-white py-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact</h2>
          <p className="mb-2">
            📞 Phone:{" "}
            <a href="tel:+919962533747" className="underline">
              +91 9962533747
            </a>
          </p>
          <p>
            📧 Email:{" "}
            <a href="mailto:Founder@lyftaair.com" className="underline">
              Founder@lyftaair.com
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
