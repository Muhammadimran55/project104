export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="h-[500px] flex flex-col items-center justify-center text-center bg-gradient-to-r from-indigo-900 to-indigo-600 text-white rounded-lg shadow-lg">
        <h1 className="text-5xl font-extrabold mb-4">Human Development Awareness</h1>
        <p className="text-lg mb-6">Understanding and improving quality of life globally 🌍</p>
        <a href="/about" className="bg-yellow-400 text-black px-6 py-3 rounded font-bold hover:bg-yellow-300">
          Learn More
        </a>
      </section>

      {/* Quick Sections */}
      <section className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: "About", desc: "What is Human Development?", link: "/about" },
          { title: "Factors", desc: "Key indicators and metrics.", link: "/factors" },
          { title: "Initiatives", desc: "Global programs improving HD.", link: "/initiatives" },
          { title: "Contact", desc: "Get involved & learn more.", link: "/contact" },
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:border-indigo-600 hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4">{item.desc}</p>
            <a href={item.link} className="text-indigo-700 font-semibold">Read More →</a>
          </div>
        ))}
      </section>
    </div>
  )
}
