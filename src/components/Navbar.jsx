import { NavLink } from "react-router-dom"

function Navbar() {
  return (
    <nav className=" bg-black/40 backdrop-blur-md text-white fixed top-0 left-0 w-full z-50 shadow-lg ">
      <div className=" max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Campus Club Finder
        </h1>

        <div className="flex gap-6 text-lg font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "text-blue-400"
                : "hover:text-blue-300 transition"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/clubs"
            className={({ isActive }) =>
              isActive
                ? "text-blue-400"
                : "hover:text-blue-300 transition"
            }
          >
            Clubs
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive
                ? "text-blue-400"
                : "hover:text-blue-300 transition"
            }
          >
            About
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default Navbar