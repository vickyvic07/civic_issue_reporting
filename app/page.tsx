import Link from 'next/link'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold mb-8">Civic Issue Reporting System</h1>
      <div className="space-x-4">
        <Link href="/report" className="bg-blue-500 text-white px-4 py-2 rounded">Report an Issue</Link>
        <Link href="/issues" className="bg-green-500 text-white px-4 py-2 rounded">View Issues</Link>
        <Link href="/admin" className="bg-red-500 text-white px-4 py-2 rounded">Admin Panel</Link>
      </div>
    </main>
  )
}