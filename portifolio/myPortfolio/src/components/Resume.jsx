
export default function Resume() {
  return (
   <div>
     <div className="shadow-lg flex items-center w-full h-5 py-10 my-2 mx-2 rounded-xl
                 bg-white/30 backdrop-blur-lg border border-white/40"
      style={{ boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
      <p className="text-2xl ml-1 text-left py-5 font-semibold text-gray-900">
        Resume for full stack web development
      </p>
      <a
        href="/BalasriFullstackResume.pdf"
        download
        className="mt-4 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-300 ml-150"
      >
        Download
      </a>
    </div>
     <div className="shadow-lg flex items-center w-full h-5 py-10 my-2 mx-2 rounded-xl
                 bg-white/30 backdrop-blur-lg border border-white/40"
      style={{ boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
      <p className="text-2xl ml-1 text-left py-5 font-semibold text-gray-900">
        Resume for Python Devloper
      </p>
      <a
        href="/balasripythondevresume.pdf"
        download
        className="mt-4 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-300 ml-180"
      >
        Download
      </a>
    </div>
   </div>
  )
}