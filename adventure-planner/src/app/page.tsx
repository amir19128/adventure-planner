import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <h1 className="text-4xl font-bold mb-4 text-blue-600">Welcome to Adventure Planner!</h1>
      <p className="text-lg text-gray-700 mb-8">
        Plan your next amazing adventure with us.
      </p>
      <nav className="space-x-4">
        <a href="/about" className="text-blue-500 hover:underline">About Us</a>
      </nav>
    </main>
  )
}

