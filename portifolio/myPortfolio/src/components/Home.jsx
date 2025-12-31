import React, { useState, useEffect } from 'react';
import '../App.css'; // Ensure you have your styles imported
import { Link } from 'react-router-dom'; // Import Link
function TypingAnimation() {
  const roles = ["Fullstack Web Developer", "Machine Learning Engineer","Python Web Develoer"];
  const [displayed, setDisplayed] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let timeout;
    if (!deleting && charIndex <= roles[roleIndex].length) {
      timeout = setTimeout(() => {
        setDisplayed(roles[roleIndex].slice(0, charIndex));
        setCharIndex(charIndex + 1);
      }, 100);
    } else if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayed(roles[roleIndex].slice(0, charIndex));
        setCharIndex(charIndex - 1);
      }, 50);
    } else if (!deleting && charIndex > roles[roleIndex].length) {
      timeout = setTimeout(() => setDeleting(true), 1000);
    } else if (deleting && charIndex < 0) {
      setDeleting(false);
      setRoleIndex((roleIndex + 1) % roles.length);
      setCharIndex(0);
    }
    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex, roles]);

  return (
    <h1 className="text-xl text-gray-800 font-bold min-h-[1.5em]">
      {displayed}
      <span className="border-r-2 border-gray-800 animate-pulse ml-1"></span>
    </h1>
  );
}

// ...existing code...

export default function Home() {
  return (
  
    <div className="min-h-screen flex flex-col relative overflow-x-hidden">
      
      {/* Transparent white overlay */}
      {/* <div className="fixed inset-0 bg-white opacity-30 pointer-events-none z-0"></div> */}

      <div
        className="h-64 w-full flex items-center justify-center text-white relative z-10"
      >
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-5xl text-gray-800 font-bold">Hi , I'm</h1>
          <h1 className="text-5xl text-gray-800 font-bold">Balivada Balasri</h1>
          <TypingAnimation />
        </div>
      </div>
      <div className="fixed left-0 bottom-0 w-full h-40 pointer-events-none z-20">
        <main
          className="flex justify-between items-end px-8 max-w-6xl mx-auto w-full relative pointer-events-auto"
          style={{
            height: '250px',
            borderRadius: '40%',
          }}
        >
          <NavCard title="Projects" to="/project" />
          <NavCard title="Skills" to="/skills" />
          <NavCard title="Resume" to="/resume" />
          <NavCard title="About Me" to="/about" />
          <NavCard title="Contact" to="/contact" />
          
        </main>
      </div>
    </div>
  );
}

function NavCard({ title, to }) {
  return (
    <Link
      to={to}
      className="shadow-lg flex items-center justify-center text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 min-w-[160px] w-48 h-80 mx-2 cursor-pointer rounded-xl
                 bg-white/30 backdrop-blur-lg border border-white/40"
      style={{ boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}
    >
      <h2 className="text-3xl font-semibold text-gray-900">{title}</h2>
    </Link>
  );
}

