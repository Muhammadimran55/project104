export default function ContactPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Contact / Get Involved</h1>
      <p className="mb-6">
        Join our Human Development awareness initiatives, campaigns, and global discussions. Your contribution matters.
      </p>
      <form className="space-y-4 max-w-lg">
        <input type="text" placeholder="Your Name" className="w-full p-3 border rounded" />
        <input type="email" placeholder="Your Email" className="w-full p-3 border rounded" />
        <textarea placeholder="Your Message" className="w-full p-3 border rounded h-32" />
        <button type="submit" className="bg-indigo-700 text-white px-6 py-2 rounded hover:bg-indigo-800">
          Send Message
        </button>
      </form>
    </div>
  )
}
