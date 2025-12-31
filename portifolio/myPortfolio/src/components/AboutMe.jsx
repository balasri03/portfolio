import React from "react";

export default function AboutMe() {
  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="max-w-2xl w-full bg-white/30 backdrop-blur-lg border border-white/40 rounded-2xl shadow-xl p-8 m-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Me</h1>

        <p className="text-lg text-gray-800 mb-4">
          Hi, I’m{" "}
          <span className="font-semibold text-blue-700">Balasri</span>, a
          passionate{" "}
          <span className="font-semibold">MERN Stack Developer</span> with
          hands-on knowledge of{" "}
          <span className="font-semibold">
            Machine Learning, Deep Learning, and NLP
          </span>
          . I have a strong foundation in{" "}
          <span className="font-semibold">Python and Django</span>, along with
          experience using data analysis libraries such as{" "}
          <span className="font-semibold">
            NumPy, Pandas, and Matplotlib
          </span>
          .
        </p>

        <p className="text-lg text-gray-800 mb-4">
          I’m currently pursuing my{" "}
          <span className="font-semibold">
            B.Tech in Computer Science and Engineering
          </span>{" "}
          at{" "}
          <span className="font-semibold">
            Rajiv Gandhi University of Knowledge Technologies, Nuzvid
          </span>
          . I enjoy building scalable web applications and exploring how
          intelligent systems can solve real-world problems.
        </p>

        <p className="text-lg text-gray-800 mb-4">
          From creating responsive user interfaces with{" "}
          <span className="font-semibold">React</span> to developing robust
          back-end systems using{" "}
          <span className="font-semibold">Node.js, Express.js, and MongoDB</span>,
          I enjoy working across the full development stack and integrating ML
          concepts into applications where applicable.
        </p>

        <p className="text-lg text-gray-800 mb-6">
          I’ve earned certifications in{" "}
          <span className="font-semibold">Full Stack Web Development</span> and{" "}
          <span className="font-semibold">JavaScript</span> from GeeksforGeeks and
          successfully completed a{" "}
          <span className="font-semibold">160 Days DSA Challenge</span>,
          strengthening my problem-solving and algorithmic skills.
          <br />
          You can explore my work on{" "}
          <a
            href="https://github.com/balasri03"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            GitHub
          </a>{" "}
          and connect with me on{" "}
          <a
            href="https://www.linkedin.com/in/balasribalivada/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            LinkedIn
          </a>
          .
        </p>

        <div className="bg-white/40 rounded-xl p-4 shadow-inner">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Key Highlights
          </h2>
          <ul className="list-disc pl-6 text-gray-800">
            <li>
              <span className="font-semibold">Skills:</span> MERN Stack
              (MongoDB, Express.js, React, Node.js), Python, Django, Machine
              Learning, Deep Learning, NLP, NumPy, Pandas, Matplotlib
            </li>
            <li>
              <span className="font-semibold">Certifications:</span>{" "}
              GeeksforGeeks Full Stack Development, JavaScript Course, 160 Days
              DSA Challenge
            </li>
            <li>
              <span className="font-semibold">Education:</span> B.Tech in CSE,
              RGUKT Nuzvid
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
