import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Menu, X, Moon, Sun, MessageCircle, Briefcase, Mic, ChevronLeft, ChevronRight, Mail } from "lucide-react";

// ✅ NEW: social icons from react-icons (clean + correct)
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function HomePage() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [slide, setSlide] = useState(0);

  const slides = [
    { img: "digital.jfif", text: "Empower Your Learning Journey" },
    { img: "images.jfif", text: "Build a Strong Career" },
    { img: "speaking.jfif", text: "Master Public Speaking" },
    { img: "skills.jfif", text: "Grow Digital Skills" },
    { img: "carrers.png", text: "Achieve Your Goals" },
  ];

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") setDark(true);
    else if (saved === "light") setDark(false);
    else setDark(window.matchMedia("(prefers-color-scheme: dark )").matches);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  useEffect(() => {
    if (!slides.length) return;
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => slides.length && setSlide((slide + 1) % slides.length);
  const prevSlide = () => slides.length && setSlide((slide - 1 + slides.length) % slides.length);

  return (
    <div className="min-h-screen text-gray-900 transition-colors duration-300 bg-white dark:bg-gray-900 dark:text-white">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white shadow-sm dark:bg-gray-900">
        <h1 className="text-xl font-bold">VivantPro</h1>

        <div className="items-center hidden gap-6 md:flex">
          <a href="#">Home</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
          <button onClick={() => setDark(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button onClick={() => setDark(!dark)}>
            {dark ? <Sun /> : <Moon />}
          </button>
          <button onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="px-6 py-4 space-x-4 space-y-4 bg-white shadow md:hidden dark:bg-gray-900">
          <a href="#" onClick={() => setOpen(false)}>Home</a>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </div>
      )}

      {/* Hero */}
      <section className="px-6 py-20 text-center">
        <motion.h1 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="mb-4 text-4xl font-bold md:text-6xl">
          Learn, Grow, Succeed
        </motion.h1>
        <p className="max-w-2xl mx-auto mb-6 text-lg text-gray-600 md:text-xl dark:text-gray-300">
          Empowering you with practical skills for real-world success.
        </p>
        <Button className="px-6 py-3 text-lg shadow rounded-2xl">Get Started</Button>
      </section>

      {/* SLIDER */}
      <section className="px-6 py-10">
        <div className="relative max-w-4xl mx-auto overflow-hidden shadow-lg rounded-2xl">
          {slides.length > 0 && (
            <motion.div key={slide} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
              <img src={slides[slide].img} alt="slide" className="h-[250px] w-full object-cover md:h-[400px]" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <h2 className="px-4 text-xl font-semibold text-center text-white md:text-3xl">
                  {slides[slide].text}
                </h2>
              </div>
            </motion.div>
          )}

          <button onClick={prevSlide} className="absolute p-2 -translate-y-1/2 rounded-full left-3 top-1/2 bg-white/70 dark:bg-gray-800">
            <ChevronLeft />
          </button>
          <button onClick={nextSlide} className="absolute p-2 -translate-y-1/2 rounded-full right-3 top-1/2 bg-white/70 dark:bg-gray-800">
            <ChevronRight />
          </button>

          <div className="absolute flex justify-center w-full gap-2 bottom-3">
            {slides.map((_, i) => (
              <div
                key={i}
                onClick={() => setSlide(i)}
                className={`w-3 h-3 rounded-full cursor-pointer ${i === slide ? "bg-white" : "bg-gray-400"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="px-6 py-16 bg-gray-50 dark:bg-gray-800">
        <h2 className="mb-10 text-3xl font-semibold text-center">Our Services</h2>
        <div className="grid max-w-6xl gap-6 mx-auto md:grid-cols-3">
          {[
            { title: "Language Training", icon: <MessageCircle />, desc: "Improve communication skills." },
            { title: "Career Coaching", icon: <Briefcase />, desc: "Grow your career." },
            { title: "Public Speaking", icon: <Mic />, desc: "Speak with confidence." },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
              <Card className="shadow-md rounded-2xl dark:bg-gray-900">
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3">{s.icon}</div>
                  <h3 className="mb-2 text-xl font-semibold">{s.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{s.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
      
      {/* Testimonials */}
      <section className="px-6 py-16">
        <h2 className="mb-10 text-3xl font-semibold text-center">Testimonials</h2>
        <div className="grid max-w-6xl gap-6 mx-auto md:grid-cols-3">
          {["Amazing service!", "I gained real skills.", "Highly recommend!"].map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
              <Card className="shadow-md rounded-2xl">
                <CardContent className="p-6 text-center border-2 outilen-white/50 rounded-2xl">
                  <p className="italic">"{t}"</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-16 text-center">
        <h2 className="mb-4 text-3xl font-semibold">Get In Touch</h2>
        <p className="mb-6">Ready to start your journey?</p>
        <Button className="px-6 py-3 shadow rounded-2xl">Contact Us</Button>
      </section>
      

      {/* Floating Contact Icons */}
      <div className="fixed z-50 flex flex-col items-center gap-3 bottom-6 right-6">
        <a href="https://wa.me/250798778490" target="_blank" rel="noopener noreferrer" className="p-3 text-white bg-green-500 rounded-full shadow-lg">
          <FaWhatsapp />
        </a>
        <a href="mailto:manishimwejeanbatispte3205@gmail.com" className="p-3 text-white bg-gray-700 rounded-full shadow-lg">
          <Mail />
        </a>
        <a href="@ myself.mjb" className="p-3 text-white bg-pink-500 rounded-full shadow-lg">
          <FaInstagram />
        </a>
        <a href="#" className="p-3 text-white bg-blue-600 rounded-full shadow-lg">
          <FaLinkedin />
        </a>
      </div>

      <footer className="py-6 text-sm text-center border-t">© {new Date().getFullYear()} VivantPro MJB Co.. Ltd</footer>
    </div>
  );
}
