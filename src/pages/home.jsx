import { Link } from "react-router-dom";

function Home() {
  return (
    <div
      className="h-screen bg-cover bg-center flex items-center justify-center relative"
      style={{
        backgroundImage: "url('/Campus.jpg')",
      }}
    >
      <div className="bg-black/50 absolute inset-0"></div>

      <div className="relative text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Campus Club Finder
        </h1>

        <p className="text-lg md:text-2xl mb-8">
          Discover and join amazing student clubs!
        </p>

        <Link
          to="/clubs" 
          className=" bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-lg font-semibold transition"
        >
          Explore Clubs
        </Link>
      </div>
    </div>
  )
}

export default Home
