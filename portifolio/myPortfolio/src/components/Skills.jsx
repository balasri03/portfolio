import React from 'react'

export default function Skills() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 p-4 grid-rows-3">
      <div className="bg-white/30 backdrop-blur-lg border border-white/40  py-5  rounded-xl shadow-lg">
        <h2 className="text-lg text-grey-900 font-bold ">Programming Languages</h2>
        <ul className="list-disc pl-5">
          <li>JavaScript</li>
          <li>Python</li>
          <li>C</li>
        </ul>
      </div>
      
      <div className="bg-white/30 backdrop-blur-lg border border-white/40  py-5  rounded-xl shadow-lg">
        <h2 className="text-lg text-grey-900 font-bold">Tools & Technologies</h2>
        <ul className="list-disc pl-5 text-gray-900">
          <li>Git</li>
          <li>GitHub</li>
          <li>Postman</li>
          <li>Jupyter Notebook</li>
          <li>Visual Studio Code</li>
        </ul>
      </div>
      <div className="bg-white/30 backdrop-blur-lg border border-white/40  py-5 row-span-2  rounded-xl shadow-lg">
        <h2 className="text-lg text-grey-900 font-bold">Frameworks & Libraries</h2>
        <ul className="list-disc pl-5 text-gray-900">
          <li>React</li>
          <li>Node.js</li>
          <li>Django</li>
          <li>Express.js</li>
          <li>Tailwind CSS</li>
          <li>Pandas</li>
          <li>NumPy</li>
          <li>Matplotlib</li>
        </ul>
      </div>
      <div className="bg-white/30 backdrop-blur-lg border border-white/40  py-5 rounded-xl shadow-lg">
        <h2 className="text-lg text-grey-900 font-bold">Databases</h2>
        <ul className="list-disc pl-5 text-gray-900">
          <li>MySQL</li>
          <li>MongoDB</li>
          <li>PostgreSQL</li>
        </ul>
      </div>
      <div className="bg-white/30 backdrop-blur-lg border border-white/40  py-5 rounded-xl shadow-lg">
        <h2 className="text-lg text-grey-900 font-bold">Technologies</h2>
        <ul className="list-disc pl-5 text-gray-900">
          <li>HTML & CSS</li>
          <li>MERN Stack</li>
          <li>JavaScript</li>
          <li>Machine Learning</li>
          <li>NLP</li>
          <li>Deep Learning</li>
        </ul>
      </div>
      <div className="bg-white/30 backdrop-blur-lg border border-white/40 col-span-3 py-5  rounded-xl shadow-lg">
        <h2 className="text-lg text-grey-900 font-bold">Other</h2>
        <ul className="list-disc pl-5 text-gray-900">
          <li>REST APIs</li>
          <li>Responsive Design</li>
          <li>JSON</li>
        </ul>
      </div>
    </div>
  )
}

 