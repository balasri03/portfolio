import Home from './components/Home';
import React from 'react';
import AboutMe from './components/AboutMe';
import Project from './components/Project';
import Skills from './components/Skills';
import Resume from './components/Resume';
import Contact from './components/Contact';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import  Header  from './components/Header';
export default function App(){
  return (
    
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project" element={<Project />}/>
        <Route path="/skills" element={<Skills />}/>
        <Route path="/resume" element={<Resume />}/>
        <Route path="/about" element={<AboutMe />} />
        <Route path="/contact" element={<Contact/>} />
      </Routes>
    </Router>

    
  );
}