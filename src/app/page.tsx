import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <h1 className="text-2xl font-bold mb-4">Netlify Revalidation Test</h1>
      <Link href="/product" className="text-blue-600 hover:underline">
        Go to Product Page
      </Link>
    </div>
  )
}