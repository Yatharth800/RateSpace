import { useHealth } from './useHealth.js'

export function HomePage() {
  const { data, isPending, isError } = useHealth()
  const status = isPending
    ? 'Checking…'
    : isError
      ? 'Backend connection failed'
      : data.message

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-white">
      <h1 className="mb-4 text-5xl font-bold">RateSpace</h1>
      <p className="text-slate-400">Discover better. Rate honestly. Grow smarter.</p>
      <section className="mt-8 rounded-xl border border-slate-700 p-5" aria-live="polite">
        <h2 className="text-sm text-slate-400">Backend status</h2>
        <p className={`mt-2 text-lg font-semibold ${isError ? 'text-red-400' : 'text-green-400'}`}>
          {status}
        </p>
      </section>
    </main>
  )
}
