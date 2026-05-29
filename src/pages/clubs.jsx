import { clubs } from "../data/clubs"
import ClubCard from "../components/ClubCard"

function Clubs() {
  return (
    <div
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/Campus.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold text-white mb-8">
          Student Clubs
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((club) => (
            <ClubCard
              key={club.id}
              club={club}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Clubs