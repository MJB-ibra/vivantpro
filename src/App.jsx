import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Menu, X, Moon, Sun, MessageCircle, Briefcase, Mic } from "lucide-react";

export default function HomePage() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="min-h-screen bg-white text-gray-900 transition-colors duration-300 dark:bg-gray-900 dark:text-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between bg-white px-6 py-4 shadow-sm dark:bg-gray-900">
        <h1 className="text-xl font-bold">VivantPro</h1>

        <div className="hidden items-center gap-6 md:flex">
          <a href="#">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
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
        <div className="space-x-8 space-y-4 bg-white px-6 py-2 shadow md:hidden dark:bg-gray-900">
         <a href="#" onClick={() => setOpen(false)}>Home</a>
         <a href="#services" onClick={() => setOpen(false)}>Services</a>
         <a href="#about" onClick={() => setOpen(false)}>About</a>
         <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </div>
      )}

      {/* Hero */}
      <section className="px-8 py-20 text-center">
        <motion.h1 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} className="mb-4 text-4xl font-bold md:text-6xl">
          Learn, Grow, Succeed
        </motion.h1>
        <p className="mx-auto mb-6 max-w-2xl text-lg text-gray-600 md:text-xl dark:text-gray-300">
          Empowering you with practical skills for real-world success.
        </p>
        <Button className="rounded-2xl px-6 py-3 text-lg shadow hover:bg-green-500 transation hover:scale-105 hover:text-white">Get Started</Button>
      </section>

      {/* Services */}
      <section id="services" className="bg-gray-50 px-6 py-16 dark:bg-gray-800">
        <h2 className="mb-10 text-center text-3xl font-semibold">Our Services</h2>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            { title: "Language Training", icon: <MessageCircle />, desc: "Improve communication skills." },
            { title: "Career Coaching", icon: <Briefcase />, desc: "Grow your career." },
            { title: "Public Speaking", icon: <Mic />, desc: "Speak with confidence." },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
              <Card className="rounded-2xl shadow-md dark:bg-gray-900">
                <CardContent className="p-6 text-center">
                  <div className="mb-3 flex justify-center">{s.icon}</div>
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
        <h2 className="mb-10 text-center text-3xl font-semibold">Testimonials</h2>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {["Amazing service!", "I gained real skills.", "Highly recommend!"].map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
              <Card className="rounded-2xl shadow-md">
                <CardContent className="outilen-white/50 rounded-2xl border-2 p-6 text-center">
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
        <Button className="rounded-2xl px-6 py-3 shadow">Contact Us</Button>
      </section>

      {/* WhatsApp */}
      <a href="https://wa.me/250798778490" target="_blank" className="fixed bottom-6 right-6 rounded-full bg-green-500 px-5 py-3 text-white shadow-lg">
        WhatsApp
      </a>

      <footer className="border-t py-6 text-center text-sm">© {new Date().getFullYear()} VivantPro MJB Co.. Ltd</footer>
    </div>
  );
}
