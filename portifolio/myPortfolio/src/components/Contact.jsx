
import React from 'react';

export default function Contact() {
  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="max-w-xl w-full bg-white/30 backdrop-blur-lg border border-white/40 rounded-2xl shadow-xl p-8 m-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Me</h1>
        <p className="text-lg text-gray-800 mb-6">
          Feel free to reach out for collaboration, project inquiries, or just to connect!
        </p>
        <form
          className="flex flex-col gap-4"
          action="mailto:balasribalivada@gmail.com"
          method="POST"
          encType="text/plain"
        >
          <label className="text-gray-900 font-semibold">
            Name
            <input
              type="text"
              name="name"
              required
              className="w-full mt-1 p-2 rounded bg-white/70 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Your Name"
            />
          </label>
          <label className="text-gray-900 font-semibold">
            Email
            <input
              type="email"
              name="email"
              required
              className="w-full mt-1 p-2 rounded bg-white/70 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="you@example.com"
            />
          </label>
          <label className="text-gray-900 font-semibold">
            Message
            <textarea
              name="message"
              required
              rows={4}
              className="w-full mt-1 p-2 rounded bg-white/70 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Type your message..."
            />
          </label>
          <button
            type="submit"
            className="mt-4 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-300"
          >
            Send
          </button>
        </form>
        <div className="mt-6 text-gray-800">
          <p>
            Or connect with me on{' '}
            <a
              href="https://www.linkedin.com/in/balasribalivada/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              LinkedIn
            </a>
            {' '}or{' '}
            <a
              href="https://github.com/balasri03"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              GitHub
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
  }