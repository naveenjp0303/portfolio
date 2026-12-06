import Link from 'next/link'
export default function NotFound(){return <div className="min-h-screen grid place-items-center text-center px-6"><div>
<p className="grad-text text-8xl font-semibold">404</p><p className="mt-4 text-zinc-400">This page doesn't exist. Head back to the portfolio.</p>
<Link href="/" className="btn btn-primary mt-8">Go home</Link></div></div>}
