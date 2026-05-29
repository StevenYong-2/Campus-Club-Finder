import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { clubs } from "../data/clubs"

function ClubDetail() {
  const { clubId } = useParams()

  const club = clubs.find(
    (club) => club.id === clubId
  )

  const [joined, setJoined] = useState(false)

  useEffect(() => {
    const joinedClubs =
      JSON.parse(localStorage.getItem("joinedClubs")) || []

    if (club && joinedClubs.includes(club.id)) {
      setJoined(true)
    }
  }, [club])

  const handleJoin = () => {
    const joinedClubs =
      JSON.parse(localStorage.getItem("joinedClubs")) || []

    const updatedClubs = [
      ...joinedClubs,
      club.id,
    ]

    localStorage.setItem(
      "joinedClubs",
      JSON.stringify(updatedClubs)
    )

    setJoined(true)
  }

  if (!club) {
    return (
      <div className="text-center mt-20 text-4xl font-bold">
        Club Not Found
      </div>
    )
  }

  return (
    <div className=" min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/Campus.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative max-w-6xl mx-auto px-4 py-10 text-white">
        <img src={club.image} alt={club.name} className=" w-full h-96 object-cover rounded-2xl mb-10"/>
        <div className=" flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
          <div>
            <h1 className="text-5xl font-bold mb-4">
              {club.name}
            </h1>

            <p className="text-xl text-gray-200">
              {club.description}
            </p>
          </div>

          <button
            onClick={handleJoin}
            disabled={joined}
            className={`
              px-6
              py-3
              rounded-xl
              font-semibold
              text-lg
              transition
              h-fit

              ${
                joined
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }
            `}
          >
            {joined
              ? "You have joined this club!"
              : "Join Club"}
          </button>
        </div>

        <h2 className="text-4xl font-bold mb-6">
          Upcoming Events
        </h2>

        <div className="space-y-4">
          {club.events.map((event, index) => (
            <div key={index} className=" bg-white/10 backdrop-blur-md p-6 rounded-xl">
              <h3 className="text-2xl font-semibold mb-2">
                {event.name}
              </h3>

              <p className="text-lg">
                {event.date}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ClubDetail