import React from 'react';
import projectImage from '../assets/voxstudii.jpg'; // Make sure the image is saved in your /src/assets folder
import projectImg2 from '../assets/passwordGenarator.png'
export default function Project() {
  return (
    <div>
    <div className="bg-white/30 backdrop-blur-lg border border-white/40 p-6 rounded-xl shadow-md m-5 flex flex-col md:flex-row gap-6">
      {/* Image Section */}
      <div className="md:w-1/2">
        <img
          src={projectImage}
          alt="VoxStudii Screenshot"
          className="rounded-xl shadow-md w-full object-cover"
        />
      </div>

      {/* Description Section */}
      <div className="md:w-1/2">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">VoxStudii</h2>
        <a
          href="https://voxstudii.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline mb-2 inline-block"
        >
          Live Link
        </a>
        <a
          href="https://github.com/balasri03/voxstudii"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline mb-4 ml-3 inline-block"
        >
          Source Code
        </a>
        <p className="whitespace-pre-line text-gray-800 leading-relaxed">
          VoxStudii is a smart feedback management platform for students.{"\n"}
          Students can submit customized feedback across categories like:{"\n"}
          <b>• Mess
          • Hostel
          • Academics
          • Any Other in Others section{"\n"}</b>
          Admins can securely log in to view and manage all feedback.{"\n"}
          A built-in email system <b>automatically notifies</b> the admin if they haven't logged in for 7 days.{"\n"}
          It can also be implemented in <b>Apartments, Offices, and other places where feedback is required</b>.{"\n"}
          The project is built using <b>React, Node.js, Express.js, MongoDB, and Tailwind CSS</b>.{"\n"}
          It features a responsive design, ensuring a seamless experience across devices.{"\n"}
          The project is hosted on Vercel for the frontend and Render for the backend,
          providing a reliable and scalable solution for users.
        </p>
      </div>
    </div>
    <div className="bg-white/30 backdrop-blur-lg border border-white/40 p-6 rounded-xl shadow-md m-5 flex flex-col md:flex-row gap-6">
      {/* Image Section */}
      <div className="md:w-1/2">
        <img
          src={projectImg2}
          alt="Password Generator Screenshot"
          className="rounded-xl shadow-md w-full object-cover"
        />
      </div>

      {/* Description Section */}
      <div className="md:w-1/2">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Password Generator</h2>

        <a
          href="https://github.com/balasri03/passwordGenarator"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline mb-4 ml-3 inline-block"
        >
          Source Code
        </a>
        <p className="whitespace-pre-line text-gray-800 leading-relaxed">
          This is a simple password generator that creates secure passwords based on <b>user-defined criteria</b>.{"\n"}
          Users can specify the length of the password and choose whether to include <b>uppercase letters, lowercase letters, numbers, and special characters</b>.{"\n"}
          The generated password is displayed in a text box, and users can easily copy it to their clipboard.{"\n"}
          The project is built using <b>React , Javascript , Taillwind CSS</b> making it lightweight and easy to use.{"\n"}
          The project is hosted on GitHub, allowing users to view and contribute to the source code.{"\n"}
          This password generator is a useful tool for anyone looking to create strong, unique passwords for their online accounts.{"\n"}</p>
      </div>
    </div>
    </div>
  );
}
