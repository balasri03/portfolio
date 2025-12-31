import React from 'react';
import projectImage from '../assets/voxstudii.jpg'; // Make sure the image is saved in your /src/assets folder
import projectImg2 from '../assets/image.png'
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
          alt="Sheared Services"
          className="rounded-xl shadow-md w-full object-cover"
        />
      </div>

      {/* Description Section */}
      <div className="md:w-1/2">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Shared Services</h2>
        <a
          href="https://teamservicesproject-frontend.onrender.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline mb-2 inline-block"
        >
          Live Link
        </a>
        <a
          href="https://github.com/balasri03/ServicesProject"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline mb-4 ml-3 inline-block"
        >
          Source Code
        </a>
        <p className="whitespace-pre-line text-gray-800 leading-relaxed">
          Team Services Project is a platform that connects{" "}
    <b>customers with service workers</b>.{"\n"}
    Customers can request services by submitting a form.{"\n"}
    Services include:{"\n"}
    <b>
      • Plumbing{"\n"}
      • Painting{"\n"}
      • Carpentry{"\n"}
    </b>
    The <b>admin assigns workers</b> to customer requests, and workers visit the
    customer’s location to complete the job.{"\n"}
    The platform is responsive and easy to use.
          </p>
      </div>
    </div>
    </div>
  );
}
