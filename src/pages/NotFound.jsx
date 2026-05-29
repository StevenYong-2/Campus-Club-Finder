import { Link } from "react-router-dom"

function NotFound() {
  return (
    <div
      className=" min-h-screen bg-cover bg-center flex items-center justify-center relative"
      style={{
        backgroundImage: "url('/Campus.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className=" relative text-center text-white px-6">
        <h1 className="text-8xl font-bold mb-6">
          404
        </h1>

        <h2 className="text-4xl font-semibold mb-4">
          Page Not Found
        </h2>

        <p className="text-lg text-gray-200 mb-8">
          Sorry, the page you are looking for
          does not exist.
        </p>

        <Link 
        to="/" 
        className=" bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl text-lg font-semibold transition">
          Back to Home
        </Link>
      </div>
    </div>
  )
}

export default NotFound