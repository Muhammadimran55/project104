import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-indigo-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-2xl font-extrabold text-yellow-400">
          HDInsights
        </Link>
        <div className="space-x-6">
          <Link href="/" className="hover:text-yellow-300">Home</Link>
          <Link href="/about" className="hover:text-yellow-300">About</Link>
          <Link href="/factors" className="hover:text-yellow-300">Factors</Link>
          <Link href="/initiatives" className="hover:text-yellow-300">Initiatives</Link>
          <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
