export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 text-center px-6">
      
      {/* Tagline */}
      <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500 font-semibold text-lg mb-2 animate-fadeDown">
        Anywhere, Anytime
      </h3>

      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 animate-fadeUp">
        Welcome to Lyfta Air
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-2xl mb-12 animate-fadeUp delay-300">
        Innovating mobility, energy and aerospace for the future
      </p>

      {/* Logo Circles */}
      <div className="flex flex-wrap justify-center gap-10">
        {[
          { name: "Lyfta Labs", src: "/lyfta-labs.png", link: "/labs" },
          { name: "Lyfta Air", src: "/lyfta-air.jpg", link: "/air" },
          { name: "Lyfta Energy", src: "/lyfta-energy.png", link: "/energy" },
        ].map((item, idx) => (
          <a
            key={idx}
            href={item.link}
            className="flex flex-col items-center animate-float"
            style={{ animationDelay: `${idx * 0.3}s` }}
          >
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-full shadow-lg hover:shadow-2xl transition duration-500 flex items-center justify-center bg-white overflow-hidden">
              <img
                src={item.src}
                alt={item.name}
                className="object-contain w-full h-full"
              />
            </div>
            <p className="mt-4 text-lg font-semibold text-gray-800">{item.name}</p>
          </a>
        ))}
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-gray-500 text-sm text-center w-full">
        <div className="flex justify-center space-x-6 mb-2">
          <a href="/about" className="hover:text-gray-700">About</a>
          <a href="/contact" className="hover:text-gray-700">Contact</a>
          <a href="/careers" className="hover:text-gray-700">Careers</a>
          <a href="/privacy" className="hover:text-gray-700">Privacy</a>
        </div>
        <p>© MetzQ Group of Companies</p>
      </footer>
    </main>
  );
}
