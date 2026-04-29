export default function FactorsPage() {
  const factors = [
    { title: "Income & Economy", desc: "Higher income leads to better living standards and opportunities." },
    { title: "Education", desc: "Literacy, skills, and knowledge improve life quality." },
    { title: "Health & Life Expectancy", desc: "Access to healthcare and nutrition is crucial." },
    { title: "Gender Equality", desc: "Empowering all genders increases human development." },
    { title: "Environmental Sustainability", desc: "Clean water, air, and safe environment matter." },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Key Factors of Human Development</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {factors.map((f, i) => (
          <div key={i} className="p-6 bg-white border rounded shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{f.title}</h3>
            <p className="text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
