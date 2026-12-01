import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <Link className="text-sky-400 underline" to="/">Return to RateSpace</Link>
    </main>
  )
}
