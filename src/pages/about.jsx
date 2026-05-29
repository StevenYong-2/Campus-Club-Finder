function About() {
  return (
    <div className=" min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/Campus.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="relative max-w-4xl mx-auto px-6 py-20 text-white">
        <h1 className="text-5xl font-bold mb-8">
          About Campus Club Finder
        </h1>

        <div
          className=" bg-white/10 backdrop-blur-md rounded-2xl p-8 space-y-6 text-lg leading-relaxed">
          <p>
            Campus Club Finder is a website designed to
            help students discover and explore various
            student clubs available on campus.
          </p>

          <p>
            Through this platform, students can view club
            information, learn about upcoming events, and
            register or join clubs that match their
            interests and hobbies.
          </p>

          <p>
            This website provides an easy and interactive
            way for students to become more active in
            campus activities and communities.
          </p>

          <div>
            <h2 className="text-3xl font-bold mb-4">
              Technologies Used
            </h2>

            <ul className="list-disc list-inside space-y-2">
              <li>React JS</li>
              <li>Tailwind CSS</li>
              <li>React Router</li>
              <li>Vite</li>
              <li>LocalStorage</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About