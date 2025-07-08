import React from 'react'
import { Link } from 'react-router-dom';
export default function Header() {
  return (
    <header>
        <div className="bg-white/30 backdrop-blur-lg border border-white/40 h-8 flex items-center justify-between w-full">
          <Link to="/" className="hover:text-pink-400 text-xl px-8 py-5 ml-300">Back</Link>
        </div>
      </header>
  )
}

