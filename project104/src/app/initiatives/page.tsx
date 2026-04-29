export default function InitiativesPage() {
  const initiatives = [
    { title: "UN Human Development Reports", desc: "Annual reports analyzing global HD trends." },
    { title: "Global Education Programs", desc: "Programs increasing literacy and skills worldwide." },
    { title: "Healthcare Access Initiatives", desc: "Projects providing medical services to underserved areas." },
    { title: "Gender & Social Empowerment", desc: "Programs promoting equality and rights." },
    { title: "Sustainable Development Goals (SDGs)", desc: "Global goals to improve quality of life for all." },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Global Initiatives</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {initiatives.map((i, index) => (
          <div key={index} className="p-6 bg-white border rounded shadow hover:shadow-lg transition">
            <h3 className="font-bold text-xl mb-2">{i.title}</h3>
            <p className="text-gray-600">{i.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
